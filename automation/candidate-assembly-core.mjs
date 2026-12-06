/**
 * Observer-driven assembly of comparable recurring passive-project opportunities.
 * This module is read-only: it values only affordable project levels from one
 * source-verified snapshot. It does not authorize purchases or infer reserves.
 */
import { calculateProjectMarginalNetIncome } from "./economy-core.mjs";

function finiteNonNegative(value) {
  if (value === null || value === undefined || typeof value === "boolean" ||
      (typeof value === "string" && value.trim() === "")) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function assemblePassiveProjectCandidates(snapshot, catalogue, options = {}) {
  const now = finiteNonNegative(options.nowMs ?? snapshot?.capturedAt);
  const invalid = reason => ({
    valid: false, reason, capturedAtMs: now, candidates: [], ranked: [],
    rankingBasis: "incremental_net_recurring_egp_per_hour",
    actionMode: "advisory_only", executionEnabled: false
  });
  const sourceCompatibilityVerified = snapshot?.sourceGuard?.compatibility === "verified" ||
    (snapshot?.sourceGuard?.compatibility === "verified_dynamic" &&
      snapshot?.sourceGuard?.semanticRevalidation?.valid === true);
  if (!snapshot || typeof snapshot !== "object" || !Array.isArray(catalogue) ||
      now === null || snapshot.localSaveVerified !== true ||
      !sourceCompatibilityVerified ||
      snapshot.sourceGuard?.economicParameters?.valid !== true ||
      snapshot.sourceGuard?.economicParameters?.trustedByManifest !== true) {
    return invalid("source_or_local_snapshot_not_verified");
  }
  const purchase = snapshot.projectPurchasePreview;
  const base = snapshot.basePassiveIncomeSnapshot;
  const effective = snapshot.effectivePassiveIncomeSnapshot;
  const external = snapshot.externalIncomeRuntime;
  const policy = snapshot.financialPolicySnapshot;
  const timed = snapshot.timedGameEffects;
  const projects = snapshot.projectsOwned;
  if (purchase?.valid !== true || !Array.isArray(purchase.candidates) ||
      base?.valid !== true || effective?.valid !== true ||
      external?.valid !== true || policy?.valid !== true ||
      timed?.valid !== true || !projects || typeof projects !== "object" ||
      Array.isArray(projects) || snapshot.projectsOwnedState?.valid !== true ||
      !Number.isInteger(snapshot.projectsOwnedState.count) ||
      snapshot.projectsOwnedState.count !== Object.keys(projects).length) {
    return invalid("required_economic_snapshot_incomplete");
  }

  const balance = finiteNonNegative(snapshot.balance);
  const goldGrams = finiteNonNegative(snapshot.goldGrams);
  const goldPrice = finiteNonNegative(snapshot.goldPrice);
  const synergyLevel = finiteNonNegative(projects.special_passive_synergy ?? 0);
  const bankFreeze = timed.effects?.bankFreezeUntil;
  if (balance === null || goldGrams === null || goldPrice === null ||
      synergyLevel === null || !Number.isInteger(synergyLevel) ||
      bankFreeze?.valid !== true || typeof bankFreeze.active !== "boolean" ||
      !Array.isArray(external.vipItems) ||
      typeof effective.hasTycoonVip === "boolean" && effective.hasTycoonVip !== external.vipItems.includes("vip_tycoon_license")) {
    return invalid("required_project_valuation_inputs_invalid");
  }

  const byId = new Map(catalogue.filter(item => item && typeof item.id === "string").map(item => [item.id, item]));
  const candidates = [];
  const rejected = [];
  for (const preview of purchase.candidates) {
    if (preview?.category !== "project") continue;
    const item = byId.get(preview.id);
    if (!item || !Number.isFinite(item.incomePerSec) || item.incomePerSec <= 0) {
      rejected.push({ id: preview.id ?? null, reason: "project_catalogue_invalid" });
      continue;
    }
    if (preview.valid !== true || preview.canBuy !== true) {
      rejected.push({ id: preview.id, reason: preview.reason || "not_currently_purchase_eligible" });
      continue;
    }
    if (!Number.isFinite(preview.cost) || preview.cost <= 0) {
      rejected.push({ id: preview.id, reason: "project_cost_invalid" });
      continue;
    }
    const value = calculateProjectMarginalNetIncome({
      cost: preview.cost,
      projectIncomePerSec: item.incomePerSec,
      currentBasePassivePerSec: base.basePassivePerSec,
      passiveSynergyLevel: synergyLevel,
      balance,
      netWorth: effective.netWorth,
      portfolioValue: effective.portfolioValue,
      goldValueEgp: goldGrams * goldPrice,
      globalIncomeMultiplier: effective.globalIncomeMultiplier,
      whalePassPassiveMultiplier: 1,
      luxuryPassiveFactor: effective.luxuryPassiveFactor,
      policyPassiveMultiplier: effective.policyPassiveMultiplier,
      activeInvestorBonusPct: effective.activeInvestorBonusPct,
      starterPassiveMultiplier: effective.starterPassiveMultiplier,
      vaultBoostMultiplier: effective.vaultMultiplier,
      policyId: policy.policyId,
      hasTycoonVip: external.vipItems.includes("vip_tycoon_license"),
      extraTaxDiscountPct: effective.extraTaxDiscountPct,
      bankFrozen: bankFreeze.active
    });
    if (!value.valid || !Number.isFinite(value.marginalNetPerSec) ||
        value.marginalNetPerSec <= 0) {
      rejected.push({ id: preview.id, reason: value.reason || (bankFreeze.active
        ? "bank_frozen_no_recurring_cashflow" : "non_positive_or_invalid_marginal_net_income") });
      continue;
    }
    const netPerHour = value.marginalNetPerSec * 3600;
    const paybackHours = preview.cost / netPerHour;
    if (!Number.isFinite(netPerHour) || netPerHour <= 0 || !Number.isFinite(paybackHours)) {
      rejected.push({ id: preview.id, reason: "project_hourly_value_overflow" });
      continue;
    }
    candidates.push({
      id: item.id, name: item.name, category: "project",
      cost: preview.cost, currentLevel: preview.level,
      addedBasePassivePerSec: value.addedBasePassive,
      marginalNetPerSec: value.marginalNetPerSec,
      expectedNetValuePerHour: netPerHour,
      paybackHours,
      metricBasis: "incremental_after_tax_recurring_cashflow",
      capturedAtMs: now,
      source: "verified_game_formula + source_manifest + one_local_observer_snapshot",
      confidence: null,
      reserveChecked: false,
      automationEligible: false
    });
  }
  candidates.sort((a, b) => b.expectedNetValuePerHour - a.expectedNetValuePerHour ||
    a.paybackHours - b.paybackHours || a.cost - b.cost);
  return {
    valid: true, reason: null, capturedAtMs: now,
    candidateCount: candidates.length, rejectedCount: rejected.length,
    candidates, ranked: candidates, rejected,
    rankingBasis: "incremental_net_recurring_egp_per_hour",
    confidenceAdjusted: false, reserveChecked: false,
    actionMode: "advisory_only", executionEnabled: false
  };
}
