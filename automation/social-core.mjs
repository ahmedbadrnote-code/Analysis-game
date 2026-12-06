/**
 * Source-aligned social economy models.
 * Advisory calculations only; these helpers never perform player interactions.
 */

const finite = value => value !== null && value !== undefined && value !== "" &&
  Number.isFinite(Number(value)) ? Number(value) : null;
const nonNegative = value => {
  const n = finite(value);
  return n !== null && n >= 0 ? n : null;
};

const MAX_GIFT_AMOUNT = 500_000_000;
const STEAL_COOLDOWN_MS = 600_000;
const GIFT_COOLDOWN_MS = 600_000;
const STEAL_SHIELD_MS = 1_800_000;
const GIFT_SHIELD_MS = 1_200_000;

export function estimateStealOutcome({
  ownNetWorth,
  ownBalance,
  targetNetWorth,
  targetCashVisible,
  ownLuxuryCount,
  targetLuxuryCount,
  targetHasRoyalVault,
  attackerHasScoutedTarget,
  // Backward-compatible alias; the +6% bonus belongs to the attacker who scouted.
  targetHasActiveScout = false,
  targetClanDefensePct,
  stealLosses,
  targetShieldUntilMs,
  targetCooldownUntilMs,
  nowMs = Date.now(),
  revenge = false,
  revengeTickets = 0,
  revengeTicketShadowCost = null
} = {}) {
  const ownWorth = nonNegative(ownNetWorth);
  const balance = nonNegative(ownBalance);
  const targetWorth = nonNegative(targetNetWorth);
  const targetCash = nonNegative(targetCashVisible);
  const ownLux = nonNegative(ownLuxuryCount);
  const targetLux = nonNegative(targetLuxuryCount);
  const clanDefense = nonNegative(targetClanDefensePct);
  const losses = nonNegative(stealLosses);
  const now = finite(nowMs);
  const shield = nonNegative(targetShieldUntilMs);
  const cooldown = nonNegative(targetCooldownUntilMs);
  const tickets = nonNegative(revengeTickets);
  const ticketCost = nonNegative(revengeTicketShadowCost);
  if ([ownWorth, balance, targetWorth, targetCash, ownLux, targetLux, clanDefense,
    losses, now, shield, cooldown, tickets].some(v => v === null) ||
    typeof targetHasRoyalVault !== "boolean" ||
    typeof attackerHasScoutedTarget !== "boolean" ||
    typeof targetHasActiveScout !== "boolean" ||
    typeof revenge !== "boolean" ||
    (revenge && (tickets < 1 || ticketCost === null))) return null;

  const ownDefenseLuxury = Math.min(0.14, ownLux * 0.015);
  const targetDefenseLuxury = Math.min(0.24, targetLux * 0.025);
  const scoutBonus = attackerHasScoutedTarget || targetHasActiveScout ? 0.06 : 0;
  const targetRoyalVaultReduction = targetHasRoyalVault ? 0.16 : 0;
  const defense = Math.min(0.14, clanDefense);
  const rawChance = 0.38 + ownDefenseLuxury + scoutBonus -
    targetDefenseLuxury - targetRoyalVaultReduction - defense;
  const baseChance = Math.max(0.12, Math.min(0.62, Math.round(rawChance * 100) / 100));
  const dda = losses <= 0 ? 0 : losses === 1 ? 0.05 : losses === 2 ? 0.16 : losses === 3 ? 0.26 : 0.32;
  const chance = Math.min(0.88, (revenge ? baseChance + 0.25 : baseChance) + dda);

  const targetCashBase = Math.max(10_000, targetCash || Math.round(targetWorth * 0.22));
  const ownWorthCap = Math.max(50_000, ownWorth * 0.18);
  // The current game expression min(120m, max(500m, netWorth*12%)) resolves to 120m.
  const ownLootCap = 120_000_000;
  const lootCeiling = Math.min(ownLootCap,
    Math.floor(Math.min(targetCashBase * 0.15, ownWorthCap)));
  const minLoot = Math.min(Math.max(2_000, Math.floor(lootCeiling * 0.35)), lootCeiling);
  const maxLoot = Math.max(2_000, lootCeiling);
  const failFine = Math.min(
    Math.floor(balance * 0.1),
    Math.max(2_500, Math.floor(minLoot * 0.5))
  );
  const expectedLootOnWin = minLoot + Math.max(0, maxLoot - minLoot - 1) / 2;
  const expectedGrossLoot = chance * expectedLootOnWin;
  const expectedFailureFine = (1 - chance) * failFine;
  const expectedNetCash = expectedGrossLoot - expectedFailureFine -
    (revenge ? ticketCost : 0);
  const blockedByShield = !revenge && shield > now;
  const blockedByCooldown = !revenge && cooldown > now;
  return {
    successChance: chance,
    baseSuccessChance: baseChance,
    minLoot,
    maxLoot,
    ownLootCap,
    expectedLootOnWin,
    failFine,
    expectedGrossLoot,
    expectedFailureFine,
    revengeTicketShadowCost: revenge ? ticketCost : 0,
    expectedNetCash,
    blockedByShield,
    blockedByCooldown,
    cooldownMs: STEAL_COOLDOWN_MS,
    targetShieldAfterSuccessfulStealMs: STEAL_SHIELD_MS,
    eligible: !blockedByShield && !blockedByCooldown && expectedNetCash > 0,
    requiresInternet: true,
    requiresAuthenticatedAccount: true,
    automationEligible: false
  };
}

export function evaluateCashGift({
  amount,
  balance,
  shieldUntilMs,
  targetCooldownUntilMs,
  nowMs = Date.now()
} = {}) {
  const requested = nonNegative(amount);
  const cash = nonNegative(balance);
  const shield = nonNegative(shieldUntilMs);
  const cooldown = nonNegative(targetCooldownUntilMs);
  const now = finite(nowMs);
  if (requested === null || cash === null || shield === null ||
      cooldown === null || now === null) return null;
  const gift = Math.min(MAX_GIFT_AMOUNT, Math.floor(requested));
  const validMinimum = gift >= 1_000;
  const affordable = gift <= cash;
  const blockedByCooldown = cooldown > now;
  return {
    amount: gift,
    requestedAmount: requested,
    wasClampedToMaximum: requested > MAX_GIFT_AMOUNT,
    minimumAmount: 1_000,
    maximumAmount: MAX_GIFT_AMOUNT,
    cooldownMs: GIFT_COOLDOWN_MS,
    shieldDurationMs: GIFT_SHIELD_MS,
    shieldAlreadyActive: shield > now,
    blockedByCooldown,
    affordable,
    validMinimum,
    directCashDelta: -gift,
    directIncome: 0,
    eligible: validMinimum && affordable && !blockedByCooldown,
    requiresInternet: true,
    requiresAuthenticatedAccount: true,
    automationEligible: false
  };
}

export function summarizeIncomingSocialCash(
  interactions,
  processedIds,
  {
    currentBalance = null,
    hasRoyalVault,
    currentShieldUntilMs,
    nowMs = Date.now()
  } = {}
) {
  if (!Array.isArray(interactions) || !Array.isArray(processedIds) ||
      typeof hasRoyalVault !== "boolean") return null;
  const balance = nonNegative(currentBalance);
  const currentShield = nonNegative(currentShieldUntilMs);
  const now = finite(nowMs);
  if (currentShield === null || now === null ||
      processedIds.some(id => typeof id !== "string" || id.length === 0)) return null;

  const seenIds = new Set();
  for (const item of interactions) {
    if (!item || typeof item !== "object" || Array.isArray(item) ||
        typeof item.interactionId !== "string" || item.interactionId.length === 0 ||
        seenIds.has(item.interactionId) ||
        (item.type !== "gift" && item.type !== "steal") ||
        nonNegative(item.amount) === null ||
        (item.type === "gift" && nonNegative(item.amount) <= 0) ||
        (item.type === "steal" && typeof item.success !== "boolean") ||
        (item.type === "steal" && item.success === true && nonNegative(item.amount) <= 0)) return null;
    seenIds.add(item.interactionId);
  }
  const processed = new Set(processedIds);
  const fresh = interactions.filter(item => !processed.has(item.interactionId));
  if (fresh.some(item => item.type === "steal" && item.success === true) && balance === null) return null;

  let gifts = 0;
  let blockedStealCompensation = 0;
  let successfulStealLosses = 0;
  let giftsReceived = 0;
  let newlyProcessed = 0;
  let cash = balance;
  let successfulSteal = false;
  const newProcessedIds = [];

  // The game processes the newly received interaction batch in reverse order.
  for (const item of [...fresh].reverse()) {
    const amount = nonNegative(item.amount);
    if (amount === null) return null;
    newlyProcessed++;
    newProcessedIds.push(item.interactionId);

    if (item.type === "gift" && amount > 0) {
      gifts += amount;
      giftsReceived++;
      if (cash !== null) cash += amount;
    } else if (item.type === "steal" && item.success === true && amount > 0) {
      const cappedLoss = Math.min(amount, Math.floor(cash * 0.05));
      const actualLoss = hasRoyalVault ? Math.floor(cappedLoss * 0.25) : cappedLoss;
      successfulStealLosses += actualLoss;
      successfulSteal = true;
      cash = Math.max(0, cash - actualLoss);
    } else if (item.type === "steal" && item.success === false && amount > 0) {
      blockedStealCompensation += amount;
      if (cash !== null) cash += amount;
    }
  }

  const grossIncomingCash = gifts + blockedStealCompensation;
  const shieldDurationMs = successfulSteal
    ? hasRoyalVault ? Math.round(STEAL_SHIELD_MS * 1.5) : STEAL_SHIELD_MS
    : 0;
  const shieldUntilMs = successfulSteal
    ? Math.max(currentShield, now + shieldDurationMs)
    : currentShield;

  return {
    giftsReceived,
    blockedStealCompensation,
    successfulStealLosses,
    grossIncomingCash,
    netCashDelta: grossIncomingCash - successfulStealLosses,
    totalEarnedIncrease: grossIncomingCash,
    endingBalance: cash,
    shieldDurationMs,
    shieldUntilMs,
    newlyProcessedInteractions: newlyProcessed,
    newProcessedIds: fresh.map(item => item.interactionId).slice(-60),
    processedIdWindow: 60
  };
}
