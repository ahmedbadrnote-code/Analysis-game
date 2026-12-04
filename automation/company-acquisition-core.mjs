/**
 * Source-aligned, read-only ranking for full player-company acquisitions.
 * Price formula is documented in Analysis 009. Cashflow must be supplied by a
 * separately verified source-backed company model; this module never guesses it.
 */

const MIN_MARKET_CAP = 100_000;
const MIN_ACQUISITION_PRICE = 2_500_000;
const MAX_ACQUISITION_PRICE = 800_000_000_000;
const ACQUISITION_PREMIUM = 1.20;
const DEFAULT_MAX_SNAPSHOT_AGE_MS = 18 * 60 * 1000;

function finiteNonNegative(value) {
  if (value === null || value === undefined || typeof value === "boolean" ||
      (typeof value === "string" && value.trim() === "")) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

function validId(value) {
  return typeof value === "string" && value.trim().length > 0;
}

/** Mirrors the full-acquisition helper hm(company) from the verified extraction. */
export function calculateFullAcquisitionPrice({ sharePrice, totalShares } = {}) {
  const price = finiteNonNegative(sharePrice);
  const shares = finiteNonNegative(totalShares);
  if (price === null || shares === null || shares < 100) return null;
  const marketCap = Math.max(MIN_MARKET_CAP, price * shares);
  if (!Number.isFinite(marketCap)) return null;
  const acquisitionPrice = Math.max(
    MIN_ACQUISITION_PRICE,
    Math.min(MAX_ACQUISITION_PRICE, Math.round(marketCap * ACQUISITION_PREMIUM))
  );
  return Number.isFinite(acquisitionPrice)
    ? { marketCap, acquisitionPrice, premium: ACQUISITION_PREMIUM }
    : null;
}

/**
 * Rank eligible full-company acquisitions by absolute founder cashflow first.
 * A company slot is scarce, so this refuses to rank if ownership count/cap is
 * unknown or already full. This is an advisory selector, not an executor.
 *
 * Required context evidence:
 * - marketSnapshotVerified, capturedAtMs, online, identityVerified,
 *   serverConfirmationAvailable, ownershipVerified, ownedCompanyCount,
 *   maxOwnedCompanies, balance, reserve.
 * Required candidate evidence:
 * - verified, cashflowVerified, companyId, founderId, isBankrupt,
 *   sharePrice, totalShares, founderCashflowPerSec, capturedAtMs.
 */
export function rankCompanyAcquisitions(candidates, context = {}) {
  const now = finiteNonNegative(context.nowMs);
  const capturedAt = finiteNonNegative(context.capturedAtMs);
  const maxAge = finiteNonNegative(context.maxSnapshotAgeMs) ??
    DEFAULT_MAX_SNAPSHOT_AGE_MS;
  const balance = finiteNonNegative(context.balance);
  const reserve = finiteNonNegative(context.reserve);
  const ownedCount = finiteNonNegative(context.ownedCompanyCount);
  const maxOwned = finiteNonNegative(context.maxOwnedCompanies);

  const contextChecks = {
    marketSnapshotVerified: context.marketSnapshotVerified === true,
    marketSnapshotFresh: now !== null && capturedAt !== null &&
      now >= capturedAt && now - capturedAt <= maxAge,
    online: context.online === true,
    identityVerified: context.identityVerified === true,
    serverConfirmationAvailable: context.serverConfirmationAvailable === true,
    ownershipVerified: context.ownershipVerified === true &&
      ownedCount !== null && Number.isInteger(ownedCount) &&
      maxOwned !== null && Number.isInteger(maxOwned) && maxOwned > 0,
    balanceAndReserveValid: balance !== null && reserve !== null && reserve <= balance
  };
  const blocked = Object.entries(contextChecks)
    .filter(([, passed]) => !passed)
    .map(([name]) => name);

  if (!Array.isArray(candidates)) {
    return { eligible: false, reason: "candidate_list_missing", ranked: [], rejected: [] };
  }
  if (blocked.length || ownedCount >= maxOwned) {
    return {
      eligible: false,
      reason: ownedCount !== null && maxOwned !== null && ownedCount >= maxOwned
        ? "company_slot_limit_reached"
        : "acquisition_context_unverified",
      blocked,
      slotsRemaining: ownedCount !== null && maxOwned !== null
        ? Math.max(0, maxOwned - ownedCount) : null,
      ranked: [],
      rejected: candidates.map(candidate => ({
        companyId: validId(candidate?.companyId) ? candidate.companyId : null,
        reason: "context_gate_blocked"
      }))
    };
  }

  const spendable = balance - reserve;
  const ranked = [];
  const rejected = [];

  for (const candidate of candidates) {
    const companyId = validId(candidate?.companyId) ? candidate.companyId : null;
    const reject = reason => rejected.push({ companyId, reason });
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
      reject("invalid_candidate");
      continue;
    }
    if (candidate.verified !== true || candidate.cashflowVerified !== true) {
      reject("company_or_cashflow_not_verified");
      continue;
    }
    const candidateAt = finiteNonNegative(candidate.capturedAtMs);
    if (candidateAt === null || now === null || candidateAt > now ||
        now - candidateAt > maxAge || capturedAt === null ||
        candidateAt > capturedAt) {
      reject("candidate_data_stale_or_out_of_snapshot");
      continue;
    }
    if (!companyId || !validId(candidate.founderId)) {
      reject("company_identity_missing");
      continue;
    }
    if (validId(context.currentUserId) && candidate.founderId === context.currentUserId) {
      reject("already_owned_by_current_user");
      continue;
    }
    if (candidate.isBankrupt !== false) {
      reject("company_bankrupt_or_status_unknown");
      continue;
    }
    const cashflow = finiteNonNegative(candidate.founderCashflowPerSec);
    if (cashflow === null || cashflow <= 0) {
      reject("positive_founder_cashflow_not_verified");
      continue;
    }
    const quote = calculateFullAcquisitionPrice({
      sharePrice: candidate.sharePrice,
      totalShares: candidate.totalShares
    });
    if (!quote) {
      reject("market_valuation_invalid");
      continue;
    }
    if (quote.acquisitionPrice > spendable) {
      reject("reserve_safe_balance_insufficient");
      continue;
    }
    const cashflowPerHour = cashflow * 3600;
    const paybackHours = quote.acquisitionPrice / cashflowPerHour;
    if (!Number.isFinite(cashflowPerHour) || !Number.isFinite(paybackHours)) {
      reject("acquisition_metrics_overflow");
      continue;
    }
    ranked.push({
      companyId,
      name: typeof candidate.name === "string" ? candidate.name : "",
      sectorId: typeof candidate.sectorId === "string" ? candidate.sectorId : null,
      acquisitionPrice: quote.acquisitionPrice,
      marketCap: quote.marketCap,
      founderCashflowPerSec: cashflow,
      founderCashflowPerHour: cashflowPerHour,
      paybackHours,
      capturedAtMs: candidateAt,
      rankingBasis: "absolute_founder_cashflow_per_hour_then_payback",
      executionEnabled: false
    });
  }

  ranked.sort((a, b) =>
    b.founderCashflowPerHour - a.founderCashflowPerHour ||
    a.paybackHours - b.paybackHours ||
    a.acquisitionPrice - b.acquisitionPrice ||
    a.companyId.localeCompare(b.companyId)
  );

  return {
    eligible: ranked.length > 0,
    reason: ranked.length ? "ranked" : "no_verified_affordable_acquisition",
    slotsRemaining: Math.max(0, maxOwned - ownedCount),
    spendable,
    ranked,
    rejected
  };
}
