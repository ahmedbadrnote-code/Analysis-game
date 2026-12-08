/** Pure validation helpers for observer-collected game state. */
import { evaluateProjectPurchase, calculateStarterBoost, FINANCIAL_POLICIES, calculateTaxProfile, calculateEffectivePassiveIncome, calculatePassiveWealthMultiplier, computeBaseClickPower, computeAutoClickerGrossPerSecond, applyStockDividendDiminishingReturns } from "./economy-core.mjs";
export function isMissionStateForDay(value, expectedDayKey) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if (typeof expectedDayKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(expectedDayKey)) return false;
  return value.dayKey === expectedDayKey;
}

/**
 * Resolve the actual company slot cap from the pinned lazy-panel source formula
 * and the current runtime VIP entitlement. Neither a stale cap nor a caller
 * supplied VIP flag is accepted.
 */
/**
 * Select only the current game's UID-scoped local save. The global and backup
 * keys may contain progress merged from another account and are never fallback
 * sources for account-specific automation.
 */
export function resolveAccountScopedSave(ownerUid, scopedSave) {
  if (typeof ownerUid !== "string" || ownerUid.trim().length === 0) {
    return { valid: false, save: null, reason: "account_owner_marker_missing",
      source: "uid_scoped_local_save_only" };
  }
  if (!scopedSave || typeof scopedSave !== "object" || Array.isArray(scopedSave)) {
    return { valid: false, save: null, reason: "account_scoped_save_unavailable",
      source: "uid_scoped_local_save_only" };
  }
  return { valid: true, save: scopedSave, reason: null,
    source: "uid_scoped_local_save_only", ownerMarkerPresent: true };
}

export function buildCompanyCapacitySnapshot(sourceCapacity, externalIncomeRuntime, capturedAtMs = Date.now()) {
  const now = toFiniteNumber(capturedAtMs);
  if (sourceCapacity?.valid !== true ||
      (sourceCapacity?.trustedByManifest !== true && sourceCapacity?.trustedByDynamicRevalidation !== true) ||
      !Number.isInteger(sourceCapacity.standard) || sourceCapacity.standard < 0 ||
      !Number.isInteger(sourceCapacity.tycoonVip) || sourceCapacity.tycoonVip < sourceCapacity.standard) {
    return { valid: false, maxOwnedCompanies: null,
      reason: "source_company_capacity_formula_unverified", source: "unverified",
      capturedAtMs: now };
  }
  if (externalIncomeRuntime?.valid !== true || !Array.isArray(externalIncomeRuntime.vipItems)) {
    return { valid: false, maxOwnedCompanies: null,
      reason: "live_tycoon_vip_status_unverified", source: "unverified",
      capturedAtMs: now };
  }
  const hasTycoonVip = externalIncomeRuntime.vipItems.includes("vip_tycoon_license");
  return {
    valid: true,
    maxOwnedCompanies: hasTycoonVip ? sourceCapacity.tycoonVip : sourceCapacity.standard,
    standardCapacity: sourceCapacity.standard,
    tycoonVipCapacity: sourceCapacity.tycoonVip,
    hasTycoonVip,
    source: "verified_current_company_panel_formula + live_vip_runtime",
    capturedAtMs: now
  };
}

export function isCompanyCacheFresh(fetchedAt, now = Date.now(), maxAgeMs = 18 * 60 * 1000) {
  const fetched = Number(fetchedAt);
  const current = Number(now);
  const maxAge = Number(maxAgeMs);
  if (![fetched, current, maxAge].every(Number.isFinite) || fetched <= 0 || maxAge < 0) return false;
  const age = current - fetched;
  return age >= 0 && age <= maxAge;
}

export function toFiniteNumber(value) {
  if (value === null || value === undefined || typeof value === "boolean") return null;
  if (typeof value === "string" && value.trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

/**
 * Normalize the company-cache row to the source-backed operating fields.
 * Missing values remain null; callers must not silently treat them as zero.
 */
export function normalizeCompanyRecord(company) {
  if (!company || typeof company !== "object" || Array.isArray(company)) return null;
  return {
    companyId: typeof company.companyId === "string" ? company.companyId : "",
    founderId: typeof company.founderId === "string" ? company.founderId : "",
    name: typeof company.name === "string" ? company.name : "",
    ticker: typeof company.ticker === "string" ? company.ticker : "",
    sectorId: typeof company.sectorId === "string" ? company.sectorId : "",
    employees: toFiniteNumber(company.employees),
    productLv: toFiniteNumber(company.productLv),
    marketingLv: toFiniteNumber(company.marketingLv),
    efficiencyLv: toFiniteNumber(company.efficiencyLv),
    legalLv: toFiniteNumber(company.legalLv),
    healthScore: toFiniteNumber(company.healthScore),
    health: toFiniteNumber(company.healthScore),
    lastMaintainedAtMs: toFiniteNumber(company.lastMaintainedAtMs),
    revenuePerSec: toFiniteNumber(company.revenuePerSec),
    sharePrice: toFiniteNumber(company.sharePrice),
    totalShares: toFiniteNumber(company.totalShares),
    availableShares: toFiniteNumber(company.availableShares),
    treasury: toFiniteNumber(company.treasury),
    dividendRate: toFiniteNumber(company.dividendRate),
    hostileHolderId: typeof company.hostileHolderId === "string" && company.hostileHolderId ? company.hostileHolderId : null,
    hostileShares: toFiniteNumber(company.hostileShares),
    isBankrupt: company.isBankrupt === true,
    featuredUntilMs: toFiniteNumber(company.featuredUntilMs),
    updatedAtMs: toFiniteNumber(company.updatedAtMs)
  };
}

/**
 * A local save is structurally usable only after the game has started and its
 * balance is explicitly present, finite and non-negative. This is not proof
 * of account identity, cloud hydration or server persistence.
 */
/**
 * Preserve the difference between an absent/malformed collection and a
 * genuinely empty collection. Consumers must not interpret unknown as zero.
 */
/**
 * Derive the Meeza cashback tier from totalEarned using the game's verified thresholds.
 * This is one known input to global income; it is not the complete global multiplier.
 */
export function buildCardCashbackSnapshot(save, capturedAtMs = Date.now(), sourceParameters = undefined) {
  const now = toFiniteNumber(capturedAtMs);
  const earned = toFiniteNumber(save?.totalEarned);
  const valid = !!save && typeof save === "object" && !Array.isArray(save) &&
    save.hasStarted === true && now !== null && now >= 0 && earned !== null && earned >= 0;
  if (!valid || (sourceParameters !== undefined && sourceParameters?.valid !== true)) {
    return { valid: false, tier: null, label: null, cashbackRate: null, cashbackFactor: null,
      totalEarned: null, reason: sourceParameters !== undefined && sourceParameters?.valid !== true
        ? "source_cashback_table_unverified" : "invalid_local_cashback_input",
      source: "local_save.totalEarned + verified_meeza_tier_table", capturedAtMs: now, actionMode: "advisory_only" };
  }
  const sourceTiers = sourceParameters === undefined ? null :
    sourceParameters?.valid === true ? sourceParameters.parameters?.cashbackTiers : null;
  if (sourceParameters !== undefined && !Array.isArray(sourceTiers)) {
    return { valid: false, tier: null, label: null, cashbackRate: null, cashbackFactor: null,
      totalEarned: earned, reason: "source_cashback_tiers_unavailable",
      source: "verified_runtime_source_parameters", capturedAtMs: now, actionMode: "advisory_only" };
  }
  const tiers = sourceTiers ? sourceTiers.map(item => ({
    tier: item.level, label: item.englishLabel, threshold: item.threshold, cashbackRate: item.cashbackRate
  })) : [
    { tier: 0, label: "Classic Meeza", threshold: 0, cashbackRate: 0 },
    { tier: 1, label: "Bronze Plus", threshold: 75_000, cashbackRate: 0.01 },
    { tier: 2, label: "Gold", threshold: 600_000, cashbackRate: 0.025 },
    { tier: 3, label: "Platinum", threshold: 8_000_000, cashbackRate: 0.04 },
    { tier: 4, label: "Titanium", threshold: 75_000_000, cashbackRate: 0.06 },
    { tier: 5, label: "World Elite", threshold: 500_000_000, cashbackRate: 0.08 },
    { tier: 6, label: "Royal Diamond", threshold: 3_000_000_000, cashbackRate: 0.105 },
    { tier: 7, label: "Sovereign Emerald", threshold: 15_000_000_000, cashbackRate: 0.13 },
    { tier: 8, label: "Nile Imperial", threshold: 50_000_000_000, cashbackRate: 0.155 },
    { tier: 9, label: "Imperial Black", threshold: 150_000_000_000, cashbackRate: 0.18 }
  ];
  let selected = tiers[0];
  for (const item of tiers) if (earned >= item.threshold) selected = item;
  return { valid: true, ...selected, cashbackFactor: 1 + selected.cashbackRate,
    totalEarned: earned, source: "local_save.totalEarned + verified_meeza_tier_table",
    capturedAtMs: now, actionMode: "advisory_only" };
}

/**
 * Read the active financial policy and its source-defined income/tax multipliers.
 * Missing or unrecognized policy state stays unknown instead of defaulting to balanced.
 */
export function buildFinancialPolicySnapshot(save, capturedAtMs = Date.now(), sourceParameters = undefined) {
  const now = toFiniteNumber(capturedAtMs);
  const sourceValues = sourceParameters === undefined ? null :
    sourceParameters?.valid === true ? sourceParameters.parameters : null;
  const dynamicPolicies = sourceValues?.financialPolicies
    ? Object.fromEntries(sourceValues.financialPolicies.map(item => [item.id, item])) : null;
  const sourceValid = sourceParameters === undefined || !!dynamicPolicies;
  const validSave = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true;
  const policyId = typeof save?.financialPolicy === "string" ? save.financialPolicy : null;
  const policy = policyId ? (dynamicPolicies || FINANCIAL_POLICIES)[policyId] : null;
  const cooldown = save?.policyCooldownUntilMs;
  const cooldownAt = cooldown === null || cooldown === undefined || cooldown === "" ? null : toFiniteNumber(cooldown);
  const cooldownValid = cooldownAt !== null && cooldownAt >= 0 && now !== null && now >= 0;
  return {
    valid: sourceValid && validSave && now !== null && now >= 0 && !!policy,
    reason: sourceValid ? null : "source_financial_policy_unverified",
    policyId: sourceValid && validSave && policy ? policyId : null,
    clickMultiplier: sourceValid && validSave && policy ? policy.clickMult : null,
    passiveMultiplier: sourceValid && validSave && policy ? policy.passiveMult : null,
    taxMultiplier: sourceValid && validSave && policy ? policy.taxMult : null,
    cooldownValid: sourceValid && validSave && cooldownValid,
    cooldownActive: sourceValid && validSave && cooldownValid ? cooldownAt > now : null,
    cooldownRemainingSec: sourceValid && validSave && cooldownValid ? Math.max(0, Math.ceil((cooldownAt - now) / 1000)) : null,
    source: "local_save.financialPolicy",
    capturedAtMs: now,
    actionMode: "advisory_only"
  };
}

/**
 * Reconstruct the source-defined pre-multiplier passive-income base:
 * project income + project synergy + stock dividends + external company dividends.
 * Every owned holding that contributes income must have explicit valid fields.
 */
export function buildBasePassiveIncomeSnapshot(save, externalRuntime, catalogue, sourceParameters = undefined) {
  const invalid = reason => ({ valid: false, reason, projectIncomePerSec: null,
    synergyLevel: null, synergyMultiplier: null, projectIncomeAfterSynergyPerSec: null,
    rawCompanyStockDividendsPerSec: null, companyStockDividendsPerSec: null,
    stockDividendDiminishingReturns: null, externalCompanyDividendsPerSec: null,
    basePassivePerSec: null, source: "local_save + react_runtime + verified_project_catalogue",
    actionMode: "advisory_only" });
  if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true ||
      !save.projectsOwned || typeof save.projectsOwned !== "object" || Array.isArray(save.projectsOwned) ||
      !save.companyStocks || typeof save.companyStocks !== "object" || Array.isArray(save.companyStocks) ||
      !Array.isArray(catalogue) || !externalRuntime || externalRuntime.valid !== true ||
      !Number.isFinite(externalRuntime.companyDividendPerSec) || externalRuntime.companyDividendPerSec < 0) {
    return invalid("required_base_income_inputs_missing");
  }
  let projectIncomePerSec = 0;
  for (const item of catalogue) {
    if (item?.category !== "project" || !Number.isFinite(item.incomePerSec)) continue;
    const rawLevel = save.projectsOwned[item.id];
    const level = rawLevel === null || rawLevel === undefined ? 0 : Number(rawLevel);
    if (!Number.isFinite(level) || level < 0 || !Number.isInteger(level)) {
      return invalid("invalid_project_level:" + item.id);
    }
    projectIncomePerSec += level * item.incomePerSec;
  }
  const rawSynergy = save.projectsOwned.special_passive_synergy;
  const synergyLevel = rawSynergy === null || rawSynergy === undefined ? 0 : Number(rawSynergy);
  if (!Number.isFinite(synergyLevel) || synergyLevel < 0 || !Number.isInteger(synergyLevel)) {
    return invalid("invalid_passive_synergy_level");
  }
  let rawCompanyStockDividendsPerSec = 0;
  for (const [stockId, stock] of Object.entries(save.companyStocks)) {
    if (!stock || typeof stock !== "object" || Array.isArray(stock)) {
      return invalid("invalid_company_stock:" + stockId);
    }
    const shares = Number(stock.ownedShares);
    if (stock.ownedShares === null || stock.ownedShares === undefined ||
        !Number.isFinite(shares) || shares < 0) {
      return invalid("invalid_company_stock_shares:" + stockId);
    }
    if (shares > 0) {
      const dividend = Number(stock.dividendPerSharePerSec);
      if (stock.dividendPerSharePerSec === null || stock.dividendPerSharePerSec === undefined ||
          !Number.isFinite(dividend) || dividend < 0) {
        return invalid("invalid_company_stock_dividend:" + stockId);
      }
      rawCompanyStockDividendsPerSec += shares * dividend;
    }
  }
  const synergyPerLevel = sourceParameters === undefined ? 0.05 :
    sourceParameters?.valid === true ? toFiniteNumber(sourceParameters.parameters?.passive?.synergyPerLevel) : null;
  if (synergyPerLevel === null || synergyPerLevel < 0) return invalid("source_passive_parameters_unavailable");
  const stockDividendParameters = sourceParameters === undefined ? undefined :
    sourceParameters?.valid === true ? sourceParameters.parameters?.stockDividendDiminishingReturns : null;
  if (sourceParameters !== undefined && !stockDividendParameters) {
    return invalid("source_stock_dividend_parameters_unavailable");
  }
  const companyStockDividendsPerSec = applyStockDividendDiminishingReturns(
    rawCompanyStockDividendsPerSec, stockDividendParameters
  );
  if (companyStockDividendsPerSec === null) return invalid("source_stock_dividend_parameters_invalid");
  const synergyMultiplier = 1 + synergyLevel * synergyPerLevel;
  const projectIncomeAfterSynergyPerSec = projectIncomePerSec * synergyMultiplier;
  const externalCompanyDividendsPerSec = externalRuntime.companyDividendPerSec;
  const basePassivePerSec = projectIncomeAfterSynergyPerSec +
    companyStockDividendsPerSec + externalCompanyDividendsPerSec;
  if (![projectIncomePerSec, companyStockDividendsPerSec, basePassivePerSec].every(Number.isFinite)) {
    return invalid("base_income_overflow");
  }
  return { valid: true, reason: null, projectIncomePerSec, synergyLevel, synergyPerLevel, synergyMultiplier,
    projectIncomeAfterSynergyPerSec, rawCompanyStockDividendsPerSec, companyStockDividendsPerSec,
    stockDividendDiminishingReturns: stockDividendParameters ?? { linearThreshold: 200_000, cap: 2_500_000 },
    externalCompanyDividendsPerSec, basePassivePerSec,
    source: "local_save + react_runtime + verified_project_catalogue",
    actionMode: "advisory_only" };
}


const CRISIS_ACTION_MODES = Object.freeze({
  cyber_code_breach: "code_entry",
  liquidity_freeze: "sequence",
  market_flash_crash: "timing_zone",
  server_blackout: "drain_charge",
  regulatory_audit: "multi_choice",
  fake_invoice_hunt: "spot_fake",
  vault_wire_defuse: "wire_cut",
  quick_math_ledger: "math_shield",
  virus_firewall_purge: "spam_purge"
});

function readReactCrisisSnapshot(raw, capturedAtMs) {
  const invalid = reason => ({ valid: false, active: null, crisis: null, reason,
    source: "react_fiber.game_active_crisis" });
  if (raw === null) return { valid: true, active: false, crisis: null, reason: null,
    source: "react_fiber.game_active_crisis", actionMode: "advisory_only" };
  if (!raw || typeof raw !== "object" || Array.isArray(raw) ||
      typeof raw.id !== "string" || !raw.id.startsWith("crisis_") ||
      !Object.prototype.hasOwnProperty.call(CRISIS_ACTION_MODES, raw.type) ||
      raw.actionMode !== CRISIS_ACTION_MODES[raw.type] ||
      typeof raw.title !== "string" || !raw.title.trim()) return invalid("active_crisis_identity_or_mode_invalid");
  const startedAt = toFiniteNumber(raw.startedAt);
  const expiresAt = toFiniteNumber(raw.expiresAt);
  const lossPercent = toFiniteNumber(raw.lossPercent);
  if (startedAt === null || expiresAt === null || expiresAt <= startedAt ||
      lossPercent === null || lossPercent < 0 || lossPercent > 1) return invalid("active_crisis_timing_or_loss_invalid");
  const details = {};
  const number = key => toFiniteNumber(raw[key]);
  const array = key => Array.isArray(raw[key]) ? raw[key] : null;
  const string = (value, optional = false) => typeof value === "string" || (optional && value == null);
  switch (raw.actionMode) {
    case "code_entry":
      if (typeof raw.targetCode !== "string" || !/^\d{5}$/.test(raw.targetCode) ||
          typeof raw.enteredCode !== "string" || !/^\d{0,5}$/.test(raw.enteredCode)) return invalid("crisis_code_entry_shape_invalid");
      details.targetCode = raw.targetCode;
      details.enteredCode = raw.enteredCode;
      break;
    case "sequence": {
      const items = array("sequenceItems");
      const next = number("nextSequenceOrder");
      if (!items || items.length < 4 || next === null ||
          !items.every(item => item && typeof item.id === "string" && typeof item.label === "string" &&
            item.label.trim() && Number.isFinite(item.order))) return invalid("crisis_sequence_shape_invalid");
      details.sequenceItems = items.map(item => ({ id: item.id, order: item.order,
        label: typeof item.label === "string" ? item.label : "" }));
      details.nextSequenceOrder = next;
      break;
    }
    case "timing_zone": {
      const start = number("zoneStart"), width = number("zoneWidth");
      const hits = number("timingHits"), required = number("timingHitsRequired");
      const speed = number("timingSpeed");
      if ([start, width, hits, required, speed].some(value => value === null) ||
          start < 0 || width <= 0 || start + width > 100 || hits < 0 || required < 1 || speed <= 0) return invalid("crisis_timing_zone_shape_invalid");
      Object.assign(details, { zoneStart: start, zoneWidth: width, timingHits: hits,
        timingHitsRequired: required, timingSpeed: speed });
      break;
    }
    case "drain_charge": {
      const level = number("chargeLevel"), perTap = number("chargePerTap"), drain = number("chargeDrainPerTick");
      if ([level, perTap, drain].some(value => value === null) || level < 0 || level > 100 || perTap <= 0 || drain < 0) return invalid("crisis_drain_charge_shape_invalid");
      Object.assign(details, { chargeLevel: level, chargePerTap: perTap, chargeDrainPerTick: drain });
      break;
    }
    case "multi_choice": {
      const steps = array("auditSteps");
      if (!steps || steps.length < 2 || !steps.every(step => step && Array.isArray(step.choices) &&
          step.choices.length >= 2 && step.choices.every(choice => choice && typeof choice.label === "string" &&
          choice.label.trim() && typeof choice.isCorrect === "boolean"))) return invalid("crisis_audit_shape_invalid");
      details.auditSteps = steps.map(step => ({ prompt: string(step.prompt, true) ? step.prompt ?? "" : "",
        choices: step.choices.map(choice => ({ label: string(choice.label, true) ? choice.label ?? "" : "",
          isCorrect: choice.isCorrect })) }));
      details.auditStepIndex = number("auditStepIndex") ?? 0;
      break;
    }
    case "spot_fake": {
      const items = array("fakeItems");
      if (!items || items.length < 6 || !items.every(item => item && typeof item.id === "string" &&
          typeof item.isFake === "boolean" && typeof item.cleared === "boolean" &&
          typeof item.label === "string" && item.label.trim())) return invalid("crisis_fake_invoice_shape_invalid");
      details.fakeItems = items.map(item => ({ id: item.id, isFake: item.isFake, cleared: item.cleared,
        label: typeof item.label === "string" ? item.label : "",
        amountLabel: typeof item.amountLabel === "string" ? item.amountLabel : "" }));
      break;
    }
    case "wire_cut": {
      const wires = array("wires");
      if (!string(raw.wireRule) || !wires || wires.length < 2 || !wires.every(wire => wire &&
          typeof wire.id === "string" && typeof wire.label === "string" && wire.label.trim() &&
          typeof wire.shouldCut === "boolean" && typeof wire.isCut === "boolean")) return invalid("crisis_wire_shape_invalid");
      details.wireRule = raw.wireRule;
      details.wires = wires.map(wire => ({ id: wire.id, shouldCut: wire.shouldCut,
        cutOrder: toFiniteNumber(wire.cutOrder), isCut: wire.isCut,
        label: typeof wire.label === "string" ? wire.label : "" }));
      details.nextWireOrder = number("nextWireOrder") ?? 1;
      break;
    }
    case "math_shield": {
      const steps = array("mathSteps");
      if (!steps || steps.length < 2 || !steps.every(step => step && toFiniteNumber(step.correctValue) !== null &&
          Array.isArray(step.choices) && step.choices.some(choice => toFiniteNumber(choice) === toFiniteNumber(step.correctValue)))) return invalid("crisis_math_shape_invalid");
      details.mathSteps = steps.map(step => ({ correctValue: toFiniteNumber(step.correctValue),
        equation: string(step.equation, true) ? step.equation ?? "" : "",
        prompt: string(step.prompt, true) ? step.prompt ?? "" : "",
        choices: step.choices.map(choice => toFiniteNumber(choice)) }));
      details.mathStepIndex = number("mathStepIndex") ?? 0;
      details.mathMistakes = number("mathMistakes") ?? 0;
      break;
    }
    case "spam_purge": {
      const nodes = array("virusNodes");
      const wave = number("virusWave"), total = number("virusWavesTotal");
      if (!nodes || nodes.length < 5 || !nodes.every(node => node && typeof node.id === "string" &&
          typeof node.isVirus === "boolean" && typeof node.purged === "boolean") ||
          wave === null || total === null || wave < 1 || total < wave) return invalid("crisis_virus_shape_invalid");
      details.virusNodes = nodes.map((node, index) => ({ id: node.id, isVirus: node.isVirus,
        purged: node.purged, index }));
      Object.assign(details, { virusWave: wave, virusWavesTotal: total });
      break;
    }
    default: return invalid("crisis_action_mode_unsupported");
  }
  const crisis = { id: raw.id, type: raw.type, actionMode: raw.actionMode,
    title: typeof raw.title === "string" ? raw.title : "",
    description: typeof raw.description === "string" ? raw.description : "",
    startedAt, expiresAt, lossPercent, ...details };
  return { valid: true, active: expiresAt > capturedAtMs, crisis, reason: null,
    remainingMs: Math.max(0, expiresAt - capturedAtMs),
    source: "react_fiber.game_active_crisis", actionMode: "advisory_only" };
}

/**
 * Read the game's external income state from its current React hook tree.
 * This is a read-only, fail-closed adapter tied to the inspected app structure.
 * It is not a stable public API or proof of server persistence.
 */
/**
 * Read the exact financial-header props and the parent component's memoized
 * summary object. This is observational only; it never invokes React hooks.
 */
export function readReactFinancialHeaderRuntime(rootElement, capturedAtMs = Date.now()) {
  const capturedAt = toFiniteNumber(capturedAtMs);
  const invalid = reason => ({ valid: false, reason, capturedAtMs: capturedAt,
    source: "react_fiber.financial_header_runtime", actionMode: "advisory_only" });
  if (!rootElement || typeof rootElement !== "object" || capturedAt === null || capturedAt < 0) {
    return invalid("root_or_timestamp_unavailable");
  }
  let containerKey = null;
  try { containerKey = Object.keys(rootElement).find(key => key.startsWith("__reactContainer$")) || null; }
  catch { return invalid("react_root_unreadable"); }
  if (!containerKey) return invalid("react_root_not_found");
  const containerFiber = rootElement[containerKey];
  const rootFiber = containerFiber?.current || containerFiber?.stateNode?.current || containerFiber;
  if (!rootFiber || typeof rootFiber !== "object") return invalid("react_fiber_unavailable");

  const headerProps = [];
  const summaries = [];
  const seen = new Set();
  const stack = [rootFiber];
  let visited = 0;
  while (stack.length && visited < 10000) {
    const fiber = stack.pop();
    if (!fiber || typeof fiber !== "object" || seen.has(fiber)) continue;
    seen.add(fiber);
    visited++;
    const props = fiber.memoizedProps;
    if (props && typeof props === "object" &&
        Number.isFinite(props.passivePerSec) &&
        Number.isFinite(props.estimatedExpensePerSec) &&
        props.taxProfile && typeof props.taxProfile === "object" &&
        Number.isFinite(props.taxProfile.operatingCostPerSec) &&
        Number.isFinite(props.taxProfile.idleCashTaxPerSec)) {
      headerProps.push({
        passivePerSec: props.passivePerSec,
        estimatedExpensePerSec: props.estimatedExpensePerSec,
        operatingCostPerSec: props.taxProfile.operatingCostPerSec,
        idleCashTaxPerSec: props.taxProfile.idleCashTaxPerSec
      });
    }
    let hook = fiber.memoizedState;
    let guard = 0;
    while (hook && typeof hook === "object" && guard++ < 300) {
      const raw = hook.memoizedState;
      const candidates = [raw, Array.isArray(raw) ? raw[0] : null];
      for (const value of candidates) {
        if (!value || typeof value !== "object" || Array.isArray(value)) continue;
        if (["grossPassivePerSec", "netPassivePerSec", "companiesDividendsPerSec",
          "autoProjectsPerSec", "idleCashTaxPerSec", "incomeTaxPerSec", "loanDragPerSec",
          "taxProfile"].every(key => Object.prototype.hasOwnProperty.call(value, key))) {
          const tax = value.taxProfile;
          if (tax && typeof tax === "object" && Number.isFinite(tax.operatingCostPerSec) &&
              Number.isFinite(tax.idleCashTaxPerSec)) summaries.push(value);
        }
      }
      hook = hook.next;
    }
    if (fiber.sibling) stack.push(fiber.sibling);
    if (fiber.child) stack.push(fiber.child);
  }
  if (stack.length) return invalid("react_tree_scan_limit");

  const uniqueHeaders = [...new Map(headerProps.map(item => [
    [item.passivePerSec, item.estimatedExpensePerSec, item.operatingCostPerSec,
      item.idleCashTaxPerSec].join(":"),
    item
  ])).values()];
  const uniqueSummaries = [...new Set(summaries)];
  if (uniqueHeaders.length !== 1) {
    return invalid(uniqueHeaders.length ? "ambiguous_header_props" : "header_props_not_found");
  }
  if (uniqueSummaries.length > 1) return invalid("ambiguous_financial_summary");

  const header = uniqueHeaders[0];
  const taxProfileExpense = header.operatingCostPerSec + header.idleCashTaxPerSec;
  const headerExpenseDelta = header.estimatedExpensePerSec - taxProfileExpense;
  if (![taxProfileExpense, headerExpenseDelta].every(Number.isFinite)) {
    return invalid("header_tax_profile_non_finite");
  }

  // The live game header itself is authoritative for the displayed rates.
  // A complete financial-summary hook is optional: some game builds expose
  // only the header props plus taxProfile, as observed in the live React tree.
  if (uniqueSummaries.length === 0) {
    return {
      valid: true,
      summaryAvailable: false,
      grossPassivePerSec: null,
      netPassivePerSec: null,
      companiesDividendsPerSec: null,
      autoProjectsPerSec: null,
      idleCashTaxPerSec: null,
      incomeTaxPerSec: null,
      loanDragPerSec: null,
      operatingCostPerSec: header.operatingCostPerSec,
      taxProfileIdleCashTaxPerSec: header.idleCashTaxPerSec,
      estimatedExpensePerSec: header.estimatedExpensePerSec,
      headerPassivePerSec: header.passivePerSec,
      headerExpensePerSec: header.estimatedExpensePerSec,
      headerExpenseDelta,
      headerPassiveDelta: null,
      headerInstanceCount: headerProps.length,
      financialSummaryInstanceCount: 0,
      capturedAtMs: capturedAt,
      source: "react_fiber.header_props_and_tax_profile",
      trust: "live_react_header_props; financial_summary_hook_unavailable; not_server_persistence_proof",
      actionMode: "advisory_only"
    };
  }

  const summary = uniqueSummaries[0];
  const tax = summary.taxProfile;
  const model = {
    grossPassivePerSec: toFiniteNumber(summary.grossPassivePerSec),
    netPassivePerSec: toFiniteNumber(summary.netPassivePerSec),
    companiesDividendsPerSec: toFiniteNumber(summary.companiesDividendsPerSec),
    autoProjectsPerSec: toFiniteNumber(summary.autoProjectsPerSec),
    idleCashTaxPerSec: toFiniteNumber(summary.idleCashTaxPerSec),
    incomeTaxPerSec: toFiniteNumber(summary.incomeTaxPerSec),
    loanDragPerSec: toFiniteNumber(summary.loanDragPerSec),
    operatingCostPerSec: toFiniteNumber(tax.operatingCostPerSec),
    taxProfileIdleCashTaxPerSec: toFiniteNumber(tax.idleCashTaxPerSec)
  };
  if (Object.values(model).some(value => value === null)) return invalid("financial_summary_has_non_finite_values");
  return {
    valid: true,
    summaryAvailable: true,
    ...model,
    // Match the exact displayed value, not a reconstructed tax formula.
    estimatedExpensePerSec: header.estimatedExpensePerSec,
    headerPassivePerSec: header.passivePerSec,
    headerExpensePerSec: header.estimatedExpensePerSec,
    headerExpenseDelta,
    headerPassiveDelta: Number.isFinite(model.netPassivePerSec)
      ? header.passivePerSec - model.netPassivePerSec : null,
    headerInstanceCount: headerProps.length,
    financialSummaryInstanceCount: uniqueSummaries.length,
    capturedAtMs: capturedAt,
    source: "react_fiber.header_props_and_financial_summary",
    trust: "live_react_header_props_and_memoized_summary; not_server_persistence_proof",
    actionMode: "advisory_only"
  };
}
export function readReactExternalIncomeState(rootElement, capturedAtMs = Date.now(), sourceGuard = undefined) {
  const capturedAt = toFiniteNumber(capturedAtMs);
  const invalid = reason => ({ valid: false, vipItems: null, clanIncomePct: null,
    capturedAtMs: capturedAt, source: "react_fiber.game_external_boost_state", reason });
  if (!rootElement || typeof rootElement !== "object" || capturedAt === null || capturedAt < 0) {
    return invalid("root_or_timestamp_unavailable");
  }
  let containerKey = null;
  try {
    containerKey = Object.keys(rootElement).find(key => key.startsWith("__reactContainer$")) || null;
  } catch {
    return invalid("react_root_unreadable");
  }
  if (!containerKey) return invalid("react_root_not_found");
  const containerFiber = rootElement[containerKey];
  const rootFiber = containerFiber?.current || containerFiber?.stateNode?.current || containerFiber;
  if (!rootFiber || typeof rootFiber !== "object") return invalid("react_fiber_unavailable");

  const allowedVipItems = new Set([
    "vip_starter_crown", "vip_royal_vault", "vip_crisis_radar",
    "vip_black_card", "vip_royal_clan", "vip_tycoon_license"
  ]);
  const matches = [];
  const seen = new Set();
  const stack = [rootFiber];
  let visited = 0;
  while (stack.length && visited < 10000) {
    const fiber = stack.pop();
    if (!fiber || typeof fiber !== "object" || seen.has(fiber)) continue;
    seen.add(fiber);
    visited++;
    let hook = fiber.memoizedState;
    let hookGuard = 0;
    let hookIndex = 0;
    const hookValues = [];
    while (hook && typeof hook === "object" && hookGuard++ < 200) {
      hookValues.push(hook.memoizedState);
      hook = hook.next;
      hookIndex++;
    }
    const state = hookValues.find(value => value && typeof value === "object" && !Array.isArray(value) &&
      Object.prototype.hasOwnProperty.call(value, "vipItems") &&
      Object.prototype.hasOwnProperty.call(value, "clanIncomePct") &&
      Object.prototype.hasOwnProperty.call(value, "companyDividendPerSec") &&
      Object.prototype.hasOwnProperty.call(value, "companyPortfolioValue"));
    if (state) matches.push({ state, hookValues, hookCount: hookIndex });
    if (fiber.sibling) stack.push(fiber.sibling);
    if (fiber.child) stack.push(fiber.child);
  }
  if (stack.length) return invalid("react_tree_scan_limit");
  if (matches.length !== 1) return invalid(matches.length ? "ambiguous_external_state" : "external_state_not_found");
  const { state, hookValues, hookCount } = matches[0];
  const activeCrisis = sourceGuard?.hookIndexCompatible === true
    ? (hookCount > 6 ? readReactCrisisSnapshot(hookValues[6], capturedAt) :
        { valid: false, active: null, crisis: null, reason: "active_crisis_hook_unavailable",
          source: "react_fiber.game_active_crisis" })
    : { valid: false, active: null, crisis: null, reason: "source_version_needs_revalidation",
        source: "react_fiber.game_active_crisis" };
  const clanTaxDiscountPct = toFiniteNumber(state.clanTaxDiscountPct ?? 0);
  if (!Array.isArray(state.vipItems) || state.vipItems.length > 10 ||
      !state.vipItems.every(item => typeof item === "string" && allowedVipItems.has(item)) ||
      !Number.isFinite(state.clanIncomePct) || state.clanIncomePct < 0 ||
      clanTaxDiscountPct === null || clanTaxDiscountPct < 0 ||
      !Number.isFinite(state.companyDividendPerSec) || state.companyDividendPerSec < 0 ||
      !Number.isFinite(state.companyPortfolioValue) || state.companyPortfolioValue < 0) {
    return invalid("external_state_malformed");
  }
  let activeFlashEvent;
  if (sourceGuard?.hookIndexCompatible !== true) {
    activeFlashEvent = { valid: false, active: null, clickMultiplier: null, passiveMultiplier: null,
      expiresAtMs: null, reason: "source_version_needs_revalidation",
      source: "react_fiber.game_active_flash_event" };
  } else {
    // The inspected game component declares one useRef before its state hooks;
    // activeFlashEvent is the tenth hook (zero-based index 9) in this source shape.
    const flashRaw = hookCount > 9 ? hookValues[9] : undefined;
    if (flashRaw === null) {
      activeFlashEvent = { valid: true, active: false, clickMultiplier: 1, passiveMultiplier: 1,
        expiresAtMs: 0, source: "react_fiber.game_active_flash_event" };
    } else if (flashRaw && typeof flashRaw === "object" && !Array.isArray(flashRaw) &&
        typeof flashRaw.id === "string" && flashRaw.id.startsWith("flash_") &&
        Number.isFinite(flashRaw.expiresAt) && Number.isFinite(flashRaw.clickMultiplier) &&
        flashRaw.clickMultiplier > 0 && Number.isFinite(flashRaw.passiveMultiplier) &&
        flashRaw.passiveMultiplier > 0) {
      activeFlashEvent = { valid: true, active: flashRaw.expiresAt > capturedAt,
        clickMultiplier: flashRaw.expiresAt > capturedAt ? flashRaw.clickMultiplier : 1,
        passiveMultiplier: flashRaw.expiresAt > capturedAt ? flashRaw.passiveMultiplier : 1,
        expiresAtMs: flashRaw.expiresAt, id: flashRaw.id,
        source: "react_fiber.game_active_flash_event" };
    } else {
      return invalid("active_flash_hook_shape_unrecognized");
    }
  }
  return {
    valid: true,
    vipItems: [...new Set(state.vipItems)],
    clanIncomePct: state.clanIncomePct,
    clanTaxDiscountPct,
    companyDividendPerSec: state.companyDividendPerSec,
    companyPortfolioValue: state.companyPortfolioValue,
    activeFlashEvent,
    activeCrisis,
    capturedAtMs: capturedAt,
    source: "react_fiber.game_external_boost_state",
    trust: "runtime_observed_not_server_persistence_proof",
    actionMode: "advisory_only"
  };
}


/**
 * Build a read-only solution preview from a validated live crisis snapshot.
 * This function never invokes game callbacks or authorizes UI interaction.
 */
export function buildCrisisSolutionPlan(crisisSnapshot) {
  const blocked = reason => ({ valid: false, ready: false, canAutoSolve: false,
    actions: [], reason, source: "validated_active_crisis", actionMode: "advisory_only",
    executionAuthorized: false });
  if (!crisisSnapshot || crisisSnapshot.valid !== true) return blocked("crisis_snapshot_unavailable");
  if (crisisSnapshot.active !== true || !crisisSnapshot.crisis) {
    return { valid: true, ready: false, canAutoSolve: false, actions: [],
      reason: "no_active_crisis", source: "validated_active_crisis",
      actionMode: "advisory_only", executionAuthorized: false };
  }
  const crisis = crisisSnapshot.crisis;
  const actions = [];
  let canAutoSolve = true;
  let reason = null;
  switch (crisis.actionMode) {
    case "code_entry":
      for (const digit of crisis.targetCode.slice(crisis.enteredCode.length)) {
        actions.push({ kind: "enter_digit", digit, event: "pointerdown",
          target: { role: "button", exactText: digit } });
      }
      break;
    case "sequence":
      for (let order = crisis.nextSequenceOrder; order <= 4; order++) {
        const item = crisis.sequenceItems.find(candidate => candidate.order === order);
        if (!item) return blocked("required_sequence_step_missing");
        actions.push({ kind: "click_sequence_item", id: item.id, order, event: "click",
          target: { role: "button", containsText: item.label } });
      }
      break;
    case "timing_zone":
      canAutoSolve = false;
      reason = "moving_timing_zone_requires_live_visual_position";
      actions.push({ kind: "wait_for_zone", zoneStart: crisis.zoneStart,
        zoneWidth: crisis.zoneWidth, timingSpeed: crisis.timingSpeed,
        remainingHits: Math.max(0, crisis.timingHitsRequired - crisis.timingHits),
        event: "pointerdown", target: { role: "button", exactText: "تثبيت السوق الآن!" } });
      break;
    case "drain_charge":
      canAutoSolve = false;
      reason = "charge_drain_requires_live_pacing";
      actions.push({ kind: "charge_estimate", tapsNeeded: Math.ceil(
        Math.max(0, 100 - crisis.chargeLevel) / crisis.chargePerTap),
        chargeLevel: crisis.chargeLevel, chargeDrainPerTick: crisis.chargeDrainPerTick,
        event: "click", target: { role: "button", exactText: "اضغط بسرعة لشحن المولّد إلى 100%!" } });
      break;
    case "multi_choice":
      for (let stepIndex = crisis.auditStepIndex; stepIndex < crisis.auditSteps.length; stepIndex++) {
        const choiceIndex = crisis.auditSteps[stepIndex].choices.findIndex(choice => choice.isCorrect);
        if (choiceIndex < 0) return blocked("correct_audit_choice_missing");
        actions.push({ kind: "select_audit_choice", stepIndex, choiceIndex, event: "click",
          target: { role: "button", container: "current-audit-step", buttonIndex: choiceIndex,
            containsText: crisis.auditSteps[stepIndex].choices[choiceIndex].label } });
      }
      break;
    case "spot_fake":
      for (const item of crisis.fakeItems.filter(item => item.isFake && !item.cleared)) {
        actions.push({ kind: "click_fake_invoice", id: item.id, event: "click",
          target: { role: "button", containsText: item.label } });
      }
      break;
    case "wire_cut": {
      const required = crisis.wires.filter(wire => wire.shouldCut && !wire.isCut);
      const hasExplicitOrder = required.some(wire => wire.cutOrder !== null);
      if (hasExplicitOrder && required.some(wire => wire.cutOrder === null)) {
        return blocked("wire_cut_order_ambiguous");
      }
      if (hasExplicitOrder) required.sort((a, b) => a.cutOrder - b.cutOrder);
      let expected = crisis.nextWireOrder;
      for (const wire of required) {
        if (hasExplicitOrder && wire.cutOrder !== expected) return blocked("wire_cut_order_gap");
        actions.push({ kind: "cut_required_wire", id: wire.id, order: expected, event: "click",
          target: { role: "button", containsText: wire.label } });
        expected++;
      }
      break;
    }
    case "math_shield":
      for (let stepIndex = crisis.mathStepIndex; stepIndex < crisis.mathSteps.length; stepIndex++) {
        actions.push({ kind: "submit_math_answer", stepIndex,
          answer: crisis.mathSteps[stepIndex].correctValue, event: "click",
          target: { role: "button", container: "current-math-choices",
            exactText: String(crisis.mathSteps[stepIndex].correctValue) } });
      }
      break;
    case "spam_purge":
      for (const node of crisis.virusNodes.filter(node => node.isVirus && !node.purged)) {
        actions.push({ kind: "click_virus_node", id: node.id, wave: crisis.virusWave,
          event: "pointerdown", target: { role: "button", container: "virus-node-grid",
            buttonIndex: node.index } });
      }
      break;
    default:
      return blocked("unsupported_crisis_action_mode");
  }
  return {
    valid: true, ready: actions.length > 0, canAutoSolve, actions, reason,
    crisisId: crisis.id, crisisType: crisis.type, actionMode: crisis.actionMode,
    remainingMs: crisisSnapshot.remainingMs ?? null,
    dialog: { role: "alertdialog", ariaLabel: crisis.title },
    source: "validated_active_crisis", actionModePolicy: "advisory_only",
    executionAuthorized: false, mustRevalidateAfterEachAction: true
  };
}


/**
 * Inspect (but never activate) the first planned crisis control in the live dialog.
 * The resolver is deliberately read-only and requires exactly one visible target.
 */
export function inspectCrisisUiTargets(documentRoot, plan) {
  const blocked = status => ({ valid: false, status, matchedCount: 0,
    executionAuthorized: false, source: "live_dom_crisis_dry_run" });
  if (!documentRoot || typeof documentRoot.querySelectorAll !== "function") return blocked("document_unavailable");
  if (!plan || plan.valid !== true || !Array.isArray(plan.actions) || !plan.actions.length ||
      !plan.dialog || typeof plan.dialog.ariaLabel !== "string" || !plan.dialog.ariaLabel) {
    return { valid: true, status: "no_planned_action", matchedCount: 0,
      executionAuthorized: false, source: "live_dom_crisis_dry_run" };
  }
  try {
    const dialogs = Array.from(documentRoot.querySelectorAll('[role="alertdialog"]'))
      .filter(dialog => dialog && typeof dialog.getAttribute === "function" &&
        dialog.getAttribute("aria-label") === plan.dialog.ariaLabel);
    if (dialogs.length !== 1) return {
      valid: false, status: dialogs.length ? "ambiguous_crisis_dialog" : "crisis_dialog_not_found",
      dialogCount: dialogs.length, matchedCount: 0, executionAuthorized: false,
      source: "live_dom_crisis_dry_run"
    };
    const dialog = dialogs[0];
    const action = plan.actions[0];
    let target = null;
    let matchedCount = 0;
    if (action.target?.container === "virus-node-grid") {
      const grids = Array.from(dialog.querySelectorAll("div.grid.grid-cols-3.gap-2"));
      if (grids.length !== 1) return {
        valid: false, status: grids.length ? "ambiguous_virus_grid" : "virus_grid_not_found",
        dialogCount: 1, matchedCount: 0, executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
      const buttons = Array.from(grids[0].querySelectorAll("button"));
      const candidate = buttons[action.target.buttonIndex];
      if (candidate && typeof candidate.textContent === "string" &&
          candidate.textContent.includes("فيروس!")) {
        target = candidate;
        matchedCount = 1;
      } else {
        return { valid: false, status: "virus_target_not_currently_active",
          dialogCount: 1, matchedCount: 0, executionAuthorized: false,
          source: "live_dom_crisis_dry_run" };
      }
    } else {
      const buttons = Array.from(dialog.querySelectorAll("button"));
      const matches = buttons.filter(button => {
        const text = typeof button?.textContent === "string" ? button.textContent.trim() : "";
        if (typeof action.target?.exactText === "string") return text === action.target.exactText;
        if (typeof action.target?.containsText === "string" && action.target.containsText) {
          return text.includes(action.target.containsText);
        }
        return false;
      });
      matchedCount = matches.length;
      if (matchedCount !== 1) return {
        valid: false, status: matchedCount ? "ambiguous_crisis_button" : "crisis_button_not_found",
        dialogCount: 1, matchedCount, executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
      target = matches[0];
    }
    const disabled = target.disabled === true;
    const visible = typeof target.getClientRects === "function"
      ? target.getClientRects().length > 0 : null;
    const view = documentRoot.defaultView || documentRoot.ownerDocument?.defaultView;
    if (!view || typeof view.getComputedStyle !== "function") return {
      valid: false, status: "crisis_computed_style_unavailable", dialogCount: 1,
      matchedCount, disabled, visible, executionAuthorized: false,
      source: "live_dom_crisis_dry_run"
    };
    let ancestor = target;
    let reachedDialog = false;
    let ancestorGuard = 0;
    while (ancestor && ancestorGuard++ < 30) {
      const style = view.getComputedStyle(ancestor);
      if (!style || style.display === "none" || style.visibility === "hidden" ||
          style.pointerEvents === "none" || style.opacity === "0") {
        return { valid: false, status: "crisis_button_not_interactive",
          dialogCount: 1, matchedCount, disabled, visible, executionAuthorized: false,
          source: "live_dom_crisis_dry_run" };
      }
      if (ancestor === dialog) { reachedDialog = true; break; }
      ancestor = ancestor.parentElement;
    }
    if (!reachedDialog) return { valid: false, status: "crisis_button_outside_dialog_tree",
      dialogCount: 1, matchedCount, disabled, visible, executionAuthorized: false,
      source: "live_dom_crisis_dry_run" };
    if (disabled) return { valid: false, status: "crisis_button_disabled",
      dialogCount: 1, matchedCount, disabled, visible, executionAuthorized: false,
      source: "live_dom_crisis_dry_run" };
    if (visible === false) return { valid: false, status: "crisis_button_not_visible",
      dialogCount: 1, matchedCount, disabled, visible, executionAuthorized: false,
      source: "live_dom_crisis_dry_run" };
    if (visible === null) return { valid: false, status: "crisis_button_visibility_unverified",
      dialogCount: 1, matchedCount, disabled, visible, executionAuthorized: false,
      source: "live_dom_crisis_dry_run" };
    return {
      valid: true, status: "unique_visible_target", dialogCount: 1, matchedCount,
      disabled, visible, event: action.event, actionKind: action.kind,
      targetText: String(target.textContent || "").trim().slice(0, 160),
      executionAuthorized: false, source: "live_dom_crisis_dry_run"
    };
  } catch {
    return blocked("crisis_dom_inspection_failed");
  }
}

/**
 * Reconstruct the game's luxury strategic factors from the live local save.
 * Royal-luxury catalogue values are intentionally source-versioned; unknown IDs fail closed.
 */
export function buildLuxuryStrategicPerksSnapshot(save, timedEffects, sourceParameters = undefined) {
  const invalid = reason => ({ valid: false, reason, clickFactor: null, passiveFactor: null,
    taxDiscountPct: null, source: "local_save.luxuryAssets + royal_luxury_catalogue + active_auction_buff" });
  if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true ||
      !save.luxuryAssets || typeof save.luxuryAssets !== "object" || Array.isArray(save.luxuryAssets) ||
      !Array.isArray(save.royalLuxuryIds) ||
      !save.royalLuxuryLevels || typeof save.royalLuxuryLevels !== "object" || Array.isArray(save.royalLuxuryLevels) ||
      timedEffects?.effects?.activeAuctionBuff?.valid !== true) {
    return invalid("luxury_inputs_missing_or_invalid");
  }
  let clickPct = 0, passivePct = 0, taxDiscountPct = 0;
  for (const [id, item] of Object.entries(save.luxuryAssets)) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return invalid("invalid_luxury_asset:" + id);
    const owned = toFiniteNumber(item.owned);
    if (owned === null || owned < 0) return invalid("invalid_luxury_owned:" + id);
    if (owned <= 0) continue;
    for (const [field, target] of [["clickBoostPct", "click"], ["passiveBoostPct", "passive"], ["taxDiscountPct", "tax"]]) {
      const raw = item[field] === null || item[field] === undefined ? 0 : toFiniteNumber(item[field]);
      if (raw === null || raw < 0) return invalid("invalid_luxury_" + field + ":" + id);
      if (target === "click") clickPct += raw;
      else if (target === "passive") passivePct += raw;
      else taxDiscountPct += raw;
    }
  }
  const sourceValues = sourceParameters === undefined ? null :
    sourceParameters?.valid === true ? sourceParameters.parameters : null;
  if (sourceParameters !== undefined && !sourceValues) return invalid("source_luxury_parameters_unavailable");
  const royalCatalogue = sourceValues?.royalCatalogue
    ? Object.fromEntries(sourceValues.royalCatalogue.map(item => [item.id, item]))
    : {
      royal_gold_jet: { clickBoostPct: 15, passiveBoostPct: 12, taxDiscountPct: 3 },
      royal_empire_yacht: { clickBoostPct: 25, passiveBoostPct: 20, taxDiscountPct: 5 },
      royal_billionaire_island: { clickBoostPct: 40, passiveBoostPct: 32, taxDiscountPct: 8 }
    };
  const royalScaling = sourceValues?.royalLuxuryScaling || {
    levelScalePerLevel: 0.45, taxDiscountCap: 18, taxScalePerLevel: 0.35
  };
  const caps = sourceValues?.luxuryCaps || { clickPct: 75, passivePct: 65, taxPct: 45 };
  for (const id of save.royalLuxuryIds) {
    const base = royalCatalogue[id];
    if (!base) return invalid("unknown_royal_luxury_id:" + id);
    const rawLevel = save.royalLuxuryLevels[id] ?? 1;
    const level = toFiniteNumber(rawLevel);
    if (level === null || !Number.isInteger(level) || level < 1 || level > 5) {
      return invalid("invalid_royal_luxury_level:" + id);
    }
    const scale = 1 + (level - 1) * royalScaling.levelScalePerLevel;
    clickPct += Math.round(base.clickBoostPct * scale);
    passivePct += Math.round(base.passiveBoostPct * scale);
    taxDiscountPct += Math.min(royalScaling.taxDiscountCap, Math.round(base.taxDiscountPct * (1 + (level - 1) * royalScaling.taxScalePerLevel)));
  }
  const auction = timedEffects.effects.activeAuctionBuff;
  if (auction.active === true) {
    passivePct += auction.passiveBoostPct;
    taxDiscountPct += auction.taxDiscountPct;
  }
  const valid = [clickPct, passivePct, taxDiscountPct].every(Number.isFinite);
  if (!valid) return invalid("luxury_factor_overflow");
  return { valid: true, clickFactor: 1 + Math.min(caps.clickPct, clickPct) / 100,
    passiveFactor: 1 + Math.min(caps.passivePct, passivePct) / 100,
    taxDiscountPct: Math.min(caps.taxPct, taxDiscountPct), clickBoostPct: clickPct,
    passiveBoostPct: passivePct, source: "local_save + verified_royal_luxury_catalogue + active_auction_buff",
    actionMode: "advisory_only" };
}

/**
 * Calculate effective passive income using the game's current source formula.
 * Missing runtime inputs, unrecognized luxury data, active-loan data, or stale
 * hook layout are never silently replaced with zero.
 */
export function buildEffectivePassiveIncomeSnapshot({
  save, basePassive, globalIncome, timedEffects, starterBoost, financialPolicy,
  externalRuntime, catalogue, sourceParameters = undefined, capturedAtMs = Date.now()
} = {}) {
  const invalid = reason => ({ valid: false, reason, grossPassivePerSec: null,
    effectivePassivePerSec: null, estimatedCashNetPerSec: null,
    source: "verified_game_formula + current_local_save + react_runtime", actionMode: "advisory_only" });
  const now = toFiniteNumber(capturedAtMs);
  if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true ||
      now === null || now < 0 || basePassive?.valid !== true || globalIncome?.complete !== true ||
      timedEffects?.valid !== true || starterBoost?.valid !== true || financialPolicy?.valid !== true ||
      externalRuntime?.valid !== true || !Array.isArray(catalogue)) {
    return invalid("required_income_inputs_incomplete");
  }
  const flash = externalRuntime.activeFlashEvent;
  if (flash?.valid !== true || typeof flash.active !== "boolean" ||
      !Number.isFinite(flash.clickMultiplier) || !Number.isFinite(flash.passiveMultiplier)) {
    return invalid("active_flash_event_unavailable");
  }
  if (sourceParameters !== undefined && sourceParameters?.valid !== true) return invalid("source_formula_parameters_unavailable");
  if (["vite-current-economy-v3", "vite-current-economy-v5-december7", "vite-current-economy-v6-december8"].includes(sourceParameters?.profile) &&
      sourceParameters?.sectionsValid?.effectiveIncomeFormula !== true) {
    return invalid("effective_income_formula_unverified");
  }
  if (["vite-current-economy-v3", "vite-current-economy-v5-december7", "vite-current-economy-v6-december8"].includes(sourceParameters?.profile) &&
      sourceParameters?.sectionsValid?.effectivePassiveCapAndWealthPenalty !== true) {
    return invalid("effective_passive_cap_or_wealth_penalty_unverified");
  }
  const luxury = buildLuxuryStrategicPerksSnapshot(save, timedEffects, sourceParameters);
  if (!luxury.valid) return invalid(luxury.reason);
  const bankFreeze = timedEffects.effects.bankFreezeUntil;
  if (bankFreeze?.valid !== true || typeof bankFreeze.active !== "boolean") return invalid("bank_freeze_state_unknown");
  const balance = toFiniteNumber(save.balance);
  const assets = sumOwnedMarketValue(save.assets);
  const stockRows = save.companyStocks;
  if (!stockRows || typeof stockRows !== "object" || Array.isArray(stockRows)) return invalid("company_stock_value_unavailable");
  let stockValue = 0;
  for (const [id, stock] of Object.entries(stockRows)) {
    if (!stock || typeof stock !== "object" || Array.isArray(stock)) return invalid("invalid_stock_value:" + id);
    const shares = toFiniteNumber(stock.ownedShares);
    const price = toFiniteNumber(stock.price);
    if (shares === null || shares < 0 || price === null || price < 0) return invalid("invalid_stock_value:" + id);
    stockValue += shares * price;
  }
  const luxuryValue = sumOwnedMarketValue(save.luxuryAssets);
  const companyPortfolioValue = toFiniteNumber(externalRuntime.companyPortfolioValue);
  const gold = save.assets?.GOLD24;
  const goldOwned = toFiniteNumber(gold?.owned), goldPrice = toFiniteNumber(gold?.price);
  if (balance === null || balance < 0 || !assets.complete || !luxuryValue.complete ||
      companyPortfolioValue === null || companyPortfolioValue < 0 ||
      goldOwned === null || goldOwned < 0 || goldPrice === null || goldPrice < 0 ||
      !Number.isFinite(stockValue)) return invalid("portfolio_or_gold_valuation_incomplete");
  const portfolioValue = assets.value + stockValue + luxuryValue.value + companyPortfolioValue;
  const netWorth = balance + portfolioValue;
  const accountantLevelRaw = save.projectsOwned?.special_tax_accountant ?? 0;
  const accountantLevel = toFiniteNumber(accountantLevelRaw);
  if (accountantLevel === null || !Number.isInteger(accountantLevel) || accountantLevel < 0) {
    return invalid("invalid_tax_accountant_level");
  }
  const clanTaxDiscountPct = toFiniteNumber(externalRuntime.clanTaxDiscountPct);
  if (clanTaxDiscountPct === null || clanTaxDiscountPct < 0) return invalid("clan_tax_discount_unknown");
  const extraTaxDiscountPct = Math.min(45, luxury.taxDiscountPct + clanTaxDiscountPct + accountantLevel * 6);
  const bankFrozen = bankFreeze.active;
  const passiveParameters = sourceParameters === undefined ? null : sourceParameters.parameters?.passive;
  const globalPassiveMultiplierCap = sourceParameters === undefined ? Number.POSITIVE_INFINITY :
    toFiniteNumber(passiveParameters?.globalMultiplierCap);
  const autoClickerMultiplierCap = sourceParameters === undefined ? Number.POSITIVE_INFINITY :
    toFiniteNumber(passiveParameters?.autoClickerMultiplierCap);
  const clickMultiplierCap = sourceParameters === undefined ||
    sourceParameters.profile !== "vite-current-economy-v6-december8" ? Number.POSITIVE_INFINITY :
    toFiniteNumber(passiveParameters?.clickMultiplierCap);
  const passiveWealthMultiplier = sourceParameters === undefined ? 1 :
    calculatePassiveWealthMultiplier(netWorth, passiveParameters?.wealthPenalty);
  if (globalPassiveMultiplierCap === null || globalPassiveMultiplierCap <= 0 ||
      autoClickerMultiplierCap === null || autoClickerMultiplierCap <= 0 ||
      clickMultiplierCap === null || clickMultiplierCap <= 0 ||
      passiveWealthMultiplier === null) {
    return invalid("source_passive_cap_or_wealth_penalty_unavailable");
  }
  // The game calculates the tax base from the capped global/luxury/flash factor
  // and wealth penalty before policy, investor, starter, vault and auto-clicker layers.
  const grossForTax = bankFrozen ? 0 : basePassive.basePassivePerSec *
    Math.min(globalPassiveMultiplierCap, globalIncome.fullFactor * flash.passiveMultiplier * luxury.passiveFactor) *
    passiveWealthMultiplier;
  const taxProfile = calculateTaxProfile({
    balance, netWorth, portfolioValue, goldValueEgp: goldOwned * goldPrice,
    grossPassivePerSec: grossForTax, policyId: financialPolicy.policyId,
    hasTycoonVip: externalRuntime.vipItems.includes("vip_tycoon_license"),
    extraTaxDiscountPct, sourceParameters
  });
  const projects = readRecordCollection(save.projectsOwned);
  if (!projects.valid) return invalid("project_levels_unavailable");
  const autoClickerLevel = toFiniteNumber(projects.value.special_auto_clicker ?? 0);
  if (autoClickerLevel === null || !Number.isInteger(autoClickerLevel) || autoClickerLevel < 0) {
    return invalid("invalid_auto_clicker_level");
  }
  for (const item of catalogue) {
    if (item?.category !== "click") continue;
    const raw = projects.value[item.id] ?? 0;
    const level = toFiniteNumber(raw);
    if (level === null || !Number.isInteger(level) || level < 0) return invalid("invalid_click_project_level:" + item.id);
  }
  const baseClickPower = computeBaseClickPower(projects.value, catalogue);
  const vault = timedEffects.effects.vaultBoost;
  if (vault?.valid !== true || typeof vault.active !== "boolean" ||
      (vault.active && (!Number.isFinite(vault.multiplier) || vault.multiplier < 1))) {
    return invalid("vault_boost_state_unknown");
  }
  const vaultMultiplier = vault.active ? vault.multiplier : 1;
  const rawAutoClickerFactor = globalIncome.fullFactor * flash.clickMultiplier *
    luxury.clickFactor * financialPolicy.clickMultiplier * starterBoost.clickMultiplier * vaultMultiplier;
  const autoClickerFactor = Math.min(autoClickerMultiplierCap, rawAutoClickerFactor);
  const clickMultiplier = Math.min(clickMultiplierCap, Math.max(1, baseClickPower * autoClickerFactor));
  const autoClickerGrossPerSec = bankFrozen ? 0 :
    computeAutoClickerGrossPerSecond(autoClickerLevel, clickMultiplier,
      sourceParameters === undefined ? 0.45 : sourceParameters.parameters.passive.autoClickerPerLevel);
  let loanDragPerSec = 0;
  if (save.activeLoan === null) {
    loanDragPerSec = 0;
  } else if (save.activeLoan && typeof save.activeLoan === "object" && !Array.isArray(save.activeLoan)) {
    const amountOwed = toFiniteNumber(save.activeLoan.amountOwed);
    const interestRatePerMin = toFiniteNumber(save.activeLoan.interestRatePerMin);
    if (amountOwed === null || amountOwed < 0 || interestRatePerMin === null || interestRatePerMin < 0) {
      return invalid("active_loan_cost_unknown");
    }
    loanDragPerSec = save.activeLoan.interestFrozen ? 0 :
      amountOwed * (Math.pow(1 + interestRatePerMin, 4) - 1);
  } else {
    return invalid("active_loan_state_unknown");
  }
  const result = calculateEffectivePassiveIncome({
    basePassivePerSec: basePassive.basePassivePerSec,
    globalIncomeMultiplier: globalIncome.fullFactor * flash.passiveMultiplier,
    whalePassPassiveMultiplier: 1,
    luxuryPassiveFactor: luxury.passiveFactor,
    policyPassiveMultiplier: financialPolicy.passiveMultiplier,
    activeInvestorBonusPct: taxProfile.activeInvestorBonusPct,
    starterPassiveMultiplier: starterBoost.passiveMultiplier,
    vaultBoostMultiplier: vaultMultiplier,
    globalPassiveMultiplierCap,
    passiveWealthMultiplier,
    autoClickerGrossPerSec,
    operatingCostPerSec: taxProfile.operatingCostPerSec,
    idleCashTaxPerSec: taxProfile.idleCashTaxPerSec,
    loanDragPerSec,
    bankFrozen
  });
  if (!result.valid) return invalid(result.reason || "effective_income_calculation_failed");
  return { valid: true, ...result, grossForTaxPerSec: grossForTax,
    activeInvestorBonusPct: taxProfile.activeInvestorBonusPct,
    operatingOverheadRate: taxProfile.effectiveOverheadRate,
    effectiveTaxMultiplier: taxProfile.effectiveTaxMultiplier,
    effectiveIdleRatePerMin: taxProfile.effectiveIdleRatePerMin,
    rawIdleCashTaxPerSec: taxProfile.rawIdleCashTaxPerSec,
    goldExemptionBonus: taxProfile.goldExemptionBonus,
    idleCashAllowance: taxProfile.idleCashAllowance,
    taxableIdleCash: taxProfile.taxableIdleCash,
    taxBracket: taxProfile.bracket.name,
    policyTaxMultiplier: taxProfile.policy.taxMult,
    investedRatioPct: taxProfile.investedRatioPct,
    investmentShieldDiscountPct: taxProfile.investmentShieldDiscountPct,
    extraTaxDiscountPct, globalIncomeMultiplier: globalIncome.fullFactor,
    globalPassiveMultiplierCap, passiveWealthMultiplier, autoClickerMultiplierCap, clickMultiplierCap,
    autoClickerClickMultiplier: clickMultiplier,
    flashPassiveMultiplier: flash.passiveMultiplier, flashClickMultiplier: flash.clickMultiplier,
    luxuryPassiveFactor: luxury.passiveFactor, luxuryClickFactor: luxury.clickFactor,
    policyPassiveMultiplier: financialPolicy.passiveMultiplier,
    starterPassiveMultiplier: starterBoost.passiveMultiplier, vaultMultiplier,
    autoClickerLevel, autoClickerGrossPerSec,
    portfolioValue, netWorth, source: "verified_game_formula + current_local_save + react_runtime",
    actionMode: "advisory_only", capturedAtMs: now };
}

/**
 * Compute only the locally provable portion of the game's global-income multiplier.
 * VIP entitlements and clan income are supplied by separate authenticated runtime state,
 * which this read-only observer cannot currently access; they remain explicitly unknown.
 */
function completeBaseFactor(cashbackRate, whalePassBonus, vipBonusPct, clanBonusPct) {
  if ([cashbackRate, whalePassBonus, vipBonusPct, clanBonusPct].some(value =>
      !Number.isFinite(value) || value < 0)) return null;
  return 1 + cashbackRate + whalePassBonus + vipBonusPct + clanBonusPct / 100;
}

export function buildGlobalIncomeFactorPreview(save, cardCashback, timedEffects, capturedAtMs = Date.now(), externalIncomeRuntime = null, sourceParameters = undefined) {
  const now = toFiniteNumber(capturedAtMs);
  const formula = sourceParameters === undefined ? {
    baseFormulaAdditive: true,
    blackVipBonus: 0.3, starterCrownBonus: 0.15, whalePassBonus: 0.2, clanCapPct: 20,
    quizBoost: 1.18, vipBoost: 1.28, callBoost: 1.18, wheelBoost: 1.24,
    temporaryBoostCap: 1.65, penaltyMultiplier: 0.55
  } : sourceParameters?.valid === true ? sourceParameters.parameters?.globalIncome : null;
  const formulaNumbersValid = !!formula && formula.baseFormulaAdditive === true &&
    Object.entries(formula).filter(([key]) => key !== "baseFormulaAdditive")
      .every(([, value]) => Number.isFinite(value) && value >= 0);
  if (!formulaNumbersValid) {
    return { valid: false, complete: false, knownLocalFactor: null, fullFactor: null,
      externalInputsValid: false, components: {}, temporaryStates: {}, whalePassActive: null,
      penalized: null, missingExternalInputs: ["verified source formula parameters"],
      reason: "source_global_income_parameters_unavailable",
      source: "runtime_source_parameters_required", capturedAtMs: now, actionMode: "advisory_only" };
  }
  const validSave = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true;
  const expiry = key => {
    const raw = save?.[key];
    if (!validSave || raw === null || raw === undefined || (typeof raw === "string" && raw.trim() === "")) return null;
    const value = toFiniteNumber(raw);
    return value !== null && value >= 0 ? value : null;
  };
  const timerKeys = ["quizBoostUntil", "vipBoostUntil", "callBoostUntil", "wheelBoostUntil"];
  const timers = Object.fromEntries(timerKeys.map(key => {
    const at = expiry(key);
    return [key, at === null || now === null || now < 0 ? null : at > now];
  }));
  const timersValid = Object.values(timers).every(value => typeof value === "boolean");
  const whaleExpiry = expiry("whalePassExpiresAtMs");
  const penaltyExpiry = expiry("penaltyUntil");
  const localInputsValid = validSave && now !== null && now >= 0 &&
    cardCashback?.valid === true && whaleExpiry !== null && penaltyExpiry !== null && timersValid;
  const whalePassActive = whaleExpiry === null || now === null ? null : whaleExpiry > now;
  const penalized = penaltyExpiry === null || now === null ? null : penaltyExpiry > now;
  const temporaryFactor = timersValid
    ? Math.min(formula.temporaryBoostCap, (timers.quizBoostUntil ? formula.quizBoost : 1) *
      (timers.vipBoostUntil ? formula.vipBoost : 1) * (timers.callBoostUntil ? formula.callBoost : 1) *
      (timers.wheelBoostUntil ? formula.wheelBoost : 1))
    : null;
  const cashbackFactor = cardCashback?.valid === true ? cardCashback.cashbackFactor : null;
  const whalePassFactor = whalePassActive === null ? null : (whalePassActive ? 1 + formula.whalePassBonus : 1);
  const penaltyFactor = penalized === null ? null : (penalized ? formula.penaltyMultiplier : 1);
  const cashbackRate = cashbackFactor === null ? null : cashbackFactor - 1;
  const whalePassBonus = whalePassActive ? formula.whalePassBonus : 0;
  const knownLocalBaseFactor = cashbackRate === null ? null : 1 + cashbackRate + whalePassBonus;
  const knownLocalFactor = localInputsValid
    ? knownLocalBaseFactor * temporaryFactor * penaltyFactor
    : null;
  const externalValid = externalIncomeRuntime?.valid === true &&
    Array.isArray(externalIncomeRuntime.vipItems) &&
    Number.isFinite(externalIncomeRuntime.clanIncomePct) &&
    externalIncomeRuntime.clanIncomePct >= 0;
  const vipItems = externalValid ? externalIncomeRuntime.vipItems : null;
  const vipFactor = externalValid
    ? 1 + (vipItems.includes("vip_black_card") ? formula.blackVipBonus : 0) +
      (vipItems.includes("vip_starter_crown") ? formula.starterCrownBonus : 0)
    : null;
  const clanBonusPct = externalValid
    ? Math.min(formula.clanCapPct, Math.max(0, externalIncomeRuntime.clanIncomePct))
    : null;
  const clanFactor = clanBonusPct === null ? null : 1 + clanBonusPct / 100;
  const vipBonusPct = vipFactor === null ? null : vipFactor - 1;
  const baseFactor = completeBaseFactor(cashbackRate, whalePassBonus, vipBonusPct, clanBonusPct);
  const complete = localInputsValid && externalValid;
  const fullFactor = complete ? baseFactor * temporaryFactor * penaltyFactor : null;
  return {
    valid: localInputsValid,
    complete,
    knownLocalFactor,
    fullFactor,
    externalInputsValid: externalValid,
    components: { cashbackFactor, cashbackRate, whalePassFactor, whalePassBonus,
      temporaryFactor, penaltyFactor, vipFactor, vipBonusPct, clanFactor, clanBonusPct,
      baseFactor: complete ? baseFactor : null },
    temporaryStates: timers,
    whalePassActive,
    penalized,
    missingExternalInputs: externalValid ? [] : ["vipItems (vip_black_card, vip_starter_crown)", "clanIncomePct"],
    externalSource: externalValid ? externalIncomeRuntime.source || "runtime_external_state" : null,
    source: "local_save + inspected_react_runtime + verified_global_multiplier_formula",
    capturedAtMs: now,
    actionMode: "advisory_only",
    note: complete
      ? "Complete factor from the observed local save and live runtime state; not proof of server persistence."
      : "Known local subtotal only; external VIP/clan inputs remain unknown."
  };
}

/** Read the source-defined three-minute starter boost from the local save timestamp. */
export function buildStarterBoostSnapshot(save, capturedAtMs = Date.now(), sourceParameters = undefined) {
  const capturedAt = toFiniteNumber(capturedAtMs);
  const startedAt = toFiniteNumber(save?.stats?.startedAt);
  if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true ||
      capturedAt === null || capturedAt < 0 || startedAt === null || startedAt <= 0) {
    return { valid: false, active: null, clickMultiplier: null, passiveMultiplier: null,
      remainingSec: null, source: "local_save.stats.startedAt", capturedAtMs: capturedAt,
      actionMode: "advisory_only" };
  }
  if (sourceParameters !== undefined) {
    const params = sourceParameters?.valid === true ? sourceParameters.parameters?.starterBoost : null;
    if (!params || ![params.durationMs, params.clickMultiplier, params.passiveMultiplier].every(Number.isFinite) ||
        params.durationMs <= 0 || params.clickMultiplier <= 0 || params.passiveMultiplier <= 0) {
      return { valid: false, active: null, clickMultiplier: null, passiveMultiplier: null,
        remainingSec: null, reason: "source_starter_parameters_unavailable",
        source: "verified_runtime_source_parameters", capturedAtMs: capturedAt, actionMode: "advisory_only" };
    }
    const elapsed = capturedAt - startedAt;
    const active = elapsed >= 0 && elapsed < params.durationMs;
    return { valid: true, active, clickMultiplier: active ? params.clickMultiplier : 1,
      passiveMultiplier: active ? params.passiveMultiplier : 1,
      remainingSec: active ? Math.max(1, Math.ceil((params.durationMs - elapsed) / 1000)) : 0,
      source: "local_save.stats.startedAt + live_game_source_parameters",
      capturedAtMs: capturedAt, actionMode: "advisory_only" };
  }
  return { ...calculateStarterBoost(startedAt, capturedAt),
    source: "local_save.stats.startedAt", capturedAtMs: capturedAt,
    actionMode: "advisory_only" };
}

/**
 * Read explicit game-effect expiry timestamps without inventing missing defaults.
 * The result is observational only and does not imply a server-authoritative state.
 */
export function buildTimedGameEffects(save, capturedAtMs = Date.now()) {
  const now = toFiniteNumber(capturedAtMs);
  const validSave = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true;
  const readExpiry = (value, source) => {
    if (!validSave || now === null || now < 0 || value === null || value === undefined ||
        (typeof value === "string" && value.trim() === "")) {
      return { valid: false, active: null, remainingSec: null, expiresAtMs: null, source };
    }
    const expiry = toFiniteNumber(value);
    if (expiry === null || expiry < 0) {
      return { valid: false, active: null, remainingSec: null, expiresAtMs: null, source };
    }
    return { valid: true, active: expiry > now, remainingSec: Math.max(0, Math.ceil((expiry - now) / 1000)),
      expiresAtMs: expiry, source };
  };
  const effects = {};
  for (const key of ["feverUntil", "penaltyUntil", "bankFreezeUntil", "quizBoostUntil",
    "vipBoostUntil", "callBoostUntil", "wheelBoostUntil", "whalePassExpiresAtMs"]) {
    effects[key] = readExpiry(save?.[key], "local_save." + key);
  }
  effects.vaultBoost = readExpiry(save?.behaviorState?.vaultBoostUntilMs, "local_save.behaviorState.vaultBoostUntilMs");
  const auction = save?.activeAuctionBuff;
  if (!validSave || now === null || now < 0) {
    effects.activeAuctionBuff = { valid: false, active: null, remainingSec: null, expiresAtMs: null,
      relicId: null, passiveBoostPct: null, taxDiscountPct: null, source: "local_save.activeAuctionBuff" };
  } else if (auction === null) {
    effects.activeAuctionBuff = { valid: true, active: false, remainingSec: 0, expiresAtMs: 0,
      relicId: null, passiveBoostPct: 0, taxDiscountPct: 0, source: "local_save.activeAuctionBuff" };
  } else if (typeof auction === "object" && !Array.isArray(auction) &&
      typeof auction.relicId === "string" && auction.relicId.length > 0) {
    const expiry = readExpiry(auction.expiresAtMs, "local_save.activeAuctionBuff.expiresAtMs");
    const passive = toFiniteNumber(auction.passiveBoostPct);
    const tax = toFiniteNumber(auction.taxDiscountPct);
    const valid = expiry.valid && passive !== null && passive >= 0 && tax !== null && tax >= 0;
    effects.activeAuctionBuff = { valid, active: valid ? expiry.active : null,
      remainingSec: valid ? expiry.remainingSec : null, expiresAtMs: valid ? expiry.expiresAtMs : null,
      relicId: valid ? auction.relicId : null, passiveBoostPct: valid ? passive : null,
      taxDiscountPct: valid ? tax : null, source: "local_save.activeAuctionBuff" };
  } else {
    effects.activeAuctionBuff = { valid: false, active: null, remainingSec: null, expiresAtMs: null,
      relicId: null, passiveBoostPct: null, taxDiscountPct: null, source: "local_save.activeAuctionBuff" };
  }
  const vaultMultiplier = toFiniteNumber(save?.behaviorState?.vaultBoostMultiplier);
  effects.vaultBoost.multiplier = effects.vaultBoost.valid && vaultMultiplier !== null && vaultMultiplier >= 1
    ? vaultMultiplier : null;
  if (effects.vaultBoost.valid && effects.vaultBoost.multiplier === null) {
    effects.vaultBoost.valid = false;
    effects.vaultBoost.active = null;
    effects.vaultBoost.remainingSec = null;
  }
  return { valid: validSave && now !== null && now >= 0, capturedAtMs: now,
    source: "local_save_expiry_fields", actionMode: "advisory_only", effects };
}

/** Build an advisory-only purchase preview from one current local-save snapshot. */
export function buildProjectPurchasePreview(save, catalogue, capturedAtMs = Date.now(), sourceParameters = undefined) {
  const projects = readRecordCollection(save?.projectsOwned);
  const capturedAt = toFiniteNumber(capturedAtMs);
  const sourceCatalogue = sourceParameters === undefined ? catalogue :
    sourceParameters?.valid === true ? sourceParameters.parameters?.projectCatalogue : null;
  const valid = !!save && typeof save === "object" && !Array.isArray(save) &&
    save.hasStarted === true && Number.isFinite(save.balance) && save.balance >= 0 &&
    Number.isFinite(save.totalEarned) && save.totalEarned >= 0 &&
    Number.isInteger(save.prestigeCount) && save.prestigeCount >= 0 &&
    projects.valid && Array.isArray(sourceCatalogue) && capturedAt !== null && capturedAt >= 0;
  if (!valid || (sourceParameters !== undefined && sourceParameters?.valid !== true)) {
    return { valid: false, source: "local_save + verified_source_catalogue", capturedAtMs: capturedAt,
      actionMode: "advisory_only",
      reason: sourceParameters !== undefined && sourceParameters?.valid !== true
        ? "source_project_catalogue_unverified" : "incomplete_local_purchase_inputs",
      candidates: null };
  }
  return {
    valid: true,
    source: "local_save",
    capturedAtMs: capturedAt,
    actionMode: "advisory_only",
    reason: null,
    candidates: sourceCatalogue.map(item => ({
      id: item.id,
      name: item.name,
      category: item.category,
      ...evaluateProjectPurchase({
        id: item.id,
        balance: save.balance,
        totalEarned: save.totalEarned,
        prestigeCount: save.prestigeCount,
        projectsOwned: projects.value,
        catalogue
      })
    }))
  };
}

export function readRecordCollection(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { valid: false, count: null, value: null };
  }
  return { valid: true, count: Object.keys(value).length, value };
}

export function isLocalSaveStructurallyValid(save) {
  if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true) {
    return false;
  }
  const balance = toFiniteNumber(save.balance);
  return balance !== null && balance >= 0;
}

/**
 * Sum market value only for records with explicitly valid quantity and price.
 * Invalid records are excluded from the subtotal and counted as incomplete.
 */
export function sumOwnedMarketValue(collection) {
  if (!collection || typeof collection !== "object" || Array.isArray(collection)) {
    return { value: 0, complete: false, itemCount: 0, invalidCount: 0 };
  }
  let value = 0;
  let itemCount = 0;
  let invalidCount = 0;
  for (const item of Object.values(collection)) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      invalidCount++;
      continue;
    }
    const owned = toFiniteNumber(item.owned);
    const price = toFiniteNumber(item.price);
    if (owned === null || price === null || owned < 0 || price < 0) {
      invalidCount++;
      continue;
    }
    const itemValue = owned * price;
    if (!Number.isFinite(itemValue) || !Number.isFinite(value + itemValue)) {
      invalidCount++;
      continue;
    }
    value += itemValue;
    itemCount++;
  }
  return {
    value: Number.isFinite(value) ? value : 0,
    complete: invalidCount === 0,
    itemCount,
    invalidCount
  };
}

/** Value local player-company holdings only where both shares and a matching price are known. */
export function sumCompanyHoldingValue(holdings, companies) {
  if (!holdings || typeof holdings !== "object" || Array.isArray(holdings) ||
      !Array.isArray(companies)) {
    return { value: 0, complete: false, itemCount: 0, invalidCount: 0 };
  }
  const byId = new Map(companies.map(company => [String(company.companyId || ""), company]));
  let value = 0;
  let itemCount = 0;
  let invalidCount = 0;
  for (const [companyId, holding] of Object.entries(holdings)) {
    if (!holding || typeof holding !== "object" || Array.isArray(holding)) {
      invalidCount++;
      continue;
    }
    const shares = toFiniteNumber(holding.shares);
    const company = byId.get(String(companyId));
    const price = toFiniteNumber(company?.sharePrice);
    if (shares === null || price === null || shares < 0 || price < 0) {
      invalidCount++;
      continue;
    }
    const holdingValue = shares * price;
    if (!Number.isFinite(holdingValue) || !Number.isFinite(value + holdingValue)) {
      invalidCount++;
      continue;
    }
    value += holdingValue;
    itemCount++;
  }
  return {
    value: Number.isFinite(value) ? value : 0,
    complete: invalidCount === 0,
    itemCount,
    invalidCount
  };
}

/**
 * Capture browser-level runtime facts only. These do not prove game-state,
 * account identity, modal/busy state, or cloud persistence.
 */
export function collectBrowserRuntimeSignals(windowRef, documentRef, now = Date.now()) {
  const visibility = documentRef?.visibilityState;
  const readyState = documentRef?.readyState;
  let online = null;
  try {
    online = typeof windowRef?.navigator?.onLine === "boolean"
      ? windowRef.navigator.onLine
      : null;
  } catch {
    online = null;
  }
  return {
    observedAt: Number.isFinite(Number(now)) ? Number(now) : null,
    pageVisible: visibility === "visible" ? true : visibility === "hidden" ? false : null,
    online,
    documentReady: readyState === "complete" || readyState === "interactive"
      ? true
      : readyState === "loading" ? false : null,
    busy: null,
    activeModal: null,
    identityVerified: null,
    persistenceReady: null,
    stateVerified: null
  };
}

/** Read daily claim eligibility only when the save contains valid game day keys. */
export function getDailyRewardAvailability(dailyReward, expectedDayKey) {
  if (!dailyReward || typeof dailyReward !== "object" || Array.isArray(dailyReward) ||
      typeof expectedDayKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(expectedDayKey)) {
    return { valid: false, dailyClaimAvailable: null, wheelAvailable: null };
  }
  const validKey = value => typeof value === "string" &&
    (value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value));
  if (!validKey(dailyReward.lastClaimDayKey) || !validKey(dailyReward.lastWheelSpinDayKey)) {
    return { valid: false, dailyClaimAvailable: null, wheelAvailable: null };
  }
  return {
    valid: true,
    dailyClaimAvailable: dailyReward.lastClaimDayKey !== expectedDayKey,
    wheelAvailable: dailyReward.lastWheelSpinDayKey !== expectedDayKey
  };
}


/**
 * Describes the game-owned local player-company cache without claiming it is a
 * complete market feed. The game stores owned companies plus at most 80 other
 * companies in this cache; ownerUid is a local cache label, not authenticated
 * identity evidence.
 */
export function splitCompanyMarketCache(cache, now = Date.now()) {
  if (!cache || typeof cache !== "object" || Array.isArray(cache) ||
      !Array.isArray(cache.list)) {
    return {
      valid: false,
      source: "egp_empire_player_companies_v3",
      coverage: "unknown",
      ownerUidPresent: false,
      ownedCompanies: [],
      marketCandidates: [],
      fetchedAt: null,
      ageMs: null,
      fresh: false
    };
  }
  const fetchedAt = toFiniteNumber(cache.fetchedAt);
  const current = toFiniteNumber(now);
  const ownerUid = typeof cache.ownerUid === "string" ? cache.ownerUid.trim() : "";
  const ownerUidPresent = ownerUid.length > 0;
  if (!ownerUidPresent) {
    return {
      valid: fetchedAt !== null && fetchedAt > 0,
      source: "egp_empire_player_companies_v3",
      coverage: "unknown",
      ownerUidPresent: false,
      ownedCompanies: [],
      marketCandidates: [],
      fetchedAt,
      ageMs: fetchedAt !== null && current !== null ? current - fetchedAt : null,
      fresh: false
    };
  }
  const rows = cache.list.filter(row => row && typeof row === "object" &&
    !Array.isArray(row) && typeof row.companyId === "string" && row.companyId.length > 0);
  const unique = new Map(rows.map(row => [row.companyId, row]));
  const companies = Array.from(unique.values());
  const ownedCompanies = companies.filter(row => row.founderId === ownerUid);
  const marketCandidates = companies.filter(row =>
    typeof row.founderId === "string" && row.founderId.length > 0 &&
    row.founderId !== ownerUid
  );
  const ageMs = fetchedAt !== null && current !== null ? current - fetchedAt : null;
  return {
    valid: fetchedAt !== null && fetchedAt > 0,
    source: "egp_empire_player_companies_v3",
    coverage: "partial_non_owned_capped_at_80",
    ownerUidPresent: true,
    ownedCompanies,
    marketCandidates: marketCandidates.map(row => ({
      ...row,
      sourceFieldsVerified: false,
      cashflowVerified: false,
      sourceFieldStatus: "normalized_local_cache_not_raw_db"
    })),
    fetchedAt,
    ageMs,
    fresh: isCompanyCacheFresh(fetchedAt, current ?? NaN)
  };
}
