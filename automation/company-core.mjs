/** Source-aligned, calculation-only helpers for player-owned company economics. */

export const COMPANY_SECTORS = Object.freeze([
  Object.freeze({ id: "food_retail", foundingCost: 400_000, initialSharePrice: 150, totalShares: 10_000, baseRevenuePerEmp: 420, payrollPerEmpPerMin: 10_800 }),
  Object.freeze({ id: "tech_ai", foundingCost: 900_000, initialSharePrice: 320, totalShares: 10_000, baseRevenuePerEmp: 880, payrollPerEmpPerMin: 24_500 }),
  Object.freeze({ id: "real_estate", foundingCost: 2_200_000, initialSharePrice: 680, totalShares: 10_000, baseRevenuePerEmp: 1_550, payrollPerEmpPerMin: 40_000 }),
  Object.freeze({ id: "fintech", foundingCost: 4_800_000, initialSharePrice: 1_350, totalShares: 10_000, baseRevenuePerEmp: 3_100, payrollPerEmpPerMin: 82_000 }),
  Object.freeze({ id: "green_energy", foundingCost: 10_000_000, initialSharePrice: 2_600, totalShares: 10_000, baseRevenuePerEmp: 6_200, payrollPerEmpPerMin: 165_000 })
]);

const MACRO_PHASES = Object.freeze([
  Object.freeze({ phase: "boom", revenueMult: 1.28 }),
  Object.freeze({ phase: "growth", revenueMult: 1.10 }),
  Object.freeze({ phase: "tight", revenueMult: 0.88 }),
  Object.freeze({ phase: "recession", revenueMult: 0.76 })
]);

const HQ_REVENUE_BONUS = Object.freeze({ 1: 0, 2: 18, 3: 42, 4: 78, 5: 125 });
const BRANCH_CATALOGUE = Object.freeze({
  new_cairo: { revenueBonusPct: 11, costMultiplier: 1.4 },
  alexandria: { revenueBonusPct: 14, costMultiplier: 2.8 },
  new_alamein: { revenueBonusPct: 18, costMultiplier: 5.8 },
  new_capital: { revenueBonusPct: 24, costMultiplier: 12 },
  dubai: { revenueBonusPct: 32, costMultiplier: 28 },
  riyadh: { revenueBonusPct: 42, costMultiplier: 60 }
});
const EXECUTIVE_COST_MULTIPLIER = Object.freeze({ cfo: 1.9, cto: 2.3, cmo: 2.1 });
const HQ_COST_MULTIPLIER = Object.freeze({ 2: 2, 3: 6.2, 4: 18, 5: 52 });
const CORPORATE_CONTRACTS = Object.freeze({
  local_supply: {
    minEmployees: 3, minProductLv: 1, minHealth: 55,
    capitalShareMult: 65, durationSec: 120, payoutMult: 1.22,
    treasurySharePct: 25, shareBumpPct: 3, baseRiskPct: 16
  },
  regional_project: {
    minEmployees: 12, minProductLv: 3, minHealth: 65,
    capitalShareMult: 140, durationSec: 240, payoutMult: 1.38,
    treasurySharePct: 38, shareBumpPct: 5, baseRiskPct: 26
  },
  sovereign_mega_tender: {
    minEmployees: 28, minProductLv: 5, minHealth: 75,
    capitalShareMult: 260, durationSec: 360, payoutMult: 1.58,
    treasurySharePct: 50, shareBumpPct: 8, baseRiskPct: 36
  }
});
const CONTRACT_EXECUTIVE_EFFECTS = Object.freeze({
  cfo: { payoutBonusPct: 15, riskReductionPct: 4, speedBonusPct: 0 },
  cto: { payoutBonusPct: 5, riskReductionPct: 10, speedBonusPct: 0 },
  cmo: { payoutBonusPct: 10, riskReductionPct: 0, speedBonusPct: 20 }
});
const STRATEGIC_DECISIONS = Object.freeze({
  rd_sprint: { costShareMult: 120, durationSec: 180, cooldownSec: 240, revenueBoostPct: 24, healthDelta: 5 },
  viral_marketing: { costShareMult: 165, durationSec: 120, cooldownSec: 210, revenueBoostPct: 38, healthDelta: 2 },
  expansion_deal: { costShareMult: 240, durationSec: 240, cooldownSec: 330, revenueBoostPct: 30, healthDelta: 6 }
});
const EXECUTIVE_EFFECTS = Object.freeze({
  cfo: { revenueBonusPct: 0, payrollDiscountPct: 22 },
  cto: { revenueBonusPct: 20, payrollDiscountPct: 0 },
  cmo: { revenueBonusPct: 8, payrollDiscountPct: 0 }
});
const DECISION_REVENUE_BONUS = Object.freeze({
  rd_sprint: 24, viral_marketing: 38, expansion_deal: 30
});
const MAX_NET_PROFIT_PER_SEC = 1_500_000;

function finiteNonNegative(value) {
  if (value === null || value === undefined || typeof value === "boolean" ||
      (typeof value === "string" && value.trim() === "")) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function calculateCompanyMacroPhase(sectorId, nowMs = Date.now()) {
  const sectorIndex = COMPANY_SECTORS.findIndex(sector => sector.id === sectorId);
  const now = Number(nowMs);
  if (sectorIndex < 0 || !Number.isFinite(now) || now < 0) return null;
  const bucket = Math.floor(now / 900_000);
  const phaseIndex = (bucket * 3 + sectorIndex * 5 + ((bucket ^ (sectorIndex * 7)) & 3)) % 4;
  const phase = MACRO_PHASES[Math.abs(phaseIndex) % MACRO_PHASES.length];
  return {
    sectorId,
    bucket,
    phase: phase.phase,
    revenueMult: phase.revenueMult,
    nextShiftInSec: Math.max(1, Math.ceil(((bucket + 1) * 900_000 - now) / 1000))
  };
}

function calculateEffectiveCompanyHealth(company, nowMs) {
  if (company.isBankrupt === true) return 0;
  const rawHealth = Number.isFinite(company.healthScore)
    ? Math.max(0, Math.min(100, company.healthScore))
    : 85;
  const maintainedAt = finiteNonNegative(company.lastMaintainedAtMs) ||
    finiteNonNegative(company.updatedAtMs) || nowMs;
  const elapsedHours = Math.max(0, (nowMs - maintainedAt) / 3_600_000);
  const decay = Math.floor(elapsedHours / 6) * 4;
  if (decay <= 0) return rawHealth;
  return Math.max(Math.min(rawHealth, 20), rawHealth - decay);
}

function calculateEnhancementEffects(enhancements, nowMs) {
  const hqLevel = Number.isInteger(enhancements.hqLevel) ? enhancements.hqLevel : 1;
  if (hqLevel < 1 || hqLevel > 5) return null;
  const hqBonus = HQ_REVENUE_BONUS[hqLevel];
  const branchBonus = Array.isArray(enhancements.branches)
    ? enhancements.branches.reduce((sum, id) => sum + (BRANCH_CATALOGUE[id]?.revenueBonusPct || 0), 0)
    : 0;
  const executives = Array.isArray(enhancements.executives) ? enhancements.executives : [];
  let executiveRevenueBonus = 0;
  let payrollDiscountPct = 0;
  for (const role of executives) {
    const effect = EXECUTIVE_EFFECTS[role];
    if (effect) {
      executiveRevenueBonus += effect.revenueBonusPct;
      payrollDiscountPct += effect.payrollDiscountPct;
    }
  }
  let decisionBonus = 0;
  const decision = enhancements.activeDecision;
  if (decision && finiteNonNegative(decision.expiresAtMs) > nowMs) {
    decisionBonus = DECISION_REVENUE_BONUS[decision.type] || 0;
  }
  return {
    revenueMult: 1 + (hqBonus + branchBonus + executiveRevenueBonus + decisionBonus) / 100,
    payrollDiscountPct: Math.min(40, payrollDiscountPct),
    hqBonusPct: hqBonus,
    branchesBonusPct: branchBonus,
    executiveBonusPct: executiveRevenueBonus,
    decisionBonusPct: decisionBonus
  };
}

/**
 * Mirrors the visible company calculator x_ for a single timestamped snapshot.
 * Returns null on incomplete required inputs. This function never mutates game state.
 */
export function calculateCompanyOperatingSnapshot({
  company,
  enhancements = {},
  nowMs = Date.now()
} = {}) {
  if (!company || typeof company !== "object" || Array.isArray(company)) return null;
  const now = Number(nowMs);
  if (!Number.isFinite(now) || now < 0) return null;
  const sector = COMPANY_SECTORS.find(item => item.id === company.sectorId);
  if (!sector) return null;
  const employees = finiteNonNegative(company.employees);
  const productLv = finiteNonNegative(company.productLv);
  const marketingLv = finiteNonNegative(company.marketingLv);
  const efficiencyLv = finiteNonNegative(company.efficiencyLv);
  if ([employees, productLv, marketingLv, efficiencyLv].some(value => value === null)) return null;
  const macro = calculateCompanyMacroPhase(company.sectorId, now);
  const effectiveHealth = calculateEffectiveCompanyHealth(company, now);
  const enhancementEffects = calculateEnhancementEffects(enhancements, now);
  if (!macro || !enhancementEffects) return null;
  if (company.isBankrupt === true) {
    return {
      sectorId: company.sectorId, macro, effectiveHealth: 0, enhancementEffects,
      grossRevenuePerSec: 0, payrollPerSec: 0, netProfitPerSec: 0,
      marginPct: 0, payrollRatioPct: 0
    };
  }
  const employeeFactor = Math.max(1, employees) ** 0.78;
  const productMarketingFactor = 1 +
    Math.max(0, productLv - 1) * 0.14 +
    Math.max(0, marketingLv - 1) * 0.11;
  const healthFactor = Math.max(0.2, effectiveHealth / 100);
  const grossRevenuePerSec = Math.round(
    employeeFactor * sector.baseRevenuePerEmp * productMarketingFactor *
    healthFactor * enhancementEffects.revenueMult * macro.revenueMult
  );
  const efficiencyPayrollFactor = Math.max(0.42, 1 - Math.max(0, efficiencyLv - 1) * 0.07);
  const executivePayrollFactor = Math.max(0.55, 1 - enhancementEffects.payrollDiscountPct / 100);
  const payrollPerSec = Math.round(
    Math.max(1, employees) * (sector.payrollPerEmpPerMin / 60) *
    efficiencyPayrollFactor * executivePayrollFactor
  );
  const netProfitPerSec = Math.min(
    MAX_NET_PROFIT_PER_SEC,
    Math.max(Math.round(grossRevenuePerSec * 0.12), grossRevenuePerSec - payrollPerSec)
  );
  const marginPct = grossRevenuePerSec > 0
    ? Math.max(12, Math.min(92, Math.round(netProfitPerSec / grossRevenuePerSec * 100)))
    : 0;
  const payrollRatioPct = grossRevenuePerSec > 0
    ? Math.min(120, Math.round(payrollPerSec / grossRevenuePerSec * 100))
    : 0;
  return {
    sectorId: company.sectorId,
    macro,
    effectiveHealth,
    enhancementEffects,
    grossRevenuePerSec,
    payrollPerSec,
    netProfitPerSec,
    marginPct,
    payrollRatioPct
  };
}

/**
 * Values an employee-hiring batch using the game's nonlinear hiring cost and
 * before/after company profit model. Advisory only; no hiring action is called.
 */
export function calculateCompanyHiringMarginalValue({
  company,
  enhancements = {},
  requestedCount,
  hasTycoonVip = false,
  balance,
  reserve = 0,
  nowMs = Date.now()
} = {}) {
  const count = Number(requestedCount);
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  if (!company || !Number.isInteger(count) || count <= 0 ||
      typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null) return null;
  const sector = COMPANY_SECTORS.find(item => item.id === company.sectorId);
  const currentEmployees = finiteNonNegative(company.employees);
  if (!sector || currentEmployees === null || currentEmployees + count > 10_000) return null;
  const before = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs });
  const after = calculateCompanyOperatingSnapshot({
    company: { ...company, employees: currentEmployees + count },
    enhancements,
    nowMs
  });
  if (!before || !after) return null;
  const costEmployeeBase = Math.max(1, currentEmployees);
  const scale = 1 + costEmployeeBase * 0.18 + Math.min(costEmployeeBase, 2500) ** 1.38 * 0.045;
  const vipFactor = hasTycoonVip ? 0.65 : 1;
  const cost = Math.round(sector.payrollPerEmpPerMin * count * 1.55 * scale * vipFactor);
  const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
  const spendable = Math.max(0, cash - cashReserve);
  const affordable = cost <= spendable;
  const paybackSeconds = marginalNetPerSec > 0 ? cost / marginalNetPerSec : null;
  return {
    cost,
    requestedCount: count,
    beforeNetProfitPerSec: before.netProfitPerSec,
    afterNetProfitPerSec: after.netProfitPerSec,
    marginalNetPerSec,
    paybackSeconds,
    affordable,
    spendable,
    eligible: affordable && marginalNetPerSec > 0,
    macroPhase: before.macro.phase,
    macroRevenueMultiplier: before.macro.revenueMult,
    macroShiftInSec: before.macro.nextShiftInSec,
    paybackBasis: "current_macro_phase_only",
    effectiveHealth: before.effectiveHealth
  };
}


/** Values one source-supported company division level without executing it. */
export function calculateCompanyDivisionUpgradeMarginalValue({
  company,
  enhancements = {},
  divisionKey,
  hasTycoonVip = false,
  balance,
  reserve = 0,
  nowMs = Date.now()
} = {}) {
  const allowed = ["productLv", "marketingLv", "efficiencyLv", "legalLv"];
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  if (!company || !allowed.includes(divisionKey) || company.isBankrupt === true ||
      typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null) return null;
  const sector = COMPANY_SECTORS.find(item => item.id === company.sectorId);
  const currentLevel = finiteNonNegative(company[divisionKey]);
  const healthScore = finiteNonNegative(company.healthScore);
  if (!sector || currentLevel === null || !Number.isInteger(currentLevel) ||
      currentLevel < 1 || currentLevel >= 50 || healthScore === null || healthScore > 100) return null;
  const before = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs });
  if (!before) return null;
  const healthDelta = divisionKey === "legalLv" ? 6 : 2;
  const nextCompany = {
    ...company,
    [divisionKey]: currentLevel + 1,
    healthScore: Math.min(100, healthScore + healthDelta)
  };
  const after = calculateCompanyOperatingSnapshot({
    company: nextCompany,
    enhancements,
    nowMs
  });
  if (!after) return null;
  const vipFactor = hasTycoonVip ? 0.65 : 1;
  const cost = Math.round(
    sector.foundingCost * 0.28 * 1.66 ** Math.max(0, currentLevel - 1) * vipFactor
  );
  const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
  const spendable = Math.max(0, cash - cashReserve);
  const affordable = cost <= spendable;
  return {
    divisionKey,
    currentLevel,
    nextLevel: currentLevel + 1,
    cost,
    beforeNetProfitPerSec: before.netProfitPerSec,
    afterNetProfitPerSec: after.netProfitPerSec,
    marginalNetPerSec,
    paybackSeconds: marginalNetPerSec > 0 ? cost / marginalNetPerSec : null,
    affordable,
    spendable,
    eligible: affordable && marginalNetPerSec > 0,
    healthDelta,
    macroPhase: before.macro.phase,
    macroRevenueMultiplier: before.macro.revenueMult,
    macroShiftInSec: before.macro.nextShiftInSec,
    paybackBasis: "current_macro_phase_only"
  };
}

/** Values the source-defined restore-to-100%-health maintenance action. */
export function calculateCompanyMaintenanceMarginalValue({
  company,
  enhancements = {},
  hasTycoonVip = false,
  balance,
  reserve = 0,
  nowMs = Date.now()
} = {}) {
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  if (!company || company.isBankrupt === true ||
      typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null) return null;
  const revenuePerSec = finiteNonNegative(company.revenuePerSec);
  const sharePrice = finiteNonNegative(company.sharePrice);
  const healthScore = finiteNonNegative(company.healthScore);
  if (revenuePerSec === null || sharePrice === null || healthScore === null || healthScore > 100) return null;
  const before = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs });
  if (!before) return null;
  if (before.effectiveHealth >= 99 && healthScore >= 99) {
    return {
      cost: 0,
      needsMaintenance: false,
      marginalNetPerSec: 0,
      paybackSeconds: null,
      affordable: true,
      eligible: false,
      reason: "company_already_healthy"
    };
  }
  const healthDeficitFactor = Math.max(5, 100 - before.effectiveHealth) / 100;
  const cost = Math.max(
    25_000,
    Math.round((revenuePerSec * 12 + sharePrice * 18) * healthDeficitFactor)
  );
  const after = calculateCompanyOperatingSnapshot({
    company: {
      ...company,
      healthScore: 100,
      lastMaintainedAtMs: Number(nowMs),
      updatedAtMs: Number(nowMs)
    },
    enhancements,
    nowMs
  });
  if (!after) return null;
  const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
  const spendable = Math.max(0, cash - cashReserve);
  const affordable = cost <= spendable;
  return {
    cost,
    needsMaintenance: true,
    beforeEffectiveHealth: before.effectiveHealth,
    afterEffectiveHealth: after.effectiveHealth,
    beforeNetProfitPerSec: before.netProfitPerSec,
    afterNetProfitPerSec: after.netProfitPerSec,
    marginalNetPerSec,
    paybackSeconds: marginalNetPerSec > 0 ? cost / marginalNetPerSec : null,
    affordable,
    spendable,
    eligible: affordable && marginalNetPerSec > 0,
    macroPhase: before.macro.phase,
    macroRevenueMultiplier: before.macro.revenueMult,
    macroShiftInSec: before.macro.nextShiftInSec,
    paybackBasis: "current_macro_phase_only"
  };
}


export const COMPANY_DIVIDEND_POLICIES = Object.freeze({
  growth: Object.freeze({ founderPayoutRate: 0.42, publicDividendRate: 0.16 }),
  balanced: Object.freeze({ founderPayoutRate: 0.56, publicDividendRate: 0.24 }),
  generous: Object.freeze({ founderPayoutRate: 0.70, publicDividendRate: 0.32 })
});

/**
 * Compares founder cashflow under the three source policies. This does not
 * estimate retained-treasury value or authorize the weakly-persisted policy action.
 */
export function calculateCompanyFounderDividendPolicy({
  companyProfitPerSec,
  founderShares,
  totalShares,
  currentPolicy = "balanced",
  hostileControl = false
} = {}) {
  const profit = finiteNonNegative(companyProfitPerSec);
  const ownedShares = finiteNonNegative(founderShares);
  const issuedShares = finiteNonNegative(totalShares);
  if (profit === null || ownedShares === null || issuedShares === null ||
      issuedShares < 100 || ownedShares > issuedShares ||
      typeof hostileControl !== "boolean" ||
      !Object.hasOwn(COMPANY_DIVIDEND_POLICIES, currentPolicy)) return null;
  const founderShareRatio = Math.min(0.4, ownedShares / Math.max(100, issuedShares));
  const scenarios = Object.entries(COMPANY_DIVIDEND_POLICIES).map(([policy, rates]) => {
    const directFounderPayoutPerSec = profit * rates.founderPayoutRate *
      (hostileControl ? 0.7 : 1);
    const founderShareDividendPerSec = profit * rates.publicDividendRate * founderShareRatio;
    return {
      policy,
      founderPayoutRate: rates.founderPayoutRate,
      publicDividendRate: rates.publicDividendRate,
      directFounderPayoutPerSec,
      founderShareDividendPerSec,
      totalFounderCashflowPerSec: directFounderPayoutPerSec + founderShareDividendPerSec
    };
  });
  const current = scenarios.find(item => item.policy === currentPolicy);
  return {
    currentPolicy,
    founderShareRatio,
    hostileControl,
    basis: "founder_cashflow_only",
    scenarios: scenarios.map(item => ({
      ...item,
      deltaVsCurrentPerSec: item.totalFounderCashflowPerSec - current.totalFounderCashflowPerSec
    }))
  };
}


/**
 * Compares HQ, branch and executive investments using current-phase operating
 * profit. These actions remain held from unattended execution because their
 * inspected persistence paths are best-effort.
 */
export function calculateCompanyEnhancementMarginalValue({
  company,
  enhancements = {},
  enhancementType,
  enhancementId,
  hasTycoonVip = false,
  balance,
  reserve = 0,
  nowMs = Date.now()
} = {}) {
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  if (!company || company.isBankrupt === true || typeof hasTycoonVip !== "boolean" ||
      cash === null || cashReserve === null) return null;
  const sector = COMPANY_SECTORS.find(item => item.id === company.sectorId);
  const healthScore = finiteNonNegative(company.healthScore);
  if (!sector || healthScore === null || healthScore > 100) return null;
  const nextEnhancements = {
    ...enhancements,
    branches: Array.isArray(enhancements.branches) ? [...enhancements.branches] : [],
    executives: Array.isArray(enhancements.executives) ? [...enhancements.executives] : []
  };
  let costMultiplier = null;
  let healthDelta = 0;
  let nextLevel = null;
  if (enhancementType === "hq") {
    const currentLevel = Number.isInteger(enhancements.hqLevel) ? enhancements.hqLevel : 1;
    nextLevel = currentLevel + 1;
    costMultiplier = HQ_COST_MULTIPLIER[nextLevel];
    if (!costMultiplier) return null;
    nextEnhancements.hqLevel = nextLevel;
    healthDelta = 8;
  } else if (enhancementType === "branch") {
    const branch = BRANCH_CATALOGUE[enhancementId];
    if (!branch || nextEnhancements.branches.includes(enhancementId)) return null;
    costMultiplier = branch.costMultiplier;
    nextEnhancements.branches.push(enhancementId);
    healthDelta = 5;
  } else if (enhancementType === "executive") {
    costMultiplier = EXECUTIVE_COST_MULTIPLIER[enhancementId];
    if (!costMultiplier || nextEnhancements.executives.includes(enhancementId) ||
        nextEnhancements.executives.length >= 3) return null;
    nextEnhancements.executives.push(enhancementId);
    healthDelta = 5;
  } else {
    return null;
  }
  const before = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs });
  const after = calculateCompanyOperatingSnapshot({
    company: { ...company, healthScore: Math.min(100, healthScore + healthDelta) },
    enhancements: nextEnhancements,
    nowMs
  });
  if (!before || !after) return null;
  const vipFactor = hasTycoonVip ? 0.65 : 1;
  const cost = Math.round(sector.foundingCost * costMultiplier * vipFactor);
  const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
  const spendable = Math.max(0, cash - cashReserve);
  const affordable = cost <= spendable;
  return {
    enhancementType,
    enhancementId: enhancementId || null,
    nextLevel,
    cost,
    beforeNetProfitPerSec: before.netProfitPerSec,
    afterNetProfitPerSec: after.netProfitPerSec,
    marginalNetPerSec,
    paybackSeconds: marginalNetPerSec > 0 ? cost / marginalNetPerSec : null,
    affordable,
    spendable,
    eligible: affordable && marginalNetPerSec > 0,
    automationEligible: false,
    persistenceClass: "best_effort_hold",
    healthDelta,
    macroPhase: before.macro.phase,
    macroRevenueMultiplier: before.macro.revenueMult,
    macroShiftInSec: before.macro.nextShiftInSec,
    paybackBasis: "current_macro_phase_only"
  };
}


/**
 * Values a temporary strategic decision over its exact active interval,
 * splitting at 15-minute macro boundaries. The action remains best-effort held.
 */
export function calculateCompanyStrategicDecisionValue({
  company,
  enhancements = {},
  decisionId,
  hasTycoonVip = false,
  balance,
  reserve = 0,
  nowMs = Date.now()
} = {}) {
  const decision = STRATEGIC_DECISIONS[decisionId];
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  const now = Number(nowMs);
  const sharePrice = finiteNonNegative(company?.sharePrice);
  if (!company || !enhancements || typeof enhancements !== "object" || Array.isArray(enhancements) ||
      company.isBankrupt === true || !decision ||
      typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null ||
      !Number.isFinite(now) || now < 0 || sharePrice === null) return null;
  const active = enhancements.activeDecision;
  const activeExpiry = finiteNonNegative(active?.expiresAtMs);
  const cooldownUntil = finiteNonNegative(enhancements.decisionCooldownUntilMs) || 0;
  if ((active && activeExpiry !== null && activeExpiry > now) || cooldownUntil > now) return null;
  const durationMs = decision.durationSec * 1000;
  const expiresAtMs = now + durationMs;
  const beforeEnhancements = { ...enhancements };
  const afterEnhancements = {
    ...enhancements,
    activeDecision: { type: decisionId, startedAtMs: now, expiresAtMs }
  };
  const healthScore = finiteNonNegative(company.healthScore);
  if (healthScore === null || healthScore > 100) return null;
  const beforeCompany = company;
  const afterCompany = {
    ...company,
    healthScore: Math.min(100, healthScore + decision.healthDelta)
  };
  let cursor = now;
  let timeWeightedMarginalCashflow = 0;
  const segments = [];
  while (cursor < expiresAtMs) {
    const bucket = Math.floor(cursor / 900_000);
    const segmentEnd = Math.min(expiresAtMs, (bucket + 1) * 900_000);
    const segmentSeconds = (segmentEnd - cursor) / 1000;
    const midpoint = cursor + (segmentEnd - cursor) / 2;
    const before = calculateCompanyOperatingSnapshot({
      company: beforeCompany, enhancements: beforeEnhancements, nowMs: midpoint
    });
    const after = calculateCompanyOperatingSnapshot({
      company: afterCompany, enhancements: afterEnhancements, nowMs: midpoint
    });
    if (!before || !after) return null;
    const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
    timeWeightedMarginalCashflow += marginalNetPerSec * segmentSeconds;
    segments.push({
      phase: before.macro.phase,
      durationSec: segmentSeconds,
      marginalNetPerSec
    });
    cursor = segmentEnd;
  }
  const vipFactor = hasTycoonVip ? 0.65 : 1;
  const cost = Math.max(35_000, Math.round(sharePrice * decision.costShareMult * vipFactor));
  const netBenefitAfterCost = timeWeightedMarginalCashflow - cost;
  const spendable = Math.max(0, cash - cashReserve);
  const affordable = cost <= spendable;
  return {
    decisionId,
    cost,
    durationSec: decision.durationSec,
    cooldownSec: decision.cooldownSec,
    revenueBoostPct: decision.revenueBoostPct,
    healthDelta: decision.healthDelta,
    timeWeightedMarginalCashflow,
    netBenefitAfterCost,
    segments,
    affordable,
    spendable,
    eligible: affordable && netBenefitAfterCost > 0,
    automationEligible: false,
    persistenceClass: "best_effort_hold"
  };
}


/**
 * Expected-value model for the client-settled corporate contract lottery.
 * It reports cash and equity effects separately and is never executable.
 */
export function calculateCompanyContractExpectedValue({
  company,
  enhancements = {},
  contractId,
  hasTycoonVip = false,
  balance,
  reserve = 0,
  nowMs = Date.now()
} = {}) {
  const contract = CORPORATE_CONTRACTS[contractId];
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  const now = Number(nowMs);
  if (!company || !enhancements || typeof enhancements !== "object" ||
      Array.isArray(enhancements) || company.isBankrupt === true || !contract ||
      typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null ||
      !Number.isFinite(now) || now < 0) return null;
  const sector = COMPANY_SECTORS.find(item => item.id === company.sectorId);
  const employees = finiteNonNegative(company.employees);
  const productLv = finiteNonNegative(company.productLv);
  const legalLv = finiteNonNegative(company.legalLv);
  const sharePrice = finiteNonNegative(company.sharePrice);
  const totalShares = finiteNonNegative(company.totalShares);
  const treasury = finiteNonNegative(company.treasury);
  if (!sector || employees === null || productLv === null || legalLv === null ||
      sharePrice === null || totalShares === null || totalShares < 100 ||
      treasury === null || !Number.isInteger(legalLv)) return null;
  if (enhancements.activeContract) return null;
  const lastContractAtMs = finiteNonNegative(enhancements.lastContractAtMs) || 0;
  const cooldownUntilMs = lastContractAtMs + 45_000;
  if (cooldownUntilMs > now) return null;
  const operating = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs: now });
  if (!operating) return null;
  const missingRequirements = [];
  if (employees < contract.minEmployees) missingRequirements.push("employees");
  if (productLv < contract.minProductLv) missingRequirements.push("product_level");
  if (operating.effectiveHealth < contract.minHealth) missingRequirements.push("effective_health");
  const executives = Array.isArray(enhancements.executives) ? enhancements.executives : [];
  let payoutBonusPct = 0;
  let riskReductionPct = 0;
  let speedBonusPct = 0;
  for (const role of executives) {
    const effect = CONTRACT_EXECUTIVE_EFFECTS[role];
    if (effect) {
      payoutBonusPct += effect.payoutBonusPct;
      riskReductionPct += effect.riskReductionPct;
      speedBonusPct += effect.speedBonusPct;
    }
  }
  const phase = operating.macro.phase;
  const macroPayoutMultiplier = phase === "boom" ? 1.12 : phase === "recession" ? 0.92 : 1;
  const vipFactor = hasTycoonVip ? 0.85 : 1;
  const capitalRequired = Math.max(75_000, Math.round(
    sharePrice * contract.capitalShareMult * vipFactor
  ));
  const expectedPayout = Math.round(
    capitalRequired * contract.payoutMult * (1 + payoutBonusPct / 100) *
    macroPayoutMultiplier
  );
  const treasuryReward = Math.round(capitalRequired * contract.treasurySharePct / 100);
  const durationSec = Math.max(
    45,
    Math.round(contract.durationSec * (1 - Math.min(35, speedBonusPct) / 100))
  );
  const legalRiskReduction = Math.max(0, legalLv - 1) * 2.5;
  const lowHealthRiskPenalty = operating.effectiveHealth < 70
    ? Math.round((70 - operating.effectiveHealth) * 0.35)
    : 0;
  const macroRiskAdjustment = phase === "boom" ? -5 : phase === "recession" ? 8 : 0;
  const riskPct = Math.max(5, Math.min(60, Math.round(
    contract.baseRiskPct - riskReductionPct - legalRiskReduction +
    lowHealthRiskPenalty + macroRiskAdjustment
  )));
  const successProbability = 1 - riskPct / 100;
  const failureProbability = riskPct / 100;
  const expectedCashNet = successProbability * expectedPayout +
    failureProbability * capitalRequired * 0.45 - capitalRequired;
  const treasuryRoom = Math.max(0, 250_000_000_000 - treasury);
  const expectedTreasuryDelta = successProbability * Math.min(treasuryReward, treasuryRoom);
  const successSharePrice = Math.min(50_000_000, Math.round(
    sharePrice * (1 + contract.shareBumpPct / 100)
  ));
  const failureSharePrice = Math.max(10, Math.round(sharePrice * 0.96));
  const expectedSharePriceDelta =
    successProbability * (successSharePrice - sharePrice) +
    failureProbability * (failureSharePrice - sharePrice);
  const founderEquityShares = Math.max(0, Math.floor(totalShares * 0.6));
  const expectedFounderEquityValueDelta = expectedSharePriceDelta * founderEquityShares;
  const spendable = Math.max(0, cash - cashReserve);
  const affordable = capitalRequired <= spendable;
  return {
    contractId,
    meetsRequirements: missingRequirements.length === 0,
    missingRequirements,
    capitalRequired,
    expectedPayout,
    treasuryReward,
    durationSec,
    riskPct,
    successProbability,
    expectedCashNet,
    expectedTreasuryDelta,
    expectedSharePriceDelta,
    founderEquityShares,
    expectedFounderEquityValueDelta,
    affordable,
    spendable,
    eligible: missingRequirements.length === 0 && affordable && expectedCashNet > 0,
    settlementModel: "client_side_random_best_effort",
    automationEligible: false
  };
}


/**
 * Models a new company exactly as the founder callback initializes it.
 * It does not create a company or debit the player's balance.
 */
export function calculateCompanyFoundingValue({
  sectorId,
  hasTycoonVip = false,
  balance,
  reserve = 0,
  ownedCompanyCount,
  founderShares = 6_000,
  nowMs = Date.now(),
  maxOwnedCompanies: configuredMaxOwnedCompanies
} = {}) {
  const sector = COMPANY_SECTORS.find(item => item.id === sectorId);
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  const ownedCount = finiteNonNegative(ownedCompanyCount);
  const ownedFounderShares = finiteNonNegative(founderShares);
  const now = Number(nowMs);
  if (!sector || typeof hasTycoonVip !== "boolean" || cash === null ||
      cashReserve === null || ownedCount === null || !Number.isInteger(ownedCount) ||
      ownedFounderShares === null || !Number.isInteger(ownedFounderShares) ||
      !Number.isFinite(now) || now < 0 || ownedFounderShares > 10_000) return null;
  const cost = hasTycoonVip ? Math.round(sector.foundingCost * 0.65) : sector.foundingCost;
  const initialTreasury = Math.round(cost * 0.45);
  const employees = 5;
  const healthScore = 90;
  const grossBase = employees ** 0.78 * sector.baseRevenuePerEmp * (healthScore / 100);
  const payrollBase = employees * (sector.payrollPerEmpPerMin / 60);
  const initialPersistedRevenuePerSec = Math.min(
    MAX_NET_PROFIT_PER_SEC,
    Math.round(Math.max(grossBase * 0.12, grossBase - payrollBase))
  );
  const valuationRevenue = Math.min(MAX_NET_PROFIT_PER_SEC, initialPersistedRevenuePerSec) * 145;
  const valuationBase = Math.max(
    sector.foundingCost * 0.5,
    valuationRevenue + Math.min(250_000_000_000, initialTreasury) * 0.75
  );
  const healthValuationFactor = 0.55 + healthScore / 100 * 0.6;
  const initialSharePrice = Math.max(10, Math.min(
    50_000_000,
    Math.round(valuationBase / 10_000 * healthValuationFactor)
  ));
  const initialCompany = {
    sectorId,
    employees,
    productLv: 1,
    marketingLv: 1,
    efficiencyLv: 1,
    legalLv: 1,
    healthScore,
    lastMaintainedAtMs: now,
    updatedAtMs: now,
    revenuePerSec: initialPersistedRevenuePerSec,
    sharePrice: initialSharePrice,
    totalShares: 10_000,
    treasury: initialTreasury,
    isBankrupt: false
  };
  const operating = calculateCompanyOperatingSnapshot({
    company: initialCompany,
    enhancements: { hqLevel: 1, branches: [], executives: [], activeDecision: null },
    nowMs: now
  });
  if (!operating) return null;
  const founderShareRatio = Math.min(0.4, ownedFounderShares / 10_000);
  const directFounderPayoutPerSec = operating.netProfitPerSec * 0.56;
  const founderShareDividendPerSec = operating.netProfitPerSec * 0.25 * founderShareRatio;
  const founderCashflowPerSec = directFounderPayoutPerSec + founderShareDividendPerSec;
  // The live game capacity is required. Never infer a fixed cap from VIP status:
  // the developer may change account capacity independently of this client build.
  const maxOwnedCompanies = finiteNonNegative(configuredMaxOwnedCompanies);
  if (maxOwnedCompanies === null || !Number.isInteger(maxOwnedCompanies) ||
      maxOwnedCompanies < 0 || ownedCount > maxOwnedCompanies) return null;
  const slotAvailable = ownedCount < maxOwnedCompanies;
  const spendable = Math.max(0, cash - cashReserve);
  const affordable = cost <= spendable;
  return {
    sectorId,
    cost,
    initialEmployees: employees,
    initialHealthScore: healthScore,
    initialDividendRate: 0.25,
    initialFounderPayoutRate: 0.56,
    initialTreasury,
    initialPersistedRevenuePerSec,
    currentPhaseOperatingProfitPerSec: operating.netProfitPerSec,
    macroPhase: operating.macro.phase,
    macroRevenueMultiplier: operating.macro.revenueMult,
    initialSharePrice,
    totalShares: 10_000,
    availableShares: 4_000,
    founderShares: ownedFounderShares,
    founderShareRatio,
    founderPortfolioValue: Math.floor(ownedFounderShares * initialSharePrice),
    directFounderPayoutPerSec,
    founderShareDividendPerSec,
    founderCashflowPerSec,
    founderCashflowPaybackSeconds: founderCashflowPerSec > 0 ? cost / founderCashflowPerSec : null,
    paybackBasis: "current_macro_phase_only",
    ownedCompanyCount: ownedCount,
    maxOwnedCompanies,
    slotAvailable,
    affordable,
    spendable,
    eligible: slotAvailable && affordable && founderCashflowPerSec > 0,
    automationEligible: false,
    persistenceClass: "awaited_server_insert_with_refund"
  };
}


/**
 * Ranks all five founding sectors by the founder's initial cashflow at one
 * shared timestamp. When multiple slots remain, the plan prefers repeating
 * the highest-yield sector (the game permits duplicate sectors with unique
 * names/tickers) and reports whether the full remaining-slot plan is
 * reserve-safe. Advisory only; no company is created.
 */
export function rankCompanyFoundingSectors({
  hasTycoonVip = false,
  balance,
  reserve = 0,
  ownedCompanyCount,
  founderShares = 6_000,
  nowMs = Date.now(),
  plannedCompanyCount,
  maxOwnedCompanies: configuredMaxOwnedCompanies
} = {}) {
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  const ownedCount = finiteNonNegative(ownedCompanyCount);
  const founderShareCount = finiteNonNegative(founderShares);
  const now = Number(nowMs);
  const maxOwnedCompanies = configuredMaxOwnedCompanies === undefined
    ? (hasTycoonVip ? 6 : 3)
    : finiteNonNegative(configuredMaxOwnedCompanies);
  if (typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null ||
      ownedCount === null || !Number.isInteger(ownedCount) ||
      founderShareCount === null || !Number.isInteger(founderShareCount) || founderShareCount > 10_000 ||
      maxOwnedCompanies === null || !Number.isInteger(maxOwnedCompanies) || maxOwnedCompanies < 0 ||
      ownedCount > maxOwnedCompanies || !Number.isFinite(now) || now < 0) return null;
  const availableSlots = Math.max(0, maxOwnedCompanies - ownedCount);
  const requestedCount = plannedCompanyCount === undefined
    ? availableSlots
    : Number(plannedCompanyCount);
  if (!Number.isInteger(requestedCount) || requestedCount < 0 ||
      requestedCount > availableSlots) return null;

  const ranked = COMPANY_SECTORS.map(sector => {
    const value = calculateCompanyFoundingValue({
      sectorId: sector.id,
      hasTycoonVip,
      balance: cash,
      reserve: cashReserve,
      ownedCompanyCount: ownedCount,
      founderShares,
      nowMs: now,
      maxOwnedCompanies
    });
    return value ? { ...value, sectorId: sector.id } : null;
  }).filter(Boolean).sort((a, b) =>
    b.founderCashflowPerSec - a.founderCashflowPerSec ||
    (a.founderCashflowPaybackSeconds ?? Infinity) - (b.founderCashflowPaybackSeconds ?? Infinity) ||
    a.cost - b.cost ||
    a.sectorId.localeCompare(b.sectorId)
  );

  const highestYield = ranked[0] || null;
  const spendable = Math.max(0, cash - cashReserve);
  // Never consume a scarce founding slot with a lower-ranked sector just
  // because it is cheaper. Fund as many companies as possible in the
  // highest-yield sector, and wait if even one unit is not affordable.
  const affordableTopSectorCount = highestYield && highestYield.cost > 0
    ? Math.min(requestedCount, Math.floor(spendable / highestYield.cost))
    : 0;
  // Preserve the entire scarce-slot plan even when current funds cannot
  // finance it. Never shrink the target or switch to a cheaper sector.
  const recommended = requestedCount > 0 ? highestYield : null;
  const recommendedCompanyCount = recommended ? requestedCount : 0;
  const plannedTotalCost = recommended ? recommended.cost * requestedCount : null;
  const fullPlanAffordable = requestedCount === 0 ||
    affordableTopSectorCount >= requestedCount;
  return {
    ranked,
    availableSlots,
    maxOwnedCompanies,
    plannedCompanyCount: requestedCount,
    highestYieldSectorId: highestYield?.sectorId ?? null,
    recommendedSectorId: recommended?.sectorId ?? null,
    recommendedCompanyCount,
    affordableCompanyCount: affordableTopSectorCount,
    recommendedUnitCost: recommended?.cost ?? null,
    plannedTotalCost,
    spendable,
    fullPlanAffordable,
    // Found sequentially: buy one top-sector company as soon as one unit
    // is affordable, then re-evaluate the remaining slots and cash.
    waitingForTopSector: requestedCount > affordableTopSectorCount,
    readyToBuyNextCompany: requestedCount > 0 && affordableTopSectorCount > 0,
    additionalCompaniesWaiting: Math.max(0, requestedCount - affordableTopSectorCount),
    nextRequiredBalance: highestYield && requestedCount > 0
      ? cashReserve + highestYield.cost
      : null,
    remainingPlanFundingAfterCurrentCash: recommended
      ? Math.max(0, plannedTotalCost - spendable)
      : null,
    purchaseMode: "sequential_one_company_when_unit_cost_is_affordable",
    rankingBasis: "initial_founder_cashflow_per_sec_then_payback_then_cost",
    selectionPolicy: "highest_yield_sector_only_sequential_funding_no_cheaper_substitution",
    repeatSectorAllowed: true,
    uniqueNameAndTickerRequired: true,
    macroBasis: "current_macro_phase_only",
    automationEligible: false
  };
}
