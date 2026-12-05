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
