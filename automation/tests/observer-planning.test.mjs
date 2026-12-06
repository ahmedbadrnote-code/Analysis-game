import test from "node:test";
import assert from "node:assert/strict";
import { buildCompanyFoundingPlanFromSnapshot } from "../observer-planning.mjs";

function validSnapshot(overrides = {}) {
  return {
    capturedAt: 1_800_000_000_000,
    localSaveVerified: true,
    balance: 40_000_000,
    companiesOwnedState: { valid: true, count: 0 },
    sourceGuard: { compatibility: "verified" },
    ...overrides
  };
}

test("founding plan uses observer balance and verified owned-company count", () => {
  const result = buildCompanyFoundingPlanFromSnapshot(validSnapshot(), {
    hasTycoonVip: false,
    reserve: 1_000_000,
    plannedCompanyCount: 3
  });
  assert.equal(result.valid, true);
  assert.equal(result.executionEnabled, false);
  assert.equal(result.plan.availableSlots, 3);
  assert.equal(result.plan.recommendedCompanyCount, 3);
  assert.equal(result.plan.selectionPolicy, "highest_yield_sector_only_sequential_funding_no_cheaper_substitution");
});

test("founding plan blocks missing explicit VIP status or reserve", () => {
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot(), {
    reserve: 0
  }).reason, "tycoon_vip_status_required");
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot(), {
    hasTycoonVip: false
  }).reason, "reserve_required");
});

test("founding plan fails closed on unknown source, invalid save, or unknown ownership", () => {
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    sourceGuard: { compatibility: "unknown" }
  }), { hasTycoonVip: false, reserve: 0 }).reason, "source_compatibility_unverified");
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    localSaveVerified: false
  }), { hasTycoonVip: false, reserve: 0 }).reason, "local_save_not_verified");
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    companiesOwnedState: { valid: false, count: null }
  }), { hasTycoonVip: false, reserve: 0 }).reason, "owned_company_count_unverified");
});

test("founding plan accepts an explicit updated company cap from verified runtime source", () => {
  const result = buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    companiesOwnedState: { valid: true, count: 3 }
  }), {
    hasTycoonVip: false,
    reserve: 0,
    maxOwnedCompanies: 5
  });
  assert.equal(result.valid, true);
  assert.equal(result.plan.maxOwnedCompanies, 5);
  assert.equal(result.plan.availableSlots, 2);
  assert.equal(result.plan.recommendedCompanyCount, 2);
});

test("three existing companies consume normal founding slots; no replacement is suggested", () => {
  const result = buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    companiesOwnedState: { valid: true, count: 3 }
  }), { hasTycoonVip: false, reserve: 0 });
  assert.equal(result.valid, true);
  assert.equal(result.plan.availableSlots, 0);
  assert.equal(result.plan.recommendedCompanyCount, 0);
  assert.equal(result.plan.recommendedSectorId, null);
});
