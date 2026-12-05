import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  calculateGlobalIncomeMultiplier,
  computeBasePassiveIncome,
  calculatePassiveWealthMultiplier,
  calculateEffectivePassiveIncome,
  calculateTaxProfile
} from "../economy-core.mjs";
import { extractSourceEconomicParameters } from "../source-drift-inspector.mjs";

async function readCurrentBuildParameters() {
  const source = await readFile(
    new URL("./fixtures/current-build-2026-12-05-income-fragments.txt", import.meta.url),
    "utf8"
  );
  const parsed = extractSourceEconomicParameters(
    source,
    "/assets/index-BYe1eSQ7.js"
  );
  assert.equal(parsed.partialValid, true, JSON.stringify(parsed.sectionsValid));
  assert.ok(Object.values(parsed.sectionsValid).every(Boolean), JSON.stringify(parsed.sectionsValid));
  // The fixture validates parser-to-calculator wiring. Runtime authorization still
  // depends on the independent exact-manifest and live-session gates.
  return { ...parsed, valid: true };
}

test("current-build parsed cashback and VIP/clan/boost values drive the global multiplier", async () => {
  const source = await readCurrentBuildParameters();
  const topCashbackRate = source.parameters.cashbackTiers.at(-1).cashbackRate;
  assert.equal(topCashbackRate, 0.18);

  const result = calculateGlobalIncomeMultiplier({
    cashbackRate: topCashbackRate,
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
  assert.equal(result.temporaryFactor, source.parameters.globalIncome.temporaryBoostCap);
  assert.equal(result.penaltyFactor, source.parameters.globalIncome.penaltyMultiplier);
  assert.ok(Math.abs(result.multiplier - (2.03 * 1.65 * 0.55)) < 1e-12);
});

test("current-build project catalogue and stock-dividend cap feed the passive base", async () => {
  const source = await readCurrentBuildParameters();
  const project = source.parameters.projectCatalogue.find(item => item.category === "project");
  assert.ok(project && Number.isFinite(project.incomePerSec));

  const result = computeBasePassiveIncome({
    projectsOwned: { [project.id]: 2 },
    catalogue: source.parameters.projectCatalogue,
    companyStockDividends: 300_000,
    companyDividends: 123,
    passiveSynergyLevel: 3,
    stockDividendParameters: source.parameters.stockDividendDiminishingReturns
  });

  const expectedStockDividend = 200_000 + Math.sqrt(100_000 * 200_000);
  const expected = project.incomePerSec * 2 * 1.15 + expectedStockDividend + 123;
  assert.ok(Math.abs(result - expected) < 1e-7);
});

test("current-build passive cap and wealth penalty are applied by the effective-income model", async () => {
  const source = await readCurrentBuildParameters();
  const wealthMultiplier = calculatePassiveWealthMultiplier(
    100_000_000_000,
    source.parameters.passive.wealthPenalty
  );
  assert.ok(Number.isFinite(wealthMultiplier) && wealthMultiplier > 0);

  const result = calculateEffectivePassiveIncome({
    basePassivePerSec: 1_000,
    globalIncomeMultiplier: 2,
    whalePassPassiveMultiplier: 1.65,
    luxuryPassiveFactor: 1.65,
    policyPassiveMultiplier: 1.12,
    activeInvestorBonusPct: 12,
    starterPassiveMultiplier: source.parameters.starterBoost.passiveMultiplier,
    vaultBoostMultiplier: 1.5,
    globalPassiveMultiplierCap: source.parameters.passive.globalMultiplierCap,
    passiveWealthMultiplier: wealthMultiplier,
    autoClickerGrossPerSec: 50
  });

  assert.equal(result.valid, true);
  assert.ok(result.rawPassiveMultiplier > source.parameters.passive.globalMultiplierCap);
  assert.equal(result.cappedPassiveMultiplier, source.parameters.passive.globalMultiplierCap);
  assert.ok(Math.abs(result.boostedPassivePerSec -
    1_000 * source.parameters.passive.globalMultiplierCap * wealthMultiplier) < 1e-9);
  assert.equal(result.autoClickerGrossPerSec, 50);
});

test("current-build extracted tax brackets and 55 percent overhead cap drive tax calculations", async () => {
  const source = await readCurrentBuildParameters();
  assert.equal(source.parameters.taxModel.operatingOverheadCap, 0.55);

  const result = calculateTaxProfile({
    balance: 200_000_000,
    netWorth: 100_000_000,
    portfolioValue: 60_000_000,
    goldValueEgp: 10_000_000,
    grossPassivePerSec: 100_000,
    policyId: "balanced",
    hasTycoonVip: false,
    extraTaxDiscountPct: 10,
    sourceParameters: source
  });

  const expectedTaxMultiplier = (1 - 0.28) * 0.9;
  const expectedAllowance = 20_000_000 + 4_500_000;
  const expectedTaxableCash = 200_000_000 - expectedAllowance;
  const expectedOverheadRate = Math.min(0.55, 0.11 * expectedTaxMultiplier);
  const expectedOperatingCost = 100_000 * expectedOverheadRate;
  const expectedIdleTax = Math.min(
    expectedTaxableCash * 0.0008 * expectedTaxMultiplier / 60,
    100_000 * 0.35,
    100_000 - expectedOperatingCost
  );

  assert.equal(result.valid, true);
  assert.equal(result.bracket.index, 3);
  assert.equal(result.investmentShieldDiscountPct, 28);
  assert.equal(result.activeInvestorBonusPct, 8);
  assert.equal(result.goldExemptionBonus, 4_500_000);
  assert.ok(Math.abs(result.effectiveTaxMultiplier - expectedTaxMultiplier) < 1e-12);
  assert.ok(Math.abs(result.effectiveOverheadRate - expectedOverheadRate) < 1e-12);
  assert.ok(Math.abs(result.operatingCostPerSec - expectedOperatingCost) < 1e-9);
  assert.ok(Math.abs(result.idleCashTaxPerSec - expectedIdleTax) < 1e-9);
});
