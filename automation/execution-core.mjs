/**
 * Serialized, fail-closed execution lifecycle.
 *
 * This module deliberately contains no DOM selectors and no game-specific
 * action adapters. A future adapter must prove its own UI target and verify
 * the resulting state. Ambiguous outcomes are never retried automatically.
 */
const RISK = Object.freeze({ low: 0, medium: 1, high: 2 });

export function validateExecutionIntent(candidate, context = {}) {
  const blocked = [];
  if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
    return { eligible: false, blocked: ["candidate_missing"] };
  }
  if (typeof candidate.id !== "string" || !candidate.id.trim()) blocked.push("candidate_id_missing");
  if (candidate.verified !== true) blocked.push("candidate_unverified");
  if (candidate.preconditionsMet !== true) blocked.push("candidate_preconditions_unverified");
  if (candidate.localOnly !== true) blocked.push("action_not_local_only");
  if (candidate.requiresInternet !== false) blocked.push("internet_dependency_not_excluded");
  if (candidate.requiresAuth !== false) blocked.push("authentication_dependency_not_excluded");
  if (candidate.requiresServerConfirm !== false) blocked.push("server_confirmation_dependency_not_excluded");
  if (candidate.excluded === true) blocked.push("candidate_excluded");
  if ((RISK[candidate.risk || "high"] ?? RISK.high) > RISK.low) blocked.push("risk_not_low");

  if (context.executionEnabled !== true) blocked.push("execution_not_explicitly_enabled");
  if (context.sourceCompatibilityVerified !== true) blocked.push("source_compatibility_unverified");
  if (context.busy !== false) blocked.push("busy_or_unknown");
  if (context.pageVisible !== true) blocked.push("page_not_visible");
  if (context.stateVerified !== true) blocked.push("game_state_unverified");
  if (context.localSaveVerified !== true) blocked.push("local_save_unverified");
  if (context.activeModal !== false) blocked.push("modal_active_or_unknown");

  const now = Number(context.nowMs);
  const capturedAt = Number(context.capturedAtMs);
  const maxAge = Number(context.maxSnapshotAgeMs);
  if (![now, capturedAt, maxAge].every(Number.isFinite) || maxAge <= 0 ||
      capturedAt <= 0 || now < capturedAt || now - capturedAt > maxAge) {
    blocked.push("snapshot_stale_or_unverified");
  }

  const balance = Number(context.balance);
  const reserve = Number(context.reserve);
  const spend = Number(candidate.spendAmount);
  if (![balance, reserve, spend].every(Number.isFinite) ||
      balance < 0 || reserve < 0 || reserve > balance || spend < 0 ||
      spend > balance - reserve) {
    blocked.push("reserve_or_spend_invalid");
  }
  return { eligible: blocked.length === 0, blocked };
}

/**
 * Create one session-scoped executor. The executor only coordinates a
 * supplied, separately reviewed adapter; it never discovers or clicks UI
 * elements itself.
 */
export function createExecutionController({ onEvent = () => {} } = {}) {
  let active = false;
  let activeIntentId = null;
  const completedIntentIds = new Set();
  let lastResult = null;

  function emit(type, details = {}) {
    try { onEvent({ type, at: Date.now(), details }); } catch { /* Diagnostics must not break execution. */ }
  }

  async function execute({ candidate, context, adapter } = {}) {
    if (active) return { status: "blocked", reason: "executor_busy", activeIntentId };
    const gate = validateExecutionIntent(candidate, context);
    if (!gate.eligible) {
      lastResult = { status: "blocked", intentId: candidate?.id ?? null, blocked: gate.blocked };
      emit("execution.blocked", lastResult);
      return lastResult;
    }
    const intentId = candidate.id;
    if (completedIntentIds.has(intentId)) {
      lastResult = { status: "blocked", intentId, blocked: ["duplicate_completed_intent"] };
      emit("execution.blocked", lastResult);
      return lastResult;
    }
    if (!adapter || typeof adapter.perform !== "function" ||
        typeof adapter.verify !== "function") {
      lastResult = { status: "blocked", intentId, blocked: ["verified_adapter_required"] };
      emit("execution.blocked", lastResult);
      return lastResult;
    }

    active = true;
    activeIntentId = intentId;
    emit("execution.started", { intentId });
    try {
      const dispatched = await adapter.perform({ candidate, context });
      if (!dispatched || dispatched.dispatched !== true) {
        lastResult = {
          status: dispatched?.dispatched === false ? "not_dispatched" : "ambiguous",
          intentId,
          reason: dispatched?.reason || "dispatch_not_confirmed"
        };
        emit("execution.finished", lastResult);
        return lastResult;
      }

      const verification = await adapter.verify({ candidate, context, dispatched });
      if (!verification || verification.confirmed !== true) {
        lastResult = {
          status: "ambiguous",
          intentId,
          reason: verification?.reason || "post_action_state_not_confirmed"
        };
        emit("execution.ambiguous", lastResult);
        return lastResult;
      }

      completedIntentIds.add(intentId);
      lastResult = {
        status: "confirmed",
        intentId,
        verifiedAtMs: Date.now(),
        evidence: verification.evidence ?? null
      };
      emit("execution.confirmed", lastResult);
      return lastResult;
    } catch (error) {
      // A thrown error may occur after a click was dispatched. Never infer
      // that nothing happened and never retry this intent automatically.
      lastResult = {
        status: "ambiguous",
        intentId,
        reason: String(error?.message || error || "unknown_execution_error")
      };
      emit("execution.ambiguous", lastResult);
      return lastResult;
    } finally {
      active = false;
      activeIntentId = null;
    }
  }

  return {
    execute,
    status() {
      return {
        active,
        activeIntentId,
        completedIntentCount: completedIntentIds.size,
        lastResult
      };
    }
  };
}
