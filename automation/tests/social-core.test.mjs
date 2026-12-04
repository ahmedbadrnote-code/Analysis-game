import test from "node:test";
import assert from "node:assert/strict";
import {
  estimateStealOutcome,
  evaluateCashGift,
  summarizeIncomingSocialCash
} from "../social-core.mjs";

test("steal expected value reproduces source loot bounds and defense modifiers", () => {
  const result = estimateStealOutcome({
    ownNetWorth: 1_000_000,
    ownBalance: 50_000,
    targetNetWorth: 500_000,
    targetCashVisible: 100_000,
    ownLuxuryCount: 2,
    targetLuxuryCount: 4,
    targetHasRoyalVault: true,
    targetHasActiveScout: true,
    targetClanDefensePct: 0.1,
    stealLosses: 1,
    nowMs: 1_000_000
  });
  assert.ok(result);
  assert.equal(result.successChance, 0.2);
  assert.equal(result.minLoot, 5_250);
  assert.equal(result.maxLoot, 15_000);
  assert.equal(result.failFine, 2_625);
  assert.equal(result.expectedGrossLoot, 2_024.9);
  assert.equal(result.expectedFailureFine, 2_100);
  assert.ok(Math.abs(result.expectedNetCash - (-75.1)) < 1e-9);
  assert.equal(result.requiresInternet, true);
  assert.equal(result.automationEligible, false);
});

test("steal model blocks shield/cooldown targets and requires a priced revenge ticket", () => {
  const args = {
    ownNetWorth: 2_000_000,
    ownBalance: 100_000,
    targetNetWorth: 1_000_000,
    targetCashVisible: 200_000,
    stealLosses: 0,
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

test("cash gift is a cash outflow with a 20-minute protection effect, not direct income", () => {
  const result = evaluateCashGift({
    amount: 10_000, balance: 50_000, shieldUntilMs: 0, nowMs: 1_000_000
  });
  assert.deepEqual({
    directCashDelta: result.directCashDelta,
    directIncome: result.directIncome,
    shieldDurationMs: result.shieldDurationMs,
    eligible: result.eligible
  }, {
    directCashDelta: -10_000,
    directIncome: 0,
    shieldDurationMs: 1_200_000,
    eligible: true
  });
  assert.equal(evaluateCashGift({ amount: 999, balance: 50_000 }).eligible, false);
  assert.equal(evaluateCashGift({ amount: 10_000, balance: 9_999 }).eligible, false);
});

test("incoming gifts and blocked-robbery compensation count once; successful robbery is a loss", () => {
  const result = summarizeIncomingSocialCash([
    { interactionId: "g1", type: "gift", amount: 12_000 },
    { interactionId: "s1", type: "steal", success: false, amount: 4_000 },
    { interactionId: "s2", type: "steal", success: true, amount: 3_000 },
    { interactionId: "g0", type: "gift", amount: 90_000 }
  ], ["g0"]);
  assert.deepEqual(result, {
    giftsReceived: 12_000,
    blockedStealCompensation: 4_000,
    successfulStealLosses: 3_000,
    grossIncomingCash: 16_000,
    netCashDelta: 13_000,
    newlyProcessedInteractions: 3,
    processedIdWindow: 60
  });
});


test("robbery DDA loss adjustment follows the game's exact 0/1/2/3/4+ loss tiers", () => {
  const base = {
    ownNetWorth: 1_000_000, ownBalance: 50_000,
    targetNetWorth: 500_000, targetCashVisible: 100_000,
    nowMs: 1_000_000
  };
  const chances = [0, 1, 2, 3, 4].map(stealLosses =>
    estimateStealOutcome({ ...base, stealLosses }).successChance
  );
  assert.deepEqual(chances, [0.38, 0.43, 0.54, 0.64, 0.7]);
});
