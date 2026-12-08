import test from "node:test";
import assert from "node:assert/strict";
import {
  projectCost,
  computeBaseClickPower,
  computeBasePassiveIncome,
  applyStockDividendDiminishingReturns,
  computeAutoClickerGrossPerSecond,
  calculateEffectivePassiveIncome,
  calculatePassiveWealthMultiplier,
  calculateGlobalIncomeMultiplier,
  calculateStarterBoost,
  paybackSeconds,
  rankInvestmentCandidates,
  calculateTaxProfile,
  calculateVerifiedTaxProfile,
  calculateProjectMarginalNetIncome,
  calculateClickUpgradeMarginalValue,
  calculateCriticalClickMarginalValue,
  calculatePassiveSynergyMarginalValue,
  calculateHypeStabilizerMarginalValue,
  calculateTaxAccountantMarginalValue,
  calculateFeeReducerMarginalValue,
  stockDividendPaybackSeconds,
  roundTripBreakEvenRise,
  dailyMissionBase,
  dailyMissionReward,
  dailyGrandChestReward,
  calculateAuctionRelicValue
} from "../economy-core.mjs";
import { PROJECT_CATALOGUE } from "../project-catalogue.mjs";

test("project cost matches the game's floor(baseCost * multiplier^level) rule", () => {
  assert.equal(projectCost(85, 1.92, 0), 85);
  assert.equal(projectCost(85, 1.92, 1), Math.floor(85 * 1.92));
  assert.equal(projectCost(260, 1.56, 2), Math.floor(260 * 1.56 ** 2));
});

test("invalid and overflowing project costs fail closed", () => {
  assert.equal(projectCost(-1, 1.5, 0), Infinity);
  assert.equal(projectCost(100, -1, 0), Infinity);
  assert.equal(projectCost(1e299, 10, 2), Infinity);
});

test("base click power sums only click category projects", () => {
  const catalogue = [
    { id: "click_a", category: "click", clickBonus: 1.3 },
    { id: "passive", category: "project", incomePerSec: 10 }
  ];
  assert.equal(computeBaseClickPower({ click_a: 2, passive: 99 }, catalogue), 3.6);
});

test("live-source click catalogue reproduces the verified base click power", () => {
  const projectsOwned = {
    click_boost: 7,
    click_broker_terminal: 4,
    click_quant_algo: 3,
    click_ai_execution: 2,
    click_central_ops: 1
  };
  assert.deepEqual(
    (({ baseCost, clickBonus, unlockAtEarned }) => ({ baseCost, clickBonus, unlockAtEarned }))(
      PROJECT_CATALOGUE.find(item => item.id === "click_ai_execution")
    ),
    { baseCost: 35e5, clickBonus: 1600, unlockAtEarned: 15e5 }
  );
  assert.deepEqual(
    (({ baseCost, clickBonus, unlockAtEarned }) => ({ baseCost, clickBonus, unlockAtEarned }))(
      PROJECT_CATALOGUE.find(item => item.id === "click_central_ops")
    ),
    { baseCost: 85e6, clickBonus: 24000, unlockAtEarned: 35e6 }
  );
  assert.deepEqual(
    (({ baseCost, clickBonus, unlockAtEarned }) => ({ baseCost, clickBonus, unlockAtEarned }))(
      PROJECT_CATALOGUE.find(item => item.id === "click_imperial_desk")
    ),
    { baseCost: 25e8, clickBonus: 42e4, unlockAtEarned: 1e9 }
  );
  assert.equal(computeBaseClickPower(projectsOwned, PROJECT_CATALOGUE), 27453.1);
});

test("base passive includes synergy, capped stock dividends and external company dividends", () => {
  const catalogue = [{ id: "p", category: "project", incomePerSec: 10 }];
  assert.equal(computeBasePassiveIncome({
    projectsOwned: { p: 2 }, catalogue, companyStockDividends: 3,
    companyDividends: 7, passiveSynergyLevel: 2
  }), 32);
  assert.equal(applyStockDividendDiminishingReturns(200_000), 200_000);
  assert.ok(Math.abs(applyStockDividendDiminishingReturns(300_000) -
    (200_000 + Math.sqrt(100_000 * 200_000))) < 1e-9);
  assert.equal(applyStockDividendDiminishingReturns(100_000_000), 2_500_000);
  assert.equal(computeBasePassiveIncome({ companyStockDividends: 100_000_000 }), 2_500_000);
});


test("global income multiplier matches VIP, clan, temporary boost cap and penalty chain", () => {
  const result = calculateGlobalIncomeMultiplier({
    cashbackRate: 0.1,
    hasBlackCardVip: true,
    hasStarterCrownVip: true,
    hasWhalePass: true,
    clanIncomePct: 30,
    quizBoostActive: true,
    vipBoostActive: true,
    callBoostActive: true,
    wheelBoostActive: true,
    penalized: true
  });
  assert.equal(result.valid, true);
  assert.equal(result.vipFactor, 1.65);
  assert.equal(result.clanFactor, 1.2);
  assert.equal(result.baseFactor, 1.95);
  assert.equal(result.temporaryFactor, 1.65);
  assert.equal(result.penaltyFactor, 0.55);
  assert.ok(Math.abs(result.multiplier - (1.95 * 1.65 * 0.55)) < 1e-12);
  assert.equal(calculateGlobalIncomeMultiplier({ cashbackRate: null }).valid, false);
});

test("starter boost lasts strictly less than three minutes", () => {
  assert.deepEqual(calculateStarterBoost(1000, 1000), {
    valid: true, active: true, clickMultiplier: 1.5, passiveMultiplier: 1.35, remainingSec: 180
  });
  assert.equal(calculateStarterBoost(1000, 180999).active, true);
  assert.equal(calculateStarterBoost(1000, 181000).active, false);
  assert.equal(calculateStarterBoost(2000, 1000).active, false);
  assert.equal(calculateStarterBoost(null, 1000).active, null);
});

test("effective passive income follows verified game multiplier order and keeps auto-click separate", () => {
  const result = calculateEffectivePassiveIncome({
    basePassivePerSec: 100,
    globalIncomeMultiplier: 1.5,
    whalePassPassiveMultiplier: 1.2,
    luxuryPassiveFactor: 1.1,
    policyPassiveMultiplier: 0.98,
    activeInvestorBonusPct: 8,
    starterPassiveMultiplier: 1.05,
    vaultBoostMultiplier: 2,
    autoClickerGrossPerSec: 25,
    operatingCostPerSec: 30,
    idleCashTaxPerSec: 4,
    loanDragPerSec: 3
  });
  const expectedBase = 100 * 1.5 * 1.2 * 1.1;
  const expectedBoosted = expectedBase * 0.98 * 1.08 * 1.05 * 2;
  assert.equal(result.valid, true);
  assert.ok(Math.abs(result.prePolicyPassivePerSec - expectedBase) < 1e-9);
  assert.ok(Math.abs(result.boostedPassivePerSec - expectedBoosted) < 1e-9);
  assert.ok(Math.abs(result.grossPassivePerSec - (expectedBoosted + 25)) < 1e-9);
  assert.ok(Math.abs(result.effectivePassivePerSec - (expectedBoosted + 25 - 30)) < 1e-9);
  assert.ok(Math.abs(result.estimatedCashNetPerSec - (expectedBoosted + 25 - 30 - 4 - 3)) < 1e-9);
});

test("effective passive income blocks missing inputs and models bank freeze as zero income", () => {
  assert.deepEqual(calculateEffectivePassiveIncome({ basePassivePerSec: null }), {
    valid: false, reason: "base_passive_missing_or_invalid"
  });
  const frozen = calculateEffectivePassiveIncome({
    basePassivePerSec: 1000,
    autoClickerGrossPerSec: 50,
    operatingCostPerSec: 20,
    idleCashTaxPerSec: 10,
    loanDragPerSec: 5,
    bankFrozen: true
  });
  assert.equal(frozen.valid, true);
  assert.equal(frozen.grossPassivePerSec, 0);
  assert.equal(frozen.effectivePassivePerSec, 0);
  assert.equal(frozen.idleCashTaxPerSec, 10);
  assert.equal(frozen.loanDragPerSec, 5);
  assert.equal(frozen.estimatedCashNetPerSec, -15);
});

test("effective passive income rejects invalid multipliers and costs", () => {
  assert.equal(calculateEffectivePassiveIncome({
    basePassivePerSec: 100, globalIncomeMultiplier: null
  }).valid, false);
  assert.equal(calculateEffectivePassiveIncome({
    basePassivePerSec: 100, operatingCostPerSec: -1
  }).valid, false);
  assert.equal(calculateEffectivePassiveIncome({
    basePassivePerSec: 100, activeInvestorBonusPct: null
  }).valid, false);
});

test("auto-clicker gross contribution is 0.45 clicks/sec per level", () => {
  assert.equal(computeAutoClickerGrossPerSecond(2, 100), 90);
  assert.equal(computeAutoClickerGrossPerSecond(0, 100), 0);
});

test("payback rejects zero or invalid marginal net income", () => {
  assert.equal(paybackSeconds(100, 20), 5);
  assert.equal(paybackSeconds(100, 0), Infinity);
});

test("investment ranking respects reserve, horizon and net return", () => {
  const ranked = rankInvestmentCandidates([
    { id: "fast", cost: 100, marginalNetPerSec: 10 },
    { id: "slow", cost: 200, marginalNetPerSec: 1 },
    { id: "unaffordable", cost: 500, marginalNetPerSec: 100 },
    { id: "negative", cost: 20, marginalNetPerSec: -1 }
  ], { balance: 300, reserve: 100, horizonSeconds: 60 });
  assert.deepEqual(ranked.map(item => item.id), ["fast"]);
});

test("tax calculator matches shield, gold allowance and operating overhead", () => {
  const profile = calculateTaxProfile({
    balance: 500_000_000,
    netWorth: 1_000_000_000,
    portfolioValue: 400_000_000,
    goldValueEgp: 10_000_000,
    grossPassivePerSec: 100_000,
    policyId: "balanced"
  });
  assert.equal(profile.bracket.index, 4);
  assert.equal(profile.investedRatioPct, 40);
  assert.equal(profile.investmentShieldDiscountPct, 18);
  assert.equal(profile.activeInvestorBonusPct, 4);
  assert.equal(profile.goldExemptionBonus, 4_500_000);
  assert.equal(profile.idleCashAllowance, 84_500_000);
  assert.equal(profile.taxableIdleCash, 415_500_000);
  assert.ok(Math.abs(profile.effectiveTaxMultiplier - 0.82) < 1e-12);
  assert.ok(Math.abs(profile.effectiveOverheadRate - 0.123) < 1e-12);
  assert.ok(Math.abs(profile.operatingCostPerSec - 12_300) < 1e-8);
  assert.ok(Math.abs(profile.rawIdleCashTaxPerSec - 6_814.2) < 1e-8);
  assert.ok(Math.abs(profile.idleCashTaxPerSec - 6_814.2) < 1e-8);
});

test("tax policy multiplier increases aggressive tax and discounts tax shelter", () => {
  const input = { balance: 1_000_000_000, netWorth: 1_000_000_000, portfolioValue: 0, grossPassivePerSec: 1000 };
  const balanced = calculateTaxProfile({ ...input, policyId: "balanced" });
  const aggressive = calculateTaxProfile({ ...input, policyId: "aggressive" });
  const shelter = calculateTaxProfile({ ...input, policyId: "tax_shelter" });
  assert.equal(aggressive.effectiveTaxMultiplier, 1.32);
  assert.equal(shelter.effectiveTaxMultiplier, 0.8);
  assert.ok(aggressive.totalDrainPerSec > balanced.totalDrainPerSec);
  assert.ok(shelter.totalDrainPerSec < balanced.totalDrainPerSec);
});

test("stock dividend payback includes the initial purchase fee", () => {
  const payback = stockDividendPaybackSeconds(14000, 0.7, 0.024);
  assert.ok(Math.abs(payback - (14000 / 0.976 / 0.7)) < 1e-8);
  assert.equal(stockDividendPaybackSeconds(100, 0, 0.02), Infinity);
});

test("round-trip fee friction computes the required price rise", () => {
  assert.ok(Math.abs(roundTripBreakEvenRise(0.024) - (1 / (0.976 ** 2) - 1)) < 1e-12);
  assert.equal(roundTripBreakEvenRise(1), Infinity);
});

test("daily mission and grand chest rewards scale with net worth and cap", () => {
  assert.equal(dailyMissionBase(0), 700);
  assert.equal(dailyMissionReward(1_000_000_000, "click_sprint"), 13_500_000);
  assert.equal(dailyMissionReward(1_000_000_000, "community_action"), 22_500_000);
  assert.equal(dailyMissionReward(1_000_000_000, "unknown"), 0);
  assert.deepEqual(dailyGrandChestReward(1_000_000_000), {
    cash: 43_200_000, gems: 3, boostMultiplier: 1.65, boostDurationSec: 45
  });
  assert.equal(dailyMissionBase(1e15), 800_000_000);
});

test("auction relic valuation includes passive gain, tax and fee savings", () => {
  const result = calculateAuctionRelicValue({
    basePassiveBeforeRelicPerSec: 100_000,
    currentPassiveFactor: 1,
    passiveBonusPct: 20,
    policyPassiveMultiplier: 1,
    activeInvestorBonusPct: 0,
    taxInputs: {
      balance: 0,
      netWorth: 100_000_000,
      portfolioValue: 60_000_000,
      goldValueEgp: 0,
      policyId: "balanced"
    },
    relicTaxDiscountPct: 10,
    relicMarketFeeDiscountPct: 10,
    expectedBaseMarketFeesEgp: 1_000_000,
    durationDays: 3,
    bidAmount: 5_000_000
  });
  assert.ok(result.incrementalNetPerSec > 0);
  assert.ok(result.feeSavings > 0);
  assert.equal(result.bidAmount, 5_000_000);
  assert.equal(result.netValue, result.totalBenefit - 5_000_000);
});

test("auction relic valuation returns no passive benefit for zero base income", () => {
  const result = calculateAuctionRelicValue({ basePassiveBeforeRelicPerSec: 0, durationDays: 5, bidAmount: 100 });
  assert.equal(result.passiveBenefit, 0);
  assert.equal(result.netValue, -100);
});


test("project purchase eligibility mirrors first-purchase unlock, prestige bypass and max level", async () => {
  const { evaluateProjectPurchase } = await import("../economy-core.mjs");
  const catalogue = [{ id: "project_a", baseCost: 100, costMultiplier: 2, incomePerSec: 5, unlockAtEarned: 500, maxLevel: 2 }];
  const base = { id: "project_a", balance: 500, totalEarned: 100, prestigeCount: 0, projectsOwned: {}, catalogue };
  assert.equal(evaluateProjectPurchase(base).reason, "locked_by_total_earned");
  assert.equal(evaluateProjectPurchase({ ...base, totalEarned: 500 }).cost, 100);
  assert.equal(evaluateProjectPurchase({ ...base, totalEarned: 500 }).canBuy, true);
  assert.equal(evaluateProjectPurchase({ ...base, prestigeCount: 1 }).canBuy, true);
  assert.equal(evaluateProjectPurchase({ ...base, projectsOwned: { project_a: 1 } }).canBuy, true);
  assert.equal(evaluateProjectPurchase({ ...base, projectsOwned: { project_a: 2 } }).reason, "max_level_reached");
});

test("project purchase eligibility uses current level cost and rejects insufficient or malformed state", async () => {
  const { evaluateProjectPurchase } = await import("../economy-core.mjs");
  const catalogue = [{ id: "p", baseCost: 100, costMultiplier: 1.5, unlockAtEarned: 0 }];
  const base = { id: "p", balance: 149, totalEarned: 0, prestigeCount: 0, projectsOwned: { p: 1 }, catalogue };
  const blocked = evaluateProjectPurchase(base);
  assert.equal(blocked.reason, "insufficient_balance");
  assert.equal(blocked.cost, 150);
  assert.equal(evaluateProjectPurchase({ ...base, balance: 150 }).canBuy, true);
  assert.equal(evaluateProjectPurchase({ ...base, balance: null }).valid, false);
  assert.equal(evaluateProjectPurchase({ ...base, projectsOwned: { p: 0.5 } }).reason, "invalid_owned_level");
  assert.equal(evaluateProjectPurchase({ ...base, catalogue: [] }).valid, false);
});


test("effective click value and auto-clicker follow distinct verified multiplier chains", async () => {
  const { calculateEffectiveClickIncome } = await import("../economy-core.mjs");
  const result = calculateEffectiveClickIncome({
    baseClickPower: 10, basePassivePerSec: 1000,
    globalIncomeMultiplier: 2, hypeMultiplier: 2.1, luxuryClickFactor: 1.2,
    flashEventClickMultiplier: 1.1, policyClickMultiplier: 0.9,
    starterClickMultiplier: 1.5, vaultBoostMultiplier: 2, autoClickerLevel: 2
  });
  const factors = 2 * 1.2 * 1.1 * 0.9 * 1.5 * 2;
  assert.equal(result.valid, true);
  assert.ok(Math.abs(result.clickValue - ((10 + 1000 * 0.0012) * factors * 2.1)) < 1e-9);
  assert.ok(Math.abs(result.autoClickerGrossPerSec - (2 * 0.45 * 10 * factors)) < 1e-9);
  assert.notEqual(result.clickValue, result.autoClickerGrossPerSec);
});

test("effective click income applies minimum floor, excludes hype from auto-click and respects bank freeze", async () => {
  const { calculateEffectiveClickIncome } = await import("../economy-core.mjs");
  const low = calculateEffectiveClickIncome({ baseClickPower: 0, basePassivePerSec: 0, autoClickerLevel: 1, hypeMultiplier: 2.1 });
  assert.equal(low.clickValue, 1);
  assert.equal(low.autoClickerGrossPerSec, 0.45);
  const frozen = calculateEffectiveClickIncome({ baseClickPower: 100, basePassivePerSec: 1000, autoClickerLevel: 3, bankFrozen: true });
  assert.equal(frozen.clickValue, 0);
  assert.equal(frozen.autoClickerGrossPerSec, 0);
  assert.equal(calculateEffectiveClickIncome({ baseClickPower: null, basePassivePerSec: 1 }).valid, false);
  assert.equal(calculateEffectiveClickIncome({ baseClickPower: 1, basePassivePerSec: 1, autoClickerLevel: 0.5 }).valid, false);
});



test("verified tax profile rejects missing or malformed inputs instead of silently treating them as zero", () => {
  const valid = { balance: 1_000_000, netWorth: 2_000_000, portfolioValue: 1_000_000, goldValueEgp: 100_000, grossPassivePerSec: 500, policyId: "balanced", hasTycoonVip: false, extraTaxDiscountPct: 0 };
  assert.equal(calculateVerifiedTaxProfile(valid).valid, true);
  assert.equal(calculateVerifiedTaxProfile({ ...valid, balance: null }).reason, "missing_balance");
  assert.equal(calculateVerifiedTaxProfile({ ...valid, netWorth: -1 }).reason, "invalid_netWorth");
  assert.equal(calculateVerifiedTaxProfile({ ...valid, policyId: "unknown" }).reason, "invalid_policyId");
  assert.equal(calculateVerifiedTaxProfile({ ...valid, hasTycoonVip: 0 }).reason, "invalid_hasTycoonVip");
  assert.equal(calculateVerifiedTaxProfile({ ...valid, extraTaxDiscountPct: 46 }).valid, true);
  assert.ok(Math.abs(calculateVerifiedTaxProfile({ ...valid, extraTaxDiscountPct: 46 }).effectiveTaxMultiplier - 0.451) < 1e-12);
});

test("verified upgrade catalogue contains all 25 source entries with category-specific required fields", async () => {
  const { PROJECT_CATALOGUE } = await import("../project-catalogue.mjs");
  assert.equal(PROJECT_CATALOGUE.length, 25);
  assert.equal(PROJECT_CATALOGUE.filter(item => item.category === "project").length, 11);
  assert.equal(PROJECT_CATALOGUE.filter(item => item.category === "click").length, 6);
  assert.equal(PROJECT_CATALOGUE.filter(item => item.category === "special").length, 8);
  for (const item of PROJECT_CATALOGUE) {
    assert.ok(item.id && Number.isFinite(item.baseCost) && Number.isFinite(item.costMultiplier) && Number.isFinite(item.unlockAtEarned));
    if (item.category === "project") assert.ok(Number.isFinite(item.incomePerSec));
    if (item.category === "click") assert.ok(Number.isFinite(item.clickBonus));
    if (item.maxLevel !== undefined) assert.ok(Number.isInteger(item.maxLevel) && item.maxLevel > 0);
  }
});


test("project marginal ROI includes synergy, multiplier chain, overhead and idle-cash tax changes", () => {
  const result = calculateProjectMarginalNetIncome({
    cost: 100_000, projectIncomePerSec: 100, currentBasePassivePerSec: 500,
    passiveSynergyLevel: 2, balance: 1_000_000, netWorth: 2_000_000,
    portfolioValue: 1_000_000, goldValueEgp: 100_000,
    globalIncomeMultiplier: 1.2, whalePassPassiveMultiplier: 1,
    luxuryPassiveFactor: 1.1, policyPassiveMultiplier: 1,
    activeInvestorBonusPct: 8, starterPassiveMultiplier: 1,
    vaultBoostMultiplier: 1, policyId: "balanced", hasTycoonVip: false,
    extraTaxDiscountPct: 0
  });
  assert.equal(result.valid, true);
  assert.ok(Math.abs(result.addedBasePassive - 110) < 1e-9);
  assert.ok(result.marginalNetPerSec > 0);
  assert.ok(Math.abs(result.paybackSeconds - 100_000 / result.marginalNetPerSec) < 1e-9);
  assert.ok(result.afterTax.operatingCostPerSec > result.beforeTax.operatingCostPerSec);
});

test("project marginal ROI fails closed for incomplete or unaffordable snapshots and freezes at zero", () => {
  const base = { cost: 100, projectIncomePerSec: 10, currentBasePassivePerSec: 20,
    passiveSynergyLevel: 0, balance: 1000, netWorth: 2000, portfolioValue: 500,
    goldValueEgp: 0, globalIncomeMultiplier: 1, whalePassPassiveMultiplier: 1,
    luxuryPassiveFactor: 1, policyPassiveMultiplier: 1, activeInvestorBonusPct: 0,
    starterPassiveMultiplier: 1, vaultBoostMultiplier: 1, policyId: "balanced",
    hasTycoonVip: false, extraTaxDiscountPct: 0 };
  assert.equal(calculateProjectMarginalNetIncome({ ...base, balance: null }).valid, false);
  assert.equal(calculateProjectMarginalNetIncome({ ...base, cost: 2000 }).reason, "unaffordable_or_invalid_cost");
  const frozen = calculateProjectMarginalNetIncome({ ...base, bankFrozen: true });
  assert.equal(frozen.valid, true);
  assert.equal(frozen.marginalNetPerSec, 0);
  assert.equal(frozen.paybackSeconds, Infinity);
});


test("click upgrade value combines measured manual clicks and incremental auto-clicker power", () => {
  const result = calculateClickUpgradeMarginalValue({
    baseClickPower: 10, basePassivePerSec: 1000, clickBonus: 5,
    manualClicksPerSec: 2, autoClickerLevel: 3,
    globalIncomeMultiplier: 1.5, hypeMultiplier: 2,
    luxuryClickFactor: 1.1, flashEventClickMultiplier: 1,
    policyClickMultiplier: 1, starterClickMultiplier: 1,
    vaultBoostMultiplier: 1, sessionSeconds: 3600
  });
  assert.equal(result.valid, true);
  assert.ok(Math.abs(result.marginalClickValue - 16.5) < 1e-9);
  assert.ok(Math.abs(result.marginalAutoClickPerSec - 11.1375) < 1e-9);
  assert.ok(Math.abs(result.marginalGrossPerSec - (33 + 11.1375)) < 1e-9);
  assert.ok(Math.abs(result.sessionValue - result.marginalGrossPerSec * 3600) < 1e-8);
});

test("click upgrade value requires measured activity and treats bank freeze as zero", () => {
  const base = { baseClickPower: 1, basePassivePerSec: 0, clickBonus: 2,
    manualClicksPerSec: 1, autoClickerLevel: 1, sessionSeconds: 60 };
  assert.equal(calculateClickUpgradeMarginalValue({ ...base, manualClicksPerSec: null }).valid, false);
  const frozen = calculateClickUpgradeMarginalValue({ ...base, bankFrozen: true });
  assert.equal(frozen.valid, true);
  assert.equal(frozen.marginalGrossPerSec, 0);
  assert.equal(frozen.sessionValue, 0);
});


test("critical-click chance and multiplier upgrades use source-level expected value", () => {
  const chance = calculateCriticalClickMarginalValue({ upgradeType: "crit_clicks", baseClickValue: 100, manualClicksPerSec: 2, critClicksLevel: 0, critMultiplierLevel: 0 });
  assert.equal(chance.valid, true);
  assert.ok(Math.abs(chance.marginalPerClick - 29.25) < 1e-9);
  const multiplierFirst = calculateCriticalClickMarginalValue({ upgradeType: "crit_multiplier", baseClickValue: 100, manualClicksPerSec: 2, critClicksLevel: 2, critMultiplierLevel: 0 });
  assert.equal(multiplierFirst.marginalPerClick, 0);
  const multiplierSecond = calculateCriticalClickMarginalValue({ upgradeType: "crit_multiplier", baseClickValue: 100, manualClicksPerSec: 2, critClicksLevel: 2, critMultiplierLevel: 1 });
  assert.ok(Math.abs(multiplierSecond.marginalPerClick - 13.5) < 1e-9);
  const maxed = calculateCriticalClickMarginalValue({ upgradeType: "crit_clicks", baseClickValue: 1, manualClicksPerSec: 1, critClicksLevel: 5, critMultiplierLevel: 0 });
  assert.equal(maxed.canUpgrade, false);
  assert.equal(maxed.reason, "max_level_reached");
});


test("passive synergy values only the 5% increment to project income", () => {
  const result = calculatePassiveSynergyMarginalValue({
    cost: 1_000_000,
    currentProjectIncomePerSec: 1_000,
    currentBasePassivePerSec: 1_100,
    passiveSynergyLevel: 2,
    balance: 5_000_000,
    netWorth: 6_000_000,
    portfolioValue: 1_000_000,
    goldValueEgp: 0,
    globalIncomeMultiplier: 1,
    whalePassPassiveMultiplier: 1,
    luxuryPassiveFactor: 1,
    policyPassiveMultiplier: 1,
    activeInvestorBonusPct: 0,
    starterPassiveMultiplier: 1,
    vaultBoostMultiplier: 1,
    policyId: "balanced",
    hasTycoonVip: false,
    extraTaxDiscountPct: 0
  });
  assert.equal(result.valid, true);
  assert.equal(result.canUpgrade, true);
  assert.equal(result.upgradeType, "special_passive_synergy");
  assert.equal(result.addedBasePassive, 50);
  assert.equal(result.nextLevel, 3);
  assert.ok(result.marginalNetPerSec > 0);
});

test("passive synergy rejects incomplete inputs and blocks max level", () => {
  assert.equal(calculatePassiveSynergyMarginalValue({}).valid, false);
  const maxed = calculatePassiveSynergyMarginalValue({
    currentProjectIncomePerSec: 100,
    currentBasePassivePerSec: 100,
    passiveSynergyLevel: 5
  });
  assert.equal(maxed.valid, true);
  assert.equal(maxed.canUpgrade, false);
  assert.equal(maxed.reason, "max_level_reached");
});


test("hype stabilizer values its verified +2s fever duration using observed active clicks", () => {
  const result = calculateHypeStabilizerMarginalValue({
    cost: 75_000,
    currentLevel: 1,
    feverActivationsPerHour: 6,
    acceptedClicksPerSecDuringFever: 2,
    baseClickValue: 100,
    feverClickMultiplier: 2.1,
    measuredExtraFeverSecondsPerActivationFromDecay: 0
  });
  assert.equal(result.valid, true);
  assert.equal(result.nextLevel, 2);
  assert.equal(result.additionalFeverSecondsPerHour, 12);
  assert.ok(Math.abs(result.incrementalClickValue - 110) < 1e-9);
  assert.ok(Math.abs(result.marginalGrossPerHour - 2640) < 1e-9);
  assert.ok(Math.abs(result.paybackHours - (75000 / 2640)) < 1e-9);
});

test("hype stabilizer fails closed without measurements and freezes during bank freeze", () => {
  const base = { cost: 1000, currentLevel: 0, feverActivationsPerHour: 2,
    acceptedClicksPerSecDuringFever: 1, baseClickValue: 10, feverClickMultiplier: 2.1 };
  assert.equal(calculateHypeStabilizerMarginalValue({ ...base, acceptedClicksPerSecDuringFever: null }).valid, false);
  assert.equal(calculateHypeStabilizerMarginalValue({ ...base, feverClickMultiplier: 0.9 }).reason, "invalid_feverClickMultiplier");
  const frozen = calculateHypeStabilizerMarginalValue({ ...base, bankFrozen: true });
  assert.equal(frozen.valid, true);
  assert.equal(frozen.marginalGrossPerHour, 0);
  assert.equal(frozen.paybackHours, Infinity);
  const maxed = calculateHypeStabilizerMarginalValue({ ...base, currentLevel: 4 });
  assert.equal(maxed.canUpgrade, false);
  assert.equal(maxed.reason, "max_level_reached");
});


test("tax accountant values the next +6 percentage-point discount using before/after tax profiles", () => {
  const result = calculateTaxAccountantMarginalValue({
    cost: 140_000,
    currentLevel: 0,
    balance: 2_000_000,
    netWorth: 3_000_000,
    portfolioValue: 1_000_000,
    goldValueEgp: 0,
    grossPassivePerSec: 100_000,
    policyId: "balanced",
    hasTycoonVip: false,
    currentExtraTaxDiscountPct: 0
  });
  assert.equal(result.valid, true);
  assert.equal(result.canUpgrade, true);
  assert.equal(result.nextDiscount, 6);
  assert.ok(result.marginalDrainReductionPerSec > 0);
  assert.ok(result.paybackSeconds > 0);
});

test("tax accountant respects combined discount cap, max level, affordability and missing inputs", () => {
  const base = { cost: 1000, currentLevel: 1, balance: 10_000, netWorth: 20_000,
    portfolioValue: 5_000, goldValueEgp: 0, grossPassivePerSec: 100,
    policyId: "balanced", hasTycoonVip: false, currentExtraTaxDiscountPct: 42 };
  const capped = calculateTaxAccountantMarginalValue(base);
  assert.equal(capped.valid, true);
  assert.equal(capped.nextDiscount, 45);
  const maxed = calculateTaxAccountantMarginalValue({ ...base, currentLevel: 5 });
  assert.equal(maxed.canUpgrade, false);
  assert.equal(maxed.reason, "max_level_reached");
  assert.equal(calculateTaxAccountantMarginalValue({ ...base, balance: 500 }).reason, "unaffordable_or_invalid_cost");
  assert.equal(calculateTaxAccountantMarginalValue({ ...base, grossPassivePerSec: null }).valid, false);
});


test("fee reducer values only measured trading fees after the separate luxury fee factor", () => {
  const result = calculateFeeReducerMarginalValue({
    cost: 260_000,
    spendableBalance: 1_000_000,
    currentLevel: 1,
    crisisRadarVip: false,
    expectedBaseTradingFeesPerHour: 10_000,
    luxuryMarketFeeFactor: 0.8
  });
  assert.equal(result.valid, true);
  assert.equal(result.currentFeeMultiplier, 0.9);
  assert.equal(result.nextFeeMultiplier, 0.8);
  assert.ok(Math.abs(result.marginalFeeSavingsPerHour - 800) < 1e-9);
  assert.ok(Math.abs(result.paybackHours - 325) < 1e-9);
});

test("fee reducer respects crisis-radar VIP floor, max level, affordability and zero volume", () => {
  const base = { cost: 1000, spendableBalance: 5000, currentLevel: 4,
    crisisRadarVip: true, expectedBaseTradingFeesPerHour: 1000 };
  const floor = calculateFeeReducerMarginalValue(base);
  assert.equal(floor.canUpgrade, true);
  assert.ok(Math.abs(floor.currentFeeMultiplier - 0.4) < 1e-9);
  assert.ok(Math.abs(floor.nextFeeMultiplier - 0.3) < 1e-9);
  const maxed = calculateFeeReducerMarginalValue({ ...base, currentLevel: 5 });
  assert.equal(maxed.canUpgrade, false);
  const noVolume = calculateFeeReducerMarginalValue({ ...base, currentLevel: 0, expectedBaseTradingFeesPerHour: 0 });
  assert.equal(noVolume.canUpgrade, false);
  assert.equal(noVolume.reason, "fee_floor_or_no_trading_volume");
  assert.equal(calculateFeeReducerMarginalValue({ ...base, spendableBalance: 10 }).reason, "unaffordable_or_invalid_cost");
});

test("auto-clicker calculation accepts a source-extracted per-level multiplier", () => {
  assert.equal(computeAutoClickerGrossPerSecond(2, 10, 0.7), 14);
  assert.equal(computeAutoClickerGrossPerSecond(2, 10, 0.45), 9);
  assert.ok(Number.isNaN(computeAutoClickerGrossPerSecond(2, 10, null)));
});

test("tax profile consumes extracted tax brackets, policy multipliers and tax-model constants", () => {
  const sourceParameters = {
    valid: true,
    parameters: {
      taxBrackets: [{ index: 0, name: "dynamic", minNetWorth: 0,
        idleCashAllowance: 100, idleCashRatePerMin: 0.01, operatingOverheadRate: 0.2 }],
      financialPolicies: [{ id: "balanced", clickMult: 1, passiveMult: 1, taxMult: 2 }],
      taxModel: {
        investmentShieldThresholds: [{ minPct: 50, discountPct: 10 }],
        activeInvestorThresholds: [{ minPct: 50, bonusPct: 7 }],
        goldExemptionMultiplier: 0.5, extraTaxDiscountCapPct: 20,
        minimumTaxMultiplier: 0.1, secondsPerMinute: 30, operatingOverheadCap: 0.3
      }
    }
  };
  const profile = calculateTaxProfile({
    balance: 1000, netWorth: 1000, portfolioValue: 500, goldValueEgp: 100,
    grossPassivePerSec: 10, policyId: "balanced", hasTycoonVip: false,
    extraTaxDiscountPct: 50, sourceParameters
  });
  assert.equal(profile.valid, true);
  assert.equal(profile.bracket.name, "dynamic");
  assert.equal(profile.investmentShieldDiscountPct, 10);
  assert.equal(profile.activeInvestorBonusPct, 7);
  assert.equal(profile.goldExemptionBonus, 50);
  assert.ok(Math.abs(profile.effectiveTaxMultiplier - 1.44) < 1e-9);
  assert.ok(Math.abs(profile.idleCashTaxPerSec - 0.408) < 1e-9);
  assert.ok(Math.abs(profile.operatingCostPerSec - 2.88) < 1e-9);
});

test("auction relic valuation uses source-extracted tax and market-fee caps", () => {
  const sourceParameters = {
    valid: true,
    parameters: {
      taxBrackets: [{ index: 0, minNetWorth: 0, idleCashAllowance: 0,
        idleCashRatePerMin: 0, operatingOverheadRate: 0 }],
      financialPolicies: [{ id: "balanced", clickMult: 1, passiveMult: 1, taxMult: 1 }],
      taxModel: {
        investmentShieldThresholds: [], activeInvestorThresholds: [],
        goldExemptionMultiplier: 0, extraTaxDiscountCapPct: 20,
        minimumTaxMultiplier: 0.1, secondsPerMinute: 60, operatingOverheadCap: 0.5
      },
      luxuryCaps: { marketFeeFloor: 0.7, marketFeeDiscountPct: 20 }
    }
  };
  const result = calculateAuctionRelicValue({
    basePassiveBeforeRelicPerSec: 10, currentPassiveFactor: 1, passiveBonusPct: 10,
    policyPassiveMultiplier: 1, activeInvestorBonusPct: 0, otherIncomeMultiplier: 1,
    taxInputs: { balance: 1000, netWorth: 1000, portfolioValue: 0, goldValueEgp: 0,
      policyId: "balanced", hasTycoonVip: false, extraTaxDiscountPct: 0 },
    currentMarketDiscountPct: 0, relicMarketFeeDiscountPct: 50,
    expectedBaseMarketFeesEgp: 200, durationDays: 1, bidAmount: 0,
    sourceParameters
  });
  assert.ok(Math.abs(result.feeSavings - 40) < 1e-9);
  assert.equal(result.passiveBenefit, 86400);
  assert.equal(result.totalBenefit, 86440);
});


test("passive wealth penalty follows the current game's two logarithmic bands and floors", () => {
  const parameters = {
    threshold1: 50_000_000_000,
    threshold2: 1_000_000_000_000,
    firstFloor: 0.45,
    firstSlope: 0.45,
    secondFloor: 0.15,
    secondBase: 0.45,
    secondSlope: 0.7
  };
  assert.equal(calculatePassiveWealthMultiplier(50_000_000_000, parameters), 1);
  assert.ok(Math.abs(calculatePassiveWealthMultiplier(500_000_000_000, parameters) -
    (1 / (1 + Math.log10(10) * 0.45))) < 1e-12);
  assert.ok(Math.abs(calculatePassiveWealthMultiplier(2_000_000_000_000, parameters) -
    (0.45 / (1 + Math.log10(2) * 0.7))) < 1e-12);
  assert.equal(calculatePassiveWealthMultiplier(1e30, parameters), 0.15);
  assert.equal(calculatePassiveWealthMultiplier(null, parameters), null);
});

test("effective passive income applies the global multiplier cap and wealth penalty", () => {
  const result = calculateEffectivePassiveIncome({
    basePassivePerSec: 100,
    globalIncomeMultiplier: 2,
    luxuryPassiveFactor: 2,
    policyPassiveMultiplier: 2,
    starterPassiveMultiplier: 2,
    globalPassiveMultiplierCap: 5.5,
    passiveWealthMultiplier: 0.5,
    autoClickerGrossPerSec: 10,
    operatingCostPerSec: 10
  });
  assert.equal(result.valid, true);
  assert.equal(result.rawPassiveMultiplier, 16);
  assert.equal(result.cappedPassiveMultiplier, 5.5);
  assert.equal(result.boostedPassivePerSec, 275);
  assert.equal(result.grossPassivePerSec, 285);
  assert.equal(result.effectivePassivePerSec, 275);
});


test("source-defined idle-cash tax protection cap is applied instead of the legacy 35 percent cap", () => {
  const sourceParameters = {
    valid: true,
    parameters: {
      taxBrackets: [{ index: 0, name: "dynamic", minNetWorth: 0,
        idleCashAllowance: 100, idleCashRatePerMin: 0.01, operatingOverheadRate: 0.2 }],
      financialPolicies: [{ id: "balanced", clickMult: 1, passiveMult: 1, taxMult: 2 }],
      taxModel: {
        investmentShieldThresholds: [{ minPct: 50, discountPct: 10 }],
        activeInvestorThresholds: [{ minPct: 50, bonusPct: 7 }],
        goldExemptionMultiplier: 0.5, extraTaxDiscountCapPct: 20,
        minimumTaxMultiplier: 0.1, secondsPerMinute: 30, operatingOverheadCap: 0.3,
        idleCashTaxPassiveCapPct: 30
      }
    }
  };
  const profile = calculateTaxProfile({
    balance: 1000, netWorth: 1000, portfolioValue: 500, goldValueEgp: 100,
    grossPassivePerSec: 1, policyId: "balanced", hasTycoonVip: false,
    extraTaxDiscountPct: 50, sourceParameters
  });
  assert.equal(profile.valid, true);
  assert.ok(Math.abs(profile.operatingCostPerSec - 0.288) < 1e-9);
  assert.ok(Math.abs(profile.idleCashTaxPerSec - 0.3) < 1e-9);
});


test("December 8 wealth penalty applies the additional curved term in its first logarithmic band", () => {
  const parameters = {
    threshold1: 1e10, threshold2: 1e12, firstFloor: 0.16, firstSlope: 1.38,
    excessLogStart: 0.8, excessLogPower: 1.5, excessLogSlope: 1.2,
    secondFloor: 0.07, secondBase: 0.16, secondSlope: 0.85
  };
  const log = Math.log10(1e12 / 1e10);
  const expected = Math.max(0.16,
    1 / (1 + log * 1.38 + Math.max(0, log - 0.8) ** 1.5 * 1.2));
  assert.ok(Math.abs(calculatePassiveWealthMultiplier(1e12, parameters) - expected) < 1e-12);
  assert.equal(calculatePassiveWealthMultiplier(1e10, parameters), 1);
});

test("December 8 net passive subtracts the lesser of 45 percent gross and operating cost", () => {
  const result = calculateEffectivePassiveIncome({
    basePassivePerSec: 100,
    globalIncomeMultiplier: 1,
    globalPassiveMultiplierCap: 3.8,
    passiveWealthMultiplier: 1,
    operatingCostPerSec: 60,
    idleCashTaxPerSec: 5,
    loanDragPerSec: 0
  });
  assert.equal(result.grossPassivePerSec, 100);
  assert.equal(result.incomeTaxPerSec, 45);
  assert.equal(result.effectivePassivePerSec, 55);
  assert.equal(result.estimatedCashNetPerSec, 50);
});
