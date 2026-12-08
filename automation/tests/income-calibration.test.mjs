import test from "node:test";
import assert from "node:assert/strict";
import { buildIncomeCalibrationReport } from "../income-calibration.mjs";

test("income calibration keeps only whitelisted income fields and visible income labels", () => {
  const report = buildIncomeCalibrationReport({
    capturedAt: 1234,
    localSaveVerified: true,
    balance: 999999999,
    gems: 777,
    passivePerSec: 12.5,
    accountUid: "private-user-id",
    basePassiveIncomeSnapshot: {
      valid: true, projectIncomePerSec: 10, synergyMultiplier: 1.2,
      projectIncomeAfterSynergyPerSec: 12, companyStockDividendsPerSec: 0.5,
      externalCompanyDividendsPerSec: 0, basePassivePerSec: 12.5,
      hidden: "do-not-export"
    },
    globalIncomeFactorPreview: {
      valid: true, complete: true, knownLocalFactor: 1.2, fullFactor: 1.3,
      components: { cashbackFactor: 1.1, vipFactor: 1.05, private: "no" }
    },
    externalIncomeRuntime: {
      valid: true, companyDividendPerSec: 0.5, clanIncomePct: 5,
      activeFlashEvent: { valid: true, active: false, passiveMultiplier: 1 }
    },
    effectivePassiveIncomeSnapshot: {
      valid: true, effectivePassivePerSec: 15, estimatedCashNetPerSec: 14,
      grossPassivePerSec: 16, operatingCostPerSec: 1,
      balance: 999999999, private: "no"
    },
    sourceGuard: { compatibility: "verified", status: "baseline_verified" }
  }, "الرصيد 999999\nالدخل السلبي: 15 ج.م/ث\nاسم اللاعب: Ahmed\nPassive income Ahmed 15/sec");

  const serialized = JSON.stringify(report);
  assert.equal(report.savedPassivePerSec, 12.5);
  assert.equal(report.basePassive.basePassivePerSec, 12.5);
  assert.equal(report.effectiveIncome.effectivePassivePerSec, 15);
  assert.equal(report.visibleIncomeLines.length, 2);
  assert.ok(report.visibleIncomeLines.every(line => line.startsWith("visible_income_value[")));
  assert.doesNotMatch(serialized, /999999999|private-user-id|do-not-export|اسم اللاعب|Ahmed|"gems"\\s*:|"balance"\\s*:/);
  assert.match(report.privacy, /No balance/);
});

test("income calibration tolerates missing or malformed observer values without inventing zero", () => {
  const report = buildIncomeCalibrationReport(null, "no relevant game text");
  assert.equal(report.savedPassivePerSec, null);
  assert.equal(report.basePassive.valid, false);
  assert.equal(report.effectiveIncome.valid, false);
  assert.deepEqual(report.visibleIncomeLines, []);
  assert.equal(report.sourceCompatibility, "unknown");
});


test("income calibration preserves safe metric labels without exporting raw page text", () => {
  const report = buildIncomeCalibrationReport({}, [
    "الرصيد: 999999999 ج.م",
    "الدخل السلبي المسجل/ث: 12.5 ج.م/ث",
    "قاعدة الدخل السلبي قبل المضاعفات/ث: 20 EGP/sec",
    "الدخل السلبي الفعلي المحسوب/ث: 30 ج.م/ث",
    "اسم اللاعب: Ahmed 123456",
    "Passive income Ahmed 40/sec"
  ].join("\n"));

  assert.deepEqual(report.visibleIncomeLines, [
    "visible_income_value[saved_passive]: 12.5 ج.م/ث",
    "visible_income_value[base_passive]: 20 EGP/sec",
    "visible_income_value[effective_passive]: 30 ج.م/ث",
    "visible_income_value[passive_income]: 40/sec"
  ]);
  const serialized = JSON.stringify(report);
  assert.doesNotMatch(serialized, /999999999|Ahmed|123456|اسم اللاعب/);
});

test("income calibration compares labeled visible values with saved, base and effective model outputs", () => {
  const report = buildIncomeCalibrationReport({
    passivePerSec: 12.5,
    basePassiveIncomeSnapshot: { valid: true, basePassivePerSec: 20 },
    effectivePassiveIncomeSnapshot: { valid: true, effectivePassivePerSec: 30 }
  }, [
    "الدخل السلبي المسجل/ث: 12.5 ج.م/ث",
    "قاعدة الدخل السلبي قبل المضاعفات/ث: 20 EGP/sec",
    "الدخل السلبي الفعلي المحسوب/ث: 29 ج.م/ث"
  ].join("\n"));

  assert.deepEqual(report.visibleIncomeComparisons, {
    savedPassivePerSec: {
      available: true, modelValue: 12.5, visibleValue: 12.5,
      delta: 0, tolerance: 0.0625, matches: true
    },
    headerPassiveRatePerSec: {
      available: false, modelValue: 30, visibleValue: null,
      delta: null, tolerance: null, matches: null
    },
    headerExpenseRatePerSec: {
      available: false, modelValue: null, visibleValue: null,
      delta: null, tolerance: null, matches: null,
      sourceFormula: "operating_cost + idle_cash_tax + loan_drag",
      reason: "required_model_components_unavailable"
    },
    basePassivePerSec: {
      available: true, modelValue: 20, visibleValue: 20,
      delta: 0, tolerance: 0.1, matches: true
    },
    effectivePassivePerSec: {
      available: true, modelValue: 30, visibleValue: 29,
      delta: -1, tolerance: 0.15, matches: false
    },
    operatingCostPerSec: {
      available: false, modelValue: null, visibleValue: null,
      delta: null, tolerance: null, matches: null
    }
  });
});

test("income calibration exports auto-clicker drivers and normalizes compact per-second values", () => {
  const report = buildIncomeCalibrationReport({
    effectivePassiveIncomeSnapshot: {
      valid: true,
      effectivePassivePerSec: 113267,
      autoClickerGrossPerSec: 101940,
      autoClickerLevel: 1200,
      autoClickerClickMultiplier: 188.78,
      autoClickerMultiplierCap: 4.5,
      flashClickMultiplier: 1.05,
      globalPassiveMultiplierCap: 5.5,
      passiveWealthMultiplier: 0.92
    }
  }, [
    "الدخل السلبي الفعلي: 113.267K/ث",
    "دخل إضافي"
  ].join("\n"));

  assert.equal(report.effectiveIncome.autoClickerLevel, 1200);
  assert.equal(report.effectiveIncome.autoClickerClickMultiplier, 188.78);
  assert.equal(report.effectiveIncome.autoClickerMultiplierCap, 4.5);
  assert.equal(report.effectiveIncome.flashClickMultiplier, 1.05);
  assert.equal(report.visibleIncomeComparisons.effectivePassivePerSec.visibleValue, 113267);
  assert.equal(report.visibleIncomeComparisons.effectivePassivePerSec.matches, true);
});


test("income calibration recognizes the game's unlabeled compact financial header", () => {
  const report = buildIncomeCalibrationReport({
    passivePerSec: 113267,
    effectivePassiveIncomeSnapshot: {
      valid: true,
      effectivePassivePerSec: 107873.77,
      operatingCostPerSec: 887.3
    }
  }, [
    "+113.267K/ث",
    "-887.3/ث"
  ].join("\n"));

  assert.deepEqual(report.visibleIncomeLines, [
    "visible_income_value[header_passive_rate]: +113.267K/ث",
    "visible_income_value[header_expense_rate]: -887.3/ث"
  ]);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.visibleValue, 113267);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.available, true);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.modelValue, 107873.77);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.matches, false);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.visibleValue, 887.3);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.available, false);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.visibleValue, null);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.available, false);
});

test("income calibration parses the live financial header including currency labels", () => {
  const report = buildIncomeCalibrationReport({
    passivePerSec: 77500,
    effectivePassiveIncomeSnapshot: { operatingCostPerSec: 1031 }
  }, "+77.5 ألف ج.م/ث -1,031 ج.م/ث");

  assert.deepEqual(report.visibleIncomeLines, [
    "visible_income_value[header_passive_rate]: +77.5 ألف ج.م/ث",
    "visible_income_value[header_expense_rate]: -1,031 ج.م/ث"
  ]);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.visibleValue, 77500);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.available, true);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.matches, true);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.visibleValue, 1031);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.available, false);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.visibleValue, null);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.available, false);
});

test("income calibration captures zero operating cost and Arabic compact units", () => {
  const report = buildIncomeCalibrationReport({
    passivePerSec: 12000,
    effectivePassiveIncomeSnapshot: { operatingCostPerSec: 0 }
  }, [
    "+12 ألف/ث",
    "مصاريف 0"
  ].join("\n"));

  assert.deepEqual(report.visibleIncomeLines, [
    "visible_income_value[header_passive_rate]: +12 ألف/ث",
    "visible_income_value[operating_cost]: 0"
  ]);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.visibleValue, 12000);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.available, true);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.visibleValue, 0);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.matches, true);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.visibleValue, null);
});

test("income calibration separates adjacent signed rates from a single compact header text line", () => {
  const report = buildIncomeCalibrationReport({
    passivePerSec: 12000,
    effectivePassiveIncomeSnapshot: { operatingCostPerSec: 1000 }
  }, "+12K/ث-1K/ث");

  assert.deepEqual(report.visibleIncomeLines, [
    "visible_income_value[header_passive_rate]: +12K/ث",
    "visible_income_value[header_expense_rate]: -1K/ث"
  ]);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.visibleValue, 12000);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.available, true);
  assert.equal(report.visibleIncomeComparisons.headerPassiveRatePerSec.matches, true);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.visibleValue, 1000);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.available, false);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.visibleValue, null);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.available, false);
});


test("income calibration classifies a negative per-second phrase as combined header expense", () => {
  const report = buildIncomeCalibrationReport({
    effectivePassiveIncomeSnapshot: {
      grossPassivePerSec: 100,
      effectivePassivePerSec: 50,
      operatingCostPerSec: 20,
      idleCashTaxPerSec: 4,
      loanDragPerSec: 0
    }
  }, "-24 per sec");

  assert.deepEqual(report.visibleIncomeLines, [
    "visible_income_value[header_expense_rate]: -24 per sec"
  ]);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.modelValue, 24);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.visibleValue, 24);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.matches, true);
});

test("income calibration compares the header expense with the source-derived combined estimate", () => {
  const report = buildIncomeCalibrationReport({
    effectivePassiveIncomeSnapshot: {
      valid: true,
      grossPassivePerSec: 100,
      effectivePassivePerSec: 50,
      operatingCostPerSec: 60,
      idleCashTaxPerSec: 7,
      loanDragPerSec: 3
    }
  }, "-70/ث");

  assert.equal(report.effectiveIncome.estimatedIncomeTaxPerSec, 45);
  assert.equal(report.effectiveIncome.estimatedExpensePerSec, 70);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.available, true);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.modelValue, 70);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.visibleValue, 70);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.matches, true);
  assert.equal(report.visibleIncomeComparisons.operatingCostPerSec.visibleValue, null);
});

test("income calibration does not invent missing expense components", () => {
  const report = buildIncomeCalibrationReport({
    effectivePassiveIncomeSnapshot: {
      valid: true,
      grossPassivePerSec: 100,
      effectivePassivePerSec: 80,
      operatingCostPerSec: 20,
      idleCashTaxPerSec: 5
    }
  }, "-25/ث");

  assert.equal(report.effectiveIncome.estimatedIncomeTaxPerSec, 20);
  assert.equal(report.effectiveIncome.estimatedExpensePerSec, null);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.available, false);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.reason,
    "required_model_components_unavailable");
});


test("income calibration exports live React header components without private state", () => {
  const report = buildIncomeCalibrationReport({
    financialHeaderRuntime: {
      valid: true, grossPassivePerSec: 1000, netPassivePerSec: 900,
      companiesDividendsPerSec: 10, autoProjectsPerSec: 990,
      idleCashTaxPerSec: 20, incomeTaxPerSec: 30, loanDragPerSec: 0,
      operatingCostPerSec: 40, taxProfileIdleCashTaxPerSec: 25,
      estimatedExpensePerSec: 50, headerPassivePerSec: 900,
      headerExpensePerSec: 50, headerExpenseDelta: 0, headerPassiveDelta: 0,
      headerInstanceCount: 2, financialSummaryInstanceCount: 1,
      source: "react_fiber.financial_header_runtime", trust: "live_react_props"
    },
    balance: 999999, accountUid: "must-not-export"
  }, "-50/ث");

  assert.equal(report.liveHeaderRuntime.valid, true);
  assert.equal(report.liveHeaderRuntime.incomeTaxPerSec, 30);
  assert.equal(report.liveHeaderRuntime.operatingCostPerSec, 40);
  assert.equal(report.liveHeaderRuntime.headerExpenseDelta, 0);
  assert.equal(JSON.stringify(report).includes("must-not-export"), false);
  assert.equal(JSON.stringify(report).includes("999999"), false);
});

test("live React header overrides reconstructed expense for visible comparison", () => {
  const report = buildIncomeCalibrationReport({
    effectivePassiveIncomeSnapshot: {
      valid: true, grossPassivePerSec: 1000, effectivePassivePerSec: 100,
      operatingCostPerSec: 400, idleCashTaxPerSec: 80, loanDragPerSec: 0
    },
    financialHeaderRuntime: {
      valid: true, summaryAvailable: false, operatingCostPerSec: 40,
      taxProfileIdleCashTaxPerSec: 10, estimatedExpensePerSec: 50,
      headerPassivePerSec: 900, headerExpensePerSec: 50,
      headerExpenseDelta: 0, headerInstanceCount: 2, financialSummaryInstanceCount: 0
    }
  }, "-50/ث");

  const comparison = report.visibleIncomeComparisons.headerExpenseRatePerSec;
  assert.equal(comparison.available, true);
  assert.equal(comparison.matches, true);
  assert.equal(comparison.modelValue, 50);
  assert.equal(comparison.modelEstimate, 480);
  assert.equal(comparison.modelDelta, -430);
  assert.equal(comparison.sourceFormula, "live_react_header_props.estimatedExpensePerSec");
});
test("income calibration applies the header idle-tax caps separately from raw idle tax", () => {
  const report = buildIncomeCalibrationReport({
    effectivePassiveIncomeSnapshot: {
      valid: true, grossPassivePerSec: 1000, effectivePassivePerSec: 100,
      operatingCostPerSec: 400, idleCashTaxPerSec: 80, loanDragPerSec: 0
    }
  }, "-115/ث");

  assert.equal(report.effectiveIncome.estimatedIncomeTaxPerSec, 400);
  assert.equal(report.effectiveIncome.estimatedHeaderIdleCashTaxPerSec, 80);
  assert.equal(report.effectiveIncome.estimatedExpensePerSec, 480);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.matches, false);
});


test("income calibration keeps income tax separate and estimates header expense from tax profile costs", () => {
  const report = buildIncomeCalibrationReport({
    effectivePassiveIncomeSnapshot: {
      valid: true, grossPassivePerSec: 100, effectivePassivePerSec: 55,
      operatingCostPerSec: 60, idleCashTaxPerSec: 7, loanDragPerSec: 3
    }
  }, "-70/ث");
  assert.equal(report.effectiveIncome.estimatedIncomeTaxPerSec, 45);
  assert.equal(report.effectiveIncome.estimatedHeaderIdleCashTaxPerSec, 7);
  assert.equal(report.effectiveIncome.estimatedExpensePerSec, 70);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.modelValue, 70);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.matches, true);
  assert.equal(report.visibleIncomeComparisons.headerExpenseRatePerSec.sourceFormula,
    "operating_cost + idle_cash_tax + loan_drag");
});
