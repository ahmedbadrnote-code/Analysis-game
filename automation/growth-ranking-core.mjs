/**
 * Common, conservative ranking for already-modeled growth opportunities.
 * Inputs must be normalized to expected EGP net value per hour. This module
 * never reads game state, performs transactions or authorizes execution.
 */
const RISK = Object.freeze({ low: 0, medium: 1, high: 2 });

function finiteNonNegative(value) {
  if (value === null || value === undefined || value === "" || typeof value === "boolean") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function normalizeGrowthCandidate(candidate, context = {}) {
  if (!candidate || typeof candidate !== "object" || !candidate.id) return null;
  if (candidate.excluded === true || candidate.verified !== true ||
      candidate.preconditionsMet !== true) return null;
  const valuePerHour = finiteNonNegative(candidate.expectedNetValuePerHour);
  const cost = finiteNonNegative(candidate.cost);
  const confidence = candidate.confidence === undefined ? null : finiteNonNegative(candidate.confidence);
  if (valuePerHour === null || valuePerHour <= 0 || cost === null ||
      confidence === null || confidence > 1) return null;
  if (candidate.risk && !Object.hasOwn(RISK, candidate.risk)) return null;
  const maxRisk = RISK[context.maxRisk || "low"];
  if (maxRisk === undefined || (RISK[candidate.risk || "high"] ?? RISK.high) > maxRisk) return null;

  const now = finiteNonNegative(context.nowMs ?? Date.now());
  const cooldown = finiteNonNegative(candidate.cooldownUntilMs ?? 0);
  if (now === null || cooldown === null || cooldown > now) return null;

  if (typeof candidate.requiresInternet !== "boolean" ||
      typeof candidate.requiresAuth !== "boolean" ||
      typeof candidate.requiresServerConfirm !== "boolean") return null;
  if (context.localOnlyMode === true) {
    if (candidate.localOnly !== true || candidate.requiresInternet !== false ||
        candidate.requiresAuth !== false || candidate.requiresServerConfirm !== false) return null;
  } else {
    if (candidate.requiresInternet === true && context.online !== true) return null;
    if (candidate.requiresAuth === true && context.identityVerified !== true) return null;
    if (candidate.requiresServerConfirm === true && context.serverConfirmationAvailable !== true) return null;
  }

  const balance = finiteNonNegative(context.balance);
  const reserve = finiteNonNegative(context.reserve ?? 0);
  if (balance === null || reserve === null || cost > Math.max(0, balance - reserve)) return null;
  const paybackHours = cost === 0 ? 0 : cost / valuePerHour;
  const horizonHours = finiteNonNegative(context.horizonHours ?? 24);
  if (horizonHours === null || horizonHours <= 0 || paybackHours > horizonHours) return null;

  const confidenceAdjustedValuePerHour = valuePerHour * confidence;
  if (!Number.isFinite(confidenceAdjustedValuePerHour) || confidenceAdjustedValuePerHour <= 0) return null;
  return {
    ...candidate,
    cost,
    confidence,
    expectedNetValuePerHour: valuePerHour,
    confidenceAdjustedValuePerHour,
    paybackHours,
    rankingBasis: "confidence_adjusted_expected_net_egp_per_hour"
  };
}

/**
 * Ranks only candidates with explicit, source-modeled net EGP/hour values.
 * Social per-event EV must be multiplied by a measured event rate upstream;
 * no recurring frequency is inferred here.
 */
export function rankGrowthCandidates(candidates, context = {}) {
  const normalized = (Array.isArray(candidates) ? candidates : [])
    .map(candidate => normalizeGrowthCandidate(candidate, context))
    .filter(Boolean)
    .sort((a, b) =>
      b.confidenceAdjustedValuePerHour - a.confidenceAdjustedValuePerHour ||
      a.paybackHours - b.paybackHours ||
      a.cost - b.cost
    );
  return {
    horizonHours: finiteNonNegative(context.horizonHours ?? 24),
    ranked: normalized,
    best: normalized[0] || null,
    count: normalized.length,
    executionEnabled: false
  };
}
