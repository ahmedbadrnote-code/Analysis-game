import test from "node:test";
import assert from "node:assert/strict";
import {
  estimateStealOutcome,
  evaluateCashGift,
  summarizeIncomingSocialCash,
  buildIncomingSocialCashPreview
} from "../social-core.mjs";

test("steal estimate matches current luxury, scout, clan and Royal Vault modifiers", () => {
  const result = estimateStealOutcome({
    ownNetWorth: 1_000_000,
    ownBalance: 50_000,
    targetNetWorth: 500_000,
    targetCashVisible: 100_000,
    ownLuxuryCount: 2,
    targetLuxuryCount: 4,
    targetHasRoyalVault: true,
    attackerHasScoutedTarget: true,
    targetClanDefensePct: 0.1,
    stealLosses: 1,
    targetShieldUntilMs: 0,
    targetCooldownUntilMs: 0,
    nowMs: 1_000_000
  });
  assert.ok(result);
  assert.ok(Math.abs(result.successChance - 0.17) < 1e-12);
  assert.equal(result.minLoot, 5_250);
  assert.equal(result.maxLoot, 15_000);
  assert.equal(result.ownLootCap, 120_000_000);
  assert.equal(result.failFine, 2_625);
  assert.equal(result.cooldownMs, 600_000);
  assert.equal(result.targetShieldAfterSuccessfulStealMs, 1_800_000);
  assert.equal(result.requiresInternet, true);
  assert.equal(result.automationEligible, false);
});

test("current target luxury defense scales at 2.5 percent and caps at 24 percent", () => {
  const base = {
    ownNetWorth: 1_000_000, ownBalance: 50_000,
    targetNetWorth: 500_000, targetCashVisible: 100_000,
    ownLuxuryCount: 0, targetLuxuryCount: 0, targetHasRoyalVault: false,
    attackerHasScoutedTarget: false, targetClanDefensePct: 0, stealLosses: 0,
    targetShieldUntilMs: 0, targetCooldownUntilMs: 0,
    nowMs: 1_000_000
  };
  assert.equal(estimateStealOutcome({ ...base, targetLuxuryCount: 4 }).baseSuccessChance, 0.28);
  assert.equal(estimateStealOutcome({ ...base, targetLuxuryCount: 20 }).baseSuccessChance, 0.14);
});

test("steal model blocks shield/cooldown targets and requires a priced revenge ticket", () => {
  const args = {
    ownNetWorth: 2_000_000,
    ownBalance: 100_000,
    targetNetWorth: 1_000_000,
    targetCashVisible: 200_000,
    ownLuxuryCount: 0, targetLuxuryCount: 0, targetHasRoyalVault: false,
    attackerHasScoutedTarget: false, targetClanDefensePct: 0,
    stealLosses: 0, targetShieldUntilMs: 0, targetCooldownUntilMs: 0,
    nowMs: 1_000_000
  };
  assert.equal(estimateStealOutcome({ ...args, targetShieldUntilMs: 1_000_001 }).eligible, false);
  assert.equal(estimateStealOutcome({ ...args, targetCooldownUntilMs: 1_000_001 }).eligible, false);
  assert.equal(estimateStealOutcome({ ...args, revenge: true, revengeTickets: 1 }), null);
  const revenge = estimateStealOutcome({
    ...args, revenge: true, revengeTickets: 1, revengeTicketShadowCost: 5_000
  });
  assert.ok(revenge);
  assert.equal(revenge.revengeTicketShadowCost, 5_000);
  assert.equal(revenge.successChance, 0.63);
  assert.ok(Math.abs(revenge.expectedNetCash - 5_814.685) < 1e-9);
  assert.equal(revenge.cooldownMs, 600_000);
});

test("cash gift clamps at 500m, costs cash, and grants a 20-minute shield", () => {
  const gift = args => evaluateCashGift({
    shieldUntilMs: 0, targetCooldownUntilMs: 0, nowMs: 1_000_000, ...args
  });
  const result = gift({ amount: 10_000, balance: 50_000 });
  assert.deepEqual({
    directCashDelta: result.directCashDelta,
    directIncome: result.directIncome,
    shieldDurationMs: result.shieldDurationMs,
    cooldownMs: result.cooldownMs,
    eligible: result.eligible
  }, {
    directCashDelta: -10_000,
    directIncome: 0,
    shieldDurationMs: 1_200_000,
    cooldownMs: 600_000,
    eligible: true
  });
  assert.equal(gift({ amount: 999, balance: 50_000 }).eligible, false);
  assert.equal(gift({ amount: 10_000, balance: 9_999 }).eligible, false);
  const capped = gift({ amount: 900_000_000, balance: 900_000_000 });
  assert.equal(capped.amount, 500_000_000);
  assert.equal(capped.wasClampedToMaximum, true);
  assert.equal(gift({
    amount: 1_000, balance: 1_000, targetCooldownUntilMs: 1_000_001
  }).eligible, false);
});

test("incoming gifts and blocked-steal compensation count once; theft loss is capped at 5% of balance", () => {
  const result = summarizeIncomingSocialCash([
    { interactionId: "g1", type: "gift", amount: 12_000 },
    { interactionId: "s1", type: "steal", success: false, amount: 4_000 },
    { interactionId: "s2", type: "steal", success: true, amount: 3_000 },
    { interactionId: "g0", type: "gift", amount: 90_000 }
  ], ["g0"], { currentBalance: 50_000, hasRoyalVault: false, currentShieldUntilMs: 0, nowMs: 1_000_000 });
  assert.deepEqual({
    giftsReceived: result.giftsReceived,
    blockedStealCompensation: result.blockedStealCompensation,
    successfulStealLosses: result.successfulStealLosses,
    grossIncomingCash: result.grossIncomingCash,
    netCashDelta: result.netCashDelta,
    totalEarnedIncrease: result.totalEarnedIncrease,
    endingBalance: result.endingBalance,
    newlyProcessedInteractions: result.newlyProcessedInteractions,
    processedIdWindow: result.processedIdWindow,
    newProcessedIds: result.newProcessedIds
  }, {
    giftsReceived: 1,
    blockedStealCompensation: 4_000,
    successfulStealLosses: 2_500,
    grossIncomingCash: 16_000,
    netCashDelta: 13_500,
    totalEarnedIncrease: 16_000,
    endingBalance: 63_500,
    newlyProcessedInteractions: 3,
    processedIdWindow: 60,
    newProcessedIds: ["g1", "s1", "s2"]
  });
});

test("Royal Vault cuts received theft losses to 25 percent and extends protection to 45 minutes", () => {
  const result = summarizeIncomingSocialCash([
    { interactionId: "s1", type: "steal", success: true, amount: 20_000 }
  ], [], { currentBalance: 100_000, hasRoyalVault: true, currentShieldUntilMs: 0, nowMs: 1_000_000 });
  assert.equal(result.successfulStealLosses, 1_250);
  assert.equal(result.shieldDurationMs, 2_700_000);
  assert.equal(result.shieldUntilMs, 3_700_000);
});

test("incoming successful theft fails closed without a trusted current balance", () => {
  assert.equal(summarizeIncomingSocialCash([
    { interactionId: "s1", type: "steal", success: true, amount: 1_000 }
  ], [], { hasRoyalVault: false, currentShieldUntilMs: 0, nowMs: 1_000_000 }), null);
});

test("robbery DDA loss adjustment follows the game's exact 0/1/2/3/4+ loss tiers", () => {
  const base = {
    ownNetWorth: 1_000_000, ownBalance: 50_000,
    targetNetWorth: 500_000, targetCashVisible: 100_000,
    ownLuxuryCount: 0, targetLuxuryCount: 0, targetHasRoyalVault: false,
    attackerHasScoutedTarget: false, targetClanDefensePct: 0,
    targetShieldUntilMs: 0, targetCooldownUntilMs: 0,
    nowMs: 1_000_000
  };
  const chances = [0, 1, 2, 3, 4].map(stealLosses =>
    estimateStealOutcome({ ...base, stealLosses }).successChance
  );
  assert.deepEqual(chances, [0.38, 0.43, 0.54, 0.64, 0.7]);
});


test("social estimates reject missing target defenses, shields and cooldowns instead of assuming zero", () => {
  const base = {
    ownNetWorth: 1_000_000, ownBalance: 50_000,
    targetNetWorth: 500_000, targetCashVisible: 100_000,
    ownLuxuryCount: 0, targetLuxuryCount: 0, targetHasRoyalVault: false,
    attackerHasScoutedTarget: false, targetClanDefensePct: 0, stealLosses: 0,
    targetShieldUntilMs: 0, targetCooldownUntilMs: 0, nowMs: 1_000_000
  };
  assert.ok(estimateStealOutcome(base));
  const { targetLuxuryCount, ...missingDefense } = base;
  assert.equal(estimateStealOutcome(missingDefense), null);
  assert.equal(evaluateCashGift({ amount: 1_000, balance: 2_000 }), null);
});

test("incoming social cash rejects unknown, duplicate or malformed interaction records", () => {
  const options = { currentBalance: 10_000, hasRoyalVault: false,
    currentShieldUntilMs: 0, nowMs: 1_000_000 };
  assert.equal(summarizeIncomingSocialCash([
    { interactionId: "x", type: "trade", amount: 5_000 }
  ], [], options), null);
  assert.equal(summarizeIncomingSocialCash([
    { interactionId: "x", type: "gift", amount: 5_000 },
    { interactionId: "x", type: "gift", amount: 5_000 }
  ], [], options), null);
  assert.equal(summarizeIncomingSocialCash([
    { interactionId: "x", type: "steal", amount: 5_000 }
  ], [], options), null);
  assert.equal(summarizeIncomingSocialCash([], []), null);
});


test("zero-fine failed robbery is processed without inventing incoming cash", () => {
  const result = summarizeIncomingSocialCash([
    { interactionId: "zero-fine", type: "steal", success: false, amount: 0 }
  ], [], { currentBalance: 10_000, hasRoyalVault: false,
    currentShieldUntilMs: 0, nowMs: 1_000_000 });
  assert.ok(result);
  assert.equal(result.blockedStealCompensation, 0);
  assert.equal(result.netCashDelta, 0);
  assert.equal(result.newlyProcessedInteractions, 1);
});


test("incoming social preview is pending-only and excludes already processed inbox events", () => {
  const preview = buildIncomingSocialCashPreview({
    inboxCache: { fetchedAt: 1_000_000, events: [
      { interactionId: "new-gift", type: "gift", amount: 5_000 },
      { interactionId: "old-gift", type: "gift", amount: 9_000 }
    ] },
    socialState: { processedInteractionIds: ["old-gift"], shieldUntil: 0 },
    currentBalance: 20_000,
    hasRoyalVault: false,
    nowMs: 1_000_000
  });
  assert.equal(preview.valid, true);
  assert.equal(preview.pendingInteractionCount, 1);
  assert.equal(preview.pendingCashDelta, 5_000);
  assert.equal(preview.realizedIncome, false);
  assert.equal(preview.growthCandidateEligible, false);
  assert.equal(preview.executionEnabled, false);
});

test("incoming social preview rejects stale or unverified account inbox state", () => {
  const base = {
    inboxCache: { fetchedAt: 1_000, events: [] },
    socialState: { processedInteractionIds: [], shieldUntil: 0 },
    currentBalance: 10_000, hasRoyalVault: false, nowMs: 1_100_001
  };
  assert.equal(buildIncomingSocialCashPreview(base).reason, "social_inbox_cache_stale");
  assert.equal(buildIncomingSocialCashPreview({
    ...base, inboxCache: { fetchedAt: 1_100_001, events: [] },
    socialState: { shieldUntil: 0 }
  }).reason, "social_account_state_unverified");
});
