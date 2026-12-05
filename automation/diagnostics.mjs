/**
 * Read-only runtime diagnostics and source-export helpers.
 * Never exports localStorage, cookies, credentials, or authenticated request headers.
 */
const MAX_LOG_EVENTS = 3000;
const MAX_LOG_CHARS = 2_000_000;
const MAX_SOURCE_CHARS = 10_000_000;
const SOURCE_PART_CHARS = 1_400_000;
const MAX_SOURCE_FILES = 80;

export function redactDiagnosticText(value) {
  let text = String(value ?? "");
  text = text.replace(/(authorization\s*[:=]\s*bearer\s+)[^\s"'<>]+/gi, "$1[REDACTED]");
  text = text.replace(/((?:access[_-]?token|refresh[_-]?token|id[_-]?token|token|api[_-]?key|apikey|password|passwd|secret|client_secret|cookie|set-cookie)\s*[:=]\s*)("[^"]*"|'[^']*'|[^\s,;]+)/gi, "$1[REDACTED]");
  text = text.replace(/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, "[REDACTED_JWT]");
  text = text.replace(/([?&](?:token|key|secret|password|auth|session|code)=)[^&#\s]+/gi, "$1[REDACTED]");
  return text;
}

export function createDiagnostics(windowRef = globalThis.window, documentRef = globalThis.document) {
  const events = [];
  let sessionStartedAt = Date.now();
  let sessionId = makeSessionId(sessionStartedAt);
  let started = false;
  let totalChars = 0;
  let lastExport = null;
  let lastSourceFingerprint = null;
  let sourceFingerprintChanged = false;
  const listeners = [];

  function makeSessionId(timestamp) {
    return "session-" + new Date(timestamp).toISOString().replace(/[:.]/g, "-");
  }

  function record(type, details = {}, level = "info") {
    const event = {
      at: new Date().toISOString(),
      elapsedMs: Math.max(0, Date.now() - sessionStartedAt),
      level,
      type: redactDiagnosticText(type).slice(0, 120),
      details: redactDiagnosticText(safeSerialize(details)).slice(0, 6000)
    };
    const size = event.at.length + event.type.length + event.details.length + 80;
    events.push(event);
    totalChars += size;
    while (events.length > MAX_LOG_EVENTS || totalChars > MAX_LOG_CHARS) {
      const removed = events.shift();
      totalChars -= removed.at.length + removed.type.length + removed.details.length + 80;
    }
    return event;
  }

  function safeSerialize(value) {
    try {
      if (typeof value === "string") return value;
      return JSON.stringify(value, (_key, item) => {
        if (typeof item === "function") return "[Function]";
        if (item instanceof Error) return { name: item.name, message: item.message, stack: item.stack };
        return item;
      });
    } catch {
      return String(value);
    }
  }

  function onError(event) {
    record("window.error", {
      message: event?.message || "Unknown window error",
      filename: event?.filename || "",
      line: event?.lineno ?? null,
      column: event?.colno ?? null,
      error: event?.error ? { name: event.error.name, message: event.error.message, stack: event.error.stack } : null
    }, "error");
  }

  function onUnhandledRejection(event) {
    const reason = event?.reason;
    record("unhandledrejection", reason instanceof Error
      ? { name: reason.name, message: reason.message, stack: reason.stack }
      : { reason: safeSerialize(reason) }, "error");
  }

  function startSession() {
    if (started) return sessionId;
    started = true;
    sessionStartedAt = Date.now();
    sessionId = makeSessionId(sessionStartedAt);
    windowRef?.addEventListener?.("error", onError);
    windowRef?.addEventListener?.("unhandledrejection", onUnhandledRejection);
    listeners.push(["error", onError], ["unhandledrejection", onUnhandledRejection]);
    record("session.start", {
      sessionId,
      url: safePageUrl(),
      userAgent: windowRef?.navigator?.userAgent || null,
      language: windowRef?.navigator?.language || null,
      online: windowRef?.navigator?.onLine ?? null
    });
    return sessionId;
  }

  function safePageUrl() {
    try {
      const url = new URL(documentRef?.location?.href || windowRef?.location?.href || "");
      return url.origin + url.pathname;
    } catch {
      return "[unavailable]";
    }
  }

  function stopSession() {
    for (const [name, handler] of listeners.splice(0)) {
      windowRef?.removeEventListener?.(name, handler);
    }
    started = false;
    record("session.stop", { sessionId });
  }

  function downloadText(filename, content) {
    const safeName = String(filename).replace(/[^a-zA-Z0-9._-]/g, "_");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = documentRef.createElement("a");
    anchor.href = url;
    anchor.download = safeName;
    anchor.style.display = "none";
    documentRef.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    windowRef.setTimeout(() => URL.revokeObjectURL(url), 30_000);
    return safeName;
  }

  function exportLogs() {
    record("diagnostics.logs_exported", { eventCount: events.length });
    const header = [
      "EGP EMPIRE AUTOMATION — FULL SESSION LOG",
      "Session: " + sessionId,
      "Started: " + new Date(sessionStartedAt).toISOString(),
      "Exported: " + new Date().toISOString(),
      "Events retained: " + events.length,
      "Note: logs are bounded; oldest events may have been dropped after the retention limit.",
      "Sensitive values are redacted. Local saves, cookies and credentials are not included.",
      ""
    ].join("\n");
    const body = events.map(event =>
      "[" + event.at + " +" + event.elapsedMs + "ms] [" + event.level.toUpperCase() + "] " +
      event.type + " | " + event.details
    ).join("\n");
    const filename = "egp-automation-log-" + sessionId + ".txt";
    downloadText(filename, header + body);
    lastExport = { type: "logs", filename, at: Date.now(), eventCount: events.length };
    record("diagnostics.logs_export_complete", lastExport);
    return lastExport;
  }

  async function sha256(text) {
    try {
      const bytes = new TextEncoder().encode(text);
      const digest = await windowRef.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    } catch {
      return "unavailable";
    }
  }

  function collectSourceTargets() {
    const origin = documentRef.location.origin;
    const targets = new Map();
    const add = (rawUrl, kind) => {
      try {
        const parsed = new URL(rawUrl, documentRef.location.href);
        if (parsed.origin !== origin) return;
        parsed.search = "";
        parsed.hash = "";
        const url = parsed.href;
        if (!targets.has(url)) targets.set(url, kind);
      } catch { /* Ignore malformed resource URLs. */ }
    };
    for (const script of documentRef.scripts || []) {
      if (script.src) add(script.src, "script");
    }
    for (const link of documentRef.querySelectorAll?.('link[rel~="stylesheet"][href]') || []) {
      add(link.href, "stylesheet");
    }
    for (const entry of windowRef.performance?.getEntriesByType?.("resource") || []) {
      if (entry.initiatorType === "script" || /\.(?:m?js|css)(?:$|[?#])/i.test(entry.name)) {
        add(entry.name, /\.css(?:$|[?#])/i.test(entry.name) ? "stylesheet" : "script");
      }
    }
    return [...targets.entries()].slice(0, MAX_SOURCE_FILES).map(([url, kind]) => ({ url, kind }));
  }

  async function exportGameSources() {
    if (!documentRef?.location?.origin || typeof windowRef?.fetch !== "function") {
      throw new Error("Source export requires a browser page with same-origin fetch support.");
    }
    record("diagnostics.source_export_started", {});
    const origin = documentRef.location.origin;
    const targets = collectSourceTargets();
    const sections = [];
    const manifest = [];
    let total = 0;

    const inlineScripts = [...(documentRef.scripts || [])].filter(script => !script.src && script.textContent?.trim());
    for (let index = 0; index < inlineScripts.length; index++) {
      const source = redactDiagnosticText(inlineScripts[index].textContent);
      if (total + source.length > MAX_SOURCE_CHARS) break;
      sections.push("===== INLINE SCRIPT " + (index + 1) + " =====\n" + source);
      total += source.length;
      manifest.push({ kind: "inline-script", status: "included", chars: source.length });
    }

    for (const target of targets) {
      if (total >= MAX_SOURCE_CHARS) {
        manifest.push({ url: target.url, kind: target.kind, status: "skipped_size_limit" });
        continue;
      }
      try {
        const controller = new AbortController();
        const timeout = windowRef.setTimeout(() => controller.abort(), 12_000);
        const response = await windowRef.fetch(target.url, {
          method: "GET",
          credentials: "omit",
          redirect: "follow",
          signal: controller.signal,
          headers: { "Accept": target.kind === "stylesheet" ? "text/css,*/*;q=0.1" : "text/javascript,*/*;q=0.1" }
        }).finally(() => windowRef.clearTimeout(timeout));
        if (!response.ok) {
          manifest.push({ url: target.url, kind: target.kind, status: "http_" + response.status });
          continue;
        }
        const finalUrl = new URL(response.url || target.url, origin);
        if (finalUrl.origin !== origin) {
          manifest.push({ url: target.url, kind: target.kind, status: "redirected_cross_origin_skipped" });
          continue;
        }
        const raw = await response.text();
        const source = redactDiagnosticText(raw);
        const digest = await sha256(source);
        const label = target.url.slice(origin.length);
        const section = "===== " + target.kind.toUpperCase() + " " + label + " =====\n" +
          "SHA-256: " + digest + "\n" + source;
        if (total + section.length > MAX_SOURCE_CHARS) {
          manifest.push({ url: label, kind: target.kind, status: "skipped_size_limit", chars: source.length });
          continue;
        }
        sections.push(section);
        total += section.length;
        manifest.push({ url: label, kind: target.kind, status: "included", chars: source.length, sha256: digest });
      } catch (error) {
        manifest.push({ url: target.url.slice(origin.length), kind: target.kind,
          status: "fetch_failed", reason: redactDiagnosticText(error?.message || error) });
      }
    }

    const intro = [
      "EGP EMPIRE — ACCESSIBLE GAME SOURCE EXPORT",
      "Captured: " + new Date().toISOString(),
      "Page: " + safePageUrl(),
      "Same-origin resources only. Cross-origin resources and server-side code are not exported.",
      "No localStorage, cookies, credentials, authenticated headers or account save data are exported.",
      "URL query strings and fragments are omitted; sensitive-looking values are redacted.",
      "Some dynamically generated, protected, cross-origin or non-fetchable resources may be missing.",
      "Manifest:",
      ...manifest.map(item => JSON.stringify(item)),
      ""
    ].join("\n");
    const complete = intro + sections.join("\n\n");
    const chunks = [];
    for (let offset = 0; offset < complete.length; offset += SOURCE_PART_CHARS) {
      chunks.push(complete.slice(offset, offset + SOURCE_PART_CHARS));
    }
    const base = "egp-game-source-" + new Date().toISOString().replace(/[:.]/g, "-");
    const files = chunks.map((chunk, index) => downloadText(
      base + "-part-" + String(index + 1).padStart(2, "0") + ".txt", chunk
    ));
    lastExport = { type: "source", at: Date.now(), files, resourceCount: targets.length,
      includedCount: manifest.filter(item => item.status === "included").length, chars: total };
    record("diagnostics.source_export_complete", lastExport);
    return lastExport;
  }

  async function scanSourceFingerprint() {
    const capturedAtMs = Date.now();
    if (!documentRef?.location?.origin || typeof windowRef?.fetch !== "function") {
      return { available: false, status: "unavailable", compatibility: "needs_revalidation",
        reason: "same_origin_fetch_unavailable", capturedAtMs };
    }
    const origin = documentRef.location.origin;
    const targets = collectSourceTargets();
    const entries = [];
    const inlineScripts = [...(documentRef.scripts || [])].filter(script => !script.src && script.textContent?.trim());
    for (let index = 0; index < inlineScripts.length; index++) {
      const digest = await sha256(inlineScripts[index].textContent);
      entries.push({ kind: "inline-script", key: "inline-" + index, status: digest === "unavailable" ? "hash_unavailable" : "included", sha256: digest });
    }
    for (const target of targets) {
      try {
        const controller = new AbortController();
        const timeout = windowRef.setTimeout(() => controller.abort(), 12_000);
        const response = await windowRef.fetch(target.url, {
          method: "GET", credentials: "omit", redirect: "follow", signal: controller.signal,
          headers: { "Accept": target.kind === "stylesheet" ? "text/css,*/*;q=0.1" : "text/javascript,*/*;q=0.1" }
        }).finally(() => windowRef.clearTimeout(timeout));
        if (!response.ok) {
          entries.push({ kind: target.kind, key: target.url.slice(origin.length), status: "http_" + response.status });
          continue;
        }
        const finalUrl = new URL(response.url || target.url, origin);
        if (finalUrl.origin !== origin) {
          entries.push({ kind: target.kind, key: target.url.slice(origin.length), status: "redirected_cross_origin_skipped" });
          continue;
        }
        const digest = await sha256(await response.text());
        entries.push({ kind: target.kind, key: target.url.slice(origin.length),
          status: digest === "unavailable" ? "hash_unavailable" : "included", sha256: digest });
      } catch {
        entries.push({ kind: target.kind, key: target.url.slice(origin.length), status: "fetch_failed" });
      }
    }
    entries.sort((a, b) => (a.kind + "|" + a.key).localeCompare(b.kind + "|" + b.key));
    const expectedCount = inlineScripts.length + targets.length;
    const includedCount = entries.filter(item => item.status === "included").length;
    const complete = expectedCount > 0 && entries.length === expectedCount && includedCount === expectedCount;
    const fingerprint = includedCount > 0 && entries.every(item => item.status === "included")
      ? await sha256(JSON.stringify(entries))
      : null;
    const changedSincePreviousScan = Boolean(fingerprint && lastSourceFingerprint && fingerprint !== lastSourceFingerprint);
    if (changedSincePreviousScan) sourceFingerprintChanged = true;
    const status = !fingerprint ? "incomplete" : sourceFingerprintChanged ? "changed_during_session" :
      !lastSourceFingerprint ? "baseline_unverified" : "unchanged_since_previous_scan";
    if (fingerprint) lastSourceFingerprint = fingerprint;
    const snapshot = {
      available: Boolean(fingerprint), status, compatibility: "needs_revalidation",
      baselineVerified: false, fingerprint, changedSincePreviousScan,
      changeDetectedThisSession: sourceFingerprintChanged,
      coverage: complete ? "complete_for_discoverable_same_origin_resources" : "partial",
      resourceCount: expectedCount, includedCount, failedCount: entries.length - includedCount,
      capturedAtMs,
      limitation: "No trusted deployed-build baseline is configured; matching consecutive scans do not prove formula compatibility."
    };
    record("source_guard.scan", {
      status: snapshot.status, coverage: snapshot.coverage, resourceCount: expectedCount,
      includedCount, failedCount: snapshot.failedCount, fingerprintAvailable: Boolean(fingerprint),
      changedSincePreviousScan
    }, changedSincePreviousScan ? "warn" : "info");
    return snapshot;
  }

  function exportReport(extra = {}) {
    const report = [
      "EGP EMPIRE AUTOMATION — DIAGNOSTIC REPORT",
      "Session: " + sessionId,
      "Generated: " + new Date().toISOString(),
      "Page: " + safePageUrl(),
      "Events retained: " + events.length,
      "Last export: " + safeSerialize(lastExport),
      "Additional state:",
      redactDiagnosticText(safeSerialize(extra)),
      "",
      "Recent errors:",
      ...events.filter(event => event.level === "error").slice(-30).map(event =>
        "[" + event.at + "] " + event.type + " | " + event.details
      ),
      "",
      "Recent events:",
      ...events.slice(-80).map(event => "[" + event.at + "] " + event.type + " | " + event.details),
      "",
      "Privacy: local save contents, cookies, tokens and credentials are excluded."
    ].join("\n");
    const filename = "egp-diagnostic-report-" + sessionId + ".txt";
    downloadText(filename, report);
    lastExport = { type: "report", filename, at: Date.now() };
    record("diagnostics.report_exported", lastExport);
    return lastExport;
  }

  function getStatus() {
    return { sessionId, sessionStartedAt, started, retainedEventCount: events.length,
      retainedChars: totalChars, lastExport };
  }

  startSession();
  return { record, startSession, stopSession, exportLogs, exportGameSources, scanSourceFingerprint, exportReport, getStatus };
}
