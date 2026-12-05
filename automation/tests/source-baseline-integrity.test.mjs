import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const expectedMainBundleSha256 = "87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4";
const expectedMainBundlePath = "/assets/index-BklVzDTD.js";

test("pinned game bundle bytes match the independently recorded SHA-256 baseline", async () => {
  const bundle = await readFile(new URL("../../index-BklVzDTD.js", import.meta.url));
  const actual = createHash("sha256").update(bundle).digest("hex");
  assert.equal(actual, expectedMainBundleSha256,
    "The checked-in source bundle does not match the trusted extraction hash; do not accept this baseline.");
});

test("trusted extraction manifest and runtime guard refer to the same source identity", async () => {
  const extraction = await readFile(new URL("../../EGP_EMPIRE_VERIFIED_EXTRACTION.txt", import.meta.url), "utf8");
  const diagnostics = await readFile(new URL("../diagnostics.mjs", import.meta.url), "utf8");
  assert.match(extraction, /Date: 2026-12-04T08:19:03\.563Z/);
  assert.ok(extraction.includes("Main URL: https://egp-empire.pages.dev" + expectedMainBundlePath));
  assert.ok(extraction.includes("SHA256: " + expectedMainBundleSha256));
  assert.ok(diagnostics.includes('origin: "https://egp-empire.pages.dev"'));
  assert.ok(diagnostics.includes('mainBundlePath: "' + expectedMainBundlePath + '"'));
  assert.ok(diagnostics.includes('"' + expectedMainBundlePath + '": "' + expectedMainBundleSha256 + '"'));
});

test("all 23 pinned runtime resource hashes match the verified extraction manifest", async () => {
  const extraction = await readFile(new URL("../../EGP_EMPIRE_VERIFIED_EXTRACTION.txt", import.meta.url), "utf8");
  const diagnostics = await readFile(new URL("../diagnostics.mjs", import.meta.url), "utf8");
  const manifest = [...extraction.matchAll(/^FILE: (.+)\\nURL: https:\\/\\/egp-empire\\.pages\\.dev(.+)\\nHTTP: (\\d+)\\nVALID_JS: (true|false)\\nCONTENT_TYPE: (.+)\\nSIZE: (\\d+)\\nSHA256: ([a-f0-9]{64})/gm)];
  const resourcesBlock = diagnostics.match(/resources: Object\\.freeze\\(\\{([\\s\\S]*?)\\}\\)\\n\\}\\);/);
  assert.ok(resourcesBlock, "The runtime guard must retain its pinned resource map.");
  const pinned = [...resourcesBlock[1].matchAll(/"([^"]+)": "([a-f0-9]{64})"/g)];
  assert.equal(manifest.length, 23, "The extraction evidence must contain the main bundle and 22 lazy chunks.");
  assert.equal(pinned.length, 23, "The runtime baseline must pin all 23 extracted resources.");
  for (const entry of manifest) {
    const [, , path, http, valid, , , hash] = entry;
    assert.equal(http, "200");
    assert.equal(valid, "true");
    assert.ok(pinned.some(([, pinnedPath, pinnedHash]) => pinnedPath === path && pinnedHash === hash),
      "Runtime baseline mismatch for " + path);
  }
});

test("source exports retain raw-source hashes while reporting redacted-text hashes separately", async () => {
  const diagnostics = await readFile(new URL("../diagnostics.mjs", import.meta.url), "utf8");
  assert.match(diagnostics, /SOURCE SHA-256 \\(raw fetched bytes\\)/);
  assert.match(diagnostics, /EXPORTED TEXT SHA-256 \\(after redaction\\)/);
  assert.match(diagnostics, /sourceSha256: sourceDigest, exportedTextSha256: exportedDigest, redacted: source !== raw/);
});

test("diagnostic export does not serialize the complete observer status or game snapshot", async () => {
  const observer = await readFile(new URL("../src/observer.mjs", import.meta.url), "utf8");
  assert.doesNotMatch(observer, /exportReport\\(\\{ observer: status\\(\\)/);
  assert.match(observer, /sourceAdapterCompatibility: snapshot\\?\\.sourceAdapterCompatibility/);
  assert.match(observer, /sourceGuard: sourceGuard \\?/);
});
