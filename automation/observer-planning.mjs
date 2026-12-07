/**
 * Read-only adapters that connect verified observer snapshots to planning engines.
 * No adapter in this module executes game actions or changes game state.
 */
import {
  rankCompanyFoundingSectors,
  calculateCompanyHiringMarginalValue,
  calculateCompanyDivisionUpgradeMarginalValue,
  calculateCompanyMaintenanceMarginalValue,
  calculateCompanyEnhancementMarginalValue
} from "./company-core.mjs";
import { planInitialCompanyFounding, planCompanyReplacement } from "./company-transition-core.mjs";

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
 * VIP status comes from the current runtime. Capacity must be a separately verified
 * live snapshot field; reserve remains an explicit strategy setting. Unknown values block.
 */
export function buildCompanyFoundingPlanFromSnapshot(snapshot, {
  reserve,
  plannedCompanyCount,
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
  if (snapshot.externalIncomeRuntime?.valid !== true ||
      !Array.isArray(snapshot.externalIncomeRuntime.vipItems)) {
    return { valid: false, reason: "tycoon_vip_runtime_unverified", executionEnabled: false };
  }
  const hasTycoonVip = snapshot.externalIncomeRuntime.vipItems.includes("vip_tycoon_license");
  const capacity = snapshot.companyCapacityState;
  if (capacity?.valid !== true || !Number.isInteger(capacity.maxOwnedCompanies) ||
      capacity.maxOwnedCompanies < 0) {
    return { valid: false, reason: "company_capacity_unverified", executionEnabled: false };
  }
  const timestamp = finiteNonNegative(nowMs ?? snapshot.capturedAt);
  if (timestamp === null) {
    return { valid: false, reason: "snapshot_timestamp_invalid", executionEnabled: false };
  }

  const plan = snapshot.companiesOwnedState.count === 0
    ? planInitialCompanyFounding({
        hasTycoonVip,
        balance,
        reserve: cashReserve,
        ownedCompanyCount: 0,
        maxOwnedCompanies: capacity.maxOwnedCompanies,
        nowMs: timestamp
      })
    : rankCompanyFoundingSectors({
        hasTycoonVip,
        balance,
        reserve: cashReserve,
        ownedCompanyCount: snapshot.companiesOwnedState.count,
        plannedCompanyCount,
        maxOwnedCompanies: capacity.maxOwnedCompanies,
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


/**
 * Compare source-shaped upgrades for every locally owned company from one
 * observer snapshot. Only recurring operating-profit deltas are ranked;
 * one-off contracts and temporary boosts are deliberately excluded.
 */
export function buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, {
  reserve,
  hiringBatchSize = 1,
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
    return { valid: false, reason: "owned_company_records_unverified", executionEnabled: false };
  }
  if (snapshot.companyEnhancementsState?.valid !== true ||
      !snapshot.companyEnhancements || typeof snapshot.companyEnhancements !== "object" ||
      Array.isArray(snapshot.companyEnhancements) ||
      snapshot.companyEnhancementsState.count !== Object.keys(snapshot.companyEnhancements).length) {
    return { valid: false, reason: "company_enhancements_unverified", executionEnabled: false };
  }
  const ownedCount = snapshot.companiesOwnedState.count;
  const enhancementIds = Object.keys(snapshot.companyEnhancements);
  if (enhancementIds.length !== ownedCount) {
    return { valid: false, reason: "owned_company_enhancement_count_mismatch", executionEnabled: false };
  }
  // A genuinely new account with verified empty ownership is a valid baseline:
  // do not require a populated company cache or invent company records.
  if (ownedCount === 0) {
    return {
      valid: true,
      reason: "no_owned_companies_yet",
      snapshotCapturedAt: snapshot.capturedAt ?? null,
      candidateCount: 0,
      affordableCount: 0,
      ranked: [],
      rejected: [],
      rankingBasis: "marginal_net_operating_profit_per_hour_then_payback",
      macroBasis: "current_macro_phase_only",
      persistenceClass: "best_effort_hold",
      executionEnabled: false
    };
  }
  const marketCache = snapshot.companyMarketCache;
  if (!marketCache || marketCache.fresh !== true || marketCache.ownerUidPresent !== true ||
      !Array.isArray(snapshot.ownedCompanies) ||
      snapshot.ownedCompanies.length !== ownedCount) {
    return { valid: false, reason: "fresh_owned_company_cache_unverified", executionEnabled: false };
  }
  if (marketCache.ownerUidMatchesAccount !== true) {
    return { valid: false, reason: "company_cache_account_mismatch", executionEnabled: false };
  }
  const ownedById = new Map(snapshot.ownedCompanies.map(item => [item?.companyId, item]));
  if (ownedById.size !== ownedCount || enhancementIds.some(id => !ownedById.has(id))) {
    return { valid: false, reason: "owned_company_identity_mismatch", executionEnabled: false };
  }
  const balance = finiteNonNegative(snapshot.balance);
  const cashReserve = finiteNonNegative(reserve);
  const timestamp = finiteNonNegative(nowMs ?? snapshot.capturedAt);
  if (balance === null) return { valid: false, reason: "balance_unavailable", executionEnabled: false };
  if (cashReserve === null) return { valid: false, reason: "reserve_required", executionEnabled: false };
  if (cashReserve > balance) return { valid: false, reason: "reserve_exceeds_balance", executionEnabled: false };
  if (snapshot.externalIncomeRuntime?.valid !== true ||
      !Array.isArray(snapshot.externalIncomeRuntime.vipItems)) {
    return { valid: false, reason: "tycoon_vip_runtime_unverified", executionEnabled: false };
  }
  const hasTycoonVip = snapshot.externalIncomeRuntime.vipItems.includes("vip_tycoon_license");
  if (timestamp === null) return { valid: false, reason: "snapshot_timestamp_invalid", executionEnabled: false };
  const batchSize = finiteNonNegative(hiringBatchSize);
  if (batchSize === null || !Number.isInteger(batchSize) || batchSize < 1 || batchSize > 1000) {
    return { valid: false, reason: "hiring_batch_size_invalid", executionEnabled: false };
  }

  const candidates = [];
  const rejected = [];
  for (const [companyId, enhancements] of Object.entries(snapshot.companyEnhancements)) {
    const company = ownedById.get(companyId);
    if (!company || typeof company !== "object" || Array.isArray(company) ||
        !enhancements || typeof enhancements !== "object" || Array.isArray(enhancements)) {
      rejected.push({ companyId, reason: "company_or_enhancements_missing" });
      continue;
    }
    const shared = {
      company, enhancements, hasTycoonVip, balance, reserve: cashReserve, nowMs: timestamp
    };
    const options = [];
    const hiring = calculateCompanyHiringMarginalValue({
      ...shared, requestedCount: batchSize
    });
    if (hiring) options.push({
      actionType: "hire_employees", actionId: String(batchSize),
      cost: hiring.cost, marginalNetPerSec: hiring.marginalNetPerSec,
      paybackSeconds: hiring.paybackSeconds, affordable: hiring.affordable,
      macroPhase: hiring.macroPhase, macroShiftInSec: hiring.macroShiftInSec
    });
    for (const divisionKey of ["productLv", "marketingLv", "efficiencyLv", "legalLv"]) {
      const value = calculateCompanyDivisionUpgradeMarginalValue({
        ...shared, divisionKey
      });
      if (value) options.push({
        actionType: "upgrade_division", actionId: divisionKey,
        cost: value.cost, marginalNetPerSec: value.marginalNetPerSec,
        paybackSeconds: value.paybackSeconds, affordable: value.affordable,
        macroPhase: value.macroPhase, macroShiftInSec: value.macroShiftInSec
      });
    }
    const currentHqLevel = Number.isInteger(enhancements.hqLevel) ? enhancements.hqLevel : 1;
    if (currentHqLevel < 5) {
      const hq = calculateCompanyEnhancementMarginalValue({
        ...shared, enhancementType: "hq"
      });
      if (hq) options.push({
        actionType: "upgrade_hq", actionId: String(hq.nextLevel),
        cost: hq.cost, marginalNetPerSec: hq.marginalNetPerSec,
        paybackSeconds: hq.paybackSeconds, affordable: hq.affordable,
        macroPhase: hq.macroPhase, macroShiftInSec: hq.macroShiftInSec
      });
    }
    for (const branchId of ["new_cairo", "alexandria", "new_alamein", "new_capital", "dubai", "riyadh"]) {
      const branch = calculateCompanyEnhancementMarginalValue({
        ...shared, enhancementType: "branch", enhancementId: branchId
      });
      if (branch) options.push({
        actionType: "open_branch", actionId: branchId,
        cost: branch.cost, marginalNetPerSec: branch.marginalNetPerSec,
        paybackSeconds: branch.paybackSeconds, affordable: branch.affordable,
        macroPhase: branch.macroPhase, macroShiftInSec: branch.macroShiftInSec
      });
    }
    for (const role of ["cfo", "cto", "cmo"]) {
      const executive = calculateCompanyEnhancementMarginalValue({
        ...shared, enhancementType: "executive", enhancementId: role
      });
      if (executive) options.push({
        actionType: "hire_executive", actionId: role,
        cost: executive.cost, marginalNetPerSec: executive.marginalNetPerSec,
        paybackSeconds: executive.paybackSeconds, affordable: executive.affordable,
        macroPhase: executive.macroPhase, macroShiftInSec: executive.macroShiftInSec
      });
    }
    const maintenance = calculateCompanyMaintenanceMarginalValue(shared);
    if (maintenance?.needsMaintenance) options.push({
      actionType: "maintenance", actionId: "restore_health",
      cost: maintenance.cost, marginalNetPerSec: maintenance.marginalNetPerSec,
      paybackSeconds: maintenance.paybackSeconds, affordable: maintenance.affordable,
      macroPhase: maintenance.macroPhase, macroShiftInSec: maintenance.macroShiftInSec
    });
    for (const option of options) {
      if (!Number.isFinite(option.marginalNetPerSec) || option.marginalNetPerSec <= 0 ||
          !Number.isFinite(option.paybackSeconds) || option.paybackSeconds <= 0) {
        rejected.push({ companyId, actionType: option.actionType, actionId: option.actionId,
          reason: "non_positive_or_unverified_marginal_return" });
        continue;
      }
      candidates.push({
        companyId, name: typeof company.name === "string" ? company.name : "",
        sectorId: company.sectorId, ...option,
        marginalNetPerHour: option.marginalNetPerSec * 3600,
        eligible: option.affordable === true,
        paybackBasis: "current_macro_phase_only",
        executionEnabled: false
      });
    }
    if (!options.length) rejected.push({ companyId, reason: "no_source_supported_upgrade_options" });
  }
  candidates.sort((a, b) =>
    b.marginalNetPerHour - a.marginalNetPerHour ||
    a.paybackSeconds - b.paybackSeconds ||
    a.cost - b.cost ||
    a.companyId.localeCompare(b.companyId)
  );
  return {
    valid: true,
    reason: candidates.length ? "ranked_current_company_upgrades" : "no_positive_upgrade_candidates",
    snapshotCapturedAt: snapshot.capturedAt ?? null,
    candidateCount: candidates.length,
    affordableCount: candidates.filter(item => item.eligible).length,
    ranked: candidates,
    rejected,
    rankingBasis: "marginal_net_operating_profit_per_hour_then_payback",
    macroBasis: "current_macro_phase_only",
    persistenceClass: "best_effort_hold",
    executionEnabled: false
  };
}


/**
 * Rank sale-and-replacement options for currently owned companies.
 * Requires fresh owner-matched company rows and explicit local share holdings;
 * no founder share count or hostile-control state is guessed.
 */
export function buildOwnedCompanyReplacementPlanFromSnapshot(snapshot, {
  reserve,
  nowMs
} = {}) {
  if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) {
    return { valid: false, reason: "snapshot_missing", executionEnabled: false };
  }
  if (!sourceIsTrusted(snapshot.sourceGuard)) {
    return { valid: false, reason: "source_compatibility_unverified", executionEnabled: false };
  }
  if (snapshot.localSaveVerified !== true) {
    return { valid: false, reason: "local_save_not_verified", executionEnabled: false };
  }
  const ownedState = snapshot.companiesOwnedState;
  if (ownedState?.valid !== true || !Number.isInteger(ownedState.count) || ownedState.count < 1) {
    return { valid: false, reason: "owned_company_records_unverified_or_empty", executionEnabled: false };
  }
  const cache = snapshot.companyMarketCache;
  if (!cache || cache.fresh !== true || cache.ownerUidPresent !== true ||
      cache.ownerUidMatchesAccount !== true || !Array.isArray(snapshot.ownedCompanies) ||
      snapshot.ownedCompanies.length !== ownedState.count) {
    return { valid: false, reason: "fresh_owned_company_cache_unverified", executionEnabled: false };
  }
  if (snapshot.companyEnhancementsState?.valid !== true ||
      !snapshot.companyEnhancements || typeof snapshot.companyEnhancements !== "object" ||
      Array.isArray(snapshot.companyEnhancements) ||
      snapshot.companyEnhancementsState.count !== Object.keys(snapshot.companyEnhancements).length) {
    return { valid: false, reason: "company_enhancements_unverified", executionEnabled: false };
  }
  const acquisitionInputs = snapshot.companyAcquisitionLocalInputs;
  const holdings = acquisitionInputs?.playerCompanyHoldings;
  if (!holdings || typeof holdings !== "object" || Array.isArray(holdings)) {
    return { valid: false, reason: "player_company_holdings_unavailable", executionEnabled: false };
  }
  if (snapshot.externalIncomeRuntime?.valid !== true ||
      !Array.isArray(snapshot.externalIncomeRuntime.vipItems)) {
    return { valid: false, reason: "tycoon_vip_runtime_unverified", executionEnabled: false };
  }
  const capacity = snapshot.companyCapacityState;
  if (capacity?.valid !== true || !Number.isInteger(capacity.maxOwnedCompanies) ||
      capacity.maxOwnedCompanies < ownedState.count) {
    return { valid: false, reason: "company_capacity_unverified", executionEnabled: false };
  }
  const balance = finiteNonNegative(snapshot.balance);
  const cashReserve = finiteNonNegative(reserve);
  const timestamp = finiteNonNegative(nowMs ?? snapshot.capturedAt);
  if (balance === null) return { valid: false, reason: "balance_unavailable", executionEnabled: false };
  if (cashReserve === null) return { valid: false, reason: "reserve_required", executionEnabled: false };
  if (cashReserve > balance) return { valid: false, reason: "reserve_exceeds_balance", executionEnabled: false };
  if (timestamp === null) return { valid: false, reason: "snapshot_timestamp_invalid", executionEnabled: false };

  const hasTycoonVip = snapshot.externalIncomeRuntime.vipItems.includes("vip_tycoon_license");
  const targetRanking = rankCompanyFoundingSectors({
    hasTycoonVip,
    balance,
    reserve: cashReserve,
    ownedCompanyCount: ownedState.count - 1,
    founderShares: 0,
    nowMs: timestamp,
    plannedCompanyCount: 1,
    maxOwnedCompanies: capacity.maxOwnedCompanies
  });
  const targetSectorId = targetRanking?.highestYieldSectorId;
  if (!targetSectorId) {
    return { valid: false, reason: "replacement_target_unavailable", executionEnabled: false };
  }
  const availableSlots = capacity.maxOwnedCompanies - ownedState.count;
  const expansionRanking = availableSlots > 0
    ? rankCompanyFoundingSectors({
        hasTycoonVip,
        balance,
        reserve: cashReserve,
        ownedCompanyCount: ownedState.count,
        founderShares: 0,
        nowMs: timestamp,
        plannedCompanyCount: 1,
        maxOwnedCompanies: capacity.maxOwnedCompanies
      })
    : null;
  const expansionAlternative = availableSlots > 0 && expansionRanking
    ? {
        sectorId: expansionRanking.recommendedSectorId,
        cost: expansionRanking.recommendedUnitCost,
        affordable: expansionRanking.readyToBuyNextCompany === true &&
          expansionRanking.affordableCompanyCount > 0,
        nextRequiredBalance: expansionRanking.nextRequiredBalance,
        rankingBasis: expansionRanking.rankingBasis
      }
    : null;

  const candidates = [];
  const rejected = [];
  for (const company of snapshot.ownedCompanies) {
    const id = company?.companyId;
    const enhancements = id ? snapshot.companyEnhancements[id] : null;
    const holding = id ? holdings[id] : null;
    const totalShares = finiteNonNegative(company?.totalShares);
    // The game's dividend calculator treats a missing holdings-map entry as zero shares.
    const founderShares = holding === undefined ? 0 : finiteNonNegative(holding?.shares);
    const hostileShares = finiteNonNegative(company?.hostileShares);
    if (!id || !enhancements || typeof enhancements !== "object" ||
        Array.isArray(enhancements) || totalShares === null || totalShares < 100 ||
        founderShares === null || founderShares > totalShares || hostileShares === null) {
      rejected.push({ companyId: id || null, reason: "required_company_sale_inputs_missing" });
      continue;
    }
    const hostileThreshold = Math.ceil(
      Math.max(100, Math.floor(Math.max(100, totalShares) * 0.4)) * 0.51
    );
    const hostileControl = typeof company.hostileHolderId === "string" &&
      company.hostileHolderId.length > 0 &&
      company.hostileHolderId !== company.founderId &&
      hostileShares >= hostileThreshold;
    const currentDividendPolicy = enhancements.dividendPolicy;
    if (!["growth", "balanced", "generous"].includes(currentDividendPolicy)) {
      rejected.push({ companyId: id, reason: "dividend_policy_unverified" });
      continue;
    }
    const plan = planCompanyReplacement({
      currentCompany: company,
      currentEnhancements: enhancements,
      currentFounderShares: Math.floor(founderShares),
      currentDividendPolicy,
      currentHostileControl: hostileControl,
      targetSectorId,
      hasTycoonVip,
      balance,
      reserve: cashReserve,
      ownedCompanyCount: ownedState.count,
      maxOwnedCompanies: capacity.maxOwnedCompanies,
      nowMs: timestamp
    });
    if (!plan) {
      rejected.push({ companyId: id, reason: "company_replacement_model_rejected" });
      continue;
    }
    candidates.push({
      ...plan,
      companyName: company.name || null,
      companyTicker: company.ticker || null,
      currentDividendPolicy,
      currentHostileControl: hostileControl,
      founderShares: Math.floor(founderShares)
    });
  }
  candidates.sort((a, b) =>
    Number(b.eligibleForRecommendation) - Number(a.eligibleForRecommendation) ||
    b.incrementalFounderCashflowPerSec - a.incrementalFounderCashflowPerSec ||
    a.transitionPaybackSeconds - b.transitionPaybackSeconds
  );
  const bestReplacement = candidates.find(item => item.eligibleForRecommendation) || null;
  const expansionPreferred = expansionAlternative?.affordable === true;
  const recommended = expansionPreferred ? null : bestReplacement;
  const nextAction = expansionPreferred
    ? "found_highest_yield_sector_in_free_slot"
    : recommended
      ? "sell_and_replace_to_unlock_higher_yield_company"
      : "wait_for_funding_or_reassess";
  return {
    valid: true,
    reason: null,
    snapshotCapturedAt: snapshot.capturedAt ?? null,
    targetSectorId,
    targetRankingBasis: targetRanking.rankingBasis,
    availableSlots,
    expansionAlternative,
    expansionPreferred,
    candidateCount: candidates.length,
    recommended,
    bestReplacement,
    ranked: candidates,
    rejected,
    nextAction,
    saleEstimateBasis: "client_preview_only",
    serverSaleValueVerified: false,
    executionEnabled: false,
    executionBlockers: [
      "server_sale_receipt_not_verified",
      "server_sale_proceeds_not_exposed_in_client_bundle",
      "post_sale_capacity_release_not_independently_verified"
    ]
  };
}
