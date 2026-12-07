import test from "node:test";
import assert from "node:assert/strict";
import { isMissionStateForDay, readReactExternalIncomeState, readReactFinancialHeaderRuntime, normalizeCompanyRecord, resolveAccountScopedSave, buildCompanyCapacitySnapshot, buildEffectivePassiveIncomeSnapshot, buildCrisisSolutionPlan } from "../observer-core.mjs";

test("company row normalization exposes source-backed operating fields without inventing missing values", () => {
  const company = normalizeCompanyRecord({
    companyId: "cmp-1",
    founderId: "owner-1",
    sectorId: "green_energy",
    employees: 12,
    productLv: 3,
    marketingLv: 2,
    efficiencyLv: 4,
    legalLv: 1,
    healthScore: 88,
    lastMaintainedAtMs: 1_700_000_000_000,
    revenuePerSec: 12345,
    sharePrice: 250,
    totalShares: 10000,
    availableShares: 4000,
    treasury: 50000,
    dividendRate: 0.25,
    hostileHolderId: "hostile-1",
    hostileShares: 2200,
    isBankrupt: false,
    updatedAtMs: 1_700_000_001_000
  });
  assert.equal(company.productLv, 3);
  assert.equal(company.marketingLv, 2);
  assert.equal(company.efficiencyLv, 4);
  assert.equal(company.legalLv, 1);
  assert.equal(company.healthScore, 88);
  assert.equal(company.health, 88);
  assert.equal(company.lastMaintainedAtMs, 1_700_000_000_000);
  assert.equal(company.totalShares, 10000);
  assert.equal(company.hostileHolderId, "hostile-1");
  assert.equal(company.hostileShares, 2200);

  const incomplete = normalizeCompanyRecord({ companyId: "cmp-2", employees: "bad" });
  assert.equal(incomplete.employees, null);
  assert.equal(incomplete.productLv, null);
  assert.equal(incomplete.healthScore, null);
  assert.equal(normalizeCompanyRecord(null), null);
});

test("daily mission cache follows the game's local calendar day", () => {
  const state = { dayKey: "2026-12-04", completed: {}, claimed: {} };
  assert.equal(isMissionStateForDay(state, "2026-12-04"), true);
  assert.equal(isMissionStateForDay(state, "2026-12-03"), false);
});

test("daily mission cache rejects malformed or missing state", () => {
  assert.equal(isMissionStateForDay(null, "2026-12-04"), false);
  assert.equal(isMissionStateForDay([], "2026-12-04"), false);
  assert.equal(isMissionStateForDay({ dayKey: "not-a-day" }, "2026-12-04"), false);
  assert.equal(isMissionStateForDay({ dayKey: "2026-12-04" }, "invalid"), false);
});


test("company cache is fresh only within the verified 18-minute refresh window", async () => {
  const { isCompanyCacheFresh } = await import("../observer-core.mjs");
  const now = 2_000_000;
  assert.equal(isCompanyCacheFresh(now - 18 * 60 * 1000, now), true);
  assert.equal(isCompanyCacheFresh(now - 18 * 60 * 1000 - 1, now), false);
  assert.equal(isCompanyCacheFresh(now + 1, now), false);
  assert.equal(isCompanyCacheFresh(0, now), false);
});

test("numeric normalization distinguishes a real zero from missing or invalid data", async () => {
  const { toFiniteNumber } = await import("../observer-core.mjs");
  assert.equal(toFiniteNumber(0), 0);
  assert.equal(toFiniteNumber("0"), 0);
  assert.equal(toFiniteNumber(null), null);
  assert.equal(toFiniteNumber(undefined), null);
  assert.equal(toFiniteNumber(""), null);
  assert.equal(toFiniteNumber("   "), null);
  assert.equal(toFiniteNumber(true), null);
  assert.equal(toFiniteNumber("not-a-number"), null);
  assert.equal(toFiniteNumber("12.5"), 12.5);
});

test("owned market valuation excludes invalid records and reports incomplete coverage", async () => {
  const { sumOwnedMarketValue } = await import("../observer-core.mjs");
  assert.deepEqual(sumOwnedMarketValue({
    valid: { owned: 2, price: 10 },
    zero: { owned: 0, price: 99 },
    missingQuantity: { price: 5 },
    missingPrice: { owned: 4, price: null }
  }), { value: 20, complete: false, itemCount: 2, invalidCount: 2 });
  assert.deepEqual(sumOwnedMarketValue({}), { value: 0, complete: true, itemCount: 0, invalidCount: 0 });
  assert.equal(sumOwnedMarketValue(null).complete, false);
});

test("company holding valuation requires a valid share count and matching company price", async () => {
  const { sumCompanyHoldingValue } = await import("../observer-core.mjs");
  const result = sumCompanyHoldingValue(
    { alpha: { shares: 3 }, missing: { shares: 5 }, invalid: { shares: null } },
    [{ companyId: "alpha", sharePrice: 12 }]
  );
  assert.deepEqual(result, { value: 36, complete: false, itemCount: 1, invalidCount: 2 });
  assert.equal(sumCompanyHoldingValue({}, []).complete, true);
});

test("missing portfolio collections are unknown, not empty zero-value collections", async () => {
  const { sumOwnedMarketValue, sumCompanyHoldingValue } = await import("../observer-core.mjs");
  assert.equal(sumOwnedMarketValue(undefined).complete, false);
  assert.equal(sumOwnedMarketValue(null).complete, false);
  assert.equal(sumCompanyHoldingValue(undefined, []).complete, false);
});

test("overflowing market values are excluded and mark coverage incomplete", async () => {
  const { sumOwnedMarketValue, sumCompanyHoldingValue } = await import("../observer-core.mjs");
  assert.deepEqual(sumOwnedMarketValue({
    huge: { owned: Number.MAX_VALUE, price: 2 }
  }), { value: 0, complete: false, itemCount: 0, invalidCount: 1 });
  assert.deepEqual(sumCompanyHoldingValue(
    { alpha: { shares: Number.MAX_VALUE } },
    [{ companyId: "alpha", sharePrice: 2 }]
  ), { value: 0, complete: false, itemCount: 0, invalidCount: 1 });
});

test("daily reward eligibility distinguishes available, claimed and malformed state", async () => {
  const { getDailyRewardAvailability } = await import("../observer-core.mjs");
  const today = "2026-12-04";
  assert.deepEqual(getDailyRewardAvailability({
    lastClaimDayKey: "", lastWheelSpinDayKey: ""
  }, today), { valid: true, dailyClaimAvailable: true, wheelAvailable: true });
  assert.deepEqual(getDailyRewardAvailability({
    lastClaimDayKey: today, lastWheelSpinDayKey: "2026-12-03"
  }, today), { valid: true, dailyClaimAvailable: false, wheelAvailable: true });
  assert.deepEqual(getDailyRewardAvailability({
    lastClaimDayKey: null, lastWheelSpinDayKey: ""
  }, today), { valid: false, dailyClaimAvailable: null, wheelAvailable: null });
  assert.deepEqual(getDailyRewardAvailability(undefined, today), {
    valid: false, dailyClaimAvailable: null, wheelAvailable: null
  });
});

test("browser runtime signals report only directly observable browser facts", async () => {
  const { collectBrowserRuntimeSignals } = await import("../observer-core.mjs");
  const result = collectBrowserRuntimeSignals(
    { navigator: { onLine: true } },
    { visibilityState: "visible", readyState: "complete" },
    12345
  );
  assert.deepEqual(result, {
    observedAt: 12345,
    pageVisible: true,
    online: true,
    documentReady: true,
    busy: null,
    activeModal: null,
    identityVerified: null,
    persistenceReady: null,
    stateVerified: null
  });
});

test("browser runtime signals preserve unknown values instead of guessing safe state", async () => {
  const { collectBrowserRuntimeSignals } = await import("../observer-core.mjs");
  const result = collectBrowserRuntimeSignals({}, {}, 12345);
  assert.equal(result.pageVisible, null);
  assert.equal(result.online, null);
  assert.equal(result.documentReady, null);
  assert.equal(result.busy, null);
  assert.equal(result.activeModal, null);
  assert.equal(result.identityVerified, null);
  assert.equal(result.persistenceReady, null);
  assert.equal(result.stateVerified, null);
});


test("company market cache separates owned and non-owned rows but labels coverage partial", async () => {
  const { splitCompanyMarketCache } = await import("../observer-core.mjs");
  const result = splitCompanyMarketCache({
    fetchedAt: 10_000,
    ownerUid: "owner-1",
    list: [
      { companyId: "mine", founderId: "owner-1" },
      { companyId: "market-1", founderId: "owner-2" },
      { companyId: "market-1", founderId: "owner-2" },
      { companyId: "no-founder", founderId: "" }
    ]
  }, 11_000);
  assert.equal(result.valid, true);
  assert.equal(result.coverage, "partial_non_owned_capped_at_80");
  assert.equal(result.ownedCompanies.length, 1);
  assert.equal(result.marketCandidates.length, 1);
  assert.equal(result.marketCandidates[0].companyId, "market-1");
  assert.equal(result.marketCandidates[0].sourceFieldsVerified, false);
  assert.equal(result.marketCandidates[0].cashflowVerified, false);
  assert.equal(result.fresh, true);
});

test("company market cache does not infer ownership or complete coverage without owner marker", async () => {
  const { splitCompanyMarketCache } = await import("../observer-core.mjs");
  const result = splitCompanyMarketCache({
    fetchedAt: 10_000,
    list: [{ companyId: "x", founderId: "owner-1" }]
  }, 11_000);
  assert.equal(result.coverage, "unknown");
  assert.equal(result.ownerUidPresent, false);
  assert.equal(result.marketCandidates.length, 0);
  assert.equal(result.fresh, false);
  assert.equal(splitCompanyMarketCache(null, 11_000).valid, false);
});

test("local save validation requires a started game and an explicit finite non-negative balance", async () => {
  const { isLocalSaveStructurallyValid } = await import("../observer-core.mjs");
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: true, balance: 0 }), true);
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: true, balance: "125.5" }), true);
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: false, balance: 100 }), false);
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: undefined, balance: 100 }), false);
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: true, balance: null }), false);
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: true, balance: "" }), false);
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: true, balance: true }), false);
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: true, balance: -1 }), false);
  assert.equal(isLocalSaveStructurallyValid({ hasStarted: true, balance: Number.NaN }), false);
  assert.equal(isLocalSaveStructurallyValid(null), false);
  assert.equal(isLocalSaveStructurallyValid([]), false);
});
test("record collection reader distinguishes missing, malformed and genuinely empty collections", async () => {
  const { readRecordCollection } = await import("../observer-core.mjs");
  assert.deepEqual(readRecordCollection({}), { valid: true, count: 0, value: {} });
  assert.deepEqual(readRecordCollection({ alpha: { level: 2 }, beta: { level: 1 } }), {
    valid: true, count: 2, value: { alpha: { level: 2 }, beta: { level: 1 } }
  });
  assert.deepEqual(readRecordCollection(null), { valid: false, count: null, value: null });
  assert.deepEqual(readRecordCollection(undefined), { valid: false, count: null, value: null });
  assert.deepEqual(readRecordCollection([]), { valid: false, count: null, value: null });
  assert.deepEqual(readRecordCollection(""), { valid: false, count: null, value: null });
});
test("project purchase preview is advisory and uses explicit local-save purchase inputs", async () => {
  const { buildProjectPurchasePreview } = await import("../observer-core.mjs");
  const catalogue = [
    { id: "starter", name: "Starter", category: "project", baseCost: 100, costMultiplier: 2, incomePerSec: 1, unlockAtEarned: 0 },
    { id: "locked", name: "Locked", category: "project", baseCost: 200, costMultiplier: 2, incomePerSec: 2, unlockAtEarned: 500 }
  ];
  const save = { hasStarted: true, balance: 150, totalEarned: 100, prestigeCount: 0, projectsOwned: { starter: 0 } };
  const result = buildProjectPurchasePreview(save, catalogue, 12345);
  assert.equal(result.valid, true);
  assert.equal(result.source, "local_save");
  assert.equal(result.capturedAtMs, 12345);
  assert.equal(result.actionMode, "advisory_only");
  assert.equal(result.candidates[0].canBuy, true);
  assert.equal(result.candidates[0].cost, 100);
  assert.equal(result.candidates[1].reason, "locked_by_total_earned");
  assert.equal(buildProjectPurchasePreview({ ...save, balance: "150" }, catalogue, 12345).valid, false);
  assert.equal(buildProjectPurchasePreview({ ...save, projectsOwned: undefined }, catalogue, 12345).candidates, null);
  assert.equal(buildProjectPurchasePreview({ ...save, hasStarted: false }, catalogue, 12345).valid, false);
  assert.equal(buildProjectPurchasePreview(save, null, 12345).valid, false);
});
test("starter boost observer uses the local startedAt timestamp and preserves unknown state", async () => {
  const { buildStarterBoostSnapshot } = await import("../observer-core.mjs");
  const active = buildStarterBoostSnapshot({ hasStarted: true, stats: { startedAt: 1000 } }, 91000);
  assert.equal(active.valid, true);
  assert.equal(active.active, true);
  assert.equal(active.clickMultiplier, 1.5);
  assert.equal(active.passiveMultiplier, 1.35);
  assert.equal(active.remainingSec, 90);
  assert.equal(active.source, "local_save.stats.startedAt");
  assert.equal(active.actionMode, "advisory_only");
  const expired = buildStarterBoostSnapshot({ hasStarted: true, stats: { startedAt: 1000 } }, 181000);
  assert.equal(expired.valid, true);
  assert.equal(expired.active, false);
  assert.equal(expired.passiveMultiplier, 1);
  assert.equal(buildStarterBoostSnapshot({ hasStarted: true, stats: {} }, 91000).active, null);
  assert.equal(buildStarterBoostSnapshot({ hasStarted: false, stats: { startedAt: 1000 } }, 91000).valid, false);
  const futureTimestamp = buildStarterBoostSnapshot({ hasStarted: true, stats: { startedAt: 1000 } }, 500);
  assert.equal(futureTimestamp.valid, true);
  assert.equal(futureTimestamp.active, false);
  assert.equal(futureTimestamp.passiveMultiplier, 1);
});

test("timed game effects preserve active, expired, missing and malformed expiry states", async () => {
  const { buildTimedGameEffects } = await import("../observer-core.mjs");
  const save = {
    hasStarted: true,
    feverUntil: 15000,
    penaltyUntil: 0,
    bankFreezeUntil: 25000,
    quizBoostUntil: 0,
    vipBoostUntil: 11000,
    callBoostUntil: null,
    wheelBoostUntil: "bad",
    whalePassExpiresAtMs: 9000,
    behaviorState: { vaultBoostUntilMs: 30000, vaultBoostMultiplier: 1.5 },
    activeAuctionBuff: { relicId: "relic-a", expiresAtMs: 40000, passiveBoostPct: 12, taxDiscountPct: 5 }
  };
  const result = buildTimedGameEffects(save, 10000);
  assert.equal(result.valid, true);
  assert.equal(result.actionMode, "advisory_only");
  assert.equal(result.effects.feverUntil.active, true);
  assert.equal(result.effects.feverUntil.remainingSec, 5);
  assert.equal(result.effects.penaltyUntil.active, false);
  assert.equal(result.effects.bankFreezeUntil.active, true);
  assert.equal(result.effects.vipBoostUntil.active, true);
  assert.equal(result.effects.callBoostUntil.valid, false);
  assert.equal(result.effects.wheelBoostUntil.valid, false);
  assert.equal(result.effects.whalePassExpiresAtMs.active, false);
  assert.equal(result.effects.vaultBoost.active, true);
  assert.equal(result.effects.vaultBoost.multiplier, 1.5);
  assert.equal(result.effects.activeAuctionBuff.active, true);
  assert.equal(result.effects.activeAuctionBuff.passiveBoostPct, 12);
  assert.equal(buildTimedGameEffects({ ...save, hasStarted: false }, 10000).valid, false);
  assert.equal(buildTimedGameEffects({ hasStarted: true }, 10000).effects.feverUntil.valid, false);
  assert.equal(buildTimedGameEffects({ ...save, activeAuctionBuff: {} }, 10000).effects.activeAuctionBuff.valid, false);
  assert.equal(buildTimedGameEffects({ ...save, behaviorState: { vaultBoostUntilMs: 30000, vaultBoostMultiplier: 0 } }, 10000).effects.vaultBoost.valid, false);
});

test("card cashback observer follows exact Meeza thresholds and keeps invalid inputs unknown", async () => {
  const { buildCardCashbackSnapshot } = await import("../observer-core.mjs");
  const cases = [
    [0, 0, 0],
    [74_999, 0, 0],
    [75_000, 1, 0.01],
    [600_000, 2, 0.025],
    [8_000_000, 3, 0.04],
    [75_000_000, 4, 0.06],
    [500_000_000, 5, 0.08],
    [3_000_000_000, 6, 0.105],
    [15_000_000_000, 7, 0.13],
    [50_000_000_000, 8, 0.155],
    [150_000_000_000, 9, 0.18]
  ];
  for (const [earned, tier, rate] of cases) {
    const result = buildCardCashbackSnapshot({ hasStarted: true, totalEarned: earned }, 12345);
    assert.equal(result.valid, true);
    assert.equal(result.tier, tier);
    assert.equal(result.cashbackRate, rate);
    assert.equal(result.cashbackFactor, 1 + rate);
    assert.equal(result.actionMode, "advisory_only");
  }
  assert.equal(buildCardCashbackSnapshot({ hasStarted: false, totalEarned: 1e12 }, 12345).valid, false);
  assert.equal(buildCardCashbackSnapshot({ hasStarted: true, totalEarned: null }, 12345).cashbackRate, null);
  assert.equal(buildCardCashbackSnapshot({ hasStarted: true, totalEarned: -1 }, 12345).valid, false);
  assert.equal(buildCardCashbackSnapshot({ hasStarted: true, totalEarned: 1 }, -1).valid, false);
});

test("financial policy observer exposes source multipliers and preserves unknown policy state", async () => {
  const { buildFinancialPolicySnapshot } = await import("../observer-core.mjs");
  const balanced = buildFinancialPolicySnapshot({
    hasStarted: true, financialPolicy: "balanced", policyCooldownUntilMs: 15000
  }, 10000);
  assert.equal(balanced.valid, true);
  assert.equal(balanced.clickMultiplier, 1);
  assert.equal(balanced.passiveMultiplier, 1);
  assert.equal(balanced.taxMultiplier, 1);
  assert.equal(balanced.cooldownActive, true);
  assert.equal(balanced.cooldownRemainingSec, 5);
  const aggressive = buildFinancialPolicySnapshot({ hasStarted: true, financialPolicy: "aggressive" }, 10000);
  assert.equal(aggressive.clickMultiplier, 1.15);
  assert.equal(aggressive.passiveMultiplier, 1.12);
  assert.equal(aggressive.taxMultiplier, 1.32);
  const shelter = buildFinancialPolicySnapshot({ hasStarted: true, financialPolicy: "tax_shelter" }, 10000);
  assert.equal(shelter.clickMultiplier, 0.85);
  assert.equal(shelter.passiveMultiplier, 0.98);
  assert.equal(shelter.taxMultiplier, 0.8);
  assert.equal(buildFinancialPolicySnapshot({ hasStarted: true }, 10000).valid, false);
  assert.equal(buildFinancialPolicySnapshot({ hasStarted: true, financialPolicy: "unknown" }, 10000).passiveMultiplier, null);
  assert.equal(buildFinancialPolicySnapshot({ hasStarted: false, financialPolicy: "balanced" }, 10000).valid, false);
  assert.equal(buildFinancialPolicySnapshot({ hasStarted: true, financialPolicy: "balanced", policyCooldownUntilMs: "bad" }, 10000).cooldownActive, null);
});

test("base passive income snapshot follows project synergy, stock dividends and external company dividends", async () => {
  const { buildBasePassiveIncomeSnapshot } = await import("../observer-core.mjs");
  const catalogue = [
    { id: "project_a", category: "project", incomePerSec: 10 },
    { id: "project_b", category: "project", incomePerSec: 5 },
    { id: "click_a", category: "click", clickBonus: 2 }
  ];
  const save = { hasStarted: true, projectsOwned: { project_a: 2, project_b: 1, special_passive_synergy: 2 },
    companyStocks: { stock_a: { ownedShares: 3, dividendPerSharePerSec: 4 },
      stock_zero: { ownedShares: 0 } } };
  const runtime = { valid: true, companyDividendPerSec: 7 };
  const result = buildBasePassiveIncomeSnapshot(save, runtime, catalogue);
  assert.equal(result.valid, true);
  assert.equal(result.projectIncomePerSec, 25);
  assert.equal(result.synergyMultiplier, 1.1);
  assert.ok(Math.abs(result.projectIncomeAfterSynergyPerSec - 27.5) < 1e-9);
  assert.equal(result.rawCompanyStockDividendsPerSec, 12);
  assert.equal(result.companyStockDividendsPerSec, 12);
  assert.equal(result.externalCompanyDividendsPerSec, 7);
  assert.equal(result.basePassivePerSec, 46.5);
  const capped = buildBasePassiveIncomeSnapshot({
    hasStarted: true, projectsOwned: {},
    companyStocks: { stock_a: { ownedShares: 250_000, dividendPerSharePerSec: 4 } }
  }, { valid: true, companyDividendPerSec: 0 }, []);
  assert.equal(capped.rawCompanyStockDividendsPerSec, 1_000_000);
  assert.equal(capped.companyStockDividendsPerSec, 600_000);
  assert.equal(capped.basePassivePerSec, 600_000);
  assert.equal(buildBasePassiveIncomeSnapshot(save, { ...runtime, companyDividendPerSec: null }, catalogue).valid, false);
  assert.equal(buildBasePassiveIncomeSnapshot({ ...save, companyStocks: { bad: { ownedShares: 2 } } }, runtime, catalogue).valid, false);
  assert.equal(buildBasePassiveIncomeSnapshot({ ...save, projectsOwned: { project_a: -1 } }, runtime, catalogue).valid, false);
});

test("React runtime reader extracts one exact external income state and rejects ambiguity or malformed values", async () => {
  const { readReactExternalIncomeState } = await import("../observer-core.mjs");
  const makeFiber = (state, flash = null, crisis = null) => {
    const values = Array(14).fill(null);
    values[6] = crisis;
    values[9] = flash;
    values[13] = state;
    let first = null, previous = null;
    for (const value of values) {
      const hook = { memoizedState: value, next: null };
      if (!first) first = hook;
      if (previous) previous.next = hook;
      previous = hook;
    }
    return { memoizedState: first, child: null, sibling: null };
  };
  const state = { vipItems: ["vip_black_card", "vip_starter_crown"], clanIncomePct: 12,
    clanTaxDiscountPct: 4, companyDividendPerSec: 7, companyPortfolioValue: 250 };
  const root = { __reactContainer$test: makeFiber(state) };
  const result = readReactExternalIncomeState(root, 12345, { compatibility: "verified", hookIndexCompatible: true });
  assert.equal(result.valid, true, JSON.stringify(result));
  assert.deepEqual(result.vipItems, ["vip_black_card", "vip_starter_crown"]);
  assert.equal(result.clanIncomePct, 12);
  assert.equal(result.clanTaxDiscountPct, 4);
  assert.equal(result.companyDividendPerSec, 7);
  assert.equal(result.companyPortfolioValue, 250);
  assert.deepEqual(result.activeFlashEvent, { valid: true, active: false, clickMultiplier: 1, passiveMultiplier: 1, expiresAtMs: 0, source: "react_fiber.game_active_flash_event" });
  assert.equal(result.capturedAtMs, 12345);
  const activeFlash = readReactExternalIncomeState({ __reactContainer$flash: makeFiber(state, {
    id: "flash_income_surge", expiresAt: 20000, clickMultiplier: 1.15, passiveMultiplier: 1.6
  }) }, 12345, { compatibility: "verified", hookIndexCompatible: true });
  assert.equal(activeFlash.valid, true);
  assert.equal(activeFlash.activeFlashEvent.active, true);
  assert.equal(activeFlash.activeFlashEvent.passiveMultiplier, 1.6);
  const crisis = {
    id: "crisis_test", title: "Test crisis", type: "cyber_code_breach", actionMode: "code_entry",
    startedAt: 10000, expiresAt: 20000, lossPercent: 0.12,
    targetCode: "12345", enteredCode: "12"
  };
  const crisisRead = readReactExternalIncomeState({
    __reactContainer$crisis: makeFiber(state, null, crisis)
  }, 12345, { compatibility: "verified", hookIndexCompatible: true });
  assert.equal(crisisRead.activeCrisis.valid, true);
  assert.equal(crisisRead.activeCrisis.active, true);
  assert.equal(crisisRead.activeCrisis.crisis.targetCode, "12345");
  assert.equal(crisisRead.activeCrisis.crisis.actionMode, "code_entry");
  const malformedCrisis = readReactExternalIncomeState({
    __reactContainer$badcrisis: makeFiber(state, null, { ...crisis, actionMode: "unknown" })
  }, 12345, { compatibility: "verified", hookIndexCompatible: true });
  assert.equal(malformedCrisis.activeCrisis.valid, false);
  assert.equal(malformedCrisis.activeCrisis.reason, "active_crisis_identity_or_mode_invalid");
  assert.equal(readReactExternalIncomeState({}, 12345).valid, false);
  const malformed = { __reactContainer$test: makeFiber({ ...state, clanIncomePct: "12" }) };
  assert.equal(readReactExternalIncomeState(malformed, 12345).valid, false);
  const unknownVip = { __reactContainer$test: makeFiber({ ...state, vipItems: ["vip_unknown"] }) };
  assert.equal(readReactExternalIncomeState(unknownVip, 12345).valid, false);
  const duplicate = { __reactContainer$test: { ...makeFiber(state), child: makeFiber({ ...state }) } };
  assert.equal(readReactExternalIncomeState(duplicate, 12345).reason, "ambiguous_external_state");
});

test("luxury factors include owned luxury assets, scaled royal luxury and active auction buff", async () => {
  const { buildLuxuryStrategicPerksSnapshot, buildTimedGameEffects } = await import("../observer-core.mjs");
  const save = {
    hasStarted: true,
    luxuryAssets: { villa: { owned: 1, clickBoostPct: 10, passiveBoostPct: 15, taxDiscountPct: 2 } },
    royalLuxuryIds: ["royal_gold_jet"], royalLuxuryLevels: { royal_gold_jet: 2 },
    activeAuctionBuff: { relicId: "relic-1", expiresAtMs: 20000, passiveBoostPct: 12, taxDiscountPct: 5 }
  };
  const timed = buildTimedGameEffects(save, 10000);
  const result = buildLuxuryStrategicPerksSnapshot(save, timed);
  assert.equal(result.valid, true);
  assert.equal(result.clickBoostPct, 32);
  assert.equal(result.passiveBoostPct, 44);
  assert.equal(result.taxDiscountPct, 11);
  assert.equal(result.clickFactor, 1.32);
  assert.equal(result.passiveFactor, 1.44);
  assert.equal(buildLuxuryStrategicPerksSnapshot({ ...save, royalLuxuryIds: ["unknown"] }, timed).valid, false);
});

test("effective passive income reproduces global, luxury, policy, investor, starter, vault and auto-clicker layers", async () => {
  const {
    buildBasePassiveIncomeSnapshot, buildCardCashbackSnapshot, buildTimedGameEffects,
    buildStarterBoostSnapshot, buildFinancialPolicySnapshot, buildGlobalIncomeFactorPreview,
    buildEffectivePassiveIncomeSnapshot
  } = await import("../observer-core.mjs");
  const now = 200000;
  const catalogue = [
    { id: "project_a", category: "project", incomePerSec: 10 },
    { id: "click_a", category: "click", clickBonus: 2 }
  ];
  const save = {
    hasStarted: true, balance: 1000, totalEarned: 0, financialPolicy: "balanced",
    stats: { startedAt: 1000 }, projectsOwned: {
      project_a: 2, click_a: 1, special_passive_synergy: 0,
      special_tax_accountant: 0, special_auto_clicker: 2
    },
    companyStocks: {}, assets: { GOLD24: { owned: 0, price: 1 } },
    luxuryAssets: {}, royalLuxuryIds: [], royalLuxuryLevels: {},
    activeLoan: null, activeAuctionBuff: null, whalePassExpiresAtMs: 0, penaltyUntil: 0,
    quizBoostUntil: 0, vipBoostUntil: 0, callBoostUntil: 0, wheelBoostUntil: 0,
    bankFreezeUntil: 0, behaviorState: { vaultBoostUntilMs: 0, vaultBoostMultiplier: 1 }
  };
  const external = { valid: true, vipItems: [], clanIncomePct: 0, clanTaxDiscountPct: 0,
    companyDividendPerSec: 0, companyPortfolioValue: 0,
    activeFlashEvent: { valid: true, active: false, clickMultiplier: 1, passiveMultiplier: 1 } };
  const base = buildBasePassiveIncomeSnapshot(save, external, catalogue);
  const card = buildCardCashbackSnapshot(save, now);
  const timed = buildTimedGameEffects(save, now);
  const starter = buildStarterBoostSnapshot(save, now);
  const policy = buildFinancialPolicySnapshot(save, now);
  const global = buildGlobalIncomeFactorPreview(save, card, timed, now, external);
  const result = buildEffectivePassiveIncomeSnapshot({
    save, basePassive: base, globalIncome: global, timedEffects: timed,
    starterBoost: starter, financialPolicy: policy, externalRuntime: external,
    catalogue, capturedAtMs: now
  });
  assert.equal(result.valid, true, JSON.stringify(result));
  assert.equal(result.grossForTaxPerSec, 20);
  assert.equal(result.autoClickerGrossPerSec, 2.7);
  assert.equal(result.grossPassivePerSec, 22.7);
  assert.equal(result.effectivePassivePerSec, 22.7);
  assert.equal(result.estimatedCashNetPerSec, 22.7);
  assert.equal(result.taxBracket, "إعفاء روّاد البداية");
  assert.equal(result.activeInvestorBonusPct, 0);
  assert.equal(result.vaultMultiplier, 1);
});

test("effective passive income fails closed when active flash or required portfolio inputs are unknown", async () => {
  const { buildEffectivePassiveIncomeSnapshot } = await import("../observer-core.mjs");
  const result = buildEffectivePassiveIncomeSnapshot({
    save: { hasStarted: true }, basePassive: { valid: true, basePassivePerSec: 10 },
    globalIncome: { complete: true, fullFactor: 1 }, timedEffects: { valid: true, effects: {} },
    starterBoost: { valid: true, passiveMultiplier: 1, clickMultiplier: 1 },
    financialPolicy: { valid: true, policyId: "balanced", passiveMultiplier: 1, clickMultiplier: 1 },
    externalRuntime: { valid: true, activeFlashEvent: { valid: false } },
    catalogue: [], capturedAtMs: 1000
  });
  assert.equal(result.valid, false);
  assert.equal(result.reason, "active_flash_event_unavailable");
});

test("global-income preview completes only with a valid observed external runtime state", async () => {
  const { buildGlobalIncomeFactorPreview, buildCardCashbackSnapshot, buildTimedGameEffects } = await import("../observer-core.mjs");
  const save = { hasStarted: true, totalEarned: 750000, whalePassExpiresAtMs: 20000,
    penaltyUntil: 0, quizBoostUntil: 20000, vipBoostUntil: 0, callBoostUntil: 20000, wheelBoostUntil: 0 };
  const now = 10000;
  const card = buildCardCashbackSnapshot(save, now);
  const timers = buildTimedGameEffects(save, now);
  const local = buildGlobalIncomeFactorPreview(save, card, timers, now);
  const external = { valid: true, vipItems: ["vip_black_card", "vip_starter_crown"],
    clanIncomePct: 12, source: "react_fiber.game_external_boost_state" };
  const complete = buildGlobalIncomeFactorPreview(save, card, timers, now, external);
  assert.equal(local.complete, false);
  assert.equal(complete.complete, true);
  assert.equal(complete.components.vipFactor, 1.45);
  assert.equal(complete.components.clanFactor, 1.12);
  assert.ok(Math.abs(complete.fullFactor - complete.components.baseFactor *
    complete.components.temporaryFactor * complete.components.penaltyFactor) < 1e-12);
  assert.deepEqual(complete.missingExternalInputs, []);
  assert.equal(buildGlobalIncomeFactorPreview(save, card, timers, now, { ...external, clanIncomePct: null }).complete, false);
});

test("global-income preview reports only known local factors and never assumes external VIP or clan inputs", async () => {
  const { buildGlobalIncomeFactorPreview, buildCardCashbackSnapshot, buildTimedGameEffects } = await import("../observer-core.mjs");
  const save = {
    hasStarted: true, totalEarned: 750000, whalePassExpiresAtMs: 20000,
    penaltyUntil: 0, quizBoostUntil: 20000, vipBoostUntil: 0,
    callBoostUntil: 20000, wheelBoostUntil: 0
  };
  const now = 10000;
  const card = buildCardCashbackSnapshot(save, now);
  const timers = buildTimedGameEffects(save, now);
  const result = buildGlobalIncomeFactorPreview(save, card, timers, now);
  assert.equal(result.valid, true);
  assert.equal(result.complete, false);
  assert.equal(result.components.cashbackFactor, 1.025);
  assert.equal(result.components.whalePassFactor, 1.2);
  assert.ok(Math.abs(result.components.temporaryFactor - 1.3924) < 1e-12);
  assert.equal(result.components.penaltyFactor, 1);
  assert.ok(Math.abs(result.knownLocalFactor - (1 + 0.025 + 0.2) * 1.3924) < 1e-12);
  assert.deepEqual(result.missingExternalInputs, ["vipItems (vip_black_card, vip_starter_crown)", "clanIncomePct"]);
  assert.equal(buildGlobalIncomeFactorPreview({ ...save, quizBoostUntil: undefined }, card, timers, now).valid, false);
  assert.equal(buildGlobalIncomeFactorPreview(save, { valid: false }, timers, now).knownLocalFactor, null);
  assert.equal(buildGlobalIncomeFactorPreview({ ...save, hasStarted: false }, card, timers, now).valid, false);
});

test("React external income adapter blocks brittle flash hook when source compatibility is unverified", () => {
  const hook = value => ({ memoizedState: value, next: null });
  const flash = { id: "flash_test", expiresAt: 5000, clickMultiplier: 2, passiveMultiplier: 1.5 };
  const state = { vipItems: [], clanIncomePct: 0, companyDividendPerSec: 0, companyPortfolioValue: 0 };
  let head = null, tail = null;
  for (const value of [null, null, null, null, null, null, null, null, null, flash, state]) {
    const item = hook(value);
    if (!head) head = item; else tail.next = item;
    tail = item;
  }
  const component = { memoizedState: head, child: null, sibling: null };
  const root = { "__reactContainer$test": { current: { child: component, sibling: null } } };
  const snapshot = readReactExternalIncomeState(root, 1000, {
    available: true, status: "baseline_unverified", compatibility: "needs_revalidation",
    baselineVerified: false
  });
  assert.equal(snapshot.valid, true);
  assert.equal(snapshot.activeFlashEvent.valid, false);
  assert.equal(snapshot.activeFlashEvent.reason, "source_version_needs_revalidation");
});

test("observer formula adapters consume extracted source parameters instead of fixed constants", async () => {
  const {
    buildStarterBoostSnapshot, buildBasePassiveIncomeSnapshot,
    buildGlobalIncomeFactorPreview, buildLuxuryStrategicPerksSnapshot
  } = await import("../observer-core.mjs");
  const sourceParameters = {
    valid: true,
    parameters: {
      globalIncome: {
        baseFormulaAdditive: true, blackVipBonus: 0.4, starterCrownBonus: 0.2, whalePassBonus: 0.5,
        clanCapPct: 10, quizBoost: 1.5, vipBoost: 2, callBoost: 1.25,
        wheelBoost: 1.1, temporaryBoostCap: 2.5, penaltyMultiplier: 0.8
      },
      passive: { synergyPerLevel: 0.1, autoClickerPerLevel: 0.7 },
      stockDividendDiminishingReturns: { linearThreshold: 100, cap: 2_000 },
      starterBoost: { durationMs: 1000, clickMultiplier: 2, passiveMultiplier: 3 },
      luxuryCaps: { clickPct: 50, passivePct: 70, defensePct: 25, taxPct: 30 },
      royalLuxuryScaling: { levelScalePerLevel: 0.5, taxDiscountCap: 12, taxScalePerLevel: 0.2 },
      royalCatalogue: []
    }
  };
  const starter = buildStarterBoostSnapshot({
    hasStarted: true, stats: { startedAt: 10000 }
  }, 10500, sourceParameters);
  assert.equal(starter.active, true);
  assert.equal(starter.clickMultiplier, 2);
  assert.equal(starter.passiveMultiplier, 3);

  const base = buildBasePassiveIncomeSnapshot({
    hasStarted: true, projectsOwned: { p: 2, special_passive_synergy: 2 },
    companyStocks: { stock: { ownedShares: 0 } }
  }, { valid: true, companyDividendPerSec: 0 },
  [{ id: "p", category: "project", incomePerSec: 10 }], sourceParameters);
  assert.equal(base.valid, true);
  assert.equal(base.synergyMultiplier, 1.2);
  assert.equal(base.basePassivePerSec, 24);

  const global = buildGlobalIncomeFactorPreview({
    hasStarted: true, quizBoostUntil: 2000, vipBoostUntil: 2000, callBoostUntil: 2000,
    wheelBoostUntil: 2000, whalePassExpiresAtMs: 2000, penaltyUntil: 2000
  }, { valid: true, cashbackFactor: 1.1 }, null, 1000, {
    valid: true, vipItems: ["vip_black_card", "vip_starter_crown"], clanIncomePct: 40
  }, sourceParameters);
  assert.equal(global.complete, true);
  assert.equal(global.components.temporaryFactor, 2.5);
  assert.equal(global.components.whalePassFactor, 1.5);
  assert.equal(global.components.penaltyFactor, 0.8);
  assert.ok(Math.abs(global.components.vipFactor - 1.6) < 1e-9);
  assert.equal(global.components.clanFactor, 1.1);
  assert.ok(Math.abs(global.components.baseFactor - 2.3) < 1e-12);
  assert.ok(Math.abs(global.knownLocalFactor - 3.2) < 1e-9);
  assert.ok(Math.abs(global.fullFactor - 4.6) < 1e-9);

  const luxury = buildLuxuryStrategicPerksSnapshot({
    hasStarted: true, luxuryAssets: { asset: { owned: 1, clickBoostPct: 100,
      passiveBoostPct: 120, taxDiscountPct: 40 } },
    royalLuxuryIds: [], royalLuxuryLevels: {}
  }, { effects: { activeAuctionBuff: { valid: true, active: false } } }, sourceParameters);
  assert.equal(luxury.valid, true);
  assert.equal(luxury.clickFactor, 1.5);
  assert.equal(luxury.passiveFactor, 1.7);
  assert.equal(luxury.taxDiscountPct, 30);
});

test("source-dependent observer formula adapters fail closed when parsed parameters are unavailable", async () => {
  const {
    buildStarterBoostSnapshot, buildBasePassiveIncomeSnapshot,
    buildGlobalIncomeFactorPreview, buildLuxuryStrategicPerksSnapshot
  } = await import("../observer-core.mjs");
  const unavailable = { valid: false };
  assert.equal(buildStarterBoostSnapshot({ hasStarted: true, stats: { startedAt: 10 } }, 20, unavailable).valid, false);
  assert.equal(buildBasePassiveIncomeSnapshot({
    hasStarted: true, projectsOwned: {}, companyStocks: {}
  }, { valid: true, companyDividendPerSec: 0 }, [], unavailable).valid, false);
  assert.equal(buildGlobalIncomeFactorPreview({ hasStarted: true }, { valid: true, cashbackFactor: 1 },
    null, 20, { valid: true, vipItems: [], clanIncomePct: 0 }, unavailable).valid, false);
  assert.equal(buildLuxuryStrategicPerksSnapshot({
    hasStarted: true, luxuryAssets: {}, royalLuxuryIds: [], royalLuxuryLevels: {}
  }, { effects: { activeAuctionBuff: { valid: true, active: false } } }, unavailable).valid, false);
});

test("source-derived project, cashback and policy previews are disabled without a verified source baseline", async () => {
  const {
    buildProjectPurchasePreview, buildCardCashbackSnapshot, buildFinancialPolicySnapshot
  } = await import("../observer-core.mjs");
  const unavailable = { valid: false };
  const save = {
    hasStarted: true, balance: 100, totalEarned: 100, prestigeCount: 0,
    projectsOwned: {}, financialPolicy: "balanced", policyCooldownUntilMs: 0
  };
  assert.equal(buildProjectPurchasePreview(save, [], 1000, unavailable).reason,
    "source_project_catalogue_unverified");
  assert.equal(buildCardCashbackSnapshot(save, 1000, unavailable).reason,
    "source_cashback_table_unverified");
  const policy = buildFinancialPolicySnapshot(save, 1000, unavailable);
  assert.equal(policy.valid, false);
  assert.equal(policy.clickMultiplier, null);
  assert.equal(policy.reason, "source_financial_policy_unverified");
});

test("financial policy observer uses the source-extracted policy table", async () => {
  const { buildFinancialPolicySnapshot } = await import("../observer-core.mjs");
  const sourceParameters = {
    valid: true,
    parameters: {
      financialPolicies: [
        { id: "balanced", clickMult: 1, passiveMult: 1, taxMult: 1 },
        { id: "aggressive", clickMult: 2, passiveMult: 3, taxMult: 4 }
      ]
    }
  };
  const snapshot = buildFinancialPolicySnapshot({
    hasStarted: true, financialPolicy: "aggressive", policyCooldownUntilMs: 5000
  }, 1000, sourceParameters);
  assert.equal(snapshot.valid, true);
  assert.equal(snapshot.clickMultiplier, 2);
  assert.equal(snapshot.passiveMultiplier, 3);
  assert.equal(snapshot.taxMultiplier, 4);
});

test("cashback and project previews consume source-extracted tables", async () => {
  const { buildCardCashbackSnapshot, buildProjectPurchasePreview } = await import("../observer-core.mjs");
  const sourceParameters = {
    valid: true,
    parameters: {
      cashbackTiers: [
        { level: 0, englishLabel: "Classic", threshold: 0, cashbackRate: 0, requiredGoldGrams: 1 },
        { level: 1, englishLabel: "Dynamic Tier", threshold: 100, cashbackRate: 0.2, requiredGoldGrams: 2 }
      ],
      projectCatalogue: [{
        id: "dynamic_project", name: "Dynamic Project", subtitle: "From source",
        category: "project", baseCost: 100, costMultiplier: 1.5,
        incomePerSec: 10, unlockAtEarned: 0
      }]
    }
  };
  const save = {
    hasStarted: true, totalEarned: 500, balance: 1000, prestigeCount: 0,
    projectsOwned: {}
  };
  const cashback = buildCardCashbackSnapshot(save, 1000, sourceParameters);
  assert.equal(cashback.valid, true);
  assert.equal(cashback.tier, 1);
  assert.equal(cashback.label, "Dynamic Tier");
  assert.equal(cashback.cashbackRate, 0.2);
  const projects = buildProjectPurchasePreview(save, [], 1000, sourceParameters);
  assert.equal(projects.valid, true);
  assert.equal(projects.candidates.length, 1);
  assert.equal(projects.candidates[0].id, "dynamic_project");
});


test("current-build effective passive model stays blocked until its cap and multiplier transform is mapped", () => {
  const result = buildEffectivePassiveIncomeSnapshot({
    save: { hasStarted: true },
    basePassive: { valid: true, basePassivePerSec: 100 },
    globalIncome: { complete: true, fullFactor: 1 },
    timedEffects: { valid: true, effects: { bankFreezeUntil: { valid: true, active: false } } },
    starterBoost: { valid: true, clickMultiplier: 1, passiveMultiplier: 1 },
    financialPolicy: { valid: true, policyId: "balanced", passiveMultiplier: 1, clickMultiplier: 1 },
    externalRuntime: { valid: true, activeFlashEvent: { valid: true, active: false, clickMultiplier: 1, passiveMultiplier: 1 } },
    catalogue: [],
    sourceParameters: {
      valid: true,
      profile: "vite-current-economy-v3",
      sectionsValid: { effectiveIncomeFormula: false }
    }
  });
  assert.equal(result.valid, false);
  assert.equal(result.reason, "effective_income_formula_unverified");
});


test("current-build effective passive model also blocks when wealth penalty inputs are unavailable", () => {
  const result = buildEffectivePassiveIncomeSnapshot({
    save: { hasStarted: true },
    basePassive: { valid: true, basePassivePerSec: 100 },
    globalIncome: { complete: true, fullFactor: 1 },
    timedEffects: { valid: true, effects: { bankFreezeUntil: { valid: true, active: false } } },
    starterBoost: { valid: true, clickMultiplier: 1, passiveMultiplier: 1 },
    financialPolicy: { valid: true, policyId: "balanced", passiveMultiplier: 1, clickMultiplier: 1 },
    externalRuntime: { valid: true, activeFlashEvent: { valid: true, active: false, clickMultiplier: 1, passiveMultiplier: 1 } },
    catalogue: [],
    sourceParameters: {
      valid: true,
      profile: "vite-current-economy-v3",
      sectionsValid: { effectiveIncomeFormula: true, effectivePassiveCapAndWealthPenalty: false }
    }
  });
  assert.equal(result.valid, false);
  assert.equal(result.reason, "effective_passive_cap_or_wealth_penalty_unverified");
});


test("crisis solution planner remains advisory and derives safe steps for all static puzzle modes", () => {
  const snapshot = crisis => ({ valid: true, active: true, crisis, remainingMs: 12000 });
  const base = { id: "crisis_test", startedAt: 1000, expiresAt: 20000, lossPercent: 0.1 };

  const code = buildCrisisSolutionPlan(snapshot({ ...base, type: "cyber_code_breach",
    actionMode: "code_entry", targetCode: "12345", enteredCode: "12" }));
  assert.deepEqual(code.actions, [
    { kind: "enter_digit", digit: "3", event: "pointerdown",
      target: { role: "button", exactText: "3" } },
    { kind: "enter_digit", digit: "4", event: "pointerdown",
      target: { role: "button", exactText: "4" } },
    { kind: "enter_digit", digit: "5", event: "pointerdown",
      target: { role: "button", exactText: "5" } }
  ]);
  assert.deepEqual(code.dialog, { role: "alertdialog", ariaLabel: undefined });

  const sequence = buildCrisisSolutionPlan(snapshot({ ...base, type: "liquidity_freeze",
    actionMode: "sequence", nextSequenceOrder: 2,
    sequenceItems: [{ id: "d1", order: 99 }, { id: "s3", order: 3 },
      { id: "s2", order: 2 }, { id: "s4", order: 4 }, { id: "s1", order: 1 }] }));
  assert.deepEqual(sequence.actions.map(action => action.id), ["s2", "s3", "s4"]);

  const audit = buildCrisisSolutionPlan(snapshot({ ...base, type: "regulatory_audit",
    actionMode: "multi_choice", auditStepIndex: 0, auditSteps: [
      { choices: [{ isCorrect: false }, { isCorrect: true }] },
      { choices: [{ isCorrect: true }, { isCorrect: false }] }
    ] }));
  assert.deepEqual(audit.actions.map(action => action.choiceIndex), [1, 0]);

  const fakeInvoices = buildCrisisSolutionPlan(snapshot({ ...base, type: "fake_invoice_hunt",
    actionMode: "spot_fake", fakeItems: [
      { id: "f1", isFake: true, cleared: false }, { id: "f2", isFake: true, cleared: true },
      { id: "l1", isFake: false, cleared: false }
    ] }));
  assert.deepEqual(fakeInvoices.actions.map(action => action.id), ["f1"]);

  const wires = buildCrisisSolutionPlan(snapshot({ ...base, type: "vault_wire_defuse",
    actionMode: "wire_cut", nextWireOrder: 1, wires: [
      { id: "w2", shouldCut: true, cutOrder: 2, isCut: false },
      { id: "w1", shouldCut: true, cutOrder: 1, isCut: false },
      { id: "safe", shouldCut: false, cutOrder: null, isCut: false }
    ] }));
  assert.deepEqual(wires.actions.map(action => action.id), ["w1", "w2"]);

  const math = buildCrisisSolutionPlan(snapshot({ ...base, type: "quick_math_ledger",
    actionMode: "math_shield", mathStepIndex: 0,
    mathSteps: [{ correctValue: 18 }, { correctValue: 42 }] }));
  assert.deepEqual(math.actions.map(action => action.answer), [18, 42]);

  const virus = buildCrisisSolutionPlan(snapshot({ ...base, type: "virus_firewall_purge",
    actionMode: "spam_purge", virusWave: 1, virusNodes: [
      { id: "v1", isVirus: true, purged: false },
      { id: "v2", isVirus: true, purged: true },
      { id: "safe", isVirus: false, purged: false }
    ] }));
  assert.deepEqual(virus.actions.map(action => action.id), ["v1"]);

  for (const plan of [code, sequence, audit, fakeInvoices, wires, math, virus]) {
    assert.equal(plan.valid, true);
    assert.equal(plan.canAutoSolve, true);
    assert.equal(plan.executionAuthorized, false);
    assert.equal(plan.mustRevalidateAfterEachAction, true);
    assert.equal(plan.actionModePolicy, "advisory_only");
  }
});

test("crisis solution planner marks timing and charge puzzles as requiring live pacing", () => {
  const snapshot = crisis => ({ valid: true, active: true, crisis, remainingMs: 5000 });
  const base = { id: "crisis_live", startedAt: 1000, expiresAt: 7000, lossPercent: 0.1 };
  const timing = buildCrisisSolutionPlan(snapshot({ ...base, type: "market_flash_crash",
    actionMode: "timing_zone", zoneStart: 30, zoneWidth: 15, timingSpeed: 1.2,
    timingHits: 1, timingHitsRequired: 3 }));
  assert.equal(timing.canAutoSolve, false);
  assert.equal(timing.reason, "moving_timing_zone_requires_live_visual_position");
  const charge = buildCrisisSolutionPlan(snapshot({ ...base, type: "server_blackout",
    actionMode: "drain_charge", chargeLevel: 10, chargePerTap: 6, chargeDrainPerTick: 1.5 }));
  assert.equal(charge.canAutoSolve, false);
  assert.equal(charge.actions[0].tapsNeeded, 15);
  assert.equal(charge.executionAuthorized, false);
});

test("crisis solution planner fails closed for missing state and ambiguous wire order", () => {
  assert.equal(buildCrisisSolutionPlan(null).valid, false);
  assert.equal(buildCrisisSolutionPlan({ valid: true, active: false, crisis: null }).reason,
    "no_active_crisis");
  const plan = buildCrisisSolutionPlan({ valid: true, active: true, remainingMs: 1000, crisis: {
    id: "crisis_wire", type: "vault_wire_defuse", actionMode: "wire_cut",
    startedAt: 1, expiresAt: 2000, lossPercent: 0.1, nextWireOrder: 1,
    wires: [
      { id: "ordered", shouldCut: true, cutOrder: 1, isCut: false },
      { id: "unordered", shouldCut: true, cutOrder: null, isCut: false }
    ]
  } });
  assert.equal(plan.valid, false);
  assert.equal(plan.reason, "wire_cut_order_ambiguous");
});


test("React crisis reader validates all nine current-build crisis shapes", async () => {
  const { readReactExternalIncomeState } = await import("../observer-core.mjs");
  const values = Array(14).fill(null);
  const baseState = { vipItems: [], clanIncomePct: 0, clanTaxDiscountPct: 0,
    companyDividendPerSec: 0, companyPortfolioValue: 0 };
  const makeRoot = crisis => {
    const hooks = [...values];
    hooks[6] = crisis;
    hooks[13] = baseState;
    let first = null, previous = null;
    for (const value of hooks) {
      const hook = { memoizedState: value, next: null };
      if (!first) first = hook;
      if (previous) previous.next = hook;
      previous = hook;
    }
    return { __reactContainer$allCrisisModes: { memoizedState: first, child: null, sibling: null } };
  };
  const fixtures = [
    { type: "cyber_code_breach", actionMode: "code_entry", targetCode: "12345", enteredCode: "" },
    { type: "liquidity_freeze", actionMode: "sequence", nextSequenceOrder: 1,
      sequenceItems: [1, 2, 3, 4, 99, 99].map((order, index) => ({ id: "s" + index, order, label: "Step " + index })) },
    { type: "market_flash_crash", actionMode: "timing_zone", timingHits: 0,
      timingHitsRequired: 3, zoneStart: 25, zoneWidth: 15, timingSpeed: 1.1 },
    { type: "server_blackout", actionMode: "drain_charge", chargeLevel: 10,
      chargePerTap: 6, chargeDrainPerTick: 1.5 },
    { type: "regulatory_audit", actionMode: "multi_choice", auditStepIndex: 0,
      auditSteps: [0, 1].map(() => ({ prompt: "Question", choices: [
        { label: "Wrong", isCorrect: false }, { label: "Right", isCorrect: true }
      ] })) },
    { type: "fake_invoice_hunt", actionMode: "spot_fake", fakeItems: Array.from({ length: 6 }, (_, index) => ({
      id: "invoice" + index, label: "Invoice " + index, amountLabel: "EGP 100",
      isFake: index < 3, cleared: false
    })) },
    { type: "vault_wire_defuse", actionMode: "wire_cut", wireRule: "Cut in order",
      nextWireOrder: 1, wires: [
        { id: "w1", label: "Wire 1", shouldCut: true, cutOrder: 1, isCut: false },
        { id: "w2", label: "Wire 2", shouldCut: true, cutOrder: 2, isCut: false },
        { id: "safe", label: "Safe", shouldCut: false, isCut: false }
      ] },
    { type: "quick_math_ledger", actionMode: "math_shield", mathStepIndex: 0, mathMistakes: 0,
      mathSteps: [
        { prompt: "Add", equation: "2 + 2", correctValue: 4, choices: [3, 4] },
        { prompt: "Multiply", equation: "2 × 3", correctValue: 6, choices: [6, 7] }
      ] },
    { type: "virus_firewall_purge", actionMode: "spam_purge", virusWave: 1, virusWavesTotal: 2,
      virusNodes: Array.from({ length: 9 }, (_, index) => ({ id: "node" + index,
        isVirus: index < 3, purged: false })) }
  ];
  for (const fixture of fixtures) {
    const crisis = { id: "crisis_" + fixture.type, title: "Test crisis", description: "Test",
      startedAt: 10000, expiresAt: 20000, lossPercent: 0.12, ...fixture };
    const runtime = readReactExternalIncomeState(makeRoot(crisis), 12345,
      { compatibility: "verified", hookIndexCompatible: true });
    assert.equal(runtime.activeCrisis.valid, true, fixture.type + ": " + runtime.activeCrisis.reason);
    assert.equal(runtime.activeCrisis.active, true);
    assert.equal(runtime.activeCrisis.crisis.actionMode, fixture.actionMode);
    const plan = buildCrisisSolutionPlan(runtime.activeCrisis);
    assert.equal(plan.valid, true, fixture.type + ": " + plan.reason);
    assert.equal(plan.executionAuthorized, false);
    assert.equal(plan.dialog.ariaLabel, "Test crisis");
    assert.ok(plan.actions.every(action => action.target && action.event));
  }
});


test("crisis DOM dry-run requires one visible interactive matching button and never authorizes execution", async () => {
  const { inspectCrisisUiTargets } = await import("../observer-core.mjs");
  const button = (text, disabled = false, visible = true) => ({
    textContent: text, disabled, parentElement: null,
    getClientRects: () => visible ? [{}] : []
  });
  const makeDocument = (buttons, grids = [], wrapperStyle = null) => {
    const dialog = {
      parentElement: null,
      getAttribute: name => name === "aria-label" ? "Test crisis" : null,
      querySelectorAll: selector => selector === "button" ? buttons :
        selector === "div.grid.grid-cols-3.gap-2" ? grids : []
    };
    const wrapper = wrapperStyle ? { parentElement: dialog, styleInfo: wrapperStyle } : dialog;
    for (const item of buttons) item.parentElement = wrapper;
    for (const grid of grids) {
      grid.parentElement = wrapper;
      for (const item of grid.buttons || []) item.parentElement = grid;
    }
    return {
      defaultView: { getComputedStyle: node => node.styleInfo ||
        { display: "block", visibility: "visible", pointerEvents: "auto", opacity: "1" } },
      querySelectorAll: selector => selector === '[role="alertdialog"]' ? [dialog] : []
    };
  };
  const plan = { valid: true, dialog: { role: "alertdialog", ariaLabel: "Test crisis" },
    actions: [{ kind: "enter_digit", event: "pointerdown",
      target: { role: "button", exactText: "3" } }] };
  const resolved = inspectCrisisUiTargets(makeDocument([button("3"), button("4")]), plan);
  assert.equal(resolved.valid, true);
  assert.equal(resolved.status, "unique_visible_target");
  assert.equal(resolved.event, "pointerdown");
  assert.equal(resolved.executionAuthorized, false);

  const ambiguous = inspectCrisisUiTargets(makeDocument([button("3"), button("3")]), plan);
  assert.equal(ambiguous.status, "ambiguous_crisis_button");
  const disabled = inspectCrisisUiTargets(makeDocument([button("3", true)]), plan);
  assert.equal(disabled.status, "crisis_button_disabled");
  const hidden = inspectCrisisUiTargets(makeDocument([button("3", false, false)]), plan);
  assert.equal(hidden.status, "crisis_button_not_visible");
  const blockedParent = inspectCrisisUiTargets(makeDocument([button("3")], [], {
    display: "block", visibility: "visible", pointerEvents: "none", opacity: "0.6"
  }), plan);
  assert.equal(blockedParent.status, "crisis_button_not_interactive");
  const missing = inspectCrisisUiTargets({ querySelectorAll: () => [] }, plan);
  assert.equal(missing.status, "crisis_dialog_not_found");

  const virusPlan = { valid: true, dialog: plan.dialog, actions: [{
    kind: "click_virus_node", event: "pointerdown",
    target: { role: "button", container: "virus-node-grid", buttonIndex: 1 }
  }] };
  const virusButtons = [button("خزينة"), button("فيروس!"), button("فيروس!")];
  const grid = { buttons: virusButtons, querySelectorAll: () => virusButtons };
  const virusTarget = inspectCrisisUiTargets(makeDocument([], [grid]), virusPlan);
  assert.equal(virusTarget.valid, true);
  assert.equal(virusTarget.status, "unique_visible_target");
  const safeTarget = inspectCrisisUiTargets(makeDocument([], [grid]), {
    ...virusPlan, actions: [{ ...virusPlan.actions[0], target: {
      role: "button", container: "virus-node-grid", buttonIndex: 0
    } }]
  });
  assert.equal(safeTarget.status, "virus_target_not_currently_active");
});


test("company capacity snapshot combines pinned source caps with live VIP entitlement", () => {
  const source = { valid: true, trustedByManifest: true, standard: 4, tycoonVip: 8 };
  const standard = buildCompanyCapacitySnapshot(source, {
    valid: true, vipItems: []
  }, 1_800_000_000_000);
  assert.equal(standard.valid, true);
  assert.equal(standard.maxOwnedCompanies, 4);
  assert.equal(standard.hasTycoonVip, false);
  const vip = buildCompanyCapacitySnapshot(source, {
    valid: true, vipItems: ["vip_tycoon_license"]
  }, 1_800_000_000_000);
  assert.equal(vip.valid, true);
  assert.equal(vip.maxOwnedCompanies, 8);
  assert.equal(vip.hasTycoonVip, true);
  const dynamicallyRevalidated = buildCompanyCapacitySnapshot({
    valid: true, trustedByDynamicRevalidation: true, standard: 5, tycoonVip: 9
  }, { valid: true, vipItems: [] }, 1_800_000_000_000);
  assert.equal(dynamicallyRevalidated.valid, true);
  assert.equal(dynamicallyRevalidated.maxOwnedCompanies, 5);
});

test("company capacity snapshot fails closed for untrusted source or unknown VIP runtime", () => {
  const untrusted = buildCompanyCapacitySnapshot({
    valid: true, trustedByManifest: false, standard: 3, tycoonVip: 6
  }, { valid: true, vipItems: [] });
  assert.equal(untrusted.valid, false);
  assert.equal(untrusted.reason, "source_company_capacity_formula_unverified");
  const unknownVip = buildCompanyCapacitySnapshot({
    valid: true, trustedByManifest: true, standard: 3, tycoonVip: 6
  }, { valid: false, vipItems: null });
  assert.equal(unknownVip.valid, false);
  assert.equal(unknownVip.reason, "live_tycoon_vip_status_unverified");
});


test("account save resolver selects only UID-scoped state and never falls back to global data", () => {
  const scoped = { hasStarted: true, balance: 500, companiesOwned: {} };
  const selected = resolveAccountScopedSave("user-123", scoped);
  assert.equal(selected.valid, true);
  assert.equal(selected.save, scoped);
  assert.equal(selected.source, "uid_scoped_local_save_only");
  assert.equal(resolveAccountScopedSave("", scoped).reason, "account_owner_marker_missing");
  assert.equal(resolveAccountScopedSave("user-123", null).reason, "account_scoped_save_unavailable");
});


test("December 7 tax base applies the source passive cap and wealth penalty before policy layers", () => {
  const threshold2 = 0xe8d4a51000;
  const sourceParameters = {
    valid: true,
    profile: "vite-current-economy-v5-december7",
    sectionsValid: { effectiveIncomeFormula: true, effectivePassiveCapAndWealthPenalty: true },
    parameters: {
      passive: {
        globalMultiplierCap: 5.5, autoClickerMultiplierCap: 5.5, autoClickerPerLevel: 0.45,
        wealthPenalty: { threshold1: 5e10, threshold2, firstFloor: 0.45, firstSlope: 0.45,
          secondFloor: 0.15, secondBase: 0.45, secondSlope: 0.7 }
      },
      luxuryCaps: { clickPct: 75, passivePct: 65, defensePct: 75, taxPct: 45,
        marketFeeFloor: 0.4, marketFeeDiscountPct: 60 },
      royalCatalogue: [],
      royalLuxuryScaling: { levelScalePerLevel: 0.45, taxDiscountCap: 18,
        taxScalePerLevel: 0.35, defenseScalePerLevel: 0.25, maxLevel: 5 },
      taxBrackets: [{ index: 0, name: "source", minNetWorth: 0, idleCashAllowance: 0,
        idleCashRatePerMin: 0, operatingOverheadRate: 0.1 }],
      financialPolicies: [{ id: "balanced", clickMult: 1, passiveMult: 1, taxMult: 1 }],
      taxModel: {
        investmentShieldThresholds: [], activeInvestorThresholds: [],
        goldExemptionMultiplier: 0.45, extraTaxDiscountCapPct: 45,
        minimumTaxMultiplier: 0.28, secondsPerMinute: 60,
        operatingOverheadCap: 0.45, idleCashTaxPassiveCapPct: 30
      }
    }
  };
  const save = {
    hasStarted: true, balance: threshold2 * 2, projectsOwned: {
      special_tax_accountant: 0, special_auto_clicker: 0
    }, companyStocks: {}, assets: { GOLD24: { owned: 0, price: 1 } },
    luxuryAssets: {}, royalLuxuryIds: [], royalLuxuryLevels: {}, activeLoan: null
  };
  const timedEffects = { valid: true, effects: {
    bankFreezeUntil: { valid: true, active: false },
    vaultBoost: { valid: true, active: false },
    activeAuctionBuff: { valid: true, active: false }
  } };
  const result = buildEffectivePassiveIncomeSnapshot({
    save, basePassive: { valid: true, basePassivePerSec: 10 },
    globalIncome: { valid: true, complete: true, fullFactor: 10 },
    timedEffects, starterBoost: { valid: true, passiveMultiplier: 1, clickMultiplier: 1 },
    financialPolicy: { valid: true, policyId: "balanced", passiveMultiplier: 1, clickMultiplier: 1 },
    externalRuntime: { valid: true, vipItems: [], clanTaxDiscountPct: 0, companyPortfolioValue: 0,
      activeFlashEvent: { valid: true, active: false, clickMultiplier: 1, passiveMultiplier: 1 } },
    catalogue: [], sourceParameters, capturedAtMs: 10_000
  });
  const wealthFactor = Math.max(0.15, 0.45 / (1 + Math.log10(2) * 0.7));
  assert.equal(result.valid, true, JSON.stringify(result));
  assert.ok(Math.abs(result.grossForTaxPerSec - 10 * 5.5 * wealthFactor) < 1e-9);
  assert.ok(Math.abs(result.globalPassiveMultiplierCap - 5.5) < 1e-12);
  assert.ok(Math.abs(result.passiveWealthMultiplier - wealthFactor) < 1e-12);
});


test("financial header runtime reads exact header props and memoized summary without mutating React", () => {
  const summary = {
    grossPassivePerSec: 1000, netPassivePerSec: 900,
    companiesDividendsPerSec: 10, autoProjectsPerSec: 990,
    idleCashTaxPerSec: 20, incomeTaxPerSec: 30, loanDragPerSec: 0,
    taxProfile: { operatingCostPerSec: 40, idleCashTaxPerSec: 25 }
  };
  const headerFiber = { memoizedProps: { passivePerSec: 900, estimatedExpensePerSec: 50,
      taxProfile: { operatingCostPerSec: 40, idleCashTaxPerSec: 25 } },
    memoizedState: null, child: null, sibling: null };
  const appFiber = { memoizedProps: {}, memoizedState: {
    memoizedState: [summary, []], next: null
  }, child: headerFiber, sibling: null };
  const root = { ["__reactContainer$test"]: { current: appFiber } };
  const result = readReactFinancialHeaderRuntime(root, 1234);

  assert.equal(result.valid, true, JSON.stringify(result));
  assert.equal(result.grossPassivePerSec, 1000);
  assert.equal(result.operatingCostPerSec, 40);
  assert.equal(result.incomeTaxPerSec, 30);
  assert.equal(result.estimatedExpensePerSec, 50);
  assert.equal(result.headerExpensePerSec, 50);
  assert.equal(result.headerPassiveDelta, 0);
  assert.equal(result.headerExpenseDelta, -15);
  assert.equal(result.actionMode, "advisory_only");
});

test("financial header runtime accepts exact header props when summary hook is unavailable", () => {
  const headerFiber = {
    memoizedProps: {
      passivePerSec: 16886084.748358894,
      estimatedExpensePerSec: 1776426.901105665,
      taxProfile: { operatingCostPerSec: 985396.9137397262, idleCashTaxPerSec: 791029.9873659387 }
    },
    memoizedState: null, child: null, sibling: null
  };
  const appFiber = { memoizedProps: {}, memoizedState: null, child: headerFiber, sibling: null };
  const result = readReactFinancialHeaderRuntime({ ["__reactContainer$test"]: { current: appFiber } }, 1234);
  assert.equal(result.valid, true, JSON.stringify(result));
  assert.equal(result.summaryAvailable, false);
  assert.equal(result.reason, undefined);
  assert.equal(result.grossPassivePerSec, null);
  assert.equal(result.operatingCostPerSec, 985396.9137397262);
  assert.equal(result.taxProfileIdleCashTaxPerSec, 791029.9873659387);
  assert.ok(Math.abs(result.estimatedExpensePerSec - 1776426.901105665) < 1e-8);
  assert.ok(Math.abs(result.headerExpenseDelta) < 1e-8);
  assert.equal(result.headerPassivePerSec, 16886084.748358894);
  assert.equal(result.financialSummaryInstanceCount, 0);
  assert.equal(result.actionMode, "advisory_only");
});
test("financial header runtime rejects ambiguous financial summaries", () => {
  const makeHook = summary => ({ memoizedState: [summary, []], next: null });
  const summary = {
    grossPassivePerSec: 100, netPassivePerSec: 90,
    companiesDividendsPerSec: 1, autoProjectsPerSec: 99,
    idleCashTaxPerSec: 2, incomeTaxPerSec: 3, loanDragPerSec: 0,
    taxProfile: { operatingCostPerSec: 4, idleCashTaxPerSec: 2 }
  };
  const first = { memoizedProps: {}, memoizedState: makeHook(summary), sibling: null, child: null };
  const second = { memoizedProps: {}, memoizedState: makeHook({ ...summary }), sibling: null, child: null };
  first.child = second;
  const header = { memoizedProps: { passivePerSec: 90, estimatedExpensePerSec: 5,
      taxProfile: { operatingCostPerSec: 4, idleCashTaxPerSec: 2 } },
    memoizedState: null, sibling: null, child: null };
  second.child = header;
  const result = readReactFinancialHeaderRuntime({ ["__reactContainer$test"]: { current: first } }, 1234);
  assert.equal(result.valid, false);
  assert.equal(result.reason, "ambiguous_financial_summary");
});
