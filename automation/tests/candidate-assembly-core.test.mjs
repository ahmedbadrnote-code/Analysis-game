import test from "node:test";
import assert from "node:assert/strict";
import { assemblePassiveProjectCandidates } from "../candidate-assembly-core.mjs";

function makeSnapshot() {
  return {
    capturedAt: 1000, localSaveVerified: true, balance: 100000,
    goldGrams: 0, goldPrice: 0,
    sourceGuard: { compatibility: "verified", economicParameters: { valid: true, trustedByManifest: true } },
    projectPurchasePreview: { valid: true, candidates: [
      { id: "small", category: "project", valid: true, canBuy: true, cost: 100, level: 0 },
      { id: "large", category: "project", valid: true, canBuy: true, cost: 1000, level: 0 },
      { id: "locked", category: "project", valid: true, canBuy: false, reason: "locked", cost: null }
    ] },
    basePassiveIncomeSnapshot: { valid: true, basePassivePerSec: 100 },
    effectivePassiveIncomeSnapshot: {
      valid: true, netWorth: 200000, portfolioValue: 100000,
      globalIncomeMultiplier: 1, luxuryPassiveFactor: 1,
      policyPassiveMultiplier: 1, activeInvestorBonusPct: 0,
      starterPassiveMultiplier: 1, vaultMultiplier: 1,
      extraTaxDiscountPct: 0
    },
    externalIncomeRuntime: { valid: true, vipItems: [] },
    financialPolicySnapshot: { valid: true, policyId: "balanced" },
    timedGameEffects: { valid: true, effects: { bankFreezeUntil: { valid: true, active: false } } },
    projectsOwned: { special_passive_synergy: 0 },
    projectsOwnedState: { valid: true, count: 1 }
  };
}
const catalogue = [
  { id: "small", name: "Small project", category: "project", incomePerSec: 1 },
  { id: "large", name: "Large project", category: "project", incomePerSec: 10 },
  { id: "locked", name: "Locked", category: "project", incomePerSec: 20 }
];

test("assembles and sorts only source-backed affordable recurring project opportunities", () => {
  const result = assemblePassiveProjectCandidates(makeSnapshot(), catalogue, { nowMs: 1000 });
  assert.equal(result.valid, true);
  assert.equal(result.candidateCount, 2);
  assert.equal(result.ranked[0].id, "large");
  assert.equal(result.ranked[0].metricBasis, "incremental_after_tax_recurring_cashflow");
  assert.equal(result.ranked[0].automationEligible, false);
  assert.equal(result.ranked[0].confidence, null);
  assert.equal(result.reserveChecked, false);
  assert.equal(result.rejected[0].reason, "locked");
});

test("fails closed when source or required runtime snapshot is incomplete", () => {
  assert.equal(assemblePassiveProjectCandidates({ ...makeSnapshot(), localSaveVerified: false }, catalogue).valid, false);
  assert.equal(assemblePassiveProjectCandidates({ ...makeSnapshot(), sourceGuard: {} }, catalogue).reason, "source_or_local_snapshot_not_verified");
  const dynamic = makeSnapshot();
  dynamic.sourceGuard = { compatibility: "verified_dynamic", semanticRevalidation: { valid: true },
    economicParameters: { valid: true, trustedByManifest: true } };
  assert.equal(assemblePassiveProjectCandidates(dynamic, catalogue).valid, true);
  const snapshot = makeSnapshot();
  snapshot.externalIncomeRuntime.valid = false;
  assert.equal(assemblePassiveProjectCandidates(snapshot, catalogue).reason, "required_economic_snapshot_incomplete");
});

test("does not rank frozen-bank passive projects or invent missing values", () => {
  const frozen = makeSnapshot();
  frozen.timedGameEffects.effects.bankFreezeUntil.active = true;
  const result = assemblePassiveProjectCandidates(frozen, catalogue);
  assert.equal(result.valid, true);
  assert.equal(result.candidateCount, 0);
  assert.equal(result.rejected[0].reason, "bank_frozen_no_recurring_cashflow");
  const missingGold = makeSnapshot();
  missingGold.goldPrice = null;
  assert.equal(assemblePassiveProjectCandidates(missingGold, catalogue).valid, false);
});


test("fresh account with an empty project map is evaluated without inheriting test-account progress", () => {
  const fresh = makeSnapshot();
  fresh.projectsOwned = {};
  fresh.projectsOwnedState = { valid: true, count: 0 };
  fresh.basePassiveIncomeSnapshot.basePassivePerSec = 0;
  fresh.effectivePassiveIncomeSnapshot.netWorth = fresh.balance;
  fresh.effectivePassiveIncomeSnapshot.portfolioValue = 0;
  fresh.projectPurchasePreview.candidates = [
    { id: "small", category: "project", valid: true, canBuy: true, cost: 100, level: 0 }
  ];
  const result = assemblePassiveProjectCandidates(fresh, catalogue, { nowMs: fresh.capturedAt });
  assert.equal(result.valid, true);
  assert.equal(result.executionEnabled, false);
  assert.equal(result.candidates.every(item => item.currentLevel === 0), true);
});


test("candidate assembly rejects missing or inconsistent owned-project collections", () => {
  const missing = makeSnapshot();
  delete missing.projectsOwnedState;
  assert.equal(assemblePassiveProjectCandidates(missing, catalogue).reason,
    "required_economic_snapshot_incomplete");
  const inconsistent = makeSnapshot();
  inconsistent.projectsOwnedState.count = 0;
  assert.equal(assemblePassiveProjectCandidates(inconsistent, catalogue).reason,
    "required_economic_snapshot_incomplete");
});
