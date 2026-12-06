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
  const cooldown = finiteNonNegative(candidate.cooldownUntilMs);
  const capturedAtMs = finiteNonNegative(candidate.capturedAtMs);
  const valuationHorizonHours = finiteNonNegative(candidate.valuationHorizonHours);
  const metricBasis = typeof candidate.metricBasis === "string" && candidate.metricBasis.trim()
    ? candidate.metricBasis.trim() : null;
  const horizonHours = finiteNonNegative(context.horizonHours ?? 24);
  if (now === null || cooldown === null || cooldown > now ||
      capturedAtMs === null || capturedAtMs > now || !metricBasis ||
      valuationHorizonHours === null || valuationHorizonHours <= 0 ||
      horizonHours === null || horizonHours <= 0 ||
      valuationHorizonHours !== horizonHours) return null;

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
  const reserve = finiteNonNegative(context.reserve);
  if (balance === null || reserve === null || cost > Math.max(0, balance - reserve)) return null;
  const paybackHours = cost === 0 ? 0 : cost / valuePerHour;
  if (paybackHours > horizonHours) return null;

  const confidenceAdjustedValuePerHour = valuePerHour * confidence;
  if (!Number.isFinite(confidenceAdjustedValuePerHour) || confidenceAdjustedValuePerHour <= 0) return null;
  return {
    ...candidate,
    cost,
    confidence,
    metricBasis,
    capturedAtMs,
    valuationHorizonHours,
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
  const source = Array.isArray(candidates) ? candidates : [];
  const normalized = source
    .map(candidate => normalizeGrowthCandidate(candidate, context))
    .filter(Boolean);
  const comparableMetadata = source.filter(item => item && typeof item === "object");
  const basisSet = new Set(comparableMetadata
    .map(item => typeof item.metricBasis === "string" ? item.metricBasis.trim() : "")
    .filter(Boolean));
  const captureSet = new Set(comparableMetadata
    .map(item => finiteNonNegative(item.capturedAtMs)).filter(value => value !== null));
  const horizonSet = new Set(comparableMetadata
    .map(item => finiteNonNegative(item.valuationHorizonHours)).filter(value => value !== null));
  if (basisSet.size > 1 || captureSet.size > 1 || horizonSet.size > 1) {
    return {
      valid: false,
      reason: "mixed_valuation_basis_or_snapshot",
      horizonHours: finiteNonNegative(context.horizonHours ?? 24),
      ranked: [], best: null, count: 0,
      rejected: normalized.map(item => ({
        id: item.id, reason: "incomparable_metric_basis_or_snapshot"
      })),
      executionEnabled: false
    };
  }
  normalized.sort((a, b) =>
    b.confidenceAdjustedValuePerHour - a.confidenceAdjustedValuePerHour ||
    a.paybackHours - b.paybackHours ||
    a.cost - b.cost
  );
  return {
    valid: true,
    reason: normalized.length ? null : "no_verified_growth_candidates",
    metricBasis: normalized[0]?.metricBasis ?? null,
    snapshotCapturedAtMs: normalized[0]?.capturedAtMs ?? null,
    valuationHorizonHours: normalized[0]?.valuationHorizonHours ?? null,
    horizonHours: finiteNonNegative(context.horizonHours ?? 24),
    ranked: normalized,
    best: normalized[0] || null,
    count: normalized.length,
    rejected: source.filter(candidate => !normalizeGrowthCandidate(candidate, context))
      .map(candidate => ({ id: candidate?.id ?? null, reason: "candidate_inputs_unverified" })),
    executionEnabled: false
  };
}
