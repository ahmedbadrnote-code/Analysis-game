import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildSourceRevalidationReport } from "../source-revalidation.mjs";

const adapters = [
  { id: "income", label: "Income", requiredResources: ["/main.js"], relatedUiResources: [] },
  { id: "auction", label: "Auction", requiredResources: ["/main.js"], relatedUiResources: ["/auction.js"] }
];

test("unloaded lazy resources are reported as not observed, not changed or missing", () => {
  const report = buildSourceRevalidationReport({
    baselineResources: { "/main.js": "main-hash", "/lazy.js": "lazy-hash" },
    observedResources: [{ kind: "script", key: "/main.js", status: "included", sha256: "main-hash" }],
    adapters
  });
  assert.equal(report.status, "no_observed_drift");
  assert.equal(report.counts.matched, 1);
  assert.equal(report.counts.notObserved, 1);
  assert.equal(report.adapterImpacts.find(item => item.id === "income").status,
    "no_observed_required_resource_change");
});

test("changed required resources map directly to affected adapters", () => {
  const report = buildSourceRevalidationReport({
    baselineResources: { "/main.js": "main-hash" },
    observedResources: [{ kind: "script", key: "/main.js", status: "included", sha256: "changed-hash" }],
    adapters
  });
  assert.equal(report.status, "review_required");
  assert.equal(report.counts.changed, 1);
  assert.ok(report.adapterImpacts.every(item => item.status === "required_resource_needs_revalidation"));
});

test("changed related UI resources are distinguished from required formula resources", () => {
  const report = buildSourceRevalidationReport({
    baselineResources: { "/main.js": "main-hash", "/auction.js": "auction-hash" },
    observedResources: [
      { kind: "script", key: "/main.js", status: "included", sha256: "main-hash" },
      { kind: "script", key: "/auction.js", status: "included", sha256: "new-auction-hash" }
    ],
    adapters
  });
  assert.equal(report.adapterImpacts.find(item => item.id === "income").status,
    "no_observed_required_resource_change");
  assert.equal(report.adapterImpacts.find(item => item.id === "auction").status,
    "related_ui_evidence_changed");
  assert.deepEqual(report.adapterImpacts.find(item => item.id === "auction").changedRelatedUiResources,
    ["/auction.js"]);
});

test("unknown scripts and unavailable required resources remain explicit review blockers", () => {
  const report = buildSourceRevalidationReport({
    baselineResources: { "/main.js": "main-hash", "/lazy.js": "lazy-hash" },
    observedResources: [
      { kind: "script", key: "/main.js", status: "included", sha256: "main-hash" },
      { kind: "script", key: "/lazy.js", status: "fetch_failed" },
      { kind: "script", key: "/new.js", status: "included", sha256: "new-hash" }
    ],
    adapters
  });
  assert.equal(report.counts.unavailable, 1);
  assert.equal(report.counts.addedUnknown, 1);
  assert.equal(report.globalReviewRequired, true);
  assert.ok(report.addedUnknownResources.some(item => item.path === "/new.js"));
});

test("an unobserved required resource blocks its adapter even when lazy chunks are optional", () => {
  const report = buildSourceRevalidationReport({
    baselineResources: { "/main.js": "main-hash", "/lazy.js": "lazy-hash" },
    observedResources: [{ kind: "script", key: "/lazy.js", status: "included", sha256: "lazy-hash" }],
    adapters
  });
  assert.equal(report.globalReviewRequired, true);
  assert.equal(report.counts.requiredNotObserved, 1);
  assert.equal(report.adapterImpacts.find(item => item.id === "income").status,
    "required_resource_needs_revalidation");
});

test("observer panel displays the per-resource source revalidation counts", async () => {
  const observer = await readFile(new URL("../src/observer.mjs", import.meta.url), "utf8");
  assert.ok(observer.includes("تقرير تغيّر الملفات"));
  assert.ok(observer.includes("resourceRevalidation.counts.requiredNotObserved"));
  assert.ok(observer.includes("resourceRevalidation.counts.addedUnknown"));
});


test("current build uses explicit current-build resources and does not flag legacy paths", () => {
  const currentAdapters = [
    { id: "mapped", requiredResources: ["/old-main.js"], currentBuildRequiredResources: ["/new-main.js"] },
    { id: "unmapped", requiredResources: ["/old-main.js"] }
  ];
  const report = buildSourceRevalidationReport({
    baselineResources: { "/new-main.js": "new-hash" },
    observedResources: [{ kind: "script", key: "/new-main.js", status: "included", sha256: "new-hash" }],
    adapters: currentAdapters,
    currentBuild: true
  });
  assert.equal(report.counts.requiredNotObserved, 0);
  assert.equal(report.counts.missingCurrentBuildMappings, 1);
  assert.deepEqual(report.missingCurrentBuildMappings, ["unmapped"]);
  assert.equal(report.adapterImpacts.find(item => item.id === "mapped").status,
    "no_observed_required_resource_change");
  assert.equal(report.adapterImpacts.find(item => item.id === "unmapped").status,
    "current_build_resource_mapping_missing");
  assert.equal(report.status, "review_required");
});

test("all mapped current-build adapters are evaluated against the new main bundle", () => {
  const currentAdapters = [
    { id: "a", requiredResources: ["/old-main.js"], currentBuildRequiredResources: ["/new-main.js"] },
    { id: "b", requiredResources: ["/old-main.js"], currentBuildRequiredResources: ["/new-main.js"] }
  ];
  const report = buildSourceRevalidationReport({
    baselineResources: { "/new-main.js": "new-hash" },
    observedResources: [{ kind: "script", key: "/new-main.js", status: "included", sha256: "new-hash" }],
    adapters: currentAdapters,
    currentBuild: true
  });
  assert.equal(report.status, "no_observed_drift");
  assert.equal(report.counts.requiredNotObserved, 0);
  assert.equal(report.counts.missingCurrentBuildMappings, 0);
  assert.ok(report.adapterImpacts.every(item => item.status === "no_observed_required_resource_change"));
});

test("legacy baseline continues to use legacy requiredResources", () => {
  const report = buildSourceRevalidationReport({
    baselineResources: { "/old-main.js": "old-hash" },
    observedResources: [{ kind: "script", key: "/old-main.js", status: "included", sha256: "old-hash" }],
    adapters: [
      { id: "legacy", requiredResources: ["/old-main.js"], currentBuildRequiredResources: ["/new-main.js"] }
    ],
    currentBuild: false
  });
  assert.equal(report.status, "no_observed_drift");
  assert.equal(report.adapterImpacts[0].status, "no_observed_required_resource_change");
});
