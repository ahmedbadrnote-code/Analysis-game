import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { SOURCE_ADAPTER_MAP } from "../source-adapter-map.mjs";
import { getSourceDriftProbeIds } from "../source-drift-inspector.mjs";
import { buildSourceProbeImpactReport } from "../source-revalidation.mjs";

test("every configured adapter probe ID exists in the source drift inspector", () => {
  const known = new Set(getSourceDriftProbeIds());
  const configured = new Set();
  for (const adapter of SOURCE_ADAPTER_MAP) {
    for (const id of adapter.sourceProbeIds || []) {
      assert.ok(known.has(id), adapter.id + " references unknown source probe " + id);
      configured.add(id);
    }
  }
  assert.deepEqual([...configured].sort(), [...known].sort(),
    "Every inspector probe must be assigned to at least one adapter.");
});

test("changed formula probes map to only the adapters that declare the dependency", () => {
  const report = buildSourceProbeImpactReport({
    probes: [{ id: "tax_formula", status: "signature_changed" }],
    changedRegions: [{ id: "tax_formula" }]
  }, SOURCE_ADAPTER_MAP);
  const affected = report.adapterImpacts
    .filter(item => item.status === "changed_probe_requires_revalidation")
    .map(item => item.id);
  assert.deepEqual(affected.sort(), ["effective_passive_income", "financial_policy"]);
  assert.deepEqual(report.unmappedChangedProbeIds, []);
});

test("adapters without configured formula probes are reported as coverage gaps", () => {
  const report = buildSourceProbeImpactReport({
    probes: [{ id: "tax_formula", status: "known_signature_matches" }],
    changedRegions: []
  }, SOURCE_ADAPTER_MAP);
  assert.deepEqual(report.adaptersWithoutProbeCoverage, []);
  assert.equal(report.adapterImpacts.length, SOURCE_ADAPTER_MAP.length);
  assert.equal(report.adapterImpacts.find(item => item.id === "global_income_factor").status,
    "known_probes_match");
});

test("unknown changed probes are not silently assigned to unrelated adapters", () => {
  const report = buildSourceProbeImpactReport({
    probes: [{ id: "new_unmapped_formula", status: "signature_changed" }],
    changedRegions: [{ id: "new_unmapped_formula" }]
  }, SOURCE_ADAPTER_MAP);
  assert.deepEqual(report.unmappedChangedProbeIds, ["new_unmapped_formula"]);
  assert.equal(report.status, "review_required");
});

test("probe impact report explicitly distinguishes an inspection that was not run", () => {
  const report = buildSourceProbeImpactReport(null, SOURCE_ADAPTER_MAP);
  assert.equal(report.status, "not_run");
  assert.deepEqual(report.changedProbeIds, []);
});

test("observer panel and diagnostic export expose formula-probe coverage", async () => {
  const observer = await readFile(new URL("../src/observer.mjs", import.meta.url), "utf8");
  assert.ok(observer.includes("مراجعة مناطق المعادلات"));
  assert.ok(observer.includes("formulaProbeImpacts.adaptersWithoutProbeCoverage"));
  assert.ok(observer.includes("formulaProbeImpacts.changedProbeIds"));
});

test("auction, company cashflow and crisis probes map to their dedicated adapters", () => {
  const report = buildSourceProbeImpactReport({
    probes: [
      { id: "auction_relic_catalogue", status: "signature_changed" },
      { id: "company_cashflow_payout", status: "signature_changed" },
      { id: "crisis_solver_generation", status: "signature_changed" }
    ],
    changedRegions: [
      { id: "auction_relic_catalogue" },
      { id: "company_cashflow_payout" },
      { id: "crisis_solver_generation" }
    ]
  }, SOURCE_ADAPTER_MAP);
  const affected = report.adapterImpacts
    .filter(item => item.status === "changed_probe_requires_revalidation")
    .map(item => item.id).sort();
  assert.deepEqual(affected, ["auction_relic_catalogue", "company_cashflow_ranking", "crisis_solver"]);
  assert.deepEqual(report.unmappedChangedProbeIds, []);
});

test("diagnostic TXT summary includes changed source excerpts and structural failures", async () => {
  const observer = await readFile(new URL("../src/observer.mjs", import.meta.url), "utf8");
  assert.ok(observer.includes("sourceDrift: sourceGuard.sourceDrift ?"));
  assert.ok(observer.includes("missingPatterns: item.missingPatterns, excerpt: item.excerpt"));
  assert.ok(observer.includes("failedProbeIds: sourceGuard.sourceDrift.structureInspection.failedProbeIds"));
});
