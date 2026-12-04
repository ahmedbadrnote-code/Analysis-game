import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateFullAcquisitionPrice,
  calculateAcquisitionCashflowDelta,
  rankCompanyAcquisitions
} from "../company-acquisition-core.mjs";

const now = 1_800_000_000_000;
const context = {
  nowMs: now,
  capturedAtMs: now - 1_000,
  marketSnapshotVerified: true,
  online: true,
  identityVerified: true,
  serverConfirmationAvailable: true,
  ownershipVerified: true,
  ownedCompanyCount: 1,
  maxOwnedCompanies: 3,
  balance: 100_000_000,
  reserve: 5_000_000,
  currentUserId: "buyer-1"
};

function candidate(companyId, founderCashflowPerSec, overrides = {}) {
  return {
    companyId,
    name: companyId,
    founderId: "founder-" + companyId,
    sectorId: "tech_ai",
    isBankrupt: false,
    sharePrice: 100,
    totalShares: 10_000,
    founderCashflowPerSec,
    capturedAtMs: now - 1_500,
    verified: true,
    cashflowVerified: true,
    ...overrides
  };
}

test("full acquisition price follows 120% market cap with source floor and ceiling", () => {
  assert.deepEqual(calculateFullAcquisitionPrice({
    sharePrice: 100, totalShares: 10_000
  }), { marketCap: 1_000_000, acquisitionPrice: 2_500_000, premium: 1.2 });
  assert.equal(calculateFullAcquisitionPrice({
    sharePrice: 10_000_000, totalShares: 100_000
  }).acquisitionPrice, 800_000_000_000);
  assert.equal(calculateFullAcquisitionPrice({ sharePrice: -1, totalShares: 10_000 }), null);
  assert.equal(calculateFullAcquisitionPrice({ sharePrice: 100, totalShares: 99 }), null);
});

test("ranks the highest absolute acquisition cashflow before cheaper low-yield companies", () => {
  const result = rankCompanyAcquisitions([
    candidate("low-cost", 10),
    candidate("highest-yield", 100, { sharePrice: 5_000 }),
    candidate("middle", 40)
  ], context);
  assert.equal(result.eligible, true);
  assert.deepEqual(result.ranked.map(item => item.companyId), [
    "highest-yield", "middle", "low-cost"
  ]);
  assert.equal(result.ranked[0].acquisitionCashflowPerHour, 360_000);
  assert.equal(result.ranked[0].executionEnabled, false);
  assert.equal(result.rankingScope, "caller_supplied_candidate_sample_only");
  assert.equal(result.marketCompletenessAssumed, false);
  assert.equal(result.inputCandidateCount, 3);
});

test("rejects candidates whose cashflow evidence is missing or stale", () => {
  const result = rankCompanyAcquisitions([
    candidate("unknown-flow", 0, { cashflowVerified: false }),
    candidate("stale", 100, { capturedAtMs: now - 20 * 60 * 1000 })
  ], context);
  assert.equal(result.eligible, false);
  assert.deepEqual(result.rejected.map(item => item.reason), [
    "company_or_cashflow_not_verified",
    "candidate_data_stale_or_out_of_snapshot"
  ]);
});

test("does not confuse a bankrupt or already-owned company with an acquisition target", () => {
  const result = rankCompanyAcquisitions([
    candidate("bankrupt", 100, { isBankrupt: true }),
    candidate("mine", 100, { founderId: "buyer-1" })
  ], context);
  assert.deepEqual(result.rejected.map(item => item.reason), [
    "company_bankrupt_or_status_unknown",
    "already_owned_by_current_user"
  ]);
});

test("respects cash reserve and acquisition price formula", () => {
  const result = rankCompanyAcquisitions([
    candidate("too-expensive", 1_000, { sharePrice: 10_000, totalShares: 10_000 })
  ], { ...context, balance: 100_000_000, reserve: 1_000_000 });
  assert.equal(result.eligible, false);
  assert.equal(result.rejected[0].reason, "reserve_safe_balance_insufficient");
});

test("blocks acquisition ranking when company slots are exhausted", () => {
  const result = rankCompanyAcquisitions([candidate("target", 100)], {
    ...context, ownedCompanyCount: 3, maxOwnedCompanies: 3
  });
  assert.equal(result.eligible, false);
  assert.equal(result.reason, "company_slot_limit_reached");
  assert.equal(result.slotsRemaining, 0);
});

test("fails closed when market, identity, server or ownership evidence is missing", () => {
  for (const patch of [
    { marketSnapshotVerified: false },
    { online: false },
    { identityVerified: false },
    { serverConfirmationAvailable: false },
    { ownershipVerified: false },
    { capturedAtMs: now - 20 * 60 * 1000 }
  ]) {
    const result = rankCompanyAcquisitions([candidate("target", 100)], {
      ...context, ...patch
    });
    assert.equal(result.eligible, false);
    assert.equal(result.reason, "acquisition_context_unverified");
  }
});

test("rejects malformed candidates and invalid cashflow values", () => {
  const result = rankCompanyAcquisitions([
    null,
    candidate("bad-flow", 10, { founderCashflowPerSec: "unknown" }),
    candidate("bad-shares", 10, { totalShares: 0 })
  ], context);
  assert.equal(result.rejected.length, 3);
  assert.equal(result.rejected[0].reason, "invalid_candidate");
  assert.equal(result.rejected[1].reason, "positive_founder_cashflow_not_verified");
  assert.equal(result.rejected[2].reason, "market_valuation_invalid");
});

test("requires a valid reserve and ownership cap", () => {
  const invalidCash = rankCompanyAcquisitions([candidate("target", 100)], {
    ...context, reserve: -1
  });
  assert.equal(invalidCash.eligible, false);
  const invalidCap = rankCompanyAcquisitions([candidate("target", 100)], {
    ...context, maxOwnedCompanies: 0
  });
  assert.equal(invalidCap.eligible, false);
});


const acquisitionCompany = {
  sourceFieldsVerified: true,
  companyId: "target-1",
  founderId: "founder-1",
  sectorId: "tech_ai",
  employees: 100,
  productLv: 2,
  marketingLv: 1,
  efficiencyLv: 2,
  legalLv: 1,
  healthScore: 90,
  lastMaintainedAtMs: now,
  updatedAtMs: now,
  revenuePerSec: 100_000,
  dividendRate: 0.25,
  sharePrice: 1_000,
  totalShares: 10_000,
  isBankrupt: false,
  hostileHolderId: null,
  hostileShares: 0
};

test("estimates post-acquisition founder payout from source operating profit and default balanced policy", async () => {
  const { calculateCompanyOperatingSnapshot } = await import("../company-core.mjs");
  const operating = calculateCompanyOperatingSnapshot({
    company: acquisitionCompany,
    enhancements: { hqLevel: 1, branches: [], executives: [], activeDecision: null },
    nowMs: now
  });
  const result = calculateAcquisitionCashflowDelta({
    company: acquisitionCompany,
    currentUserId: "buyer-1",
    playerHoldingShares: 0,
    currentPlayerCompanyDividendPerSec: 0,
    nowMs: now
  });
  assert.ok(result);
  assert.equal(result.founderPayoutPerSec, operating.netProfitPerSec * 0.56);
  assert.equal(result.acquisitionCashflowPerSec, Math.floor(operating.netProfitPerSec * 0.56));
  assert.equal(result.cashflowBasis, "incremental_after_company_dividend_cap");
});

test("acquisition delta accounts for existing shares and removes the buyer's hostile-holder bonus", () => {
  const result = calculateAcquisitionCashflowDelta({
    company: {
      ...acquisitionCompany,
      hostileHolderId: "buyer-1",
      hostileShares: 3_000
    },
    currentUserId: "buyer-1",
    playerHoldingShares: 3_000,
    currentPlayerCompanyDividendPerSec: 10_000,
    nowMs: now
  });
  assert.ok(result);
  assert.ok(result.beforeShareDividendPerSec > 0);
  assert.ok(result.afterShareDividendPerSec > 0);
  assert.ok(result.hostileBonusLostPerSec > 0);
  assert.equal(
    result.acquisitionCashflowPerSec,
    Math.min(60_000_000, Math.max(0, Math.floor(10_000 + result.uncappedDeltaPerSec))) - 10_000
  );
});

test("global company dividend cap can make an otherwise profitable acquisition add no cashflow", () => {
  const result = calculateAcquisitionCashflowDelta({
    company: acquisitionCompany,
    currentUserId: "buyer-1",
    currentPlayerCompanyDividendPerSec: 60_000_000,
    nowMs: now
  });
  assert.ok(result);
  assert.equal(result.acquisitionCashflowPerSec, 0);
});

test("acquisition cashflow model refuses normalized or incomplete source fields", () => {
  assert.equal(calculateAcquisitionCashflowDelta({
    company: { ...acquisitionCompany, sourceFieldsVerified: false },
    currentUserId: "buyer-1",
    currentPlayerCompanyDividendPerSec: 0,
    nowMs: now
  }), null);
  assert.equal(calculateAcquisitionCashflowDelta({
    company: { ...acquisitionCompany, dividendRate: null },
    currentUserId: "buyer-1",
    currentPlayerCompanyDividendPerSec: 0,
    nowMs: now
  }), null);
});
