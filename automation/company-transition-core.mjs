import {
  COMPANY_SECTORS,
  calculateCompanyFoundingValue,
  calculateCompanyOperatingSnapshot,
  calculateCompanyFounderDividendPolicy
} from "./company-core.mjs";

function finiteNonNegative(value) {
  if (value === null || value === undefined || typeof value === "boolean" ||
      (typeof value === "string" && value.trim() === "")) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

function validCount(value) {
  const number = finiteNonNegative(value);
  return number !== null && Number.isInteger(number) ? number : null;
}

/**
 * Mirrors the Dec 7 client-side sale preview only.
 * The game server's sell_player_company implementation is not present in the
 * exported client bundle, so this value must never be treated as a confirmed
 * receipt or used to authorize an unattended sale.
 */
export function estimateCompanySaleProceeds(company) {
  if (!company || typeof company !== "object" || Array.isArray(company)) return null;
  const sector = COMPANY_SECTORS.find(item => item.id === company.sectorId);
  if (!sector || typeof company.isBankrupt !== "boolean") return null;

  if (company.isBankrupt) {
    return {
      companyId: typeof company.companyId === "string" ? company.companyId : null,
      sectorId: sector.id,
      estimatedProceeds: Math.max(50_000, Math.round(sector.foundingCost * 0.35)),
      formula: "max(50000, round(foundingCost * 0.35))",
      basis: "client_preview_only",
      serverConfirmed: false
    };
  }

  const totalShares = finiteNonNegative(company.totalShares);
  const sharePrice = finiteNonNegative(company.sharePrice);
  const treasury = finiteNonNegative(company.treasury);
  if (totalShares === null || totalShares < 100 ||
      sharePrice === null || treasury === null) return null;

  const saleShares = Math.max(100, Math.floor(totalShares * 0.6));
  const shareComponent = Math.round(saleShares * sharePrice * 0.72);
  const treasuryComponent = Math.round(Math.min(10_000_000_000, treasury) * 0.75);
  const foundingFloor = Math.round(sector.foundingCost * 0.65);
  const estimatedProceeds = Math.max(
    foundingFloor,
    Math.min(500_000_000_000, shareComponent + treasuryComponent)
  );

  return {
    companyId: typeof company.companyId === "string" ? company.companyId : null,
    sectorId: sector.id,
    saleShares,
    shareComponent,
    treasuryComponent,
    foundingFloor,
    estimatedProceeds,
    formula: "max(round(foundingCost * 0.65), min(500000000000, shareComponent + treasuryComponent))",
    basis: "client_preview_only",
    serverConfirmed: false
  };
}

/**
 * Initial portfolio policy: start with the cheapest sector, not the highest
 * yield sector. Found one at a time; never spend below the configured reserve.
 * This is advisory only and requires the live capacity/VIP inputs.
 */
export function planInitialCompanyFounding({
  hasTycoonVip,
  balance,
  reserve,
  ownedCompanyCount,
  maxOwnedCompanies,
  nowMs = Date.now()
} = {}) {
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  const ownedCount = validCount(ownedCompanyCount);
  const capacity = validCount(maxOwnedCompanies);
  const now = finiteNonNegative(nowMs);
  if (typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null ||
      cashReserve > cash || ownedCount !== 0 || capacity === null || capacity < 1 ||
      now === null) return null;

  const rankedByCost = [...COMPANY_SECTORS].sort((a, b) =>
    a.foundingCost - b.foundingCost || a.id.localeCompare(b.id)
  );
  const cheapest = rankedByCost[0];
  const cost = hasTycoonVip ? Math.round(cheapest.foundingCost * 0.65) : cheapest.foundingCost;
  const spendable = cash - cashReserve;
  const affordable = spendable >= cost;
  return {
    recommendedSectorId: cheapest.id,
    recommendedCost: cost,
    spendable,
    affordable,
    readyToFound: affordable,
    waitingForCheapestSector: !affordable,
    nextRequiredBalance: cashReserve + cost,
    ownedCompanyCount: ownedCount,
    maxOwnedCompanies: capacity,
    slotsRemaining: capacity,
    availableSlots: capacity,
    plannedCompanyCount: 1,
    recommendedCompanyCount: 1,
    fullPlanAffordable: affordable,
    affordableCompanyCount: affordable ? 1 : 0,
    waitingForCheapestSector: !affordable,
    readyToBuyNextCompany: affordable,
    purchaseMode: "one_cheapest_company_then_reassess",
    selectionPolicy: "cheapest_initial_sector_then_sell_and_upgrade",
    executionEnabled: false
  };
}

/**
 * Estimates a single sell-and-replace transition. It deliberately requires
 * fresh source-shaped inputs and keeps execution disabled because the server
 * sale receipt and authoritative proceeds are not exposed by the client code.
 */
export function planCompanyReplacement({
  currentCompany,
  currentEnhancements = {},
  currentFounderShares,
  currentDividendPolicy = "balanced",
  currentHostileControl,
  targetSectorId,
  hasTycoonVip,
  balance,
  reserve,
  ownedCompanyCount,
  maxOwnedCompanies,
  nowMs = Date.now()
} = {}) {
  const cash = finiteNonNegative(balance);
  const cashReserve = finiteNonNegative(reserve);
  const ownedCount = validCount(ownedCompanyCount);
  const capacity = validCount(maxOwnedCompanies);
  const founderShares = validCount(currentFounderShares);
  const now = finiteNonNegative(nowMs);
  const target = COMPANY_SECTORS.find(item => item.id === targetSectorId);
  if (!currentCompany || typeof currentCompany !== "object" || !target ||
      typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null ||
      cashReserve > cash || ownedCount === null || ownedCount < 1 ||
      capacity === null || capacity < ownedCount || founderShares === null ||
      typeof currentHostileControl !== "boolean" ||
      founderShares > Number(currentCompany.totalShares) || now === null) return null;

  const sale = estimateCompanySaleProceeds(currentCompany);
  if (!sale) return null;

  const currentOperating = calculateCompanyOperatingSnapshot({
    company: currentCompany,
    enhancements: currentEnhancements,
    nowMs: now
  });
  if (!currentOperating) return null;
  const currentPolicy = calculateCompanyFounderDividendPolicy({
    companyProfitPerSec: currentOperating.netProfitPerSec,
    founderShares,
    totalShares: currentCompany.totalShares,
    currentPolicy: currentDividendPolicy,
    hostileControl: currentCompany.hostileControl === true
  });
  if (!currentPolicy) return null;
  const currentScenario = currentPolicy.scenarios.find(item => item.policy === currentDividendPolicy);
  if (!currentScenario) return null;

  const estimatedPostSaleBalance = cash + sale.estimatedProceeds;
  const replacement = calculateCompanyFoundingValue({
    sectorId: target.id,
    hasTycoonVip,
    balance: estimatedPostSaleBalance,
    reserve: cashReserve,
    ownedCompanyCount: ownedCount - 1,
    founderShares: 6_000,
    nowMs: now,
    maxOwnedCompanies: capacity
  });
  if (!replacement) return null;

  const replacementPolicy = calculateCompanyFounderDividendPolicy({
    companyProfitPerSec: replacement.currentPhaseOperatingProfitPerSec,
    founderShares: 6_000,
    totalShares: 10_000,
    currentPolicy: currentDividendPolicy,
    hostileControl: false
  });
  if (!replacementPolicy) return null;
  const replacementScenario = replacementPolicy.scenarios.find(
    item => item.policy === currentDividendPolicy
  );
  if (!replacementScenario) return null;
  const incrementalFounderCashflowPerSec =
    replacementScenario.totalFounderCashflowPerSec - currentScenario.totalFounderCashflowPerSec;
  const netCashChange = sale.estimatedProceeds - replacement.cost;
  const spendableAfterEstimatedSale = estimatedPostSaleBalance - cashReserve;
  const affordableAfterEstimatedSale = spendableAfterEstimatedSale >= replacement.cost;
  const improvesFounderCashflow = incrementalFounderCashflowPerSec > 0;

  return {
    currentCompanyId: sale.companyId,
    currentSectorId: currentCompany.sectorId,
    targetSectorId: target.id,
    estimatedSaleProceeds: sale.estimatedProceeds,
    saleEstimateBasis: sale.basis,
    saleFormula: sale.formula,
    serverSaleValueVerified: false,
    replacementCost: replacement.cost,
    spendableAfterEstimatedSale,
    affordableAfterEstimatedSale,
    netCashChange,
    currentFounderCashflowPerSec: currentScenario.totalFounderCashflowPerSec,
    replacementFounderCashflowPerSec: replacementScenario.totalFounderCashflowPerSec,
    incrementalFounderCashflowPerSec,
    transitionPaybackSeconds: incrementalFounderCashflowPerSec > 0 && netCashChange < 0
      ? Math.abs(netCashChange) / incrementalFounderCashflowPerSec
      : incrementalFounderCashflowPerSec > 0 ? 0 : null,
    currentMacroPhase: currentOperating.macro.phase,
    targetMacroPhase: replacement.macroPhase,
    eligibleForRecommendation: affordableAfterEstimatedSale && improvesFounderCashflow,
    executionEnabled: false,
    executionBlockers: [
      "server_sale_receipt_not_verified",
      "server_sale_proceeds_not_exposed_in_client_bundle",
      "replacement_founding_requires_separate_server_confirmation"
    ],
    requiresServerConfirmedSaleReceipt: true,
    requiresRecalculationAfterSale: true
  };
}
