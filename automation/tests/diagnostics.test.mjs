import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createDiagnostics, redactDiagnosticText } from "../diagnostics.mjs";
import { buildSourceAdapterCompatibility, SOURCE_ADAPTER_MAP } from "../source-adapter-map.mjs";
import { CURRENT_GAME_SOURCE_BASELINE } from "../current-game-source-baseline.mjs";
import { DECEMBER_8_GAME_SOURCE_BASELINE } from "../december-8-game-source-baseline.mjs";
import { buildSourceRevalidationReport } from "../source-revalidation.mjs";
import { extractViteDependencyPaths } from "../source-drift-inspector.mjs";

test("diagnostic redaction removes common credential values and JWTs", () => {
  const input = 'Authorization: Bearer abc.def.ghi access_token="secret-value" api_key=topsecret eyJ123456789012345678901234567890.abcdefghijklmnopqrstuvwxyz123456.abcdefghijklmnopqrstuvwxyz123456';
  const output = redactDiagnosticText(input);
  assert.doesNotMatch(output, /abc\.def\.ghi|secret-value|topsecret|eyJ123456789012345678901234567890/);
  assert.match(output, /\[REDACTED\]/);
  assert.match(output, /\[REDACTED_JWT\]/);
});

test("game source export preserves raw minified source instead of applying diagnostic redaction", async () => {
  const originalCreate = URL.createObjectURL;
  const originalRevoke = URL.revokeObjectURL;
  const blobs = [];
  URL.createObjectURL = blob => { blobs.push(blob); return "blob:source-export-test"; };
  URL.revokeObjectURL = () => {};
  try {
    const rawSource = 'const token = "public-static-source-value"; const formula = a*b;';
    const fakeWindow = {
      navigator: {}, location: { href: "https://game.example/play" },
      crypto: globalThis.crypto, setTimeout: () => 1, clearTimeout: () => {},
      fetch: async url => ({ ok: true, status: 200, url, text: async () => rawSource }),
      performance: { getEntriesByType: () => [] },
      addEventListener() {}, removeEventListener() {}
    };
    const fakeDocument = {
      location: { href: "https://game.example/play", origin: "https://game.example" },
      scripts: [{ src: "https://game.example/assets/index-test.js" }],
      querySelectorAll: () => [],
      createElement: () => ({ style: {}, click() {}, remove() {} }),
      body: { appendChild() {} }
    };
    const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
    const result = await diagnostics.exportGameSources();
    const exported = await blobs[0].text();
    assert.match(exported, /const token = "public-static-source-value"/);
    assert.match(exported, /SOURCE SHA-256 \(raw fetched bytes\)/);
    assert.match(exported, /"redacted":false/);
    assert.equal(result.includedCount, 1);
    assert.equal(result.isComplete, true);
    diagnostics.stopSession();
  } finally {
    URL.createObjectURL = originalCreate;
    URL.revokeObjectURL = originalRevoke;
  }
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
  assert.equal(second.status, "baseline_unverified");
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

test("trusted extracted main bundle baseline verifies and parses all source catalogues", async () => {
  const sourceBundle = await readFile(new URL("../../index-BklVzDTD.js", import.meta.url), "utf8");
  const mainHash = "87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4";
  const crypto = { subtle: { digest: async () => Uint8Array.from(mainHash.match(/../g).map(x => parseInt(x, 16))).buffer } };
  const fakeWindow = {
    navigator: {}, location: { href: "https://egp-empire.pages.dev/" },
    crypto, setTimeout, clearTimeout,
    fetch: async url => ({ ok: true, status: 200, url, text: async () => sourceBundle }),
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: "https://egp-empire.pages.dev/", origin: "https://egp-empire.pages.dev" },
    scripts: [{ src: "https://egp-empire.pages.dev/assets/index-BklVzDTD.js" }],
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const snapshot = await diagnostics.scanSourceFingerprint();
  assert.equal(snapshot.mainBundleMatches, true);
  assert.equal(snapshot.baselineOriginMatches, true);
  assert.equal(snapshot.baselineVerified, true);
  assert.equal(snapshot.compatibility, "verified");
  assert.equal(snapshot.baselineVersion, "2026-12-04-main-and-22-lazy-chunks");
  assert.equal(snapshot.economicParameters.valid, true);
  assert.equal(snapshot.auctionCatalogue.valid, true);
  diagnostics.stopSession();
});

test("unknown or changed script resources block trusted source compatibility", async () => {
  const knownHash = "87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4";
  const otherHash = "00".repeat(32);
  let unknown = false;
  const fakeWindow = {
    navigator: {}, location: { href: "https://egp-empire.pages.dev/" },
    crypto: { subtle: { digest: async (_algorithm, bytes) => {
      const text = new TextDecoder().decode(bytes);
      const hex = text.includes("unknown") || text.includes("changed") ? otherHash : knownHash;
      return Uint8Array.from(hex.match(/../g).map(x => parseInt(x, 16))).buffer;
    } } }, setTimeout, clearTimeout,
    fetch: async url => ({ ok: true, status: 200, url, text: async () => url.includes("unknown.js") ? "unknown script" : "known bundle" }),
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: "https://egp-empire.pages.dev/", origin: "https://egp-empire.pages.dev" },
    scripts: [
      { src: "https://egp-empire.pages.dev/assets/index-BklVzDTD.js" },
      { src: "https://egp-empire.pages.dev/assets/unknown.js" }
    ],
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const snapshot = await diagnostics.scanSourceFingerprint();
  assert.equal(snapshot.baselineVerified, false);
  assert.equal(snapshot.compatibility, "needs_revalidation");
  assert.equal(snapshot.unknownScriptCount, 1);
  diagnostics.stopSession();
});

test("newly discovered known lazy chunks do not look like a source change", async () => {
  const hashes = {
    "known extracted bundle": "87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4",
    "known lazy chunk": "dbefb8fca0c61dbe51988264baa3af442ae7d918dd5602471c08c41440e68d92",
    "known auction chunk": "a8f57b21d788f19dd03953cfe0513aa62f5bdfd76a7d884744d939964ec9281e"
  };
  const fakeWindow = {
    navigator: {}, location: { href: "https://egp-empire.pages.dev/" },
    crypto: { subtle: { digest: async (_algorithm, bytes) => {
      const body = new TextDecoder().decode(bytes);
      const hex = hashes[body] || "00".repeat(32);
      return Uint8Array.from(hex.match(/../g).map(x => parseInt(x, 16))).buffer;
    } } }, setTimeout, clearTimeout,
    fetch: async url => ({ ok: true, status: 200, url,
      text: async () => url.includes("EmpireAuctionPanel") ? "known auction chunk" :
        url.endsWith("index-BklVzDTD.js") ? "known extracted bundle" : "known lazy chunk" }),
    addEventListener() {}, removeEventListener() {}
  };
  const scripts = [{ src: "https://egp-empire.pages.dev/assets/index-BklVzDTD.js" }];
  const fakeDocument = {
    location: { href: "https://egp-empire.pages.dev/", origin: "https://egp-empire.pages.dev" },
    scripts, querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const first = await diagnostics.scanSourceFingerprint();
  assert.equal(first.baselineVerified, true);
  scripts.push({ src: "https://egp-empire.pages.dev/assets/AdminAnalyticsModal-CkNpUyVJ.js" });
  const second = await diagnostics.scanSourceFingerprint();
  assert.equal(second.baselineVerified, true);
  assert.equal(second.changedSincePreviousScan, false);
  assert.equal(second.changeDetectedThisSession, false);
  assert.deepEqual(second.changedResourceKeys, []);
  diagnostics.stopSession();
});

test("source adapter registry requires every declared resource and a verified unchanged baseline", async () => {
  const { buildSourceAdapterCompatibility, SOURCE_ADAPTER_MAP } = await import("../source-adapter-map.mjs");
  const main = "/assets/index-BklVzDTD.js";
  const auction = "/assets/EmpireAuctionPanel-CES066ZY.js";
  const verified = buildSourceAdapterCompatibility({
    compatibility: "verified", baselineVerified: true, changeDetectedThisSession: false,
    economicParameters: { valid: true }, auctionCatalogue: { valid: true },
    verifiedScriptPaths: [main, auction]
  });
  assert.equal(verified.status, "verified");
  assert.equal(verified.verifiedCount, SOURCE_ADAPTER_MAP.length);
  const changed = buildSourceAdapterCompatibility({
    compatibility: "needs_revalidation", baselineVerified: false, changeDetectedThisSession: true,
    economicParameters: { valid: false }, verifiedScriptPaths: [main]
  });
  assert.equal(changed.verifiedCount, 0);
  assert.equal(changed.status, "needs_revalidation");
  const missing = buildSourceAdapterCompatibility({
    compatibility: "verified", baselineVerified: true, changeDetectedThisSession: false,
    economicParameters: { valid: true }, verifiedScriptPaths: []
  });
  assert.equal(missing.verifiedCount, 0);
  assert.ok(missing.adapters.every(adapter => adapter.missingResources.includes(main)));
  const missingAuction = buildSourceAdapterCompatibility({
    compatibility: "verified", baselineVerified: true, changeDetectedThisSession: false,
    economicParameters: { valid: true }, auctionCatalogue: { valid: false },
    verifiedScriptPaths: [main, auction]
  });
  assert.equal(missingAuction.adapters.find(adapter => adapter.id === "auction_relic_catalogue").status,
    "needs_revalidation");
  assert.equal(missingAuction.verifiedCount, SOURCE_ADAPTER_MAP.length - 1);
  const dynamic = buildSourceAdapterCompatibility({
    compatibility: "verified_dynamic", baselineVerified: false,
    semanticRevalidation: { valid: true }, economicParameters: { valid: true },
    auctionCatalogue: { valid: true }, presentScriptPaths: [main]
  });
  assert.equal(dynamic.dynamicVerifiedCount, 7);
  assert.equal(dynamic.adapters.find(adapter => adapter.id === "global_income_factor").status, "verified_dynamic");
  assert.equal(dynamic.adapters.find(adapter => adapter.id === "effective_passive_income").status, "needs_revalidation");
  assert.equal(dynamic.adapters.find(adapter => adapter.id === "external_income_runtime").status, "needs_revalidation");
});

test("runtime source guard attaches focused formula drift when the pinned main bundle changes", async () => {
  const fakeWindow = {
    navigator: {}, location: { href: "https://egp-empire.pages.dev/" },
    crypto: { subtle: { digest: async () => new Uint8Array(32).buffer } },
    setTimeout, clearTimeout,
    fetch: async url => ({
      ok: true, status: 200, url,
      text: async () => "Tt=(0,R.useMemo)(()=> Math.min(20,Math.max(0,T.clanIncomePct))/100 Math.min(1.9,r*i*a*o); activeFlashEvent:_"
    }),
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: "https://egp-empire.pages.dev/", origin: "https://egp-empire.pages.dev" },
    scripts: [{ src: "https://egp-empire.pages.dev/assets/index-BklVzDTD.js" }],
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const snapshot = await diagnostics.scanSourceFingerprint();
  assert.equal(snapshot.baselineVerified, false);
  assert.equal(snapshot.compatibility, "needs_revalidation");
  assert.equal(snapshot.sourceDrift.status, "formula_or_state_drift_detected");
  assert.ok(snapshot.sourceDrift.formulaInspection.changedRegions.some(region =>
    region.id === "global_income_multiplier"));
  diagnostics.stopSession();
});

test("source guard parses auction relics from the main bundle without forcing the lazy UI chunk", async () => {
  const sourceBundle = await readFile(new URL("../../index-BklVzDTD.js", import.meta.url), "utf8");
  const mainHash = "87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4";
  const calls = [];
  const fakeWindow = {
    navigator: {}, location: { href: "https://egp-empire.pages.dev/" },
    crypto: { subtle: { digest: async () => Uint8Array.from(mainHash.match(/../g).map(x => parseInt(x, 16))).buffer } },
    setTimeout, clearTimeout,
    fetch: async url => {
      calls.push(url);
      return { ok: true, status: 200, url, text: async () => sourceBundle };
    },
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: "https://egp-empire.pages.dev/", origin: "https://egp-empire.pages.dev" },
    scripts: [{ src: "https://egp-empire.pages.dev/assets/index-BklVzDTD.js" }],
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const snapshot = await diagnostics.scanSourceFingerprint();
  assert.deepEqual(calls, ["https://egp-empire.pages.dev/assets/index-BklVzDTD.js"]);
  assert.equal(snapshot.baselineVerified, true);
  assert.equal(snapshot.auctionCatalogue.valid, true);
  assert.equal(snapshot.auctionCatalogue.relicCount, 10);
  diagnostics.stopSession();
});

test("fresh main-bundle numeric changes are revalidated dynamically while hook-index adapters stay pinned", async () => {
  const sourceBundle = await readFile(new URL("../../index-BklVzDTD.js", import.meta.url), "utf8");
  const changedBundle = sourceBundle.replace("Math.min(1.85,r*i*a*o)", "Math.min(1.9,r*i*a*o)");
  assert.notEqual(changedBundle, sourceBundle);
  const fakeWindow = {
    navigator: {}, location: { href: "https://egp-empire.pages.dev/" },
    crypto: { subtle: { digest: async () => new Uint8Array(32).fill(171).buffer } },
    setTimeout, clearTimeout,
    fetch: async url => ({ ok: true, status: 200, url, text: async () => changedBundle }),
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: "https://egp-empire.pages.dev/", origin: "https://egp-empire.pages.dev" },
    scripts: [{ src: "https://egp-empire.pages.dev/assets/index-BklVzDTD.js" }],
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const snapshot = await diagnostics.scanSourceFingerprint();
  assert.equal(snapshot.baselineVerified, false);
  assert.equal(snapshot.compatibility, "verified_dynamic");
  assert.equal(snapshot.semanticRevalidation.valid, true);
  assert.equal(snapshot.economicParameters.parameters.globalIncome.temporaryBoostCap, 1.9);
  assert.equal(snapshot.hookIndexCompatible, false);
  const adapters = buildSourceAdapterCompatibility(snapshot);
  assert.equal(adapters.status, "needs_revalidation");
  assert.equal(adapters.dynamicVerifiedCount, 7);
  assert.equal(adapters.adapters.find(adapter => adapter.id === "effective_passive_income").status,
    "needs_revalidation");
  assert.equal(adapters.adapters.find(adapter => adapter.id === "auction_relic_catalogue").status,
    "verified_dynamic");
  diagnostics.stopSession();
});


test("source scan fetches same-origin lazy chunks declared by the Vite dependency map", async () => {
  const fetched = [];
  const mainPath = "https://egp-empire.pages.dev/assets/index-current.js";
  const mainSource = [
    'const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PlayerCompaniesPanel-current.js","assets/FinancialSummaryModal-current.js"])))=>i.map(i=>d[i]);',
    'import{a as e}from"./jsx-runtime-current.js";',
    "wt=(0,z.useMemo)(()=>{let e=1+(tt.cashbackRate+(Ge?.3:0)+(We?.15:0)+(mt?.2:0)+Math.min(20,Math.max(0,T.clanIncomePct))/100),t=lt?1.18:1,n=ut?1.28:1,r=dt?1.18:1,i=ft?1.24:1,a=Math.min(1.65,t*n*r*i),o=ot?.55:1;return e*a*o}",
    "Mt=(0,z.useMemo)(()=>{let e=0;Pt.forEach(n=>{n.category===`project`&&n.incomePerSec&&(e+=(t.projectsOwned[n.id]??0)*n.incomePerSec)});let n=1+(t.projectsOwned.special_passive_synergy??0)*.05,r=0;Object.values(t.companyStocks).forEach(e=>{e.ownedShares>0&&(r+=e.ownedShares*e.dividendPerSharePerSec)});let i=pp(r);return e*n+i+Math.max(0,T.companyDividendPerSec)}"
  ].join(";");
  const fakeWindow = {
    navigator: {}, location: { href: "https://egp-empire.pages.dev/" },
    crypto: { subtle: { digest: async () => new Uint8Array(32).buffer } },
    setTimeout, clearTimeout,
    fetch: async url => {
      fetched.push(url);
      return { ok: true, status: 200, url, text: async () =>
        url === mainPath ? mainSource : "export const lazyChunk = true;" };
    },
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: "https://egp-empire.pages.dev/", origin: "https://egp-empire.pages.dev" },
    scripts: [{ src: mainPath }],
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const snapshot = await diagnostics.scanSourceFingerprint();
  assert.equal(fetched.length, 4);
  assert.ok(fetched.includes("https://egp-empire.pages.dev/assets/PlayerCompaniesPanel-current.js"));
  assert.ok(fetched.includes("https://egp-empire.pages.dev/assets/FinancialSummaryModal-current.js"));
  assert.ok(fetched.includes("https://egp-empire.pages.dev/assets/jsx-runtime-current.js"));
  assert.equal(snapshot.dependencyInventory.detectedCount, 3);
  assert.equal(snapshot.dependencyInventory.downloadedCount, 3);
  assert.deepEqual(snapshot.dependencyInventory.missingPaths, []);
  assert.equal(snapshot.coverage, "complete_for_discoverable_same_origin_resources");
  assert.equal(snapshot.compatibility, "needs_revalidation");
  assert.equal(snapshot.economicParameters.valid, false);
  diagnostics.stopSession();
});


test("December 7 current source manifest matches the captured Vite dependency map", async () => {
  const source = await readFile(new URL("./fixtures/current-build-2026-12-07-main-fragments.txt", import.meta.url), "utf8");
  const dependencies = extractViteDependencyPaths(source);
  const manifestDependencies = Object.keys(CURRENT_GAME_SOURCE_BASELINE.resources)
    .filter(path => path !== CURRENT_GAME_SOURCE_BASELINE.mainBundlePath &&
      path !== "/assets/workbox-window.prod.es5-Bd17z0YL.js").sort();
  assert.equal(Object.keys(CURRENT_GAME_SOURCE_BASELINE.resources).length, 24);
  assert.equal(dependencies.length, 22);
  assert.deepEqual(dependencies, manifestDependencies);
});

test("exact current source manifest verifies all 24 scripts and permits mapped parser sections only", async () => {
  const mainSource = await readFile(new URL("./fixtures/current-build-2026-12-07-main-fragments.txt", import.meta.url), "utf8");
  const origin = CURRENT_GAME_SOURCE_BASELINE.origin;
  const mainUrl = origin + CURRENT_GAME_SOURCE_BASELINE.mainBundlePath;
  const workboxPath = "/assets/workbox-window.prod.es5-Bd17z0YL.js";
  const fetched = [];
  const fakeWindow = {
    navigator: {}, location: { href: origin + "/" },
    performance: { getEntriesByType: () => [{ name: origin + workboxPath, initiatorType: "script" }] },
    crypto: { subtle: { digest: async (_algorithm, bytes) => {
      const value = new TextDecoder().decode(bytes);
      const hash = value === mainSource ? CURRENT_GAME_SOURCE_BASELINE.resources[CURRENT_GAME_SOURCE_BASELINE.mainBundlePath]
        : CURRENT_GAME_SOURCE_BASELINE.resources[value];
      assert.ok(hash, "unexpected source text passed to manifest hash verifier");
      return Uint8Array.from(hash.match(/../g).map(byte => parseInt(byte, 16))).buffer;
    } } },
    setTimeout, clearTimeout,
    fetch: async url => {
      fetched.push(url);
      const path = new URL(url).pathname;
      return { ok: true, status: 200, url, text: async () =>
        path === CURRENT_GAME_SOURCE_BASELINE.mainBundlePath ? mainSource : path };
    },
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: origin + "/", origin },
    scripts: [
      { src: mainUrl },
      { src: "", type: "application/ld+json", textContent: "{}" },
      { src: "", type: "application/ld+json", textContent: "{}" }
    ],
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const snapshot = await diagnostics.scanSourceFingerprint();
  assert.equal(fetched.length, 24);
  assert.equal(snapshot.baselineVerified, true);
  assert.equal(snapshot.compatibility, "verified");
  assert.equal(snapshot.baselineVersion, CURRENT_GAME_SOURCE_BASELINE.version);
  assert.equal(snapshot.sourceBaselineProfile, "2026-12-07-current-build");
  assert.equal(snapshot.hookIndexCompatible, true);
  assert.equal(snapshot.unknownScriptCount, 0);
  assert.equal(snapshot.mismatchedScriptCount, 0);
  assert.deepEqual(snapshot.missingBaselineResources, []);
  assert.equal(snapshot.verifiedScriptPaths.length, 24);
  assert.equal(snapshot.dependencyInventory.detectedCount, 22);
  assert.equal(snapshot.dependencyInventory.downloadedCount, 22);
  assert.equal(snapshot.ignoredInlineDataScriptCount, 2);
  assert.equal(snapshot.economicParameters.valid, false);
  assert.equal(snapshot.economicParameters.trustedByManifest, undefined);
  assert.equal(snapshot.companyCapacity.valid, true);
  assert.equal(snapshot.companyCapacity.standard, 3);
  assert.equal(snapshot.companyCapacity.tycoonVip, 6);
  diagnostics.stopSession();
});


test("current source manifest verifies only adapters with explicit current-build resources and parsed sections", () => {
  const sectionNames = [
    "globalIncome", "passive", "stockDividendDiminishingReturns", "cashbackTiers", "taxBrackets", "financialPolicies",
    "projectCatalogue", "royalCatalogue", "royalLuxuryScaling", "luxuryCaps", "taxModel",
    "starterBoost", "effectiveIncomeFormula", "effectivePassiveCapAndWealthPenalty"
  ];
  const snapshot = {
    compatibility: "verified",
    baselineVerified: true,
    sourceBaselineProfile: "2026-12-07-current-build",
    verifiedScriptPaths: Object.keys(CURRENT_GAME_SOURCE_BASELINE.resources),
    presentScriptPaths: Object.keys(CURRENT_GAME_SOURCE_BASELINE.resources),
    economicParameters: {
      valid: true,
      sectionsValid: Object.fromEntries(sectionNames.map(name => [name, true]))
    },
    auctionCatalogue: { valid: true },
    changeDetectedThisSession: false
  };
  const result = buildSourceAdapterCompatibility(snapshot);
  assert.equal(result.totalCount, 11);
  assert.equal(result.verifiedCount, 9);
  assert.equal(result.status, "needs_revalidation");
  assert.ok(result.adapters.some(item => item.id === "company_cashflow_ranking" && item.status === "verified"));
  const blocked = result.adapters.filter(item => item.status === "needs_revalidation");
  assert.deepEqual(blocked.map(item => item.id).sort(), ["crisis_solver", "external_income_runtime"]);
  assert.ok(blocked.every(item => item.missingResources.includes("current_build_hook_layout_unverified")));
});


test("current-build adapter compatibility requires exact resources and verified Flash hook layout", () => {
  const requiredSections = [...new Set(SOURCE_ADAPTER_MAP.flatMap(adapter =>
    adapter.currentBuildRequiredSections || []))];
  const base = {
    compatibility: "verified",
    baselineVerified: true,
    changeDetectedThisSession: false,
    sourceBaselineProfile: "2026-12-07-current-build",
    verifiedScriptPaths: Object.keys(CURRENT_GAME_SOURCE_BASELINE.resources),
    presentScriptPaths: Object.keys(CURRENT_GAME_SOURCE_BASELINE.resources),
    economicParameters: {
      valid: true,
      sectionsValid: Object.fromEntries(requiredSections.map(section => [section, true]))
    },
    auctionCatalogue: { valid: true },
    hookIndexCompatible: true
  };
  const ready = buildSourceAdapterCompatibility(base);
  assert.equal(ready.status, "verified");
  assert.equal(ready.verifiedCount, 11);
  assert.equal(ready.totalCount, 11);

  const hookBlocked = buildSourceAdapterCompatibility({ ...base, hookIndexCompatible: false });
  assert.equal(hookBlocked.verifiedCount, 9);
  assert.ok(hookBlocked.adapters.find(item => item.id === "external_income_runtime")
    .missingResources.includes("current_build_hook_layout_unverified"));
  assert.ok(hookBlocked.adapters.find(item => item.id === "crisis_solver")
    .missingResources.includes("current_build_hook_layout_unverified"));

  const companyChunkMissing = buildSourceAdapterCompatibility({
    ...base,
    verifiedScriptPaths: base.verifiedScriptPaths.filter(path =>
      path !== "/assets/PlayerCompaniesPanel-BlEEsreY.js")
  });
  assert.equal(companyChunkMissing.verifiedCount, 10);
  assert.ok(companyChunkMissing.adapters.find(item => item.id === "company_cashflow_ranking")
    .missingResources.includes("/assets/PlayerCompaniesPanel-BlEEsreY.js"));
});


test("the complete current manifest revalidates all adapter resources without legacy-path false positives", () => {
  const observedResources = Object.entries(CURRENT_GAME_SOURCE_BASELINE.resources).map(([key, sha256]) => ({
    kind: "script", key, status: "included", sha256
  }));
  const report = buildSourceRevalidationReport({
    baselineResources: CURRENT_GAME_SOURCE_BASELINE.resources,
    observedResources,
    adapters: SOURCE_ADAPTER_MAP,
    currentBuild: true
  });
  assert.equal(report.status, "no_observed_drift");
  assert.equal(report.counts.matched, Object.keys(CURRENT_GAME_SOURCE_BASELINE.resources).length);
  assert.equal(report.counts.requiredNotObserved, 0);
  assert.equal(report.counts.missingCurrentBuildMappings, 0);
  assert.ok(report.adapterImpacts.every(item => item.status === "no_observed_required_resource_change"));
});


test("December 8 source guard verifies the 11-resource manifest and reads formulas from the lazy App bundle", async () => {
  const appSource = await readFile(new URL("./fixtures/current-build-2026-12-08-app-income-fragments.txt", import.meta.url), "utf8");
  const origin = DECEMBER_8_GAME_SOURCE_BASELINE.origin;
  const mainPath = DECEMBER_8_GAME_SOURCE_BASELINE.mainBundlePath;
  const appPath = DECEMBER_8_GAME_SOURCE_BASELINE.economicBundlePath;
  const mainSource = 'const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/App-CFffbnej.js","assets/x-DvJHNVEL.js","assets/lootBoxSystem-BxX2pwvf.js","assets/refresh-cw-D4LVW_ki.js","assets/send-CaCDCtlV.js","assets/supabase-QXqVn4N0.js"])))=>i.map(i=>d[i]);';
  const byText = new Map([[mainSource, DECEMBER_8_GAME_SOURCE_BASELINE.resources[mainPath]],
    [appSource, DECEMBER_8_GAME_SOURCE_BASELINE.resources[appPath]]]);
  const fetched = [];
  const fakeWindow = {
    navigator: {}, location: { href: origin + "/" },
    crypto: { subtle: { digest: async (_algorithm, bytes) => {
      const value = new TextDecoder().decode(bytes);
      const hash = byText.get(value) || DECEMBER_8_GAME_SOURCE_BASELINE.resources[value] ||
        "0".repeat(64);
      return Uint8Array.from(hash.match(/../g).map(byte => parseInt(byte, 16))).buffer;
    } } },
    setTimeout, clearTimeout,
    fetch: async url => {
      fetched.push(url);
      const path = new URL(url).pathname;
      const text = path === mainPath ? mainSource : path === appPath ? appSource : path;
      return { ok: true, status: 200, url, text: async () => text };
    },
    addEventListener() {}, removeEventListener() {}
  };
  const fakeDocument = {
    location: { href: origin + "/", origin },
    scripts: Object.keys(DECEMBER_8_GAME_SOURCE_BASELINE.resources).map(path => ({ src: origin + path })),
    querySelectorAll: () => []
  };
  const diagnostics = createDiagnostics(fakeWindow, fakeDocument);
  const snapshot = await diagnostics.scanSourceFingerprint();
  assert.equal(fetched.length, 11);
  assert.equal(snapshot.baselineVerified, true);
  assert.equal(snapshot.compatibility, "verified");
  assert.equal(snapshot.baselineVersion, DECEMBER_8_GAME_SOURCE_BASELINE.version);
  assert.equal(snapshot.sourceBaselineProfile, "2026-12-08-current-build");
  assert.equal(snapshot.hookIndexCompatible, true, JSON.stringify(snapshot.hookLayoutInspection));
  assert.equal(snapshot.economicParameters.valid, true, JSON.stringify(snapshot.economicParameters.missing));
  assert.equal(snapshot.economicParameters.trustedByManifest, true);
  assert.equal(snapshot.economicParameters.sourcePath, appPath);
  assert.deepEqual(snapshot.missingBaselineResources, []);
  assert.equal(snapshot.verifiedScriptPaths.length, 11);
  diagnostics.stopSession();
});
