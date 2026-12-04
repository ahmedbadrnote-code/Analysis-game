/**
 * Pure scheduler gate. It chooses a candidate but never executes it.
 * Mutating adapters must require a separate verifier and executor.
 */
const RISK = { low: 0, medium: 1, high: 2 };

export function selectNextAction(candidates, context = {}) {
  const blocked = [];
  if (context.busy !== false) blocked.push("busy");
  if (context.pageVisible !== true) blocked.push("page_hidden");
  if (context.online !== true) blocked.push("offline");
  if (context.persistenceReady !== true) blocked.push("persistence_unverified");
  if (context.stateVerified !== true) blocked.push("game_state_unverified");
  if (context.identityVerified !== true) blocked.push("account_identity_unverified");
  if (context.activeModal !== false) blocked.push("modal_active");
  if (blocked.length) return { action: null, blocked };

  const maxRisk = RISK[context.maxRisk || "low"] ?? RISK.low;
  const balance = Math.max(0, Number(context.balance) || 0);
  const reserve = Math.max(0, Number(context.reserve) || 0);
  const spendable = Math.max(0, balance - reserve);
  const now = Number(context.now) || Date.now();

  const eligible = (Array.isArray(candidates) ? candidates : [])
    .filter(candidate => candidate && candidate.id)
    .filter(candidate => candidate.excluded !== true)
    .filter(candidate => candidate.verified === true)
    .filter(candidate => candidate.preconditionsMet === true)
    .filter(candidate => (Number(candidate.cooldownUntil) || 0) <= now)
    .filter(candidate => (RISK[candidate.risk || "high"] ?? RISK.high) <= maxRisk)
    .filter(candidate => !candidate.requiresAuth || context.authenticated === true)
    .filter(candidate => !candidate.requiresServerConfirm || context.serverConfirmationAvailable === true)
    .map(candidate => ({
      ...candidate,
      spendAmount: Math.max(0, Number(candidate.spendAmount) || 0),
      expectedNetValue: Number(candidate.expectedNetValue) || 0,
      priority: Number(candidate.priority) || 0
    }))
    .filter(candidate => candidate.spendAmount <= spendable)
    .filter(candidate => candidate.expectedNetValue > (Number(context.minimumNetValue) || 0))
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
