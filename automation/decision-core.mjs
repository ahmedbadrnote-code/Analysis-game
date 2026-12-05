/**
 * Pure scheduler gate. It chooses a candidate but never executes it.
 * Mutating adapters must require a separate verifier and executor.
 */
const RISK = { low: 0, medium: 1, high: 2 };

function finiteNonNegative(value) {
  if (value === null || value === undefined || typeof value === "boolean" ||
      (typeof value === "string" && value.trim() === "")) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function selectNextAction(candidates, context = {}) {
  // Explicit local-first mode: allow only actions whose effects are proven to
  // persist in the game's local save. It never admits online/social actions.
  if (context.localOnlyMode === true) {
    const localBlocked = [];
    if (context.busy !== false) localBlocked.push("busy");
    if (context.pageVisible !== true) localBlocked.push("page_hidden");
    if (context.stateVerified !== true) localBlocked.push("game_state_unverified");
    if (context.activeModal !== false) localBlocked.push("modal_active");
    if (context.localSaveVerified !== true) localBlocked.push("local_save_unverified");
    const balance = finiteNonNegative(context.balance);
    const reserve = finiteNonNegative(context.reserve);
    const now = finiteNonNegative(context.now ?? Date.now());
    const minimumNetValue = finiteNonNegative(context.minimumNetValue ?? 0);
    if (balance === null || reserve === null || reserve > balance) localBlocked.push("balance_or_reserve_unverified");
    if (now === null || minimumNetValue === null) localBlocked.push("planning_thresholds_unverified");
    if (localBlocked.length) return { action: null, blocked: localBlocked };

    const localCandidates = (Array.isArray(candidates) ? candidates : [])
      .filter(candidate => candidate && candidate.id && candidate.localOnly === true)
      .filter(candidate => candidate.excluded !== true)
      .filter(candidate => candidate.verified === true)
      .filter(candidate => candidate.preconditionsMet === true)
      .filter(candidate => candidate.requiresInternet === false)
      .filter(candidate => candidate.requiresAuth === false)
      .filter(candidate => candidate.requiresServerConfirm === false)
      .filter(candidate => {
        const cooldown = finiteNonNegative(candidate.cooldownUntil ?? 0);
        return cooldown !== null && cooldown <= now;
      })
      .filter(candidate => (RISK[candidate.risk || "high"] ?? RISK.high) <= (RISK[context.maxRisk || "low"] ?? RISK.low))
      .map(candidate => {
        const spendAmount = finiteNonNegative(candidate.spendAmount);
        const expectedNetValue = finiteNonNegative(candidate.expectedNetValue);
        const priority = finiteNonNegative(candidate.priority ?? 0);
        if (spendAmount === null || expectedNetValue === null || priority === null) return null;
        return { ...candidate, spendAmount, expectedNetValue, priority };
      })
      .filter(Boolean)
      .filter(candidate => candidate.spendAmount <= balance - reserve)
      .filter(candidate => candidate.expectedNetValue > minimumNetValue)
      .sort((a, b) => b.priority - a.priority || b.expectedNetValue - a.expectedNetValue || a.spendAmount - b.spendAmount);
    return { action: localCandidates[0] || null, blocked: [] };
  }

  const blocked = [];
  if (context.busy !== false) blocked.push("busy");
  if (context.pageVisible !== true) blocked.push("page_hidden");
  if (context.online !== true) blocked.push("offline");
  if (context.persistenceReady !== true) blocked.push("persistence_unverified");
  if (context.stateVerified !== true) blocked.push("game_state_unverified");
  if (context.identityVerified !== true) blocked.push("account_identity_unverified");
  if (context.activeModal !== false) blocked.push("modal_active");
  const balance = finiteNonNegative(context.balance);
  const reserve = finiteNonNegative(context.reserve);
  const now = finiteNonNegative(context.now ?? Date.now());
  const minimumNetValue = finiteNonNegative(context.minimumNetValue ?? 0);
  if (balance === null || reserve === null || reserve > balance) blocked.push("balance_or_reserve_unverified");
  if (now === null || minimumNetValue === null) blocked.push("planning_thresholds_unverified");
  if (blocked.length) return { action: null, blocked };

  const maxRisk = RISK[context.maxRisk || "low"] ?? RISK.low;
  const spendable = balance - reserve;

  const eligible = (Array.isArray(candidates) ? candidates : [])
    .filter(candidate => candidate && candidate.id)
    .filter(candidate => candidate.excluded !== true)
    .filter(candidate => candidate.verified === true)
    .filter(candidate => candidate.preconditionsMet === true)
    .filter(candidate => {
      const cooldown = finiteNonNegative(candidate.cooldownUntil ?? 0);
      return cooldown !== null && cooldown <= now;
    })
    .filter(candidate => (RISK[candidate.risk || "high"] ?? RISK.high) <= maxRisk)
    .filter(candidate => typeof candidate.requiresInternet === "boolean" &&
      typeof candidate.requiresAuth === "boolean" &&
      typeof candidate.requiresServerConfirm === "boolean")
    .filter(candidate => !candidate.requiresInternet || context.online === true)
    .filter(candidate => !candidate.requiresAuth || context.authenticated === true)
    .filter(candidate => !candidate.requiresServerConfirm || context.serverConfirmationAvailable === true)
    .map(candidate => {
      const spendAmount = finiteNonNegative(candidate.spendAmount);
      const expectedNetValue = finiteNonNegative(candidate.expectedNetValue);
      const priority = finiteNonNegative(candidate.priority ?? 0);
      if (spendAmount === null || expectedNetValue === null || priority === null) return null;
      return { ...candidate, spendAmount, expectedNetValue, priority };
    })
    .filter(Boolean)
    .filter(candidate => candidate.spendAmount <= spendable)
    .filter(candidate => candidate.expectedNetValue > minimumNetValue)
    .sort((a, b) =>
      b.priority - a.priority ||
      b.expectedNetValue - a.expectedNetValue ||
      a.spendAmount - b.spendAmount
    );

  return { action: eligible[0] || null, blocked: [] };
}

export function canRetryAfterAmbiguousResult({ serverReconciled, actionIdMatches, stateMatchesExpected } = {}) {
  return serverReconciled === true && actionIdMatches === true && stateMatchesExpected === false;
}
