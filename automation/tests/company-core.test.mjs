import test from "node:test";
import assert from "node:assert/strict";
import {
  COMPANY_SECTORS,
  calculateCompanyMacroPhase,
  calculateCompanyOperatingSnapshot,
  calculateCompanyHiringMarginalValue,
  calculateCompanyDivisionUpgradeMarginalValue,
  calculateCompanyMaintenanceMarginalValue,
  calculateCompanyFounderDividendPolicy,
  calculateCompanyEnhancementMarginalValue,
  calculateCompanyStrategicDecisionValue,
  calculateCompanyContractExpectedValue,
  calculateCompanyFoundingValue,
  rankCompanyFoundingSectors
} from "../company-core.mjs";

const baseCompany = {
  companyId: "company-1",
  sectorId: "food_retail",
  employees: 10,
  productLv: 1,
  marketingLv: 1,
  efficiencyLv: 1,
  healthScore: 100,
  lastMaintainedAtMs: 1_000_000,
  updatedAtMs: 1_000_000,
  isBankrupt: false
};

test("company sector catalogue matches all five verified game sectors", () => {
  assert.deepEqual(COMPANY_SECTORS.map(item => item.id), [
    "food_retail", "tech_ai", "real_estate", "fintech", "green_energy"
  ]);
});

test("company macro phase is deterministic within a 15-minute bucket and changes by bucket", () => {
  const first = calculateCompanyMacroPhase("food_retail", 1_800_000);
  const sameBucket = calculateCompanyMacroPhase("food_retail", 1_899_999);
  const nextBucket = calculateCompanyMacroPhase("food_retail", 2_700_000);
  assert.equal(first.bucket, sameBucket.bucket);
  assert.equal(first.phase, sameBucket.phase);
  assert.equal(first.revenueMult, sameBucket.revenueMult);
  assert.equal(nextBucket.bucket, first.bucket + 1);
  assert.equal(first.nextShiftInSec, 900);
  assert.equal(calculateCompanyMacroPhase("unknown", 1_800_000), null);
});

test("company operating model separates gross revenue, payroll and capped net profit", () => {
  const result = calculateCompanyOperatingSnapshot({
    company: baseCompany,
    enhancements: { hqLevel: 1 },
    nowMs: 1_000_000
  });
  assert.ok(result);
  assert.equal(result.effectiveHealth, 100);
  assert.ok(result.grossRevenuePerSec > 0);
  assert.ok(result.payrollPerSec > 0);
  assert.equal(
    result.netProfitPerSec,
    Math.min(1_500_000, Math.max(Math.round(result.grossRevenuePerSec * 0.12),
      result.grossRevenuePerSec - result.payrollPerSec))
  );
});

test("company net profit uses the verified 1.5m/sec source cap", () => {
  const result = calculateCompanyOperatingSnapshot({
    company: {
      ...baseCompany,
      sectorId: "green_energy",
      employees: 10_000,
      healthScore: 100
    },
    enhancements: { hqLevel: 5, branches: ["riyadh"], executives: ["cto", "cfo"] },
    nowMs: 1_000_000
  });
  assert.ok(result.grossRevenuePerSec > 1_500_000);
  assert.equal(result.netProfitPerSec, 1_500_000);
});

test("company model applies source health decay and enhancement multipliers", () => {
  const nowMs = 1_000_000 + 12 * 60 * 60 * 1000;
  const base = calculateCompanyOperatingSnapshot({
    company: baseCompany, enhancements: { hqLevel: 1 }, nowMs
  });
  const enhanced = calculateCompanyOperatingSnapshot({
    company: baseCompany,
    enhancements: {
      hqLevel: 2,
      branches: ["alexandria"],
      executives: ["cto", "cfo"]
    },
    nowMs
  });
  assert.equal(base.effectiveHealth, 92);
  assert.equal(enhanced.effectiveHealth, 92);
  assert.ok(enhanced.grossRevenuePerSec > base.grossRevenuePerSec);
  assert.ok(enhanced.payrollPerSec < base.payrollPerSec);
  assert.equal(enhanced.enhancementEffects.payrollDiscountPct, 22);
});

test("bankrupt companies produce zero operating income", () => {
  const result = calculateCompanyOperatingSnapshot({
    company: { ...baseCompany, isBankrupt: true },
    enhancements: { hqLevel: 1 },
    nowMs: 1_000_000
  });
  assert.equal(result.netProfitPerSec, 0);
  assert.equal(result.grossRevenuePerSec, 0);
  assert.equal(result.payrollPerSec, 0);
});

test("company model fails closed on missing sector or malformed required operating inputs", () => {
  assert.equal(calculateCompanyOperatingSnapshot({ company: { ...baseCompany, sectorId: "x" } }), null);
  assert.equal(calculateCompanyOperatingSnapshot({ company: { ...baseCompany, employees: null } }), null);
  assert.equal(calculateCompanyOperatingSnapshot({ company: baseCompany, enhancements: { hqLevel: 6 } }), null);
});

test("employee hiring marginal value includes nonlinear cost, VIP discount and net profit delta", () => {
  const args = {
    company: { ...baseCompany, sectorId: "tech_ai", employees: 100, healthScore: 100 },
    requestedCount: 10,
    balance: 10_000_000,
    reserve: 1_000_000,
    nowMs: 1_000_000
  };
  const standard = calculateCompanyHiringMarginalValue(args);
  const vip = calculateCompanyHiringMarginalValue({ ...args, hasTycoonVip: true });
  assert.ok(standard);
  assert.ok(vip);
  assert.ok(standard.cost > vip.cost);
  assert.equal(standard.eligible, standard.affordable && standard.marginalNetPerSec > 0);
  assert.equal(standard.paybackBasis, "current_macro_phase_only");
  assert.ok(standard.macroShiftInSec > 0);
  const currentEmployees = Math.max(1, args.company.employees);
  const scale = 1 + currentEmployees * 0.18 + Math.min(currentEmployees, 2500) ** 1.38 * 0.045;
  const baseCost = 24_500 * args.requestedCount * 1.55 * scale;
  assert.equal(standard.cost, Math.round(baseCost));
  assert.equal(vip.cost, Math.round(baseCost * 0.65));
});

test("employee hiring blocks reserve violations, nonpositive gains and the 10,000 employee cap", () => {
  const common = {
    company: { ...baseCompany, sectorId: "food_retail", employees: 9_999 },
    requestedCount: 2,
    balance: 1_000_000,
    reserve: 0,
    nowMs: 1_000_000
  };
  assert.equal(calculateCompanyHiringMarginalValue(common), null);
  const reserveCase = calculateCompanyHiringMarginalValue({
    ...common,
    company: { ...baseCompany, sectorId: "tech_ai", employees: 100 },
    requestedCount: 10,
    balance: 100,
    reserve: 100
  });
  assert.equal(reserveCase.affordable, false);
  assert.equal(reserveCase.eligible, false);
});


test("division upgrade marginal value uses current level cost and exact level effects", () => {
  const result = calculateCompanyDivisionUpgradeMarginalValue({
    company: { ...baseCompany, sectorId: "tech_ai", employees: 100, productLv: 2, healthScore: 80 },
    enhancements: { hqLevel: 1 },
    divisionKey: "productLv",
    balance: 10_000_000,
    reserve: 1_000_000,
    nowMs: 1_000_000
  });
  assert.ok(result);
  assert.equal(result.currentLevel, 2);
  assert.equal(result.nextLevel, 3);
  assert.equal(result.healthDelta, 2);
  assert.equal(result.cost, Math.round(900_000 * 0.28 * 1.66));
  assert.ok(result.marginalNetPerSec > 0);
  assert.equal(result.paybackBasis, "current_macro_phase_only");
});

test("legal division upgrade uses its +6 health effect and VIP cost discount", () => {
  const args = {
    company: { ...baseCompany, sectorId: "food_retail", employees: 100, legalLv: 1, healthScore: 70 },
    divisionKey: "legalLv",
    balance: 10_000_000,
    reserve: 0,
    nowMs: 1_000_000
  };
  const standard = calculateCompanyDivisionUpgradeMarginalValue(args);
  const vip = calculateCompanyDivisionUpgradeMarginalValue({ ...args, hasTycoonVip: true });
  assert.equal(standard.healthDelta, 6);
  assert.equal(vip.cost, Math.round(standard.cost * 0.65));
  assert.ok(standard.afterNetProfitPerSec > standard.beforeNetProfitPerSec);
});

test("division upgrade blocks unknown keys, max level, bankrupt companies and reserve shortfalls", () => {
  const args = {
    company: { ...baseCompany, sectorId: "food_retail", productLv: 50 },
    divisionKey: "productLv",
    balance: 10_000_000,
    reserve: 0,
    nowMs: 1_000_000
  };
  assert.equal(calculateCompanyDivisionUpgradeMarginalValue(args), null);
  assert.equal(calculateCompanyDivisionUpgradeMarginalValue({ ...args, divisionKey: "unknown" }), null);
  assert.equal(calculateCompanyDivisionUpgradeMarginalValue({
    ...args, company: { ...args.company, productLv: 1, isBankrupt: true }
  }), null);
  const reserveCase = calculateCompanyDivisionUpgradeMarginalValue({
    ...args,
    company: { ...args.company, productLv: 1 },
    balance: 100,
    reserve: 100
  });
  assert.equal(reserveCase.affordable, false);
  assert.equal(reserveCase.eligible, false);
});

test("maintenance values restoring health to 100 using the source maintenance-cost formula", () => {
  const args = {
    company: {
      ...baseCompany, sectorId: "food_retail", employees: 100,
      healthScore: 60, revenuePerSec: 100_000, sharePrice: 10_000,
      lastMaintainedAtMs: 1_000_000, updatedAtMs: 1_000_000
    },
    enhancements: { hqLevel: 1 },
    balance: 2_000_000,
    reserve: 100_000,
    nowMs: 1_000_000
  };
  const result = calculateCompanyMaintenanceMarginalValue(args);
  assert.ok(result);
  assert.equal(result.cost, Math.max(25_000, Math.round((100_000 * 12 + 10_000 * 18) * 0.4)));
  assert.equal(result.beforeEffectiveHealth, 60);
  assert.equal(result.afterEffectiveHealth, 100);
  assert.ok(result.marginalNetPerSec > 0);
  assert.equal(result.eligible, true);
});

test("maintenance is not recommended for an already healthy company or without reserve-safe funds", () => {
  const healthy = calculateCompanyMaintenanceMarginalValue({
    company: {
      ...baseCompany, healthScore: 100, revenuePerSec: 100_000, sharePrice: 10_000
    },
    balance: 1_000_000,
    reserve: 0,
    nowMs: 1_000_000
  });
  assert.equal(healthy.needsMaintenance, false);
  assert.equal(healthy.eligible, false);
  const shortfall = calculateCompanyMaintenanceMarginalValue({
    company: {
      ...baseCompany, healthScore: 60, revenuePerSec: 100_000, sharePrice: 10_000
    },
    balance: 100,
    reserve: 100,
    nowMs: 1_000_000
  });
  assert.equal(shortfall.affordable, false);
  assert.equal(shortfall.eligible, false);
});


test("company founder dividend policies compare direct payout and capped share dividend cashflow", () => {
  const result = calculateCompanyFounderDividendPolicy({
    companyProfitPerSec: 1_000,
    founderShares: 6_000,
    totalShares: 10_000,
    currentPolicy: "balanced"
  });
  assert.ok(result);
  assert.equal(result.founderShareRatio, 0.4);
  const growth = result.scenarios.find(item => item.policy === "growth");
  const balanced = result.scenarios.find(item => item.policy === "balanced");
  const generous = result.scenarios.find(item => item.policy === "generous");
  assert.equal(growth.directFounderPayoutPerSec, 420);
  assert.equal(growth.founderShareDividendPerSec, 64);
  assert.equal(balanced.totalFounderCashflowPerSec, 656);
  assert.equal(generous.totalFounderCashflowPerSec, 828);
  assert.equal(generous.deltaVsCurrentPerSec, 172);
});

test("hostile control reduces direct founder payout but not the share-dividend calculation", () => {
  const normal = calculateCompanyFounderDividendPolicy({
    companyProfitPerSec: 1_000, founderShares: 2_000, totalShares: 10_000
  });
  const hostile = calculateCompanyFounderDividendPolicy({
    companyProfitPerSec: 1_000, founderShares: 2_000, totalShares: 10_000,
    hostileControl: true
  });
  const normalBalanced = normal.scenarios.find(item => item.policy === "balanced");
  const hostileBalanced = hostile.scenarios.find(item => item.policy === "balanced");
  assert.equal(hostileBalanced.directFounderPayoutPerSec, normalBalanced.directFounderPayoutPerSec * 0.7);
  assert.equal(hostileBalanced.founderShareDividendPerSec, normalBalanced.founderShareDividendPerSec);
});

test("company dividend policy rejects incomplete ownership and profit inputs", () => {
  assert.equal(calculateCompanyFounderDividendPolicy({ companyProfitPerSec: null, founderShares: 1, totalShares: 100 }), null);
  assert.equal(calculateCompanyFounderDividendPolicy({ companyProfitPerSec: 1, founderShares: 101, totalShares: 100 }), null);
  assert.equal(calculateCompanyFounderDividendPolicy({ companyProfitPerSec: 1, founderShares: 1, totalShares: 100, currentPolicy: "invalid" }), null);
});


test("HQ, branch and executive models use verified cost catalogues and operating effects", () => {
  const common = {
    company: { ...baseCompany, sectorId: "food_retail", employees: 10, healthScore: 90 },
    enhancements: { hqLevel: 1, branches: [], executives: [] },
    balance: 20_000_000,
    reserve: 1_000_000,
    nowMs: 1_000_000
  };
  const hq = calculateCompanyEnhancementMarginalValue({
    ...common, enhancementType: "hq"
  });
  const branch = calculateCompanyEnhancementMarginalValue({
    ...common, enhancementType: "branch", enhancementId: "alexandria"
  });
  const cfo = calculateCompanyEnhancementMarginalValue({
    ...common, enhancementType: "executive", enhancementId: "cfo"
  });
  assert.equal(hq.cost, 400_000 * 2);
  assert.equal(hq.healthDelta, 8);
  assert.equal(branch.cost, 400_000 * 2.8);
  assert.equal(branch.healthDelta, 5);
  assert.equal(cfo.cost, 400_000 * 1.9);
  assert.ok(cfo.afterNetProfitPerSec > cfo.beforeNetProfitPerSec);
  for (const item of [hq, branch, cfo]) {
    assert.equal(item.automationEligible, false);
    assert.equal(item.persistenceClass, "best_effort_hold");
    assert.equal(item.paybackBasis, "current_macro_phase_only");
  }
});

test("HQ, branch and executive marginal models apply VIP discount and reject duplicate or maxed enhancements", () => {
  const common = {
    company: { ...baseCompany, sectorId: "food_retail", employees: 10, healthScore: 90 },
    enhancements: { hqLevel: 5, branches: ["alexandria"], executives: ["cfo"] },
    balance: 20_000_000,
    reserve: 0,
    nowMs: 1_000_000
  };
  assert.equal(calculateCompanyEnhancementMarginalValue({
    ...common, enhancementType: "hq"
  }), null);
  assert.equal(calculateCompanyEnhancementMarginalValue({
    ...common, enhancementType: "branch", enhancementId: "alexandria"
  }), null);
  assert.equal(calculateCompanyEnhancementMarginalValue({
    ...common, enhancementType: "executive", enhancementId: "cfo"
  }), null);
  const vip = calculateCompanyEnhancementMarginalValue({
    ...common,
    enhancements: { hqLevel: 1, branches: [], executives: [] },
    enhancementType: "hq",
    hasTycoonVip: true
  });
  assert.equal(vip.cost, Math.round(400_000 * 2 * 0.65));
});


test("strategic decision model time-weights temporary uplift across a macro boundary", () => {
  const result = calculateCompanyStrategicDecisionValue({
    company: {
      ...baseCompany, sectorId: "tech_ai", employees: 100,
      healthScore: 90, sharePrice: 1_000
    },
    enhancements: { hqLevel: 1, branches: [], executives: [], decisionCooldownUntilMs: 0 },
    decisionId: "rd_sprint",
    balance: 2_000_000,
    reserve: 100_000,
    nowMs: 899_000
  });
  assert.ok(result);
  assert.equal(result.cost, 120_000);
  assert.equal(result.durationSec, 180);
  assert.equal(result.segments.length, 2);
  assert.equal(result.segments.reduce((sum, item) => sum + item.durationSec, 0), 180);
  assert.ok(result.timeWeightedMarginalCashflow > 0);
  assert.equal(result.automationEligible, false);
  assert.equal(result.persistenceClass, "best_effort_hold");
});

test("strategic decision model applies VIP cost factor and blocks active decisions or cooldown", () => {
  const args = {
    company: {
      ...baseCompany, sectorId: "food_retail", employees: 100,
      healthScore: 90, sharePrice: 1_000
    },
    enhancements: { hqLevel: 1, branches: [], executives: [], decisionCooldownUntilMs: 0 },
    decisionId: "viral_marketing",
    balance: 1_000_000,
    reserve: 0,
    nowMs: 1_000_000
  };
  const standard = calculateCompanyStrategicDecisionValue(args);
  const vip = calculateCompanyStrategicDecisionValue({ ...args, hasTycoonVip: true });
  assert.equal(standard.cost, 165_000);
  assert.equal(vip.cost, Math.round(165_000 * 0.65));
  assert.equal(calculateCompanyStrategicDecisionValue({
    ...args, enhancements: { ...args.enhancements, decisionCooldownUntilMs: 1_000_001 }
  }), null);
  assert.equal(calculateCompanyStrategicDecisionValue({
    ...args,
    enhancements: {
      ...args.enhancements,
      activeDecision: { type: "rd_sprint", expiresAtMs: 1_000_500 }
    }
  }), null);
});


test("corporate contract model reproduces capital, executive bonuses, risk, duration and expected cash", () => {
  const result = calculateCompanyContractExpectedValue({
    company: {
      ...baseCompany,
      sectorId: "tech_ai",
      employees: 30,
      productLv: 5,
      legalLv: 2,
      healthScore: 80,
      sharePrice: 1_000,
      totalShares: 10_000,
      treasury: 0
    },
    enhancements: {
      hqLevel: 1, branches: [], executives: ["cfo", "cto", "cmo"],
      activeContract: null, lastContractAtMs: 0
    },
    contractId: "sovereign_mega_tender",
    balance: 2_000_000,
    reserve: 100_000,
    nowMs: 1_000_000
  });
  assert.ok(result);
  assert.equal(result.capitalRequired, 260_000);
  assert.equal(result.expectedPayout, 534_040);
  assert.equal(result.treasuryReward, 130_000);
  assert.equal(result.durationSec, 288);
  assert.equal(result.riskPct, 20);
  assert.equal(result.successProbability, 0.8);
  assert.equal(result.expectedCashNet, 190_632);
  assert.equal(result.expectedTreasuryDelta, 104_000);
  assert.equal(result.expectedSharePriceDelta, 56);
  assert.equal(result.expectedFounderEquityValueDelta, 336_000);
  assert.equal(result.settlementModel, "client_side_random_best_effort");
  assert.equal(result.automationEligible, false);
});

test("corporate contracts apply the 0.85 VIP capital factor and reject missing requirements or cooldown", () => {
  const args = {
    company: {
      ...baseCompany, sectorId: "food_retail", employees: 5,
      productLv: 1, legalLv: 1, healthScore: 90,
      sharePrice: 1_000, totalShares: 10_000, treasury: 0
    },
    enhancements: { hqLevel: 1, branches: [], executives: [], activeContract: null, lastContractAtMs: 0 },
    contractId: "local_supply",
    balance: 1_000_000,
    reserve: 0,
    nowMs: 1_000_000
  };
  const standard = calculateCompanyContractExpectedValue(args);
  const vip = calculateCompanyContractExpectedValue({ ...args, hasTycoonVip: true });
  assert.equal(standard.capitalRequired, 75_000);
  assert.equal(vip.capitalRequired, 75_000);
  assert.equal(standard.meetsRequirements, true);
  const missing = calculateCompanyContractExpectedValue({
    ...args,
    company: { ...args.company, employees: 2 }
  });
  assert.equal(missing.meetsRequirements, false);
  assert.deepEqual(missing.missingRequirements, ["employees"]);
  assert.equal(calculateCompanyContractExpectedValue({
    ...args,
    enhancements: { ...args.enhancements, lastContractAtMs: 999_000 }
  }), null);
  assert.equal(calculateCompanyContractExpectedValue({
    ...args,
    enhancements: { ...args.enhancements, activeContract: { contractId: "local_supply" } }
  }), null);
});

test("corporate contract model rejects invalid company and financial snapshots", () => {
  const args = {
    company: {
      ...baseCompany, sectorId: "tech_ai", employees: 30,
      productLv: 5, legalLv: 1, healthScore: 90,
      sharePrice: 1_000, totalShares: 10_000, treasury: 0
    },
    enhancements: { hqLevel: 1, branches: [], executives: [], lastContractAtMs: 0 },
    contractId: "regional_project",
    balance: 1_000_000,
    reserve: 0,
    nowMs: 1_000_000
  };
  assert.equal(calculateCompanyContractExpectedValue({ ...args, company: { ...args.company, treasury: null } }), null);
  assert.equal(calculateCompanyContractExpectedValue({ ...args, contractId: "unknown" }), null);
  assert.equal(calculateCompanyContractExpectedValue({ ...args, balance: null }), null);
});


test("company founding model mirrors initial employees, treasury, shares and base sector economics", () => {
  const result = calculateCompanyFoundingValue({
    reserve: 0,
    hasTycoonVip: false,
    sectorId: "food_retail",
    balance: 2_000_000,
    reserve: 100_000,
    ownedCompanyCount: 0,
    nowMs: 1_000_000,
    maxOwnedCompanies: 3
  });
  assert.ok(result);
  assert.equal(result.cost, 400_000);
  assert.equal(result.initialTreasury, 180_000);
  assert.equal(result.initialPersistedRevenuePerSec, Math.round(Math.max(
    (5 ** 0.78 * 420 * 0.9) * 0.12,
    5 ** 0.78 * 420 * 0.9 - 5 * (10_800 / 60)
  )));
  assert.equal(result.totalShares, 10_000);
  assert.equal(result.availableShares, 4_000);
  assert.equal(result.founderShares, 6_000);
  assert.equal(result.founderShareRatio, 0.4);
  assert.ok(result.initialSharePrice >= 10);
  assert.ok(result.founderCashflowPerSec > 0);
  assert.equal(result.paybackBasis, "current_macro_phase_only");
  assert.equal(result.persistenceClass, "awaited_server_insert_with_refund");
  assert.equal(result.automationEligible, false);
});

test("company founding applies VIP discount independently of explicit dynamic capacity", () => {
  const standard = calculateCompanyFoundingValue({
    reserve: 0,
    hasTycoonVip: false,
    sectorId: "green_energy", balance: 20_000_000, reserve: 0,
    ownedCompanyCount: 3, nowMs: 1_000_000, maxOwnedCompanies: 3
  });
  const vip = calculateCompanyFoundingValue({
    reserve: 0,
    hasTycoonVip: false,
    sectorId: "green_energy", hasTycoonVip: true,
    balance: 20_000_000, reserve: 0, ownedCompanyCount: 3, nowMs: 1_000_000, maxOwnedCompanies: 6
  });
  assert.equal(standard.maxOwnedCompanies, 3);
  assert.equal(standard.slotAvailable, false);
  assert.equal(standard.eligible, false);
  assert.equal(vip.maxOwnedCompanies, 6);
  assert.equal(vip.slotAvailable, true);
  assert.equal(vip.cost, Math.round(10_000_000 * 0.65));
  assert.equal(vip.eligible, true);
  const vipAtCap = calculateCompanyFoundingValue({
    reserve: 0,
    hasTycoonVip: false,
    sectorId: "food_retail", hasTycoonVip: true,
    balance: 2_000_000, reserve: 0, ownedCompanyCount: 6, nowMs: 1_000_000, maxOwnedCompanies: 6
  });
  assert.equal(vipAtCap.slotAvailable, false);
});

test("company founding rejects insufficient reserve-safe cash and incomplete snapshots", () => {
  assert.equal(calculateCompanyFoundingValue({
    reserve: 0,
    hasTycoonVip: false,
    sectorId: "food_retail", balance: 400_000, reserve: 100_000,
    ownedCompanyCount: 0, nowMs: 1_000_000, maxOwnedCompanies: 3
  }).affordable, false);
  assert.equal(calculateCompanyFoundingValue({
    reserve: 0,
    hasTycoonVip: false,
    sectorId: "unknown", balance: 1_000_000, reserve: 0,
    ownedCompanyCount: 0, nowMs: 1_000_000
  }), null);
  assert.equal(calculateCompanyFoundingValue({
    reserve: 0,
    hasTycoonVip: false,
    sectorId: "food_retail", balance: 1_000_000, reserve: 0,
    ownedCompanyCount: null, nowMs: 1_000_000
  }), null);
});


test("founding-sector ranker prefers the highest founder cashflow and repeats it across three slots", () => {
  const result = rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 30_000_000,
    reserve: 0,
    ownedCompanyCount: 0,
    nowMs: 1_000_000, maxOwnedCompanies: 3
  });
  assert.ok(result);
  assert.equal(result.ranked.length, 5);
  assert.equal(result.ranked[0].sectorId, "green_energy");
  assert.equal(result.recommendedSectorId, "green_energy");
  assert.equal(result.recommendedCompanyCount, 3);
  assert.equal(result.plannedTotalCost, 30_000_000);
  assert.equal(result.fullPlanAffordable, true);
  assert.equal(result.repeatSectorAllowed, true);
  assert.equal(result.uniqueNameAndTickerRequired, true);
  assert.equal(result.automationEligible, false);
});

test("founding-sector plan respects VIP pricing, remaining slots and reserve-safe total cost", () => {
  const vip = rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: true,
    balance: 20_000_000,
    reserve: 500_000,
    ownedCompanyCount: 3,
    nowMs: 1_000_000, maxOwnedCompanies: 6
  });
  assert.equal(vip.availableSlots, 3);
  assert.equal(vip.recommendedSectorId, "green_energy");
  assert.equal(vip.recommendedCompanyCount, 3);
  assert.equal(vip.recommendedUnitCost, 6_500_000);
  assert.equal(vip.plannedTotalCost, 19_500_000);
  assert.equal(vip.fullPlanAffordable, true);

  const oneSlot = rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: true,
    balance: 7_000_000,
    reserve: 500_000,
    ownedCompanyCount: 5,
    nowMs: 1_000_000, maxOwnedCompanies: 6
  });
  assert.equal(oneSlot.availableSlots, 1);
  assert.equal(oneSlot.plannedCompanyCount, 1);
  assert.equal(oneSlot.recommendedCompanyCount, 1);

  const partialTopSectorPlan = rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 29_000_000,
    reserve: 0,
    ownedCompanyCount: 0,
    nowMs: 1_000_000, maxOwnedCompanies: 3
  });
  assert.equal(partialTopSectorPlan.highestYieldSectorId, "green_energy");
  assert.equal(partialTopSectorPlan.fullPlanAffordable, false);
  assert.equal(partialTopSectorPlan.recommendedSectorId, "green_energy");
  assert.equal(partialTopSectorPlan.recommendedCompanyCount, 3);
  assert.equal(partialTopSectorPlan.affordableCompanyCount, 2);
  assert.equal(partialTopSectorPlan.plannedTotalCost, 30_000_000);
  assert.equal(partialTopSectorPlan.waitingForTopSector, true);
  assert.equal(partialTopSectorPlan.nextRequiredBalance, 10_000_000);
  assert.equal(partialTopSectorPlan.readyToBuyNextCompany, true);
  assert.equal(partialTopSectorPlan.additionalCompaniesWaiting, 1);

  const cannotAffordTopSector = rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 9_000_000,
    reserve: 0,
    ownedCompanyCount: 0,
    nowMs: 1_000_000, maxOwnedCompanies: 3
  });
  assert.equal(cannotAffordTopSector.fullPlanAffordable, false);
  assert.equal(cannotAffordTopSector.recommendedSectorId, "green_energy");
  assert.equal(cannotAffordTopSector.recommendedCompanyCount, 3);
  assert.equal(cannotAffordTopSector.affordableCompanyCount, 0);
  assert.equal(cannotAffordTopSector.waitingForTopSector, true);
  assert.equal(cannotAffordTopSector.nextRequiredBalance, 10_000_000);
  assert.equal(cannotAffordTopSector.readyToBuyNextCompany, false);
  assert.equal(cannotAffordTopSector.additionalCompaniesWaiting, 3);

  const sequentialFunding = rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 10_000_000,
    reserve: 0,
    ownedCompanyCount: 0,
    nowMs: 1_000_000, maxOwnedCompanies: 3
  });
  assert.equal(sequentialFunding.recommendedSectorId, "green_energy");
  assert.equal(sequentialFunding.recommendedCompanyCount, 3);
  assert.equal(sequentialFunding.affordableCompanyCount, 1);
  assert.equal(sequentialFunding.readyToBuyNextCompany, true);
  assert.equal(sequentialFunding.additionalCompaniesWaiting, 2);
  assert.equal(sequentialFunding.nextRequiredBalance, 10_000_000);
  assert.equal(sequentialFunding.plannedTotalCost, 30_000_000);
  assert.equal(sequentialFunding.purchaseMode, "sequential_one_company_when_unit_cost_is_affordable");
});

test("founding-sector ranker rejects invalid caps, plans and financial inputs", () => {
  assert.equal(rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 1_000_000, ownedCompanyCount: null, nowMs: 1_000_000, maxOwnedCompanies: 3
  }), null);
  assert.equal(rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 1_000_000, ownedCompanyCount: 0, plannedCompanyCount: 4, nowMs: 1_000_000, maxOwnedCompanies: 3
  }), null);
  assert.equal(rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 1_000_000, ownedCompanyCount: 3, plannedCompanyCount: 1, nowMs: 1_000_000, maxOwnedCompanies: 3
  }), null);
  const zeroCapacity = rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 1_000_000, ownedCompanyCount: 0, maxOwnedCompanies: 0, nowMs: 1_000_000
  });
  assert.equal(zeroCapacity.availableSlots, 0);
  assert.equal(zeroCapacity.plannedCompanyCount, 0);
  assert.equal(zeroCapacity.recommendedSectorId, null);
  assert.equal(rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 1_000_000, ownedCompanyCount: 0, maxOwnedCompanies: 4, nowMs: 1_000_000
  }).plannedCompanyCount, 4);
  assert.equal(rankCompanyFoundingSectors({
    reserve: 0,
    hasTycoonVip: false,
    balance: 20_000_000, ownedCompanyCount: 0, founderShares: 10_001, nowMs: 1_000_000, maxOwnedCompanies: 3
  }), null);
});


test("founding ranker requires live VIP, reserve and dynamic capacity inputs", () => {
  const base = { balance: 20_000_000, ownedCompanyCount: 0,
    nowMs: 1_000_000, reserve: 0, hasTycoonVip: false };
  assert.equal(rankCompanyFoundingSectors(base), null);
  assert.equal(rankCompanyFoundingSectors({ ...base, maxOwnedCompanies: 3, hasTycoonVip: undefined }), null);
  assert.equal(rankCompanyFoundingSectors({ ...base, maxOwnedCompanies: 3, reserve: undefined }), null);
  assert.equal(rankCompanyFoundingSectors({ ...base, maxOwnedCompanies: 3 }).maxOwnedCompanies, 3);
});

test("single-sector founding valuation requires explicit VIP and reserve state", () => {
  const base = { sectorId: "green_energy", balance: 20_000_000,
    ownedCompanyCount: 0, nowMs: 1_000_000, maxOwnedCompanies: 3 };
  assert.equal(calculateCompanyFoundingValue(base), null);
  assert.equal(calculateCompanyFoundingValue({ ...base, hasTycoonVip: false }), null);
  assert.ok(calculateCompanyFoundingValue({ ...base, hasTycoonVip: false, reserve: 0 }));
});
