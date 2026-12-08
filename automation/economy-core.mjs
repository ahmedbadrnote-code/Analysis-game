/**
 * Pure, testable economy helpers for EGP Empire automation.
 * These helpers never access the browser, storage, network or game state.
 */

export function projectCost(baseCost, costMultiplier, currentLevel) {
  const base = Number(baseCost);
  const multiplier = Number(costMultiplier);
  const level = Number(currentLevel);
  if (!Number.isFinite(base) || base < 0) return Infinity;
  if (!Number.isFinite(multiplier) || multiplier < 0) return Infinity;
  if (!Number.isFinite(level) || level < 0) return Infinity;
  const result = base * Math.pow(multiplier, Math.floor(level));
  if (!Number.isFinite(result) || result >= 1e300) return Infinity;
  return Math.floor(result);
}

export function computeBaseClickPower(projectsOwned = {}, catalogue = []) {
  let value = 1;
  for (const item of catalogue) {
    if (item?.category !== "click" || !Number.isFinite(item.clickBonus)) continue;
    const level = Math.max(0, Math.floor(Number(projectsOwned[item.id] || 0)));
    value += level * item.clickBonus;
  }
  return value;
}

export function applyStockDividendDiminishingReturns(value, parameters = undefined) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  const threshold = Number(parameters?.linearThreshold ?? 200_000);
  const cap = Number(parameters?.cap ?? 2_500_000);
  if (!Number.isFinite(threshold) || threshold <= 0 ||
      !Number.isFinite(cap) || cap <= 0) return null;
  if (amount <= threshold) return amount;
  return Math.min(cap, threshold + Math.sqrt((amount - threshold) * threshold));
}

export function computeBasePassiveIncome({
  projectsOwned = {},
  catalogue = [],
  companyStockDividends = 0,
  companyDividends = 0,
  passiveSynergyLevel = 0,
  stockDividendParameters = undefined,
  sourceParameters = undefined
} = {}) {
  let projectIncome = 0;
  for (const item of catalogue) {
    if (item?.category !== "project" || !Number.isFinite(item.incomePerSec)) continue;
    const level = Math.max(0, Math.floor(Number(projectsOwned[item.id] || 0)));
    projectIncome += level * item.incomePerSec;
  }
  const synergy = 1 + 0.05 * Math.max(0, Number(passiveSynergyLevel) || 0);
  const sourceStockDividendParameters = stockDividendParameters ??
    (sourceParameters?.valid === true
      ? sourceParameters.parameters?.stockDividendDiminishingReturns
      : undefined);
  const cappedStockDividends = applyStockDividendDiminishingReturns(
    companyStockDividends, sourceStockDividendParameters
  );
  if (cappedStockDividends === null) return null;
  return projectIncome * synergy
    + cappedStockDividends
    + Math.max(0, Number(companyDividends) || 0);
}

/**
 * Mirrors the game's global income multiplier (Tt) from the verified bundle.
 * Flash-event passive multiplier and luxury/auction factor are applied separately.
 */
export function calculateGlobalIncomeMultiplier({
  cashbackRate = 0,
  hasBlackCardVip = false,
  hasStarterCrownVip = false,
  hasWhalePass = false,
  clanIncomePct = 0,
  quizBoostActive = false,
  vipBoostActive = false,
  callBoostActive = false,
  wheelBoostActive = false,
  penalized = false
} = {}) {
  const cashback = Number(cashbackRate);
  const clan = Number(clanIncomePct);
  if (cashbackRate === null || cashbackRate === undefined || !Number.isFinite(cashback) || cashback < 0) {
    return { valid: false, reason: "invalid_cashbackRate" };
  }
  if (clanIncomePct === null || clanIncomePct === undefined || !Number.isFinite(clan)) {
    return { valid: false, reason: "invalid_clanIncomePct" };
  }
  const vipFactor = 1 + (hasBlackCardVip ? 0.3 : 0) +
    (hasStarterCrownVip ? 0.15 : 0) + (hasWhalePass ? 0.2 : 0);
  const clanFactor = 1 + Math.min(20, Math.max(0, clan)) / 100;
  const temporaryFactor = Math.min(1.65,
    (quizBoostActive ? 1.18 : 1) *
    (vipBoostActive ? 1.28 : 1) *
    (callBoostActive ? 1.18 : 1) *
    (wheelBoostActive ? 1.24 : 1)
  );
  const penaltyFactor = penalized ? 0.55 : 1;
  // Current source adds cashback, VIP bonuses and clan bonus into one base factor.
  const baseFactor = 1 + cashback + (vipFactor - 1) + (clanFactor - 1);
  const multiplier = baseFactor * temporaryFactor * penaltyFactor;
  return Number.isFinite(multiplier)
    ? { valid: true, multiplier, vipFactor, clanFactor, baseFactor, temporaryFactor, penaltyFactor }
    : { valid: false, reason: "multiplier_overflow" };
}

/** The game's first-three-minutes starter boost (source helper Od). */
export function calculateStarterBoost(startedAtMs, nowMs) {
  if (startedAtMs === null || startedAtMs === undefined ||
      nowMs === null || nowMs === undefined ||
      !Number.isFinite(Number(startedAtMs)) || !Number.isFinite(Number(nowMs)) ||
      Number(startedAtMs) <= 0) {
    return { valid: false, active: null, clickMultiplier: null, passiveMultiplier: null, remainingSec: null };
  }
  const elapsed = Number(nowMs) - Number(startedAtMs);
  if (elapsed < 0 || elapsed >= 180_000) {
    return { valid: true, active: false, clickMultiplier: 1, passiveMultiplier: 1, remainingSec: 0 };
  }
  return {
    valid: true,
    active: true,
    clickMultiplier: 1.5,
    passiveMultiplier: 1.35,
    remainingSec: Math.max(1, Math.ceil((180_000 - elapsed) / 1000))
  };
}

/**
 * Reproduces the game's passive-income multiplier chain from the verified main bundle.
 * The base is project + synergy + stock dividends + external company dividends.
 * Auto-click income is supplied separately because its click multiplier chain differs.
 * Operating overhead is calculated by the game from the pre-policy passive base;
 * idle-cash tax and loan interest are reported separately, not hidden in this result.
 */
export function calculatePassiveWealthMultiplier(netWorth, parameters) {
  const worth = Number(netWorth);
  if (netWorth === null || netWorth === undefined || !Number.isFinite(worth) || worth < 0 ||
      !parameters || typeof parameters !== "object") return null;
  const { threshold1, threshold2, firstFloor, firstSlope, secondFloor, secondBase, secondSlope,
    excessLogStart, excessLogPower, excessLogSlope } = parameters;
  const values = [threshold1, threshold2, firstFloor, firstSlope, secondFloor, secondBase, secondSlope].map(Number);
  const hasExtendedFirstBand = excessLogStart !== undefined ||
    excessLogPower !== undefined || excessLogSlope !== undefined;
  const extendedValuesValid = !hasExtendedFirstBand ||
    [excessLogStart, excessLogPower, excessLogSlope].every(value =>
      value !== null && value !== undefined && Number.isFinite(Number(value)) && Number(value) >= 0);
  if (!values.every(Number.isFinite) || !extendedValuesValid ||
      threshold1 <= 0 || threshold2 <= threshold1 ||
      firstFloor < 0 || firstFloor > 1 || firstSlope < 0 ||
      secondFloor < 0 || secondFloor > 1 || secondBase < 0 || secondSlope < 0) return null;
  if (worth <= threshold1) return 1;
  if (worth <= threshold2) {
    const log = Math.log10(worth / threshold1);
    const extendedPenalty = hasExtendedFirstBand
      ? Math.max(0, log - Number(excessLogStart)) ** Number(excessLogPower) * Number(excessLogSlope)
      : 0;
    return Math.max(firstFloor, 1 / (1 + log * firstSlope + extendedPenalty));
  }
  const log = Math.log10(worth / threshold2);
  return Math.max(secondFloor, secondBase / (1 + log * secondSlope));
}

export function calculateEffectivePassiveIncome({
  basePassivePerSec,
  globalIncomeMultiplier = 1,
  whalePassPassiveMultiplier = 1,
  luxuryPassiveFactor = 1,
  policyPassiveMultiplier = 1,
  activeInvestorBonusPct = 0,
  starterPassiveMultiplier = 1,
  vaultBoostMultiplier = 1,
  autoClickerGrossPerSec = 0,
  operatingCostPerSec = 0,
  idleCashTaxPerSec = 0,
  loanDragPerSec = 0,
  bankFrozen = false,
  globalPassiveMultiplierCap = Number.POSITIVE_INFINITY,
  passiveWealthMultiplier = 1
} = {}) {
  const required = Number(basePassivePerSec);
  if (basePassivePerSec === null || basePassivePerSec === undefined ||
      (typeof basePassivePerSec === "string" && basePassivePerSec.trim() === "") ||
      !Number.isFinite(required) || required < 0) {
    return { valid: false, reason: "base_passive_missing_or_invalid" };
  }
  const factors = {
    globalIncomeMultiplier, whalePassPassiveMultiplier, luxuryPassiveFactor,
    policyPassiveMultiplier, starterPassiveMultiplier, vaultBoostMultiplier,
    passiveWealthMultiplier
  };
  for (const [name, raw] of Object.entries(factors)) {
    if (raw === null || raw === undefined || !Number.isFinite(Number(raw)) || Number(raw) < 0) {
      return { valid: false, reason: "invalid_" + name };
    }
  }
  const amounts = { autoClickerGrossPerSec, operatingCostPerSec, idleCashTaxPerSec, loanDragPerSec };
  for (const [name, raw] of Object.entries(amounts)) {
    if (raw === null || raw === undefined || !Number.isFinite(Number(raw)) || Number(raw) < 0) {
      return { valid: false, reason: "invalid_" + name };
    }
  }
  const prePolicyPassivePerSec = required *
    Number(globalIncomeMultiplier) *
    Number(whalePassPassiveMultiplier) *
    Number(luxuryPassiveFactor);
  const cap = Number(globalPassiveMultiplierCap);
  if (globalPassiveMultiplierCap === null || globalPassiveMultiplierCap === undefined ||
      Number.isNaN(cap) || cap <= 0) return { valid: false, reason: "invalid_globalPassiveMultiplierCap" };
  if (activeInvestorBonusPct === null || activeInvestorBonusPct === undefined ||
      (typeof activeInvestorBonusPct === "string" && activeInvestorBonusPct.trim() === "") ||
      !Number.isFinite(Number(activeInvestorBonusPct))) {
    return { valid: false, reason: "invalid_activeInvestorBonusPct" };
  }
  const investorMultiplier = 1 + Number(activeInvestorBonusPct) / 100;
  if (!Number.isFinite(investorMultiplier) || investorMultiplier < 0) {
    return { valid: false, reason: "invalid_activeInvestorBonusPct" };
  }
  const rawPassiveMultiplier = Number(globalIncomeMultiplier) *
    Number(whalePassPassiveMultiplier) * Number(luxuryPassiveFactor) *
    Number(policyPassiveMultiplier) * investorMultiplier *
    Number(starterPassiveMultiplier) * Number(vaultBoostMultiplier);
  const cappedPassiveMultiplier = Math.min(cap, rawPassiveMultiplier);
  const boostedPassivePerSec = bankFrozen ? 0 :
    required * cappedPassiveMultiplier * Number(passiveWealthMultiplier);
  const autoClick = bankFrozen ? 0 : Number(autoClickerGrossPerSec);
  const grossPassivePerSec = boostedPassivePerSec + autoClick;
  const operatingCost = bankFrozen ? 0 : Number(operatingCostPerSec);
  // Bank freeze stops passive generation and operating overhead, but the game's
  // tick still applies idle-cash tax and active-loan interest.
  const idleTax = Number(idleCashTaxPerSec);
  const loanDrag = Number(loanDragPerSec);
  // December 8 source formula: net passive subtracts min(45% of gross, operating cost).
  const incomeTaxPerSec = Math.min(grossPassivePerSec * 0.45, operatingCost);
  const effectivePassivePerSec = Math.max(0, grossPassivePerSec - incomeTaxPerSec);
  return {
    valid: Number.isFinite(grossPassivePerSec) && Number.isFinite(effectivePassivePerSec),
    prePolicyPassivePerSec,
    rawPassiveMultiplier,
    cappedPassiveMultiplier,
    globalPassiveMultiplierCap: cap,
    passiveWealthMultiplier: Number(passiveWealthMultiplier),
    boostedPassivePerSec,
    autoClickerGrossPerSec: autoClick,
    grossPassivePerSec,
    operatingCostPerSec: operatingCost,
    incomeTaxPerSec,
    effectivePassivePerSec,
    idleCashTaxPerSec: idleTax,
    loanDragPerSec: loanDrag,
    estimatedCashNetPerSec: effectivePassivePerSec - idleTax - loanDrag,
    bankFrozen: !!bankFrozen
  };
}

export function computeAutoClickerGrossPerSecond(level, effectiveClickBase, perLevelMultiplier = 0.45) {
  const safeLevel = Math.max(0, Math.floor(Number(level) || 0));
  const clickValue = Math.max(1, Number(effectiveClickBase) || 1);
  if (perLevelMultiplier === null || perLevelMultiplier === undefined ||
      (typeof perLevelMultiplier === "string" && perLevelMultiplier.trim() === "")) return NaN;
  const multiplier = Number(perLevelMultiplier);
  if (!Number.isFinite(multiplier) || multiplier < 0) return NaN;
  return safeLevel * multiplier * clickValue;
}

export function paybackSeconds(cost, marginalNetPerSec) {
  const c = Number(cost);
  const income = Number(marginalNetPerSec);
  if (!Number.isFinite(c) || c < 0 || !Number.isFinite(income) || income <= 0) return Infinity;
  return c / income;
}

/**
 * Selects from already-modeled candidates. It deliberately does not invent
 * marginal income; the caller must supply a verified net delta.
 */
export function rankInvestmentCandidates(candidates, {
  balance = 0,
  reserve = 0,
  horizonSeconds = 86400
} = {}) {
  const spendable = Math.max(0, Number(balance) - Math.max(0, Number(reserve)));
  return (Array.isArray(candidates) ? candidates : [])
    .filter(candidate => candidate && candidate.unlocked !== false)
    .map(candidate => {
      const cost = Number(candidate.cost);
      const marginalNetPerSec = Number(candidate.marginalNetPerSec);
      const payback = paybackSeconds(cost, marginalNetPerSec);
      return { ...candidate, cost, marginalNetPerSec, paybackSeconds: payback };
    })
    .filter(candidate =>
      Number.isFinite(candidate.cost) &&
      candidate.cost > 0 &&
      candidate.cost <= spendable &&
      Number.isFinite(candidate.marginalNetPerSec) &&
      candidate.marginalNetPerSec > 0 &&
      candidate.paybackSeconds <= horizonSeconds
    )
    .sort((a, b) =>
      a.paybackSeconds - b.paybackSeconds ||
      b.marginalNetPerSec - a.marginalNetPerSec
    );
}

const TAX_BRACKETS = [
  { index: 0, name: "إعفاء روّاد البداية", minNetWorth: 0, idleCashAllowance: 500_000, idleCashRatePerMin: 0, operatingOverheadRate: 0 },
  { index: 1, name: "الشريحة الأولى (تاجر صاعد)", minNetWorth: 350_000, idleCashAllowance: 1_000_000, idleCashRatePerMin: 0.0003, operatingOverheadRate: 0.04 },
  { index: 2, name: "الشريحة الثانية (مستثمر)", minNetWorth: 3_500_000, idleCashAllowance: 4_000_000, idleCashRatePerMin: 0.0005, operatingOverheadRate: 0.07 },
  { index: 3, name: "الشريحة الثالثة (حوت سوق)", minNetWorth: 35_000_000, idleCashAllowance: 20_000_000, idleCashRatePerMin: 0.0008, operatingOverheadRate: 0.11 },
  { index: 4, name: "الشريحة الرابعة (قطب أعمال)", minNetWorth: 250_000_000, idleCashAllowance: 80_000_000, idleCashRatePerMin: 0.0012, operatingOverheadRate: 0.15 },
  { index: 5, name: "الشريحة الخامسة (ملياردير)", minNetWorth: 1_500_000_000, idleCashAllowance: 350_000_000, idleCashRatePerMin: 0.0016, operatingOverheadRate: 0.19 },
  { index: 6, name: "الشريحة السادسة (قطب إقليمي)", minNetWorth: 8_000_000_000, idleCashAllowance: 1_500_000_000, idleCashRatePerMin: 0.002, operatingOverheadRate: 0.23 },
  { index: 7, name: "الشريحة السابعة (إمبراطور الجنيه)", minNetWorth: 35_000_000_000, idleCashAllowance: 5_000_000_000, idleCashRatePerMin: 0.0025, operatingOverheadRate: 0.27 },
  { index: 8, name: "شريحة النخبة (نادي الـ 100 مليار)", minNetWorth: 100_000_000_000, idleCashAllowance: 15_000_000_000, idleCashRatePerMin: 0.003, operatingOverheadRate: 0.31 },
  { index: 9, name: "الشريحة السيادية العليا", minNetWorth: 250_000_000_000, idleCashAllowance: 30_000_000_000, idleCashRatePerMin: 0.0036, operatingOverheadRate: 0.35 }
];

export const FINANCIAL_POLICIES = {
  balanced: { clickMult: 1, passiveMult: 1, taxMult: 1 },
  aggressive: { clickMult: 1.15, passiveMult: 1.12, taxMult: 1.32 },
  tax_shelter: { clickMult: 0.85, passiveMult: 0.98, taxMult: 0.8 }
};

export function calculateTaxProfile({
  balance = 0,
  netWorth = 0,
  portfolioValue = 0,
  goldValueEgp = 0,
  grossPassivePerSec = 0,
  policyId = "balanced",
  hasTycoonVip = false,
  extraTaxDiscountPct = 0,
  sourceParameters = undefined
} = {}) {
  const source = sourceParameters === undefined ? null :
    sourceParameters?.valid === true ? sourceParameters.parameters : null;
  if (sourceParameters !== undefined && (!source?.taxBrackets?.length ||
      !source?.financialPolicies?.length || !source?.taxModel)) {
    return { valid: false, reason: "source_tax_parameters_unavailable" };
  }
  const brackets = source?.taxBrackets || TAX_BRACKETS;
  const policies = source?.financialPolicies
    ? Object.fromEntries(source.financialPolicies.map(item => [item.id, item]))
    : FINANCIAL_POLICIES;
  const model = source?.taxModel || {
    investmentShieldThresholds: [
      { minPct: 75, discountPct: 38 }, { minPct: 55, discountPct: 28 },
      { minPct: 35, discountPct: 18 }, { minPct: 18, discountPct: 8 }
    ],
    activeInvestorThresholds: [
      { minPct: 70, bonusPct: 12 }, { minPct: 50, bonusPct: 8 }, { minPct: 30, bonusPct: 4 }
    ],
    goldExemptionMultiplier: 0.45, extraTaxDiscountCapPct: 45,
    minimumTaxMultiplier: 0.28, secondsPerMinute: 60, operatingOverheadCap: 0.55,
    idleCashTaxPassiveCapPct: 35
  };
  const worth = Math.max(1, Number(netWorth) || 0);
  const investedValue = Math.max(0, Number(portfolioValue) || 0);
  const investedRatioPct = Math.min(100, Math.max(0, Math.round(investedValue / worth * 100)));
  let bracket = brackets[0];
  for (let i = brackets.length - 1; i >= 0; i--) {
    if (worth >= brackets[i].minNetWorth) {
      bracket = brackets[i];
      break;
    }
  }
  const investmentShieldDiscountPct = model.investmentShieldThresholds
    .find(item => investedRatioPct >= item.minPct)?.discountPct ?? 0;
  const activeInvestorBonusPct = model.activeInvestorThresholds
    .find(item => investedRatioPct >= item.minPct)?.bonusPct ?? 0;
  const goldExemptionBonus = Math.round(Math.max(0, Number(goldValueEgp) || 0) * model.goldExemptionMultiplier);
  const idleCashAllowance = bracket.idleCashAllowance + goldExemptionBonus;
  const taxableIdleCash = Math.max(0, (Number(balance) || 0) - idleCashAllowance);
  const policy = policies[policyId] || policies.balanced;
  const extraDiscount = Math.min(model.extraTaxDiscountCapPct, Math.max(0, Number(extraTaxDiscountPct) || 0));
  const effectiveTaxMultiplier = Math.max(
    model.minimumTaxMultiplier,
    (1 - investmentShieldDiscountPct / 100) *
    policy.taxMult *
    (hasTycoonVip ? 0.85 : 1) *
    (1 - extraDiscount / 100)
  );
  const effectiveIdleRatePerMin = bracket.idleCashRatePerMin * effectiveTaxMultiplier;
  const rawIdleCashTaxPerSec = taxableIdleCash * effectiveIdleRatePerMin / model.secondsPerMinute;
  const grossPassive = Math.max(0, Number(grossPassivePerSec) || 0);
  const effectiveOverheadRate = Math.min(model.operatingOverheadCap, bracket.operatingOverheadRate * effectiveTaxMultiplier);
  const operatingCostPerSec = grossPassive * effectiveOverheadRate;
  const idleCashTaxPassiveCapPct = Number.isFinite(Number(model.idleCashTaxPassiveCapPct))
    ? Number(model.idleCashTaxPassiveCapPct) : 35;
  const idleCashTaxPerSec = Math.max(0, Math.min(
    rawIdleCashTaxPerSec,
    grossPassive * idleCashTaxPassiveCapPct / 100,
    Math.max(0, grossPassive - operatingCostPerSec)
  ));
  return {
    valid: true, bracket, policy, investedRatioPct, investmentShieldDiscountPct,
    activeInvestorBonusPct, goldExemptionBonus, idleCashAllowance, taxableIdleCash,
    effectiveTaxMultiplier, effectiveIdleRatePerMin, rawIdleCashTaxPerSec, idleCashTaxPerSec,
    effectiveOverheadRate, operatingCostPerSec,
    totalDrainPerSec: idleCashTaxPerSec + operatingCostPerSec
  };
}

export function stockDividendPaybackSeconds(price, dividendPerSharePerSec, feeRate = 0, feeMultiplier = 1) {
  const p = Number(price);
  const dividend = Number(dividendPerSharePerSec);
  const effectiveFee = Number(feeRate) * Number(feeMultiplier);
  if (!Number.isFinite(p) || p <= 0 || !Number.isFinite(dividend) || dividend <= 0) return Infinity;
  if (!Number.isFinite(effectiveFee) || effectiveFee < 0 || effectiveFee >= 1) return Infinity;
  const effectiveCostPerShare = p / (1 - effectiveFee);
  return effectiveCostPerShare / dividend;
}

export function roundTripBreakEvenRise(feeRate, feeMultiplier = 1) {
  const effectiveFee = Number(feeRate) * Number(feeMultiplier);
  if (!Number.isFinite(effectiveFee) || effectiveFee < 0 || effectiveFee >= 1) return Infinity;
  return 1 / ((1 - effectiveFee) ** 2) - 1;
}

const DAILY_MISSION_FACTORS = {
  click_sprint: 0.75,
  buy_upgrade: 0.90,
  market_trade: 1.05,
  rival_action: 1.10,
  community_action: 1.25
};

export function dailyMissionBase(netWorth) {
  const worth = Math.max(0, Number(netWorth) || 0);
  return Math.max(700, Math.min(800_000_000, Math.round(worth * 0.018)));
}

export function dailyMissionReward(netWorth, missionId) {
  const factor = DAILY_MISSION_FACTORS[missionId];
  if (!Number.isFinite(factor)) return 0;
  return Math.round(dailyMissionBase(netWorth) * factor);
}

export function dailyGrandChestReward(netWorth) {
  return {
    cash: Math.max(2500, Math.round(dailyMissionBase(netWorth) * 2.4)),
    gems: 3,
    boostMultiplier: 1.65,
    boostDurationSec: 45
  };
}

export function calculateAuctionRelicValue({
  basePassiveBeforeRelicPerSec = 0,
  currentPassiveFactor = 1,
  passiveBonusPct = 0,
  policyPassiveMultiplier = 1,
  activeInvestorBonusPct = 0,
  otherIncomeMultiplier = 1,
  taxInputs = {},
  currentTaxDiscountPct = 0,
  relicTaxDiscountPct = 0,
  currentMarketDiscountPct = 0,
  relicMarketFeeDiscountPct = 0,
  expectedBaseMarketFeesEgp = 0,
  durationDays = 0,
  bidAmount = 0,
  sourceParameters = undefined
} = {}) {
  if (sourceParameters !== undefined && sourceParameters?.valid !== true) {
    return { valid: false, reason: "source_auction_formula_parameters_unavailable" };
  }
  const sourceValues = sourceParameters?.parameters;
  const basePassive = Math.max(0, Number(basePassiveBeforeRelicPerSec) || 0);
  const passiveFactor = Math.max(0, Number(currentPassiveFactor) || 0);
  const addedPassive = Math.max(0, Number(passiveBonusPct) || 0) / 100;
  const grossBefore = basePassive * passiveFactor;
  const grossAfter = basePassive * (passiveFactor + addedPassive);
  const beforeTax = calculateTaxProfile({
    ...taxInputs,
    grossPassivePerSec: grossBefore,
    extraTaxDiscountPct: currentTaxDiscountPct,
    sourceParameters
  });
  const afterTax = calculateTaxProfile({
    ...taxInputs,
    grossPassivePerSec: grossAfter,
    extraTaxDiscountPct: Math.min(sourceValues?.taxModel?.extraTaxDiscountCapPct ?? 45,
      Math.max(0, Number(currentTaxDiscountPct) || 0) + Math.max(0, Number(relicTaxDiscountPct) || 0)),
    sourceParameters
  });
  const policyFactor = Math.max(0, Number(policyPassiveMultiplier) || 0);
  const investorFactor = 1 + Math.max(0, Number(activeInvestorBonusPct) || 0) / 100;
  const otherFactor = Math.max(0, Number(otherIncomeMultiplier) || 0);
  const netBefore = grossBefore * policyFactor * investorFactor * otherFactor
    - beforeTax.operatingCostPerSec - beforeTax.idleCashTaxPerSec;
  const netAfter = grossAfter * policyFactor * investorFactor * otherFactor
    - afterTax.operatingCostPerSec - afterTax.idleCashTaxPerSec;
  const incrementalNetPerSec = netAfter - netBefore;
  const days = Math.max(0, Number(durationDays) || 0);
  const passiveBenefit = incrementalNetPerSec * days * 86400;
  const marketFeeFloor = sourceValues?.luxuryCaps?.marketFeeFloor ?? 0.4;
  const marketFeeDiscountCap = sourceValues?.luxuryCaps?.marketFeeDiscountPct ?? 60;
  const beforeFeeFactor = Math.max(marketFeeFloor,
    1 - Math.min(marketFeeDiscountCap, Math.max(0, Number(currentMarketDiscountPct) || 0)) / 100);
  const afterFeeFactor = Math.max(marketFeeFloor, 1 - Math.min(marketFeeDiscountCap,
    Math.max(0, Number(currentMarketDiscountPct) || 0) + Math.max(0, Number(relicMarketFeeDiscountPct) || 0)
  ) / 100);
  const feeSavings = Math.max(0, Number(expectedBaseMarketFeesEgp) || 0) * (beforeFeeFactor - afterFeeFactor);
  const totalBenefit = passiveBenefit + feeSavings;
  const bid = Math.max(0, Number(bidAmount) || 0);
  return {
    grossBefore,
    grossAfter,
    netBeforePerSec: netBefore,
    netAfterPerSec: netAfter,
    incrementalNetPerSec,
    passiveBenefit,
    feeSavings,
    totalBenefit,
    bidAmount: bid,
    netValue: totalBenefit - bid
  };
}


/**
 * Mirrors the visible client-side buyProject eligibility checks.
 * This is a read-only decision helper; it never performs a purchase.
 */
export function evaluateProjectPurchase({
  id,
  balance,
  totalEarned,
  prestigeCount,
  projectsOwned,
  catalogue = []
} = {}) {
  if (typeof id !== "string" || !id || !projectsOwned ||
      typeof projectsOwned !== "object" || Array.isArray(projectsOwned) ||
      !Array.isArray(catalogue)) {
    return { valid: false, canBuy: false, reason: "invalid_purchase_context", cost: null };
  }
  const item = catalogue.find(entry => entry?.id === id);
  if (!item || !Number.isFinite(item.baseCost) || item.baseCost < 0 ||
      !Number.isFinite(item.costMultiplier) || item.costMultiplier < 0 ||
      !Number.isFinite(item.unlockAtEarned) ||
      !Number.isFinite(balance) || balance < 0 ||
      !Number.isFinite(totalEarned) || totalEarned < 0 ||
      !Number.isInteger(prestigeCount) || prestigeCount < 0) {
    return { valid: false, canBuy: false, reason: "missing_or_invalid_purchase_inputs", cost: null };
  }
  const rawLevel = projectsOwned[id] ?? 0;
  if (!Number.isInteger(rawLevel) || rawLevel < 0) {
    return { valid: false, canBuy: false, reason: "invalid_owned_level", cost: null };
  }
  const level = rawLevel;
  if (prestigeCount === 0 && level === 0 && totalEarned < item.unlockAtEarned) {
    return { valid: true, canBuy: false, reason: "locked_by_total_earned", cost: null, level };
  }
  if (item.maxLevel && level >= item.maxLevel) {
    return { valid: true, canBuy: false, reason: "max_level_reached", cost: null, level };
  }
  const cost = projectCost(item.baseCost, item.costMultiplier, level);
  if (!Number.isFinite(cost) || cost < 0) {
    return { valid: true, canBuy: false, reason: "invalid_or_overflowing_cost", cost, level };
  }
  if (balance < cost) {
    return { valid: true, canBuy: false, reason: "insufficient_balance", cost, level };
  }
  return { valid: true, canBuy: true, reason: "eligible", cost, level, nextLevel: level + 1 };
}


/**
 * Mirrors the main bundle's effective click value and auto-click stream.
 * Auto-click excludes the hype multiplier and is suppressed during bank freeze.
 */
export function calculateEffectiveClickIncome({
  baseClickPower,
  basePassivePerSec,
  globalIncomeMultiplier = 1,
  hypeMultiplier = 1,
  luxuryClickFactor = 1,
  flashEventClickMultiplier = 1,
  policyClickMultiplier = 1,
  starterClickMultiplier = 1,
  vaultBoostMultiplier = 1,
  autoClickerLevel = 0,
  bankFrozen = false
} = {}) {
  const required = { baseClickPower, basePassivePerSec, autoClickerLevel };
  for (const [name, value] of Object.entries(required)) {
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "") ||
        !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "invalid_" + name };
    }
  }
  if (!Number.isInteger(Number(autoClickerLevel))) {
    return { valid: false, reason: "invalid_autoClickerLevel" };
  }
  const factors = { globalIncomeMultiplier, hypeMultiplier, luxuryClickFactor,
    flashEventClickMultiplier, policyClickMultiplier, starterClickMultiplier, vaultBoostMultiplier };
  for (const [name, value] of Object.entries(factors)) {
    if (value === null || value === undefined || !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "invalid_" + name };
    }
  }
  const clickFactors = Number(globalIncomeMultiplier) * Number(luxuryClickFactor) *
    Number(flashEventClickMultiplier) * Number(policyClickMultiplier) *
    Number(starterClickMultiplier) * Number(vaultBoostMultiplier);
  const clickValue = bankFrozen ? 0 : Math.max(1,
    (Number(baseClickPower) + Number(basePassivePerSec) * 0.0012) *
    clickFactors * Number(hypeMultiplier));
  const autoClickerFactor = Math.max(1, Number(baseClickPower) * clickFactors);
  const autoClickerGrossPerSec = bankFrozen ? 0 :
    Number(autoClickerLevel) * 0.45 * autoClickerFactor;
  if (!Number.isFinite(clickValue) || !Number.isFinite(autoClickerGrossPerSec)) {
    return { valid: false, reason: "click_income_overflow" };
  }
  return { valid: true, clickValue, autoClickerGrossPerSec,
    clickFactors, autoClickerFactor, bankFrozen: !!bankFrozen };
}



/** Strict wrapper around the source-aligned tax calculator. Missing state is unknown, never zero. */
export function calculateVerifiedTaxProfile(input = {}) {
  const required = ["balance", "netWorth", "portfolioValue", "goldValueEgp", "grossPassivePerSec", "policyId", "hasTycoonVip", "extraTaxDiscountPct"];
  for (const key of required) {
    if (!(key in input) || input[key] === null || input[key] === undefined ||
        (typeof input[key] === "string" && input[key].trim() === "")) {
      return { valid: false, reason: "missing_" + key };
    }
  }
  for (const key of ["balance", "netWorth", "portfolioValue", "goldValueEgp", "grossPassivePerSec", "extraTaxDiscountPct"]) {
    if (!Number.isFinite(Number(input[key])) || Number(input[key]) < 0) {
      return { valid: false, reason: "invalid_" + key };
    }
  }
  if (!["balanced", "aggressive", "tax_shelter"].includes(input.policyId)) {
    return { valid: false, reason: "invalid_policyId" };
  }
  if (typeof input.hasTycoonVip !== "boolean") {
    return { valid: false, reason: "invalid_hasTycoonVip" };
  }
  const profile = calculateTaxProfile(input);
  const numericFields = ["effectiveTaxMultiplier", "effectiveIdleRatePerMin", "idleCashTaxPerSec", "effectiveOverheadRate", "operatingCostPerSec", "totalDrainPerSec"];
  if (numericFields.some(key => !Number.isFinite(profile[key]))) {
    return { valid: false, reason: "tax_profile_overflow" };
  }
  return { valid: true, ...profile };
}


/**
 * Estimates the incremental after-tax passive cash flow from buying one passive-project level.
 * Requires a complete pre-purchase snapshot. The game excludes projects from its displayed net-worth
 * portfolio sum, so the purchase cost reduces balance and modeled net worth by the same amount.
 */
export function calculateProjectMarginalNetIncome({
  cost,
  projectIncomePerSec,
  currentBasePassivePerSec,
  passiveSynergyLevel,
  balance,
  netWorth,
  portfolioValue,
  goldValueEgp,
  globalIncomeMultiplier,
  whalePassPassiveMultiplier,
  luxuryPassiveFactor,
  policyPassiveMultiplier,
  activeInvestorBonusPct,
  starterPassiveMultiplier,
  vaultBoostMultiplier,
  policyId,
  hasTycoonVip,
  extraTaxDiscountPct,
  bankFrozen = false
} = {}) {
  const numeric = { cost, projectIncomePerSec, currentBasePassivePerSec, passiveSynergyLevel,
    balance, netWorth, portfolioValue, goldValueEgp, globalIncomeMultiplier,
    whalePassPassiveMultiplier, luxuryPassiveFactor, policyPassiveMultiplier,
    activeInvestorBonusPct, starterPassiveMultiplier, vaultBoostMultiplier, extraTaxDiscountPct };
  for (const [key, value] of Object.entries(numeric)) {
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "") ||
        !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "missing_or_invalid_" + key };
    }
  }
  if (typeof bankFrozen !== "boolean" || typeof hasTycoonVip !== "boolean") {
    return { valid: false, reason: "invalid_boolean_state" };
  }
  if (!["balanced", "aggressive", "tax_shelter"].includes(policyId)) {
    return { valid: false, reason: "invalid_policyId" };
  }
  if (Number(cost) <= 0 || Number(cost) > Number(balance) || Number(cost) > Number(netWorth)) {
    return { valid: false, reason: "unaffordable_or_invalid_cost" };
  }
  const synergyMultiplier = 1 + Number(passiveSynergyLevel) * 0.05;
  const addedBasePassive = Number(projectIncomePerSec) * synergyMultiplier;
  const preTaxFactor = Number(globalIncomeMultiplier) * Number(whalePassPassiveMultiplier) * Number(luxuryPassiveFactor);
  const finalFactor = preTaxFactor * Number(policyPassiveMultiplier) *
    (1 + Number(activeInvestorBonusPct) / 100) * Number(starterPassiveMultiplier) * Number(vaultBoostMultiplier);
  const beforeTaxGross = Number(currentBasePassivePerSec) * preTaxFactor;
  const afterTaxGross = (Number(currentBasePassivePerSec) + addedBasePassive) * preTaxFactor;
  const commonTax = { portfolioValue: Number(portfolioValue), goldValueEgp: Number(goldValueEgp),
    policyId, hasTycoonVip, extraTaxDiscountPct: Number(extraTaxDiscountPct) };
  const beforeTax = calculateVerifiedTaxProfile({ ...commonTax, balance: Number(balance),
    netWorth: Number(netWorth), grossPassivePerSec: beforeTaxGross });
  const afterTax = calculateVerifiedTaxProfile({ ...commonTax, balance: Number(balance) - Number(cost),
    netWorth: Number(netWorth) - Number(cost), grossPassivePerSec: afterTaxGross });
  if (!beforeTax.valid || !afterTax.valid) {
    return { valid: false, reason: "tax_profile_unavailable", beforeTax, afterTax };
  }
  if (bankFrozen) {
    return { valid: true, cost: Number(cost), addedBasePassive, beforeTax, afterTax,
      netBeforePerSec: 0, netAfterPerSec: 0, marginalNetPerSec: 0, paybackSeconds: Infinity,
      bankFrozen: true };
  }
  const netBeforePerSec = Number(currentBasePassivePerSec) * finalFactor -
    beforeTax.operatingCostPerSec - beforeTax.idleCashTaxPerSec;
  const netAfterPerSec = (Number(currentBasePassivePerSec) + addedBasePassive) * finalFactor -
    afterTax.operatingCostPerSec - afterTax.idleCashTaxPerSec;
  const marginalNetPerSec = netAfterPerSec - netBeforePerSec;
  return { valid: Number.isFinite(marginalNetPerSec), cost: Number(cost), addedBasePassive,
    beforeTax, afterTax, netBeforePerSec, netAfterPerSec, marginalNetPerSec,
    paybackSeconds: marginalNetPerSec > 0 ? Number(cost) / marginalNetPerSec : Infinity,
    bankFrozen: false };
}


/** Estimates gross active-session value of one click-upgrade level; idle-cash tax is not forecast. */
export function calculateClickUpgradeMarginalValue({
  baseClickPower,
  basePassivePerSec,
  clickBonus,
  manualClicksPerSec,
  autoClickerLevel = 0,
  globalIncomeMultiplier = 1,
  hypeMultiplier = 1,
  luxuryClickFactor = 1,
  flashEventClickMultiplier = 1,
  policyClickMultiplier = 1,
  starterClickMultiplier = 1,
  vaultBoostMultiplier = 1,
  sessionSeconds,
  bankFrozen = false
} = {}) {
  const required = { baseClickPower, basePassivePerSec, clickBonus, manualClicksPerSec, autoClickerLevel, sessionSeconds };
  for (const [key, value] of Object.entries(required)) {
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "") ||
        !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "missing_or_invalid_" + key };
    }
  }
  if (Number(clickBonus) <= 0 || !Number.isInteger(Number(autoClickerLevel))) {
    return { valid: false, reason: "invalid_upgrade_or_auto_clicker_level" };
  }
  const factors = { globalIncomeMultiplier, hypeMultiplier, luxuryClickFactor,
    flashEventClickMultiplier, policyClickMultiplier, starterClickMultiplier, vaultBoostMultiplier };
  for (const [key, value] of Object.entries(factors)) {
    if (value === null || value === undefined || !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "invalid_" + key };
    }
  }
  const clickFactors = Number(globalIncomeMultiplier) * Number(luxuryClickFactor) *
    Number(flashEventClickMultiplier) * Number(policyClickMultiplier) *
    Number(starterClickMultiplier) * Number(vaultBoostMultiplier);
  const currentClick = bankFrozen ? 0 : Math.max(1,
    (Number(baseClickPower) + Number(basePassivePerSec) * 0.0012) * clickFactors * Number(hypeMultiplier));
  const nextClick = bankFrozen ? 0 : Math.max(1,
    (Number(baseClickPower) + Number(clickBonus) + Number(basePassivePerSec) * 0.0012) * clickFactors * Number(hypeMultiplier));
  const currentAutoFactor = Math.max(1, Number(baseClickPower) * clickFactors);
  const nextAutoFactor = Math.max(1, (Number(baseClickPower) + Number(clickBonus)) * clickFactors);
  const marginalClickValue = nextClick - currentClick;
  const marginalAutoClickPerSec = bankFrozen ? 0 : Number(autoClickerLevel) * 0.45 * (nextAutoFactor - currentAutoFactor);
  const manualGrossPerSec = bankFrozen ? 0 : marginalClickValue * Number(manualClicksPerSec);
  const marginalGrossPerSec = manualGrossPerSec + marginalAutoClickPerSec;
  const sessionValue = marginalGrossPerSec * Number(sessionSeconds);
  if (![marginalClickValue, marginalAutoClickPerSec, marginalGrossPerSec, sessionValue].every(Number.isFinite)) {
    return { valid: false, reason: "click_upgrade_value_overflow" };
  }
  return { valid: true, marginalClickValue, marginalAutoClickPerSec, manualGrossPerSec,
    marginalGrossPerSec, sessionSeconds: Number(sessionSeconds), sessionValue,
    bankFrozen: !!bankFrozen, note: "gross active-session estimate; idle-cash tax and future boost expiry are not forecast" };
}


/** Expected-value delta for one critical-click special upgrade level (manual clicks only). */
export function calculateCriticalClickMarginalValue({
  upgradeType,
  baseClickValue,
  manualClicksPerSec,
  critClicksLevel,
  critMultiplierLevel,
  bankFrozen = false
} = {}) {
  if (!["crit_clicks", "crit_multiplier"].includes(upgradeType)) {
    return { valid: false, reason: "invalid_upgradeType" };
  }
  for (const [key, value] of Object.entries({ baseClickValue, manualClicksPerSec, critClicksLevel, critMultiplierLevel })) {
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "") ||
        !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "missing_or_invalid_" + key };
    }
  }
  if (!Number.isInteger(Number(critClicksLevel)) || Number(critClicksLevel) > 5 ||
      !Number.isInteger(Number(critMultiplierLevel)) || Number(critMultiplierLevel) > 4 ||
      typeof bankFrozen !== "boolean") {
    return { valid: false, reason: "invalid_special_upgrade_state" };
  }
  if ((upgradeType === "crit_clicks" && Number(critClicksLevel) >= 5) ||
      (upgradeType === "crit_multiplier" && Number(critMultiplierLevel) >= 4)) {
    return { valid: true, canUpgrade: false, reason: "max_level_reached", marginalPerClick: 0, marginalGrossPerSec: 0 };
  }
  const chanceAt = level => Math.min(0.35, 0.045 + level * 0.045);
  const meanCritMultiplierAt = level => 7.5 + Math.floor(level * 0.75);
  const expectedMultiplier = (chanceLevel, multiplierLevel) =>
    1 + chanceAt(chanceLevel) * (meanCritMultiplierAt(multiplierLevel) - 1);
  const current = expectedMultiplier(Number(critClicksLevel), Number(critMultiplierLevel));
  const next = upgradeType === "crit_clicks"
    ? expectedMultiplier(Number(critClicksLevel) + 1, Number(critMultiplierLevel))
    : expectedMultiplier(Number(critClicksLevel), Number(critMultiplierLevel) + 1);
  const marginalPerClick = Number(baseClickValue) * (next - current);
  const marginalGrossPerSec = bankFrozen ? 0 : marginalPerClick * Number(manualClicksPerSec);
  if (!Number.isFinite(marginalGrossPerSec)) return { valid: false, reason: "critical_value_overflow" };
  return { valid: true, canUpgrade: true, currentExpectedMultiplier: current, nextExpectedMultiplier: next,
    marginalPerClick: bankFrozen ? 0 : marginalPerClick,
    marginalGrossPerSec, bankFrozen: !!bankFrozen,
    note: "expected manual-click value only; accepted click rate must exclude anti-bot rejected attempts" };
}


/**
 * Values one level of passive-synergy special upgrade using the passive-project
 * tax/overhead model. The source bonus applies only to project income, not
 * stock dividends or external company dividends.
 */
export function calculatePassiveSynergyMarginalValue({
  currentProjectIncomePerSec,
  currentBasePassivePerSec,
  passiveSynergyLevel,
  ...purchaseContext
} = {}) {
  for (const [key, value] of Object.entries({
    currentProjectIncomePerSec, currentBasePassivePerSec, passiveSynergyLevel
  })) {
    if (value === null || value === undefined ||
        (typeof value === "string" && value.trim() === "") ||
        !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "missing_or_invalid_" + key };
    }
  }
  const level = Number(passiveSynergyLevel);
  if (!Number.isInteger(level) || level > 5) {
    return { valid: false, reason: "invalid_passiveSynergyLevel" };
  }
  if (level >= 5) {
    return { valid: true, canUpgrade: false, reason: "max_level_reached",
      addedBasePassive: 0, marginalNetPerSec: 0, paybackSeconds: Infinity };
  }
  const currentSynergyMultiplier = 1 + level * 0.05;
  const equivalentProjectIncome = Number(currentProjectIncomePerSec) * 0.05 /
    currentSynergyMultiplier;
  const result = calculateProjectMarginalNetIncome({
    ...purchaseContext,
    projectIncomePerSec: equivalentProjectIncome,
    currentBasePassivePerSec: Number(currentBasePassivePerSec),
    passiveSynergyLevel: level
  });
  return { ...result, canUpgrade: result.valid === true,
    upgradeType: "special_passive_synergy",
    currentProjectIncomePerSec: Number(currentProjectIncomePerSec),
    nextLevel: level + 1 };
}


/**
 * Estimates the gross active-click value of one hype-stabilizer level.
 * Decay-related extra fever time must be measured from comparable sessions;
 * this helper never invents a decay/uptime estimate or treats idle time as clicks.
 */
export function calculateHypeStabilizerMarginalValue({
  cost,
  currentLevel,
  feverActivationsPerHour,
  acceptedClicksPerSecDuringFever,
  baseClickValue,
  feverClickMultiplier,
  measuredExtraFeverSecondsPerActivationFromDecay = 0,
  bankFrozen = false
} = {}) {
  const required = {
    cost, currentLevel, feverActivationsPerHour,
    acceptedClicksPerSecDuringFever, baseClickValue, feverClickMultiplier,
    measuredExtraFeverSecondsPerActivationFromDecay
  };
  for (const [key, value] of Object.entries(required)) {
    if (value === null || value === undefined ||
        (typeof value === "string" && value.trim() === "") ||
        !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "missing_or_invalid_" + key };
    }
  }
  const level = Number(currentLevel);
  if (!Number.isInteger(level) || level > 4 || typeof bankFrozen !== "boolean") {
    return { valid: false, reason: "invalid_hype_stabilizer_state" };
  }
  if (Number(feverClickMultiplier) < 1) {
    return { valid: false, reason: "invalid_feverClickMultiplier" };
  }
  if (level >= 4) {
    return { valid: true, canUpgrade: false, reason: "max_level_reached",
      additionalFeverSecondsPerHour: 0, marginalGrossPerHour: 0, paybackHours: Infinity };
  }
  const extraSecondsPerActivation = 2 +
    Number(measuredExtraFeverSecondsPerActivationFromDecay);
  const additionalFeverSecondsPerHour =
    Number(feverActivationsPerHour) * extraSecondsPerActivation;
  const incrementalClickValue = Number(baseClickValue) *
    (Number(feverClickMultiplier) - 1);
  const marginalGrossPerHour = bankFrozen ? 0 :
    additionalFeverSecondsPerHour *
    Number(acceptedClicksPerSecDuringFever) * incrementalClickValue;
  if (![additionalFeverSecondsPerHour, incrementalClickValue, marginalGrossPerHour].every(Number.isFinite)) {
    return { valid: false, reason: "hype_stabilizer_value_overflow" };
  }
  return {
    valid: true,
    canUpgrade: true,
    upgradeType: "special_hype_stabilizer",
    currentLevel: level,
    nextLevel: level + 1,
    cost: Number(cost),
    additionalFeverSecondsPerActivation: extraSecondsPerActivation,
    additionalFeverSecondsPerHour,
    incrementalClickValue,
    marginalGrossPerHour,
    paybackHours: marginalGrossPerHour > 0 ? Number(cost) / marginalGrossPerHour : Infinity,
    bankFrozen: !!bankFrozen,
    note: "baseClickValue must be the pre-fever click value; gross active-click estimate only; decay benefit requires measured comparable-session input; excludes passive income and taxes"
  };
}


/**
 * Values one tax-accountant level (+6 percentage points to the combined extra
 * tax discount, capped at 45%) against the current verified tax/overhead model.
 * Purchase spending reduces balance and modeled net worth; no live action occurs.
 */
export function calculateTaxAccountantMarginalValue({
  cost,
  currentLevel,
  balance,
  netWorth,
  portfolioValue,
  goldValueEgp,
  grossPassivePerSec,
  policyId,
  hasTycoonVip,
  currentExtraTaxDiscountPct
} = {}) {
  const required = {
    cost, currentLevel, balance, netWorth, portfolioValue, goldValueEgp,
    grossPassivePerSec, currentExtraTaxDiscountPct
  };
  for (const [key, value] of Object.entries(required)) {
    if (value === null || value === undefined ||
        (typeof value === "string" && value.trim() === "") ||
        !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "missing_or_invalid_" + key };
    }
  }
  const level = Number(currentLevel);
  if (!Number.isInteger(level) || level > 5 ||
      typeof hasTycoonVip !== "boolean" ||
      !["balanced", "aggressive", "tax_shelter"].includes(policyId) ||
      Number(currentExtraTaxDiscountPct) > 45) {
    return { valid: false, reason: "invalid_tax_accountant_state" };
  }
  if (level >= 5) {
    return { valid: true, canUpgrade: false, reason: "max_level_reached",
      marginalDrainReductionPerSec: 0, paybackSeconds: Infinity };
  }
  const currentDiscount = Number(currentExtraTaxDiscountPct);
  const nextDiscount = Math.min(45, currentDiscount + 6);
  if (nextDiscount <= currentDiscount) {
    return { valid: true, canUpgrade: false, reason: "discount_cap_reached",
      currentDiscount, nextDiscount, marginalDrainReductionPerSec: 0, paybackSeconds: Infinity };
  }
  if (Number(cost) <= 0 || Number(cost) > Number(balance) || Number(cost) > Number(netWorth)) {
    return { valid: false, reason: "unaffordable_or_invalid_cost" };
  }
  const common = {
    portfolioValue: Number(portfolioValue),
    goldValueEgp: Number(goldValueEgp),
    grossPassivePerSec: Number(grossPassivePerSec),
    policyId,
    hasTycoonVip
  };
  const beforeTax = calculateVerifiedTaxProfile({
    ...common,
    balance: Number(balance),
    netWorth: Number(netWorth),
    extraTaxDiscountPct: currentDiscount
  });
  const afterTax = calculateVerifiedTaxProfile({
    ...common,
    balance: Number(balance) - Number(cost),
    netWorth: Number(netWorth) - Number(cost),
    extraTaxDiscountPct: nextDiscount
  });
  if (!beforeTax.valid || !afterTax.valid) {
    return { valid: false, reason: "tax_profile_unavailable", beforeTax, afterTax };
  }
  const marginalDrainReductionPerSec = beforeTax.totalDrainPerSec - afterTax.totalDrainPerSec;
  if (!Number.isFinite(marginalDrainReductionPerSec)) {
    return { valid: false, reason: "tax_accountant_value_overflow" };
  }
  return {
    valid: true,
    canUpgrade: true,
    upgradeType: "special_tax_accountant",
    currentLevel: level,
    nextLevel: level + 1,
    cost: Number(cost),
    currentDiscount,
    nextDiscount,
    beforeTax,
    afterTax,
    marginalDrainReductionPerSec,
    paybackSeconds: marginalDrainReductionPerSec > 0
      ? Number(cost) / marginalDrainReductionPerSec
      : Infinity,
    note: "snapshot-based tax and operating-overhead reduction; purchase reduces balance/net worth; future bracket and cash changes are not forecast"
  };
}


/**
 * Values one fee-reducer level using observed/planned base trading fees per hour.
 * The crisis-radar VIP reduction and luxury market-fee factor are separate layers.
 */
export function calculateFeeReducerMarginalValue({
  cost,
  spendableBalance,
  currentLevel,
  crisisRadarVip,
  expectedBaseTradingFeesPerHour,
  luxuryMarketFeeFactor = 1
} = {}) {
  const required = { cost, spendableBalance, currentLevel, expectedBaseTradingFeesPerHour, luxuryMarketFeeFactor };
  for (const [key, value] of Object.entries(required)) {
    if (value === null || value === undefined ||
        (typeof value === "string" && value.trim() === "") ||
        !Number.isFinite(Number(value)) || Number(value) < 0) {
      return { valid: false, reason: "missing_or_invalid_" + key };
    }
  }
  const level = Number(currentLevel);
  if (!Number.isInteger(level) || level > 5 || typeof crisisRadarVip !== "boolean" ||
      Number(luxuryMarketFeeFactor) > 1) {
    return { valid: false, reason: "invalid_fee_reducer_state" };
  }
  if (level >= 5) {
    return { valid: true, canUpgrade: false, reason: "max_level_reached",
      marginalFeeSavingsPerHour: 0, paybackHours: Infinity };
  }
  if (Number(cost) <= 0 || Number(cost) > Number(spendableBalance)) {
    return { valid: false, reason: "unaffordable_or_invalid_cost" };
  }
  const factorAt = ownedLevel => Math.max(0.3,
    1 - ownedLevel * 0.1 - (crisisRadarVip ? 0.2 : 0));
  const currentFeeMultiplier = factorAt(level);
  const nextFeeMultiplier = factorAt(level + 1);
  const marginalFeeSavingsPerHour = Number(expectedBaseTradingFeesPerHour) *
    Number(luxuryMarketFeeFactor) * (currentFeeMultiplier - nextFeeMultiplier);
  if (!Number.isFinite(marginalFeeSavingsPerHour)) {
    return { valid: false, reason: "fee_reducer_value_overflow" };
  }
  if (nextFeeMultiplier >= currentFeeMultiplier || marginalFeeSavingsPerHour <= 0) {
    return { valid: true, canUpgrade: false, reason: "fee_floor_or_no_trading_volume",
      currentFeeMultiplier, nextFeeMultiplier, marginalFeeSavingsPerHour: 0, paybackHours: Infinity };
  }
  return {
    valid: true,
    canUpgrade: true,
    upgradeType: "special_fee_reducer",
    currentLevel: level,
    nextLevel: level + 1,
    cost: Number(cost),
    currentFeeMultiplier,
    nextFeeMultiplier,
    expectedBaseTradingFeesPerHour: Number(expectedBaseTradingFeesPerHour),
    luxuryMarketFeeFactor: Number(luxuryMarketFeeFactor),
    marginalFeeSavingsPerHour,
    paybackHours: marginalFeeSavingsPerHour > 0
      ? Number(cost) / marginalFeeSavingsPerHour
      : Infinity,
    note: "savings apply only to explicitly expected trading fees; no assumed market volume or price gains"
  };
}
