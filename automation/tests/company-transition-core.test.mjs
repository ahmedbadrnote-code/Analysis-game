import test from "node:test";
import assert from "node:assert/strict";
import {
  estimateCompanySaleProceeds,
  planInitialCompanyFounding,
  planCompanyReplacement
} from "../company-transition-core.mjs";

const now = 1_000_000;

test("sale preview mirrors the current non-bankrupt client formula", () => {
  const result = estimateCompanySaleProceeds({
    companyId: "owned-1",
    sectorId: "food_retail",
    isBankrupt: false,
    totalShares: 10_000,
    sharePrice: 100,
    treasury: 100_000
  });
  assert.equal(result.saleShares, 6_000);
  assert.equal(result.shareComponent, 432_000);
  assert.equal(result.treasuryComponent, 75_000);
  assert.equal(result.foundingFloor, 260_000);
  assert.equal(result.estimatedProceeds, 507_000);
  assert.equal(result.serverConfirmed, false);
  assert.equal(result.basis, "client_preview_only");
});

test("bankrupt company sale preview uses 35 percent of founding cost with a floor", () => {
  const result = estimateCompanySaleProceeds({
    sectorId: "food_retail",
    isBankrupt: true
  });
  assert.equal(result.estimatedProceeds, 140_000);
  assert.equal(estimateCompanySaleProceeds({
    sectorId: "food_retail", isBankrupt: true
  }).formula, "max(50000, round(foundingCost * 0.35))");
});

test("sale preview rejects incomplete or invalid source fields", () => {
  assert.equal(estimateCompanySaleProceeds(null), null);
  assert.equal(estimateCompanySaleProceeds({
    sectorId: "unknown", isBankrupt: false, totalShares: 10_000, sharePrice: 100, treasury: 0
  }), null);
  assert.equal(estimateCompanySaleProceeds({
    sectorId: "food_retail", isBankrupt: false, totalShares: 99, sharePrice: 100, treasury: 0
  }), null);
});

test("first company recommendation starts with the cheapest sector and waits for it", () => {
  const ready = planInitialCompanyFounding({
    hasTycoonVip: false, balance: 500_000, reserve: 50_000,
    ownedCompanyCount: 0, maxOwnedCompanies: 3, nowMs: now
  });
  assert.equal(ready.recommendedSectorId, "food_retail");
  assert.equal(ready.recommendedCost, 400_000);
  assert.equal(ready.readyToFound, true);
  assert.equal(ready.executionEnabled, false);

  const waiting = planInitialCompanyFounding({
    hasTycoonVip: false, balance: 399_999, reserve: 0,
    ownedCompanyCount: 0, maxOwnedCompanies: 3, nowMs: now
  });
  assert.equal(waiting.recommendedSectorId, "food_retail");
  assert.equal(waiting.readyToFound, false);
  assert.equal(waiting.nextRequiredBalance, 400_000);
});

test("VIP price applies to the cheapest first company without changing sector order", () => {
  const result = planInitialCompanyFounding({
    hasTycoonVip: true, balance: 260_000, reserve: 0,
    ownedCompanyCount: 0, maxOwnedCompanies: 6, nowMs: now
  });
  assert.equal(result.recommendedSectorId, "food_retail");
  assert.equal(result.recommendedCost, 260_000);
  assert.equal(result.readyToFound, true);
});

test("initial founding planner fails closed on missing capacity, cash or non-empty portfolio", () => {
  const base = {
    hasTycoonVip: false, balance: 1_000_000, reserve: 0,
    ownedCompanyCount: 0, maxOwnedCompanies: 3, nowMs: now
  };
  assert.equal(planInitialCompanyFounding({ ...base, maxOwnedCompanies: undefined }), null);
  assert.equal(planInitialCompanyFounding({ ...base, balance: undefined }), null);
  assert.equal(planInitialCompanyFounding({ ...base, ownedCompanyCount: 1 }), null);
});

test("replacement plan estimates sale proceeds, offsets the new founding cost and stays advisory", () => {
  const result = planCompanyReplacement({
    currentCompany: {
      companyId: "owned-1",
      sectorId: "food_retail",
      isBankrupt: false,
      totalShares: 10_000,
      sharePrice: 100,
      treasury: 100_000,
      employees: 5,
      productLv: 1,
      marketingLv: 1,
      efficiencyLv: 1,
      healthScore: 90,
      lastMaintainedAtMs: now,
      updatedAtMs: now,
      revenuePerSec: 426
    },
    currentEnhancements: {
      hqLevel: 1, branches: [], executives: [], activeDecision: null
    },
    currentFounderShares: 6_000,
    currentDividendPolicy: "balanced",
    currentHostileControl: false,
    targetSectorId: "green_energy",
    hasTycoonVip: false,
    balance: 9_500_000,
    reserve: 0,
    ownedCompanyCount: 1,
    maxOwnedCompanies: 3,
    nowMs: now
  });
  assert.ok(result);
  assert.equal(result.estimatedSaleProceeds, 507_000);
  assert.equal(result.replacementCost, 10_000_000);
  assert.equal(result.affordableAfterEstimatedSale, true);
  assert.ok(result.incrementalFounderCashflowPerSec > 0);
  assert.equal(result.eligibleForRecommendation, true);
  assert.equal(result.serverSaleValueVerified, false);
  assert.equal(result.executionEnabled, false);
  assert.equal(result.requiresServerConfirmedSaleReceipt, true);
});

test("replacement planner rejects missing founder share, capacity and reserve data", () => {
  const base = {
    currentCompany: {
      sectorId: "food_retail", isBankrupt: false, totalShares: 10_000,
      sharePrice: 100, treasury: 100_000, employees: 5, productLv: 1,
      marketingLv: 1, efficiencyLv: 1, healthScore: 90,
      lastMaintainedAtMs: now, updatedAtMs: now, revenuePerSec: 426
    },
    currentFounderShares: 6_000, currentHostileControl: false, targetSectorId: "green_energy",
    hasTycoonVip: false, balance: 20_000_000, reserve: 0,
    ownedCompanyCount: 1, maxOwnedCompanies: 3, nowMs: now
  };
  assert.equal(planCompanyReplacement({ ...base, maxOwnedCompanies: undefined }), null);
  assert.equal(planCompanyReplacement({ ...base, currentFounderShares: undefined }), null);
  assert.equal(planCompanyReplacement({ ...base, reserve: undefined }), null);
});
