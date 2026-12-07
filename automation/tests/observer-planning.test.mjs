import test from "node:test";
import assert from "node:assert/strict";
import { buildCompanyFoundingPlanFromSnapshot, buildOwnedCompanyUpgradePlanFromSnapshot, buildOwnedCompanyReplacementPlanFromSnapshot } from "../observer-planning.mjs";

function validSnapshot(overrides = {}) {
  return {
    capturedAt: 1_800_000_000_000,
    localSaveVerified: true,
    balance: 40_000_000,
    companiesOwnedState: { valid: true, count: 0 },
    companyCapacityState: { valid: true, maxOwnedCompanies: 3, source: "test_fixture" },
    externalIncomeRuntime: { valid: true, vipItems: [] },
    sourceGuard: { compatibility: "verified" },
    ...overrides
  };
}

test("founding plan uses observer balance and verified owned-company count", () => {
  const result = buildCompanyFoundingPlanFromSnapshot(validSnapshot(), {
    reserve: 1_000_000,
    plannedCompanyCount: 3
  });
  assert.equal(result.valid, true);
  assert.equal(result.executionEnabled, false);
  assert.equal(result.plan.availableSlots, 3);
  assert.equal(result.plan.recommendedCompanyCount, 1);
  assert.equal(result.plan.recommendedSectorId, "food_retail");
  assert.equal(result.plan.selectionPolicy, "cheapest_initial_sector_then_sell_and_upgrade");
});

test("empty-account founding starts with one cheapest company even when several slots are open", () => {
  const result = buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    balance: 20_000_000,
    companiesOwnedState: { valid: true, count: 0 }
  }), { reserve: 0, plannedCompanyCount: 3 });
  assert.equal(result.valid, true);
  assert.equal(result.plan.recommendedSectorId, "food_retail");
  assert.equal(result.plan.recommendedCost, 400_000);
  assert.equal(result.plan.recommendedCompanyCount, 1);
  assert.equal(result.plan.readyToFound, true);
  assert.equal(result.executionEnabled, false);
});

test("founding plan requires live VIP runtime, explicit reserve and source capacity", () => {
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    externalIncomeRuntime: { valid: false, vipItems: null }
  }), { reserve: 0 }).reason, "tycoon_vip_runtime_unverified");
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    companyCapacityState: { valid: false, maxOwnedCompanies: null }
  }), { reserve: 0 }).reason, "company_capacity_unverified");
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot(), {}).reason, "reserve_required");
});

test("founding plan fails closed on unknown source, invalid save, or unknown ownership", () => {
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    sourceGuard: { compatibility: "unknown" }
  }), { reserve: 0 }).reason, "source_compatibility_unverified");
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    localSaveVerified: false
  }), { reserve: 0 }).reason, "local_save_not_verified");
  assert.equal(buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    companiesOwnedState: { valid: false, count: null }
  }), { reserve: 0 }).reason, "owned_company_count_unverified");
});

test("founding plan accepts an explicit updated company cap from verified runtime source", () => {
  const result = buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    companiesOwnedState: { valid: true, count: 3 },
    companyCapacityState: { valid: true, maxOwnedCompanies: 5, source: "test_fixture" }
  }), { reserve: 0 });
  assert.equal(result.valid, true);
  assert.equal(result.plan.maxOwnedCompanies, 5);
  assert.equal(result.plan.availableSlots, 2);
  assert.equal(result.plan.recommendedCompanyCount, 2);
});

test("three existing companies consume normal founding slots; no replacement is suggested", () => {
  const result = buildCompanyFoundingPlanFromSnapshot(validSnapshot({
    companiesOwnedState: { valid: true, count: 3 }
  }), { reserve: 0 });
  assert.equal(result.valid, true);
  assert.equal(result.plan.availableSlots, 0);
  assert.equal(result.plan.recommendedCompanyCount, 0);
  assert.equal(result.plan.recommendedSectorId, null);
});


test("owned company upgrade planner ranks recurring marginal returns from one verified snapshot", () => {
  const company = {
    companyId: "co_001", name: "Green One", sectorId: "green_energy",
    employees: 100, productLv: 1, marketingLv: 1, efficiencyLv: 1,
    legalLv: 1, healthScore: 50, revenuePerSec: 10_000,
    sharePrice: 2_600, totalShares: 10_000, isBankrupt: false,
    lastMaintainedAtMs: 1_800_000_000_000
  };
  const snapshot = validSnapshot({
    capturedAt: 1_800_000_000_000,
    balance: 50_000_000,
    companies: [company],
    ownedCompanies: [company],
    companyMarketCache: { fresh: true, ownerUidPresent: true, ownerUidMatchesAccount: true, ownedCount: 1 },
    companiesOwnedState: { valid: true, count: 1 },
    companyEnhancements: { co_001: {
      hqLevel: 1, branches: [], executives: [], activeDecision: null
    } },
    companyEnhancementsState: { valid: true, count: 1 }
  });
  const result = buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, {
    reserve: 0, nowMs: snapshot.capturedAt
  });
  assert.equal(result.valid, true);
  assert.ok(result.candidateCount > 0);
  assert.ok(result.ranked.every(item => item.executionEnabled === false));
  assert.ok(result.ranked.every(item => item.marginalNetPerHour > 0));
  assert.ok(result.ranked.some(item => item.actionType === "upgrade_hq"));
  assert.ok(result.ranked.some(item => item.actionType === "open_branch"));
  assert.ok(result.ranked.some(item => item.actionType === "hire_executive"));
  assert.equal(result.rankingBasis, "marginal_net_operating_profit_per_hour_then_payback");
});

test("owned company upgrade planner blocks incomplete company enhancement records", () => {
  const snapshot = validSnapshot({
    companies: [{ companyId: "co_001", sectorId: "green_energy" }],
    companiesOwnedState: { valid: true, count: 1 },
    companyEnhancementsState: { valid: false, count: null },
    companyEnhancements: null
  });
  assert.equal(buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, {
    reserve: 0
  }).reason, "company_enhancements_unverified");
});

test("new account with verified empty company collections is a valid zero-company baseline", () => {
  const snapshot = validSnapshot({
    companies: [],
    ownedCompanies: [],
    companiesOwnedState: { valid: true, count: 0 },
    companyEnhancements: {},
    companyEnhancementsState: { valid: true, count: 0 }
  });
  const result = buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, {
    reserve: 0, nowMs: snapshot.capturedAt
  });
  assert.equal(result.valid, true);
  assert.equal(result.reason, "no_owned_companies_yet");
  assert.equal(result.candidateCount, 0);
  assert.deepEqual(result.ranked, []);
  assert.equal(result.executionEnabled, false);
});

test("owned company planner rejects market rows that are not in the owned-only cache", () => {
  const company = {
    companyId: "market_001", name: "Market Company", sectorId: "green_energy",
    employees: 100, productLv: 1, marketingLv: 1, efficiencyLv: 1,
    legalLv: 1, healthScore: 50, revenuePerSec: 10_000,
    sharePrice: 2_600, totalShares: 10_000, isBankrupt: false
  };
  const snapshot = validSnapshot({
    companies: [company],
    ownedCompanies: [{ companyId: "other_owned_company" }],
    companyMarketCache: { fresh: true, ownerUidPresent: true, ownerUidMatchesAccount: true, ownedCount: 1 },
    companiesOwnedState: { valid: true, count: 1 },
    companyEnhancements: { market_001: {
      hqLevel: 1, branches: [], executives: [], activeDecision: null
    } },
    companyEnhancementsState: { valid: true, count: 1 }
  });
  assert.equal(buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, {
    reserve: 0
  }).reason, "owned_company_identity_mismatch");
});

test("owned company planner rejects stale or missing owned cache for non-empty accounts", () => {
  const snapshot = validSnapshot({
    companiesOwnedState: { valid: true, count: 1 },
    companyEnhancements: { co_001: {} },
    companyEnhancementsState: { valid: true, count: 1 },
    ownedCompanies: [{ companyId: "co_001" }],
    companyMarketCache: { fresh: false, ownerUidPresent: true, ownerUidMatchesAccount: true, ownedCount: 1 }
  });
  assert.equal(buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, {
    reserve: 0
  }).reason, "fresh_owned_company_cache_unverified");
});


test("owned company planner rejects a fresh cache belonging to a different account", () => {
  const company = {
    companyId: "co_001", name: "Green One", sectorId: "green_energy",
    employees: 100, productLv: 1, marketingLv: 1, efficiencyLv: 1,
    legalLv: 1, healthScore: 50, revenuePerSec: 10_000,
    sharePrice: 2_600, totalShares: 10_000, isBankrupt: false
  };
  const snapshot = validSnapshot({
    companies: [company],
    ownedCompanies: [company],
    companyMarketCache: { fresh: true, ownerUidPresent: true, ownerUidMatchesAccount: false, ownedCount: 1 },
    companiesOwnedState: { valid: true, count: 1 },
    companyEnhancements: { co_001: {} },
    companyEnhancementsState: { valid: true, count: 1 }
  });
  assert.equal(buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, { reserve: 0 }).reason,
    "company_cache_account_mismatch");
});

test("replacement planner ranks a sale-and-upgrade option from fresh owned-company inputs", () => {
  const company = {
    companyId: "co_001", founderId: "owner-1", name: "Starter", ticker: "STRT",
    sectorId: "food_retail", employees: 5, productLv: 1, marketingLv: 1,
    efficiencyLv: 1, legalLv: 1, healthScore: 90,
    lastMaintainedAtMs: 1_800_000_000_000, updatedAtMs: 1_800_000_000_000,
    revenuePerSec: 426, sharePrice: 100, totalShares: 10_000,
    availableShares: 4_000, treasury: 100_000, dividendRate: 0.25,
    hostileHolderId: null, hostileShares: 0, isBankrupt: false
  };
  const snapshot = validSnapshot({
    balance: 9_500_000,
    companies: [company],
    ownedCompanies: [company],
    companiesOwnedState: { valid: true, count: 1 },
    companyCapacityState: { valid: true, maxOwnedCompanies: 1 },
    companyMarketCache: {
      fresh: true, ownerUidPresent: true, ownerUidMatchesAccount: true, ownedCount: 1
    },
    companyEnhancements: { co_001: {
      hqLevel: 1, branches: [], executives: [], activeDecision: null,
      dividendPolicy: "balanced"
    } },
    companyEnhancementsState: { valid: true, count: 1 },
    companyAcquisitionLocalInputs: {
      playerCompanyHoldings: {}
    }
  });
  const result = buildOwnedCompanyReplacementPlanFromSnapshot(snapshot, {
    reserve: 0, nowMs: snapshot.capturedAt
  });
  assert.equal(result.valid, true);
  assert.equal(result.targetSectorId, "green_energy");
  assert.equal(result.candidateCount, 1, JSON.stringify(result));
  assert.equal(result.recommended.currentSectorId, "food_retail");
  assert.equal(result.recommended.targetSectorId, "green_energy");
  assert.equal(result.recommended.serverSaleValueVerified, false);
  assert.equal(result.executionEnabled, false);
});

test("replacement planner uses the game's zero-share behavior when a company has no holdings entry", () => {
  const company = {
    companyId: "co_001", founderId: "owner-1", name: "Starter", ticker: "STRT",
    sectorId: "food_retail", employees: 5, productLv: 1, marketingLv: 1,
    efficiencyLv: 1, legalLv: 1, healthScore: 90,
    lastMaintainedAtMs: 1_800_000_000_000, updatedAtMs: 1_800_000_000_000,
    revenuePerSec: 426, sharePrice: 100, totalShares: 10_000,
    availableShares: 4_000, treasury: 100_000, dividendRate: 0.25,
    hostileHolderId: null, hostileShares: 0, isBankrupt: false
  };
  const snapshot = validSnapshot({
    balance: 9_500_000,
    companies: [company],
    ownedCompanies: [company],
    companiesOwnedState: { valid: true, count: 1 },
    companyCapacityState: { valid: true, maxOwnedCompanies: 1 },
    companyMarketCache: { fresh: true, ownerUidPresent: true, ownerUidMatchesAccount: true },
    companyEnhancements: { co_001: {
      hqLevel: 1, branches: [], executives: [], activeDecision: null,
      dividendPolicy: "balanced"
    } },
    companyEnhancementsState: { valid: true, count: 1 },
    companyAcquisitionLocalInputs: { playerCompanyHoldings: {} }
  });
  const result = buildOwnedCompanyReplacementPlanFromSnapshot(snapshot, {
    reserve: 0, nowMs: snapshot.capturedAt
  });
  assert.equal(result.valid, true);
  assert.equal(result.candidateCount, 1);
  assert.equal(result.ranked[0].founderShares, 0);
});

test("replacement planner prefers affordable expansion over replacing a company when a free slot exists", () => {
  const company = {
    companyId: "co_001", founderId: "owner-1", name: "Starter", ticker: "STRT",
    sectorId: "food_retail", employees: 5, productLv: 1, marketingLv: 1,
    efficiencyLv: 1, legalLv: 1, healthScore: 90,
    lastMaintainedAtMs: 1_800_000_000_000, updatedAtMs: 1_800_000_000_000,
    revenuePerSec: 426, sharePrice: 100, totalShares: 10_000,
    availableShares: 4_000, treasury: 100_000, dividendRate: 0.25,
    hostileHolderId: null, hostileShares: 0, isBankrupt: false
  };
  const snapshot = validSnapshot({
    balance: 40_000_000,
    companiesOwnedState: { valid: true, count: 1 },
    companyCapacityState: { valid: true, maxOwnedCompanies: 3 },
    ownedCompanies: [company],
    companyMarketCache: { fresh: true, ownerUidPresent: true, ownerUidMatchesAccount: true },
    companyEnhancements: { co_001: {
      hqLevel: 1, branches: [], executives: [], activeDecision: null,
      dividendPolicy: "balanced"
    } },
    companyEnhancementsState: { valid: true, count: 1 },
    companyAcquisitionLocalInputs: { playerCompanyHoldings: {} }
  });
  const result = buildOwnedCompanyReplacementPlanFromSnapshot(snapshot, {
    reserve: 0, nowMs: snapshot.capturedAt
  });
  assert.equal(result.valid, true);
  assert.equal(result.availableSlots, 2);
  assert.equal(result.expansionAlternative.affordable, true);
  assert.equal(result.expansionPreferred, true);
  assert.equal(result.candidateCount, 1);
  assert.equal(result.bestReplacement.currentSectorId, "food_retail");
  assert.equal(result.recommended, null);
  assert.equal(result.nextAction, "found_highest_yield_sector_in_free_slot");
});

test("replacement planner can sell a cheap company to unlock a better sector before capacity is full", () => {
  const company = {
    companyId: "co_001", founderId: "owner-1", name: "Starter", ticker: "STRT",
    sectorId: "food_retail", employees: 5, productLv: 1, marketingLv: 1,
    efficiencyLv: 1, legalLv: 1, healthScore: 90,
    lastMaintainedAtMs: 1_800_000_000_000, updatedAtMs: 1_800_000_000_000,
    revenuePerSec: 426, sharePrice: 100, totalShares: 10_000,
    availableShares: 4_000, treasury: 100_000, dividendRate: 0.25,
    hostileHolderId: null, hostileShares: 0, isBankrupt: false
  };
  const snapshot = validSnapshot({
    balance: 9_500_000,
    companiesOwnedState: { valid: true, count: 1 },
    companyCapacityState: { valid: true, maxOwnedCompanies: 3 },
    ownedCompanies: [company],
    companyMarketCache: { fresh: true, ownerUidPresent: true, ownerUidMatchesAccount: true },
    companyEnhancements: { co_001: {
      hqLevel: 1, branches: [], executives: [], activeDecision: null,
      dividendPolicy: "balanced"
    } },
    companyEnhancementsState: { valid: true, count: 1 },
    companyAcquisitionLocalInputs: { playerCompanyHoldings: {} }
  });
  const result = buildOwnedCompanyReplacementPlanFromSnapshot(snapshot, {
    reserve: 0, nowMs: snapshot.capturedAt
  });
  assert.equal(result.valid, true);
  assert.equal(result.availableSlots, 2);
  assert.equal(result.expansionAlternative.affordable, false);
  assert.equal(result.bestReplacement.estimatedSaleProceeds, 507_000);
  assert.equal(result.bestReplacement.affordableAfterEstimatedSale, true);
  assert.equal(result.recommended.currentSectorId, "food_retail");
  assert.equal(result.nextAction, "sell_and_replace_to_unlock_higher_yield_company");
  assert.equal(result.executionEnabled, false);
});
