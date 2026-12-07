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
  assert.ok(extraction.includes("Date: 2026-12-04T08:19:03.563Z"));
  assert.ok(extraction.includes("Main URL: https://egp-empire.pages.dev" + expectedMainBundlePath));
  assert.ok(extraction.includes("SHA256: " + expectedMainBundleSha256));
  assert.ok(diagnostics.includes('origin: "https://egp-empire.pages.dev"'));
  assert.ok(diagnostics.includes('mainBundlePath: "' + expectedMainBundlePath + '"'));
  assert.ok(diagnostics.includes('"' + expectedMainBundlePath + '": "' + expectedMainBundleSha256 + '"'));
});

test("all 23 pinned runtime resource hashes match the verified extraction manifest", async () => {
  const extraction = await readFile(new URL("../../EGP_EMPIRE_VERIFIED_EXTRACTION.txt", import.meta.url), "utf8");
  const diagnostics = await readFile(new URL("../diagnostics.mjs", import.meta.url), "utf8");
  const manifest = extraction.split("\n================================================================================").map(block => {
    const lines = block.split("\n");
    const value = prefix => lines.find(line => line.startsWith(prefix))?.slice(prefix.length) ?? null;
    const url = value("URL: ");
    return {
      path: url?.replace("https://egp-empire.pages.dev", "") ?? null,
      http: value("HTTP: "),
      valid: value("VALID_JS: "),
      hash: value("SHA256: ")
    };
  }).filter(item => item.path);
  const start = diagnostics.indexOf("resources: Object.freeze({");
  const end = diagnostics.indexOf("\n})\n});", start);
  assert.ok(start >= 0 && end > start, "The runtime guard must retain its pinned resource map.");
  const resourcesText = diagnostics.slice(start, end);
  const pinned = [...resourcesText.matchAll(/"([^"]+)": "([a-f0-9]{64})"/g)];
  assert.equal(manifest.length, 23, "The extraction evidence must contain the main bundle and 22 lazy chunks.");
  assert.equal(pinned.length, 23, "The runtime baseline must pin all 23 extracted resources.");
  for (const entry of manifest) {
    assert.equal(entry.http, "200");
    assert.equal(entry.valid, "true");
    assert.ok(pinned.some(([, path, hash]) => path === entry.path && hash === entry.hash),
      "Runtime baseline mismatch for " + entry.path);
  }
});

test("source exports preserve raw source and retain its SHA-256 integrity hash", async () => {
  const diagnostics = await readFile(new URL("../diagnostics.mjs", import.meta.url), "utf8");
  assert.ok(diagnostics.includes("SOURCE SHA-256 (raw fetched bytes): "));
  assert.ok(diagnostics.includes("const source = raw;"));
  assert.ok(diagnostics.includes("sourceSha256: sourceDigest, redacted: false, rawSourcePreserved: true"));
  assert.ok(diagnostics.includes("Source code is exported without text redaction"));
});

test("diagnostic export does not serialize the complete observer status or game snapshot", async () => {
  const observer = await readFile(new URL("../src/observer.mjs", import.meta.url), "utf8");
  assert.ok(!observer.includes("exportReport({ observer: status()"));
  assert.ok(observer.includes("sourceAdapterCompatibility: snapshot?.sourceAdapterCompatibility"));
  assert.ok(observer.includes("sourceGuard: sourceGuard ?"));
});

test("December 7 current-game manifest pins the complete executable script set", async () => {
  const baseline = await readFile(new URL("../current-game-source-baseline.mjs", import.meta.url), "utf8");
  assert.ok(baseline.includes('version: "2026-12-07-index-inCxKwRe"'));
  assert.ok(baseline.includes('mainBundlePath: "/assets/index-inCxKwRe.js"'));
  assert.ok(baseline.includes('"exportCoverage"') === false);
  assert.ok(baseline.includes('"/assets/index-inCxKwRe.js": "4ece4b2127aab8bc37d8a1d4486122d65355080ad1240ab52deb3824c3bf8c6c"'));
  assert.ok(baseline.includes('"/assets/PlayerCompaniesPanel-BlEEsreY.js": "03fcf54660d4d3bc7b03bd489b08341c4d1ccc87dbc27e56d4296bf8fe4c5220"'));
  const resourceEntries = [...baseline.matchAll(/"\\/assets\\/[^"]+\\.js": "[a-f0-9]{64}"/g)];
  assert.equal(resourceEntries.length, 24);
});
