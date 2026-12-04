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

export function computeBasePassiveIncome({
  projectsOwned = {},
  catalogue = [],
  companyStockDividends = 0,
  companyDividends = 0,
  passiveSynergyLevel = 0
} = {}) {
  let projectIncome = 0;
  for (const item of catalogue) {
    if (item?.category !== "project" || !Number.isFinite(item.incomePerSec)) continue;
    const level = Math.max(0, Math.floor(Number(projectsOwned[item.id] || 0)));
    projectIncome += level * item.incomePerSec;
  }
  const synergy = 1 + 0.05 * Math.max(0, Number(passiveSynergyLevel) || 0);
  return projectIncome * synergy
    + Math.max(0, Number(companyStockDividends) || 0)
    + Math.max(0, Number(companyDividends) || 0);
}

export function computeAutoClickerGrossPerSecond(level, effectiveClickBase) {
  const safeLevel = Math.max(0, Math.floor(Number(level) || 0));
  const clickValue = Math.max(1, Number(effectiveClickBase) || 1);
  return safeLevel * 0.45 * clickValue;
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
