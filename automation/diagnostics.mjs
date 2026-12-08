/**
 * Read-only runtime diagnostics and source-export helpers.
 * Never exports localStorage, cookies, credentials, or authenticated request headers.
 */
const MAX_LOG_EVENTS = 3000;
const MAX_LOG_CHARS = 2_000_000;
const MAX_SOURCE_CHARS = 30_000_000;
const SOURCE_PART_CHARS = 1_400_000;
const MAX_SOURCE_FILES = 120;

import { inspectKnownSourceDrift, inspectKnownSourceStructure, inspectCurrentBuildHookLayout, extractSourceEconomicParameters, extractSourceAuctionCatalogue, extractSourceCompanyCapacity, extractViteDependencyPaths } from "./source-drift-inspector.mjs";
import { buildSourceRevalidationReport, buildSourceProbeImpactReport } from "./source-revalidation.mjs";
import { SOURCE_ADAPTER_MAP } from "./source-adapter-map.mjs";
import { buildIncomeCalibrationReport } from "./income-calibration.mjs";
import { CURRENT_GAME_SOURCE_BASELINE } from "./current-game-source-baseline.mjs";
import { DECEMBER_8_GAME_SOURCE_BASELINE } from "./december-8-game-source-baseline.mjs";

const TRUSTED_GAME_SOURCE_BASELINE = Object.freeze({
  origin: "https://egp-empire.pages.dev",
  capturedAt: "2026-12-04T08:19:03.563Z",
  evidence: "EGP_EMPIRE_VERIFIED_EXTRACTION.txt; Analysis 015; all 23 resources HTTP 200 and valid JavaScript",
  mainBundlePath: "/assets/index-BklVzDTD.js",
  resources: Object.freeze({
  "/assets/index-BklVzDTD.js": "87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4",
  "/assets/AdminAnalyticsModal-CkNpUyVJ.js": "dbefb8fca0c61dbe51988264baa3af442ae7d918dd5602471c08c41440e68d92",
  "/assets/jsx-runtime-d5rYQebX.js": "7d5c60690edff296686e6fe537eff4f2f9c3ecf40815dd4f6fba3e9338652417",
  "/assets/activity-DKE-QuVC.js": "272047fa05122a286fac1e4862dee549acebec28d8eaf16e7d9a496b03d08cf6",
  "/assets/award-C7K9Hdx3.js": "5689ac7052e1f01a3e7c1fb45972b9a1790ee654dd61a5fa6c7ed83ac74ad8e3",
  "/assets/ClanSideDrawer-bJbnqsGs.js": "cc52e937f6655b45d2a566076b9d7d6c7dc286b45f34a0ef0a255ce12797c549",
  "/assets/ClanEmblem-BuhiUnY-.js": "c0f7387e7dd8cae2201b2813d2fbe8a010eab719827736beba1ea5d2b0bd9a91",
  "/assets/ClansPanel-CBySRFNG.js": "59ed17a86e4bbdd1f567a078b206d2ca7c2947e9cc558281f1499f4d0b093f41",
  "/assets/circle-plus-DS-JiNzp.js": "9ca73c094fe482ebec6a3315b03b409f805b35b8ebf90888131ed8748081174e",
  "/assets/DailyRewardsModal-DkXP8jdX.js": "0b964939f392848448a05ac0b33ab4f8918b6da1b598c09dd4cacdf287f36705",
  "/assets/EmpireAuctionPanel-CES066ZY.js": "a8f57b21d788f19dd03953cfe0513aa62f5bdfd76a7d884744d939964ec9281e",
  "/assets/FinancialSummaryModal-BKksFdaa.js": "c32340f2eb5343e4c153e2e87c8cee1ffdf54f18d6e8d6033a782363863bbcf8",
  "/assets/GlobalChatDrawer-CrU9ijyt.js": "f9f3de6dde2b7701aedb680f4f7dc45f6ed708ee7dc4f1f838cebd34a007ded2",
  "/assets/PlayerCompaniesPanel-CHUmmaJG.js": "7773863c15e12e6d91f8350241e48dea9e511584ea5809ba15495a8963daa996",
  "/assets/PlayerProfileModal-Cz-qjecW.js": "597c42178b9378cbefe4d2040858de8b31af67e71f6a83c882df9759d16df3ab",
  "/assets/image-B5FD_qxz.js": "179cef415d778e2ff0c255799d66421ab98b50a730679720b8729db99fc9db57",
  "/assets/PrivateChatModal-DYZyJ9cG.js": "6f0e28f087f9bc87b9728ae7c62b9be6682285f00e79449662eebe85b837903c",
  "/assets/ReferralInviteModal-Dz9RHdfd.js": "7053eed55571b2a57606b464f463f412bca94db9a0052c0601a8cb7055f3da87",
  "/assets/SupportAndShareModals-Cmw-WaJz.js": "71e4bd5c83d24692b28abc7dc201b32e478166493abca2a625bede7e0694d169",
  "/assets/phone-call-CBzGZADj.js": "870cff3db1aca377bd6c39c295a5eea0cdbbfe5e2b4bbe988b009b97b7431594",
  "/assets/StagesAndTaxModal-CxPXVCK0.js": "d7e3f95ae3ac52cd9cf918e2ff2de088b892a8bbc0625d3ec411508ce4736a7a",
  "/assets/VaultOpeningModal-vkPR9OOL.js": "5d706544ed00c24d0b3edf513fb7ea326582abdf516fd96eeb080a80357cbef5",
  "/assets/VipStoreModal-C1R8W5vV.js": "3ced8ea22dacadfb524d159e9a82e32e7e98ca86b6276e07a2415c639d8c6682"
})
});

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
  const lastSourceResourceHashes = new Map();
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
    const targets = collectSourceTargets().sort((a, b) => {
      const am = /^\/assets\/index-[^/]+\.js$/.test(new URL(a.url).pathname) ? 0 : 1;
      const bm = /^\/assets\/index-[^/]+\.js$/.test(new URL(b.url).pathname) ? 0 : 1;
      return am - bm;
    });
    const targetUrls = new Set(targets.map(item => item.url));
    const dependencyPaths = new Set();
    const sections = [];
    const manifest = [];
    let total = 0;

    const inlineScripts = [...(documentRef.scripts || [])].filter(script => !script.src && script.textContent?.trim());
    for (let index = 0; index < inlineScripts.length; index++) {
      const source = inlineScripts[index].textContent;
      if (total + source.length > MAX_SOURCE_CHARS) break;
      sections.push("===== INLINE SCRIPT " + (index + 1) + " =====\n" + source);
      total += source.length;
      manifest.push({ kind: "inline-script", status: "included", chars: source.length });
    }

    for (let targetIndex = 0; targetIndex < targets.length && targetIndex < MAX_SOURCE_FILES; targetIndex++) {
      const target = targets[targetIndex];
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
        const source = raw;
        const sourceDigest = await sha256(raw);
        const sourcePath = target.url.slice(origin.length);
        if (target.kind === "script" && /^\/assets\/index-[^/]+\.js$/.test(sourcePath)) {
          for (const dependencyPath of extractViteDependencyPaths(raw)) {
            dependencyPaths.add(dependencyPath);
            const dependencyUrl = new URL(dependencyPath, origin).href;
            if (new URL(dependencyUrl).origin === origin && !targetUrls.has(dependencyUrl) &&
                targets.length < MAX_SOURCE_FILES) {
              targetUrls.add(dependencyUrl);
              targets.push({ url: dependencyUrl, kind: "script" });
            }
          }
        }
        const label = target.url.slice(origin.length);
        const section = "===== " + target.kind.toUpperCase() + " " + label + " =====\n" +
          "SOURCE SHA-256 (raw fetched bytes): " + sourceDigest + "\n" +
          "EXPORTED SOURCE SHA-256 (preserved raw text): " + sourceDigest + "\n" + source;
        if (total + section.length > MAX_SOURCE_CHARS) {
          manifest.push({ url: label, kind: target.kind, status: "skipped_size_limit", chars: source.length });
          continue;
        }
        sections.push(section);
        total += section.length;
        manifest.push({ url: label, kind: target.kind, status: "included", chars: source.length, sourceSha256: sourceDigest, redacted: false, rawSourcePreserved: true });
      } catch (error) {
        manifest.push({ url: target.url.slice(origin.length), kind: target.kind,
          status: "fetch_failed", reason: redactDiagnosticText(error?.message || error) });
      }
    }

    const expectedCount = targets.length + inlineScripts.length;
    const includedCount = manifest.filter(item => item.status === "included").length;
    const isComplete = manifest.length === expectedCount && includedCount === expectedCount;
    const missingResources = manifest.filter(item => item.status !== "included")
      .map(item => item.url || item.kind + ":" + item.status);
    const intro = [
      "EGP EMPIRE — ACCESSIBLE GAME SOURCE EXPORT",
      "Captured: " + new Date().toISOString(),
      "Page: " + safePageUrl(),
      "Same-origin resources only. Cross-origin resources and server-side code are not exported.",
      "No localStorage, cookies, credentials, authenticated headers or account save data are exported. Fetch uses credentials: omit.",
      "URL query strings and fragments are omitted. Source code is exported without text redaction so minified identifiers and formulas remain intact.",
      "Vite-declared same-origin lazy JavaScript chunks are added from the main bundle dependency map when safely resolvable.",
      "Some dynamically generated, protected, cross-origin or non-fetchable resources may still be missing.",
      "Vite dependency paths detected: " + dependencyPaths.size,
      "Resource coverage: " + includedCount + "/" + expectedCount,
      "Complete export: " + isComplete,
      "Missing resources: " + (missingResources.length ? missingResources.join(", ") : "none"),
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
    lastExport = { type: "source", at: Date.now(), files, resourceCount: expectedCount,
      includedCount, isComplete, missingResources, chars: total };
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
    const targets = collectSourceTargets().sort((a, b) => {
      const ap = new URL(a.url).pathname, bp = new URL(b.url).pathname;
      const am = /^\/assets\/index-[^/]+\.js$/.test(ap) ? 0 : 1;
      const bm = /^\/assets\/index-[^/]+\.js$/.test(bp) ? 0 : 1;
      return am - bm;
    });
    const targetUrls = new Set(targets.map(item => item.url));
    const viteDependencyPaths = new Set();
    const entries = [];
    const sourceTexts = new Map();
    const allInlineScripts = [...(documentRef.scripts || [])].filter(script => !script.src && script.textContent?.trim());
    const inlineScripts = allInlineScripts.filter(script => {
      const type = String(script.type || "").trim().toLowerCase();
      return !["application/ld+json", "application/json", "importmap"].includes(type);
    });
    const ignoredInlineDataScriptCount = allInlineScripts.length - inlineScripts.length;
    for (let index = 0; index < inlineScripts.length; index++) {
      const sourceText = inlineScripts[index].textContent;
      sourceTexts.set("inline-" + index, sourceText);
      const digest = await sha256(sourceText);
      entries.push({ kind: "inline-script", key: "inline-" + index, status: digest === "unavailable" ? "hash_unavailable" : "included", sha256: digest });
    }
    for (let targetIndex = 0; targetIndex < targets.length && targetIndex < MAX_SOURCE_FILES; targetIndex++) {
      const target = targets[targetIndex];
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
        const sourceText = await response.text();
        const sourcePath = target.url.slice(origin.length);
        sourceTexts.set(sourcePath, sourceText);
        const digest = await sha256(sourceText);
        entries.push({ kind: target.kind, key: sourcePath,
          status: digest === "unavailable" ? "hash_unavailable" : "included", sha256: digest });
        if (target.kind === "script" && sourcePath !== TRUSTED_GAME_SOURCE_BASELINE.mainBundlePath &&
            /^\/assets\/index-[^/]+\.js$/.test(sourcePath)) {
          for (const dependencyPath of extractViteDependencyPaths(sourceText)) {
            viteDependencyPaths.add(dependencyPath);
            const dependencyUrl = new URL(dependencyPath, origin).href;
            if (new URL(dependencyUrl).origin === origin && !targetUrls.has(dependencyUrl) &&
                targets.length < MAX_SOURCE_FILES) {
              targetUrls.add(dependencyUrl);
              targets.push({ url: dependencyUrl, kind: "script" });
            }
          }
        }
      } catch {
        entries.push({ kind: target.kind, key: target.url.slice(origin.length), status: "fetch_failed" });
      }
    }
    entries.sort((a, b) => (a.kind + "|" + a.key).localeCompare(b.kind + "|" + b.key));
    const expectedCount = inlineScripts.length + targets.length;
    const includedCount = entries.filter(item => item.status === "included").length;
    const dependencyEntries = [...viteDependencyPaths].map(path => ({
      path, status: entries.some(item => item.kind === "script" && item.key === path && item.status === "included")
        ? "downloaded" : "not_downloaded"
    }));
    const dependencyInventory = {
      detectedCount: viteDependencyPaths.size,
      downloadedCount: dependencyEntries.filter(item => item.status === "downloaded").length,
      missingPaths: dependencyEntries.filter(item => item.status !== "downloaded").map(item => item.path),
      paths: dependencyEntries
    };
    const complete = expectedCount > 0 && entries.length === expectedCount && includedCount === expectedCount;
    const fingerprint = includedCount > 0 && entries.every(item => item.status === "included")
      ? await sha256(JSON.stringify(entries))
      : null;
    const changedKeys = [];
    for (const item of entries) {
      if (item.status !== "included") continue;
      const key = item.kind + "|" + item.key;
      const previousHash = lastSourceResourceHashes.get(key);
      if (previousHash && previousHash !== item.sha256) changedKeys.push(item.key);
    }
    const changedSincePreviousScan = changedKeys.length > 0;
    if (changedSincePreviousScan) sourceFingerprintChanged = true;
    for (const item of entries) {
      if (item.status === "included") lastSourceResourceHashes.set(item.kind + "|" + item.key, item.sha256);
    }
    const scriptEntries = entries.filter(item => item.kind === "script");
    const isDecember8Build = scriptEntries.some(item => item.key === DECEMBER_8_GAME_SOURCE_BASELINE.mainBundlePath);
    const isCurrentBuild = isDecember8Build ||
      scriptEntries.some(item => item.key === CURRENT_GAME_SOURCE_BASELINE.mainBundlePath);
    const activeBaseline = isDecember8Build ? DECEMBER_8_GAME_SOURCE_BASELINE :
      isCurrentBuild ? CURRENT_GAME_SOURCE_BASELINE : TRUSTED_GAME_SOURCE_BASELINE;
    const resourceRevalidation = buildSourceRevalidationReport({
      baselineResources: activeBaseline.resources,
      observedResources: scriptEntries,
      adapters: SOURCE_ADAPTER_MAP,
      currentBuild: isCurrentBuild
    });
    const mainEntry = scriptEntries.find(item => item.key === activeBaseline.mainBundlePath);
    const unknownScripts = scriptEntries.filter(item => !activeBaseline.resources[item.key]);
    const mismatchedScripts = scriptEntries.filter(item =>
      activeBaseline.resources[item.key] && item.sha256 !== activeBaseline.resources[item.key]);
    const baselineOriginMatches = origin === activeBaseline.origin;
    const mainBundleMatches = Boolean(mainEntry && mainEntry.status === "included" &&
      mainEntry.sha256 === activeBaseline.resources[activeBaseline.mainBundlePath]);
    const missingBaselineResources = isCurrentBuild
      ? Object.keys(activeBaseline.resources).filter(path =>
          !scriptEntries.some(item => item.key === path && item.status === "included" &&
            item.sha256 === activeBaseline.resources[path]))
      : [];
    const allCurrentResourcesObserved = !isCurrentBuild || missingBaselineResources.length === 0;
    const baselineVerified = baselineOriginMatches && mainBundleMatches &&
      unknownScripts.length === 0 && mismatchedScripts.length === 0 &&
      allCurrentResourcesObserved &&
      !entries.some(item => item.kind === "inline-script") && !sourceFingerprintChanged;
    const mainCandidates = scriptEntries.filter(item => item.key === activeBaseline.mainBundlePath ||
      /^\/assets\/index-[^/]+\.js$/.test(item.key));
    const driftCandidate = mainCandidates.length === 1 ? mainCandidates[0] : null;
    const economicSourceEntry = isDecember8Build
      ? scriptEntries.find(item => item.key === activeBaseline.economicBundlePath)
      : driftCandidate;
    const economicSourceText = economicSourceEntry && sourceTexts.has(economicSourceEntry.key)
      ? sourceTexts.get(economicSourceEntry.key) : null;
    const formulaInspection = !baselineVerified && driftCandidate && sourceTexts.has(driftCandidate.key)
      ? inspectKnownSourceDrift(sourceTexts.get(driftCandidate.key), driftCandidate.key)
      : null;
    const formulaProbeImpacts = buildSourceProbeImpactReport(formulaInspection, SOURCE_ADAPTER_MAP);
    const structureInspection = !baselineVerified && driftCandidate && sourceTexts.has(driftCandidate.key)
      ? inspectKnownSourceStructure(sourceTexts.get(driftCandidate.key), driftCandidate.key)
      : null;
    const hookLayoutInspection = isCurrentBuild && economicSourceText
      ? inspectCurrentBuildHookLayout(economicSourceText, economicSourceEntry.key)
      : null;
    const hookIndexCompatible = baselineVerified && (!isCurrentBuild || hookLayoutInspection?.valid === true);
    const parsedEconomicParameters = economicSourceText
      ? extractSourceEconomicParameters(economicSourceText, economicSourceEntry.key)
      : { valid: false, sourcePath: null, missing: ["economic_bundle_source_unavailable"], parameters: null };
    const currentParameterSectionsValid = parsedEconomicParameters.partialValid === true &&
      parsedEconomicParameters.sectionsValid &&
      Object.values(parsedEconomicParameters.sectionsValid).length > 0 &&
      Object.values(parsedEconomicParameters.sectionsValid).every(valid => valid === true);
    const economicParameters = baselineVerified && isCurrentBuild && currentParameterSectionsValid
      ? { ...parsedEconomicParameters, valid: true, trustedByManifest: true,
          sourceTrust: "exact_current_game_source_manifest" }
      : parsedEconomicParameters;
    const auctionCatalogue = economicSourceText
      ? extractSourceAuctionCatalogue(economicSourceText, economicSourceEntry.key)
      : { valid: false, sourcePath: null, relics: [], missing: ["economic_bundle_source_unavailable"] };
    const companyPanelEntry = scriptEntries.find(item => /PlayerCompaniesPanel-[^/]+\.js$/.test(item.key));
    const parsedCompanyCapacity = economicSourceText
      ? extractSourceCompanyCapacity(economicSourceText, economicSourceEntry.key)
      : { valid: false, sourcePath: null, reason: "economic_bundle_source_unavailable",
          standard: null, tycoonVip: null, parserVersion: 1 };
    const companyPanelMatchesBaseline = isDecember8Build
      ? Boolean(economicSourceEntry?.status === "included" &&
          activeBaseline.resources[economicSourceEntry.key] === economicSourceEntry.sha256)
      : isCurrentBuild && companyPanelEntry?.status === "included" &&
          activeBaseline.resources[companyPanelEntry.key] === companyPanelEntry.sha256;
    let companyCapacity = parsedCompanyCapacity.valid === true &&
      companyPanelMatchesBaseline && baselineOriginMatches && !sourceFingerprintChanged
      ? { ...parsedCompanyCapacity, trustedByManifest: true,
          sourceTrust: "exact_current_company_panel_manifest" }
      : { ...parsedCompanyCapacity, trustedByManifest: false,
          reason: parsedCompanyCapacity.valid ? "company_panel_resource_not_trusted" : parsedCompanyCapacity.reason };
    const singleMainBundleDrift = mismatchedScripts.length === 1 &&
      mismatchedScripts[0].key === TRUSTED_GAME_SOURCE_BASELINE.mainBundlePath;
    const singleCompanyPanelDrift = mismatchedScripts.length === 1 &&
      mismatchedScripts[0].key === companyPanelEntry?.key &&
      /PlayerCompaniesPanel-[^/]+\.js$/.test(mismatchedScripts[0].key) &&
      parsedCompanyCapacity.valid === true;
    const dynamicRevalidationValid = !baselineVerified &&
      baselineOriginMatches && Boolean(mainEntry && mainEntry.status === "included") &&
      unknownScripts.length === 0 &&
      (singleMainBundleDrift || singleCompanyPanelDrift) &&
      !entries.some(item => item.kind === "inline-script") && !sourceFingerprintChanged &&
      structureInspection?.valid === true && economicParameters.valid === true && auctionCatalogue.valid === true;
    if (singleCompanyPanelDrift && dynamicRevalidationValid) {
      companyCapacity = { ...parsedCompanyCapacity, trustedByDynamicRevalidation: true,
        sourceTrust: "recognized_company_capacity_formula_after_single_lazy_panel_change" };
    }
    const semanticRevalidation = {
      valid: dynamicRevalidationValid,
      status: dynamicRevalidationValid ? "numeric_parameters_revalidated" :
        structureInspection?.status || "not_eligible_for_dynamic_revalidation",
      structureInspection,
      formulaInspection,
      economicParametersValid: economicParameters.valid,
      auctionCatalogueValid: auctionCatalogue.valid,
      note: "A changed main bundle is accepted only after a fresh page session, exact origin match, unchanged known resource set, recognized formula structure, and complete parameter extraction. Hook-index-dependent adapters remain pinned to the exact baseline."
    };
    const effectiveCompatibility = baselineVerified ? "verified" :
      dynamicRevalidationValid ? "verified_dynamic" : "needs_revalidation";
    const sourceDrift = !baselineVerified ? {
      status: formulaInspection?.status || "resource_change_requires_reanalysis",
      compatibility: effectiveCompatibility,
      formulaInspection, formulaProbeImpacts, structureInspection, semanticRevalidation,
      extractedEconomicParameters: economicParameters,
      extractedAuctionCatalogue: auctionCatalogue,
      extractedCompanyCapacity: companyCapacity,
      unclassifiedResources: [
        ...unknownScripts.map(item => ({ path: item.key, reason: "unknown_script_not_in_baseline" })),
        ...mismatchedScripts.map(item => ({ path: item.key, reason: "script_hash_mismatch" })),
        ...changedKeys.map(key => ({ path: key, reason: "resource_changed_during_session" }))
      ]
    } : null;
    const status = !fingerprint ? "incomplete" : sourceFingerprintChanged ? "changed_during_session" :
      baselineVerified ? "baseline_verified" : "baseline_unverified";
    const snapshot = {
      available: Boolean(fingerprint),
      status: baselineVerified ? status : dynamicRevalidationValid ? "dynamic_parameters_verified" : status,
      compatibility: effectiveCompatibility,
      baselineVerified, hookIndexCompatible, hookLayoutInspection,
      semanticRevalidation, companyCapacity,
      baselineVersion: activeBaseline.version || "2026-12-04-main-and-22-lazy-chunks",
      baselineEvidence: activeBaseline.evidence,
      mainBundleMatches, baselineOriginMatches,
      verifiedScriptPaths: scriptEntries.filter(item => item.status === "included" &&
        activeBaseline.resources[item.key] === item.sha256).map(item => item.key),
      presentScriptPaths: scriptEntries.filter(item => item.status === "included").map(item => item.key),
      unknownScriptPaths: unknownScripts.map(item => item.key),
      mismatchedScriptPaths: mismatchedScripts.map(item => item.key),
      unknownScriptCount: unknownScripts.length, mismatchedScriptCount: mismatchedScripts.length,
      missingBaselineResources,
      ignoredInlineDataScriptCount,
      sourceBaselineProfile: isDecember8Build ? "2026-12-08-current-build" :
        isCurrentBuild ? "2026-12-07-current-build" : "legacy-pinned-build",
      sourceDrift, resourceRevalidation, formulaProbeImpacts, economicParameters, auctionCatalogue,
      dependencyInventory,
      fingerprint, changedSincePreviousScan,
      changeDetectedThisSession: sourceFingerprintChanged, changedResourceKeys: changedKeys,
      coverage: complete ? "complete_for_discoverable_same_origin_resources" : "partial",
      resourceCount: expectedCount, includedCount, failedCount: entries.length - includedCount,
      capturedAtMs,
      limitation: "Compatibility is verified only when the exact selected main bundle and its reviewed same-origin script manifest match. JSON-LD/import-map data scripts are excluded from executable-script checks; undiscoverable or cross-origin resources remain outside coverage."
    };
    record("source_guard.scan", {
      status: snapshot.status, coverage: snapshot.coverage, resourceCount: expectedCount,
      includedCount, failedCount: snapshot.failedCount, fingerprintAvailable: Boolean(fingerprint),
      changedSincePreviousScan, baselineVerified, mainBundleMatches,
      missingBaselineResourceCount: missingBaselineResources.length,
      ignoredInlineDataScriptCount,
      sourceDriftStatus: sourceDrift?.status || null,
      changedProbeCount: sourceDrift?.formulaInspection?.changedRegions?.length ?? null,
      economicParametersValid: economicParameters.valid, economicParameterMissingCount: economicParameters.missing?.length ?? null,
      auctionCatalogueValid: auctionCatalogue.valid, auctionRelicCount: auctionCatalogue.relicCount ?? 0,
      unknownScriptCount: unknownScripts.length, mismatchedScriptCount: mismatchedScripts.length,
      resourceRevalidationStatus: resourceRevalidation.status,
      resourceRevalidationCounts: resourceRevalidation.counts,
      viteDependencyCount: dependencyInventory.detectedCount,
      viteDependencyDownloaded: dependencyInventory.downloadedCount,
      changedFormulaProbeCount: formulaProbeImpacts.changedProbeIds.length,
      adaptersWithChangedFormulaProbes: formulaProbeImpacts.adapterImpacts
        .filter(item => item.status === "changed_probe_requires_revalidation").map(item => item.id),
      adaptersWithoutFormulaProbeCoverage: formulaProbeImpacts.adaptersWithoutProbeCoverage,
      adaptersNeedingRevalidation: resourceRevalidation.adapterImpacts.filter(item =>
        item.status === "required_resource_needs_revalidation" || item.status === "related_ui_evidence_changed"
      ).map(item => item.id),
      sourceDriftStatus: sourceDrift?.status || "not_needed_or_unavailable",
      changedProbeCount: sourceDrift?.changedRegions?.length ?? null
    }, changedSincePreviousScan || !baselineVerified ? "warn" : "info");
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

  function exportIncomeCalibration(snapshot, visiblePageText = "") {
    const calibration = buildIncomeCalibrationReport(snapshot, visiblePageText);
    const content = [
      "EGP EMPIRE AUTOMATION — INCOME CALIBRATION",
      "Generated: " + new Date().toISOString(),
      "",
      JSON.stringify(calibration, null, 2),
      "",
      "Use: compare saved passive income, reconstructed model components and matching visible game labels.",
      "This report is advisory evidence only; it does not prove server persistence or authorize actions."
    ].join("\n");
    const filename = "egp-income-calibration-" + sessionId + ".txt";
    downloadText(filename, redactDiagnosticText(content));
    lastExport = { type: "income_calibration", filename, at: Date.now() };
    record("diagnostics.income_calibration_exported", {
      filename, baseValid: calibration.basePassive.valid,
      effectiveValid: calibration.effectiveIncome.valid,
      visibleIncomeLineCount: calibration.visibleIncomeLines.length,
      sourceCompatibility: calibration.sourceCompatibility
    });
    return lastExport;
  }

  function getStatus() {
    return { sessionId, sessionStartedAt, started, retainedEventCount: events.length,
      retainedChars: totalChars, lastExport };
  }

  startSession();
  return { record, startSession, stopSession, exportLogs, exportGameSources, scanSourceFingerprint, exportReport, exportIncomeCalibration, getStatus };
}
