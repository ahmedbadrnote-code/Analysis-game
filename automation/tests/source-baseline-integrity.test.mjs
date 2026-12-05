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
