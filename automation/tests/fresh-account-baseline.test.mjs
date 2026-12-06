import test from "node:test";
import assert from "node:assert/strict";
import { resolveAccountScopedSave } from "../observer-core.mjs";
import { assemblePassiveProjectCandidates } from "../candidate-assembly-core.mjs";
import {
  buildCompanyFoundingPlanFromSnapshot,
  buildOwnedCompanyUpgradePlanFromSnapshot
} from "../observer-planning.mjs";

function buildFreshAccountSnapshot() {
  const save = {
    hasStarted: true,
    balance: 0,
    projectsOwned: {},
    companiesOwned: {},
    companyEnhancements: {},
    socialState: {
      shieldUntil: 0,
      processedInteractionIds: [],
      stealCooldowns: {},
      giftsReceived: 0,
      giftsSent: 0
    }
  };
  const account = resolveAccountScopedSave("fresh-account-uid", save);
  assert.equal(account.valid, true);
  return {
    capturedAt: 1_800_000_000_000,
    localSaveVerified: true,
    accountSaveScope: { valid: true, source: account.source },
    balance: save.balance,
    goldGrams: 0,
    goldPrice: 0,
    projectsOwned: save.projectsOwned,
    projectsOwnedState: { valid: true, count: 0 },
    projectPurchasePreview: { valid: true, candidates: [] },
    basePassiveIncomeSnapshot: { valid: true, basePassivePerSec: 0 },
    effectivePassiveIncomeSnapshot: {
      valid: true, netWorth: 0, portfolioValue: 0,
      globalIncomeMultiplier: 1, luxuryPassiveFactor: 1,
      policyPassiveMultiplier: 1, activeInvestorBonusPct: 0,
      starterPassiveMultiplier: 1, vaultMultiplier: 1,
      extraTaxDiscountPct: 0
    },
    externalIncomeRuntime: { valid: true, vipItems: [] },
    financialPolicySnapshot: { valid: true, policyId: "balanced" },
    timedGameEffects: { valid: true, effects: {
      bankFreezeUntil: { valid: true, active: false }
    } },
    companiesOwnedState: { valid: true, count: 0 },
    companyEnhancements: {},
    companyEnhancementsState: { valid: true, count: 0 },
    companyCapacityState: { valid: true, maxOwnedCompanies: 3 },
    sourceGuard: {
      compatibility: "verified",
      economicParameters: { valid: true, trustedByManifest: true }
    }
  };
}

test("integrated fresh-account baseline starts with zero assets and no inherited projects or companies", () => {
  const snapshot = buildFreshAccountSnapshot();
  const passive = assemblePassiveProjectCandidates(snapshot, [], { nowMs: snapshot.capturedAt });
  const founding = buildCompanyFoundingPlanFromSnapshot(snapshot, { reserve: 0 });
  const upgrades = buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, { reserve: 0 });

  assert.equal(passive.valid, true);
  assert.equal(passive.candidateCount, 0);
  assert.equal(passive.executionEnabled, false);

  assert.equal(founding.valid, true);
  assert.equal(founding.plan.availableSlots, 3);
  assert.equal(founding.plan.affordableCompanyCount, 0);
  assert.equal(founding.plan.waitingForTopSector, true);
  assert.equal(founding.plan.readyToBuyNextCompany, false);
  assert.equal(founding.plan.selectionPolicy,
    "highest_yield_sector_only_sequential_funding_no_cheaper_substitution");
  assert.equal(founding.executionEnabled, false);

  assert.equal(upgrades.valid, true);
  assert.equal(upgrades.reason, "no_owned_companies_yet");
  assert.equal(upgrades.candidateCount, 0);
  assert.equal(upgrades.executionEnabled, false);
});

test("fresh-account baseline refuses missing collections instead of converting them to empty state", () => {
  const snapshot = buildFreshAccountSnapshot();
  snapshot.projectsOwnedState = { valid: false, count: null };
  assert.equal(assemblePassiveProjectCandidates(snapshot, [], { nowMs: snapshot.capturedAt }).valid, false);

  const noEnhancements = buildFreshAccountSnapshot();
  noEnhancements.companyEnhancementsState = { valid: false, count: null };
  assert.equal(buildOwnedCompanyUpgradePlanFromSnapshot(noEnhancements, { reserve: 0 }).reason,
    "company_enhancements_unverified");
});
