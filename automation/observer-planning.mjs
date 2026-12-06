/**
 * Read-only adapters that connect verified observer snapshots to planning engines.
 * No adapter in this module executes game actions or changes game state.
 */
import { rankCompanyFoundingSectors } from "./company-core.mjs";

function finiteNonNegative(value) {
  if (value === null || value === undefined || typeof value === "boolean" ||
      (typeof value === "string" && value.trim() === "")) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

function sourceIsTrusted(sourceGuard) {
  return sourceGuard?.compatibility === "verified" ||
    (sourceGuard?.compatibility === "verified_dynamic" &&
     sourceGuard?.semanticRevalidation?.valid === true);
}

/**
 * Build a repeat-sector founding recommendation from one fresh observer snapshot.
 * Tycoon VIP status and reserve are explicit inputs because the observer does not
 * currently prove those two facts. Returns a blocked result rather than guessing.
 */
export function buildCompanyFoundingPlanFromSnapshot(snapshot, {
  hasTycoonVip,
  reserve,
  plannedCompanyCount,
  maxOwnedCompanies,
  nowMs
} = {}) {
  if (!snapshot || typeof snapshot !== "object") {
    return { valid: false, reason: "observer_snapshot_missing", executionEnabled: false };
  }
  if (!sourceIsTrusted(snapshot.sourceGuard)) {
    return { valid: false, reason: "source_compatibility_unverified", executionEnabled: false };
  }
  if (snapshot.localSaveVerified !== true) {
    return { valid: false, reason: "local_save_not_verified", executionEnabled: false };
  }
  if (snapshot.companiesOwnedState?.valid !== true ||
      !Number.isInteger(snapshot.companiesOwnedState?.count) ||
      snapshot.companiesOwnedState.count < 0) {
    return { valid: false, reason: "owned_company_count_unverified", executionEnabled: false };
  }
  const balance = finiteNonNegative(snapshot.balance);
  const cashReserve = finiteNonNegative(reserve);
  if (balance === null) {
    return { valid: false, reason: "balance_unavailable", executionEnabled: false };
  }
  if (cashReserve === null) {
    return { valid: false, reason: "reserve_required", executionEnabled: false };
  }
  if (typeof hasTycoonVip !== "boolean") {
    return { valid: false, reason: "tycoon_vip_status_required", executionEnabled: false };
  }
  const timestamp = finiteNonNegative(nowMs ?? snapshot.capturedAt);
  if (timestamp === null) {
    return { valid: false, reason: "snapshot_timestamp_invalid", executionEnabled: false };
  }

  const plan = rankCompanyFoundingSectors({
    hasTycoonVip,
    balance,
    reserve: cashReserve,
    ownedCompanyCount: snapshot.companiesOwnedState.count,
    plannedCompanyCount,
    maxOwnedCompanies,
    nowMs: timestamp
  });
  if (!plan) {
    return { valid: false, reason: "founding_inputs_rejected", executionEnabled: false };
  }
  return {
    valid: true,
    reason: null,
    snapshotCapturedAt: snapshot.capturedAt ?? null,
    sourceCompatibility: snapshot.sourceGuard.compatibility,
    plan,
    executionEnabled: false
  };
}
