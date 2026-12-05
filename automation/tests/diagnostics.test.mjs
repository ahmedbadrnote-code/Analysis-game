import test from "node:test";
import assert from "node:assert/strict";
import { createDiagnostics, redactDiagnosticText } from "../diagnostics.mjs";

test("diagnostic redaction removes common credential values and JWTs", () => {
  const input = 'Authorization: Bearer abc.def.ghi access_token="secret-value" api_key=topsecret eyJ123456789012345678901234567890.abcdefghijklmnopqrstuvwxyz123456.abcdefghijklmnopqrstuvwxyz123456';
  const output = redactDiagnosticText(input);
  assert.doesNotMatch(output, /abc\.def\.ghi|secret-value|topsecret|eyJ123456789012345678901234567890/);
  assert.match(output, /\[REDACTED\]/);
  assert.match(output, /\[REDACTED_JWT\]/);
});

test("diagnostics create bounded structured session events without exporting save data", () => {
  const listeners = new Map();
  const fakeWindow = {
    navigator: { userAgent: "test-agent", language: "ar", onLine: true },
    location: { href: "https://game.example/play?token=private" },
    addEventListener: (name, handler) => listeners.set(name, handler),
    removeEventListener: name => listeners.delete(name)
  };
  const fakeDocument = {
    location: { href: "https://game.example/play?token=private", origin: "https://game.example" }
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  diagnostics.record("test.event", { safe: true, token: "must-not-leak" });
  const status = diagnostics.getStatus();
  assert.equal(status.started, true);
  assert.ok(status.sessionId.startsWith("session-"));
  assert.equal(status.retainedEventCount, 2);
  assert.equal(listeners.has("error"), true);
  diagnostics.stopSession();
  assert.equal(diagnostics.getStatus().started, false);
  assert.equal(listeners.size, 0);
});

test("source fingerprint scan is same-origin and never claims an unverified baseline", async () => {
  const calls = [];
  const fakeWindow = {
    navigator: {}, location: { href: "https://game.example/play" },
    crypto: globalThis.crypto, setTimeout, clearTimeout,
    fetch: async url => {
      calls.push(url);
      return { ok: true, status: 200, url, text: async () => "const gameVersion = 1;" };
    },
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: "https://game.example/play", origin: "https://game.example" },
    scripts: [{ src: "https://game.example/assets/game.js?token=private#section" }],
    querySelectorAll: () => [{ href: "https://evil.example/style.css" }]
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const first = await diagnostics.scanSourceFingerprint();
  assert.equal(first.status, "baseline_unverified");
  assert.equal(first.compatibility, "needs_revalidation");
  assert.equal(first.baselineVerified, false);
  assert.equal(first.coverage, "complete_for_discoverable_same_origin_resources");
  assert.equal(calls.length, 1);
  assert.equal(calls[0], "https://game.example/assets/game.js");
  const second = await diagnostics.scanSourceFingerprint();
  assert.equal(second.status, "unchanged_since_previous_scan");
  assert.equal(second.changedSincePreviousScan, false);
  assert.equal(second.compatibility, "needs_revalidation");
  diagnostics.stopSession();
});

test("source fingerprint detects a changed bundle but does not accept it as compatible", async () => {
  let version = 1;
  const fakeWindow = {
    navigator: {}, location: { href: "https://game.example/play" },
    crypto: globalThis.crypto, setTimeout, clearTimeout,
    fetch: async url => ({ ok: true, status: 200, url, text: async () => "const gameVersion = " + version + ";" }),
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: "https://game.example/play", origin: "https://game.example" },
    scripts: [{ src: "https://game.example/assets/game.js" }],
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const first = await diagnostics.scanSourceFingerprint();
  version = 2;
  const second = await diagnostics.scanSourceFingerprint();
  assert.equal(second.status, "changed_during_session");
  assert.equal(second.changedSincePreviousScan, true);
  assert.equal(second.changeDetectedThisSession, true);
  assert.equal(second.compatibility, "needs_revalidation");
  assert.notEqual(first.fingerprint, second.fingerprint);
  const third = await diagnostics.scanSourceFingerprint();
  assert.equal(third.status, "changed_during_session");
  assert.equal(third.changedSincePreviousScan, false);
  assert.equal(third.changeDetectedThisSession, true);
  diagnostics.stopSession();
});
