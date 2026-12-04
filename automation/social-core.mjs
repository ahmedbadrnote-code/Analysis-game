/**
 * Source-aligned social economy models.
 * These are advisory calculations only; they never perform player interactions.
 */

const finite = value => value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value)) ? Number(value) : null;
const nonNegative = value => {
  const n = finite(value);
  return n !== null && n >= 0 ? n : null;
};

export function estimateStealOutcome({
  ownNetWorth,
  ownBalance,
  targetNetWorth,
  targetCashVisible,
  ownLuxuryCount = 0,
  targetLuxuryCount = 0,
  targetHasRoyalVault = false,
  targetClanDefensePct = 0,
  targetHasActiveScout = false,
  stealLosses = 0,
  targetShieldUntilMs = 0,
  targetCooldownUntilMs = 0,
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
  if ([ownWorth,balance,targetWorth,targetCash,ownLux,targetLux,clanDefense,losses,now,shield,cooldown,tickets].some(v=>v===null) ||
      typeof targetHasRoyalVault !== "boolean" || typeof targetHasActiveScout !== "boolean" ||
      typeof revenge !== "boolean" || (revenge && (tickets < 1 || ticketCost === null))) return null;
  const ownDefenseLuxury = Math.min(0.14, ownLux * 0.015);
  const targetDefenseLuxury = Math.min(0.14, targetLux * 0.015);
  const scoutBonus = targetHasActiveScout ? 0.06 : 0;
  const targetRoyalVaultReduction = targetHasRoyalVault ? 0.16 : 0;
  const defense = Math.min(0.14, clanDefense);
  const rawChance = 0.38 + ownDefenseLuxury + scoutBonus -
    targetDefenseLuxury - targetRoyalVaultReduction - defense;
  const baseChance = Math.max(0.12, Math.min(0.62, Math.round(rawChance * 100) / 100));
  const dda = losses <= 0 ? 0 : losses === 1 ? 0.05 : losses === 2 ? 0.16 : losses === 3 ? 0.26 : 0.32;
  const chance = Math.min(0.88, (revenge ? baseChance + 0.25 : baseChance) + dda);
  const maxVisibleLootBase = Math.max(10_000, targetCash || Math.round(targetWorth * 0.22));
  const ownWorthCap = Math.max(50_000, ownWorth * 0.18);
  const ownLootCap = Math.max(500_000_000, ownWorth * 0.15);
  const lootCeiling = Math.min(ownLootCap, Math.floor(Math.min(maxVisibleLootBase * 0.15, ownWorthCap)));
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
    minLoot,
    maxLoot,
    expectedLootOnWin,
    failFine,
    expectedGrossLoot,
    expectedFailureFine,
    revengeTicketShadowCost: revenge ? ticketCost : 0,
    expectedNetCash,
    blockedByShield,
    blockedByCooldown,
    cooldownMs: 600_000,
    eligible: !blockedByShield && !blockedByCooldown && expectedNetCash > 0,
    requiresInternet: true,
    requiresAuthenticatedAccount: true,
    automationEligible: false
  };
}

export function evaluateCashGift({
  amount,
  balance,
  shieldUntilMs = 0,
  nowMs = Date.now()
} = {}) {
  const gift = nonNegative(amount);
  const cash = nonNegative(balance);
  const shield = nonNegative(shieldUntilMs);
  const now = finite(nowMs);
  if (gift === null || cash === null || shield === null || now === null) return null;
  const validMinimum = gift >= 1_000;
  const affordable = gift <= cash;
  return {
    amount: gift,
    minimumAmount: 1_000,
    shieldDurationMs: 1_200_000,
    shieldAlreadyActive: shield > now,
    affordable,
    validMinimum,
    directCashDelta: -gift,
    directIncome: 0,
    eligible: validMinimum && affordable,
    requiresInternet: true,
    requiresAuthenticatedAccount: true,
    automationEligible: false
  };
}

export function summarizeIncomingSocialCash(interactions = [], processedIds = []) {
  if (!Array.isArray(interactions) || !Array.isArray(processedIds)) return null;
  const processed = new Set(processedIds.filter(id => typeof id === "string"));
  let gifts = 0;
  let blockedStealCompensation = 0;
  let successfulStealLosses = 0;
  let newlyProcessed = 0;
  for (const item of interactions) {
    if (!item || typeof item.interactionId !== "string" || processed.has(item.interactionId)) continue;
    const amount = nonNegative(item.amount);
    if (amount === null) return null;
    newlyProcessed++;
    if (item.type === "gift" && amount > 0) gifts += amount;
    else if (item.type === "steal" && item.success === false && amount > 0) blockedStealCompensation += amount;
    else if (item.type === "steal" && item.success === true && amount > 0) successfulStealLosses += amount;
  }
  return {
    giftsReceived: gifts,
    blockedStealCompensation,
    successfulStealLosses,
    grossIncomingCash: gifts + blockedStealCompensation,
    netCashDelta: gifts + blockedStealCompensation - successfulStealLosses,
    newlyProcessedInteractions: newlyProcessed,
    processedIdWindow: 60
  };
}
