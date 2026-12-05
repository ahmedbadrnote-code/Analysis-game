/** Pure validation helpers for observer-collected game state. */
import { evaluateProjectPurchase, calculateStarterBoost, FINANCIAL_POLICIES } from "./economy-core.mjs";
export function isMissionStateForDay(value, expectedDayKey) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if (typeof expectedDayKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(expectedDayKey)) return false;
  return value.dayKey === expectedDayKey;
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
export function buildCardCashbackSnapshot(save, capturedAtMs = Date.now()) {
  const now = toFiniteNumber(capturedAtMs);
  const earned = toFiniteNumber(save?.totalEarned);
  const valid = !!save && typeof save === "object" && !Array.isArray(save) &&
    save.hasStarted === true && now !== null && now >= 0 && earned !== null && earned >= 0;
  if (!valid) {
    return { valid: false, tier: null, label: null, cashbackRate: null, cashbackFactor: null,
      totalEarned: null, source: "local_save.totalEarned", capturedAtMs: now, actionMode: "advisory_only" };
  }
  const tiers = [
    { tier: 0, label: "Classic Meeza", threshold: 0, cashbackRate: 0 },
    { tier: 1, label: "Bronze Plus", threshold: 85_000, cashbackRate: 0.01 },
    { tier: 2, label: "Gold", threshold: 750_000, cashbackRate: 0.025 },
    { tier: 3, label: "Platinum", threshold: 18_000_000, cashbackRate: 0.045 },
    { tier: 4, label: "Titanium", threshold: 450_000_000, cashbackRate: 0.07 },
    { tier: 5, label: "World Elite", threshold: 10_000_000_000, cashbackRate: 0.10 },
    { tier: 6, label: "Royal Diamond", threshold: 110_000_000_000, cashbackRate: 0.13 },
    { tier: 7, label: "Sovereign Emerald", threshold: 750_000_000_000, cashbackRate: 0.16 },
    { tier: 8, label: "Nile Imperial", threshold: 3_200_000_000_000, cashbackRate: 0.19 },
    { tier: 9, label: "Imperial Black 12T", threshold: 15_000_000_000_000, cashbackRate: 0.22 }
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
export function buildFinancialPolicySnapshot(save, capturedAtMs = Date.now()) {
  const now = toFiniteNumber(capturedAtMs);
  const validSave = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true;
  const policyId = typeof save?.financialPolicy === "string" ? save.financialPolicy : null;
  const policy = policyId ? FINANCIAL_POLICIES[policyId] : null;
  const cooldown = save?.policyCooldownUntilMs;
  const cooldownAt = cooldown === null || cooldown === undefined || cooldown === "" ? null : toFiniteNumber(cooldown);
  const cooldownValid = cooldownAt !== null && cooldownAt >= 0 && now !== null && now >= 0;
  return {
    valid: validSave && now !== null && now >= 0 && !!policy,
    policyId: validSave && policy ? policyId : null,
    clickMultiplier: validSave && policy ? policy.clickMult : null,
    passiveMultiplier: validSave && policy ? policy.passiveMult : null,
    taxMultiplier: validSave && policy ? policy.taxMult : null,
    cooldownValid: validSave && cooldownValid,
    cooldownActive: validSave && cooldownValid ? cooldownAt > now : null,
    cooldownRemainingSec: validSave && cooldownValid ? Math.max(0, Math.ceil((cooldownAt - now) / 1000)) : null,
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
export function buildBasePassiveIncomeSnapshot(save, externalRuntime, catalogue) {
  const invalid = reason => ({ valid: false, reason, projectIncomePerSec: null,
    synergyLevel: null, synergyMultiplier: null, projectIncomeAfterSynergyPerSec: null,
    companyStockDividendsPerSec: null, externalCompanyDividendsPerSec: null,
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
  let companyStockDividendsPerSec = 0;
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
      companyStockDividendsPerSec += shares * dividend;
    }
  }
  const synergyMultiplier = 1 + synergyLevel * 0.05;
  const projectIncomeAfterSynergyPerSec = projectIncomePerSec * synergyMultiplier;
  const externalCompanyDividendsPerSec = externalRuntime.companyDividendPerSec;
  const basePassivePerSec = projectIncomeAfterSynergyPerSec +
    companyStockDividendsPerSec + externalCompanyDividendsPerSec;
  if (![projectIncomePerSec, companyStockDividendsPerSec, basePassivePerSec].every(Number.isFinite)) {
    return invalid("base_income_overflow");
  }
  return { valid: true, reason: null, projectIncomePerSec, synergyLevel, synergyMultiplier,
    projectIncomeAfterSynergyPerSec, companyStockDividendsPerSec, externalCompanyDividendsPerSec,
    basePassivePerSec, source: "local_save + react_runtime + verified_project_catalogue",
    actionMode: "advisory_only" };
}

/**
 * Read the game's external income state from its current React hook tree.
 * This is a read-only, fail-closed adapter tied to the inspected app structure.
 * It is not a stable public API or proof of server persistence.
 */
export function readReactExternalIncomeState(rootElement, capturedAtMs = Date.now()) {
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
    while (hook && typeof hook === "object" && hookGuard++ < 200) {
      const value = hook.memoizedState;
      if (value && typeof value === "object" && !Array.isArray(value) &&
          Object.prototype.hasOwnProperty.call(value, "vipItems") &&
          Object.prototype.hasOwnProperty.call(value, "clanIncomePct") &&
          Object.prototype.hasOwnProperty.call(value, "companyDividendPerSec") &&
          Object.prototype.hasOwnProperty.call(value, "companyPortfolioValue")) {
        matches.push(value);
      }
      hook = hook.next;
    }
    if (fiber.sibling) stack.push(fiber.sibling);
    if (fiber.child) stack.push(fiber.child);
  }
  if (stack.length) return invalid("react_tree_scan_limit");
  if (matches.length !== 1) return invalid(matches.length ? "ambiguous_external_state" : "external_state_not_found");
  const state = matches[0];
  if (!Array.isArray(state.vipItems) || state.vipItems.length > 10 ||
      !state.vipItems.every(item => typeof item === "string" && allowedVipItems.has(item)) ||
      !Number.isFinite(state.clanIncomePct) || state.clanIncomePct < 0) {
    return invalid("external_state_malformed");
  }
  return {
    valid: true,
    vipItems: [...new Set(state.vipItems)],
    clanIncomePct: state.clanIncomePct,
    capturedAtMs: capturedAt,
    source: "react_fiber.game_external_boost_state",
    trust: "runtime_observed_not_server_persistence_proof",
    actionMode: "advisory_only"
  };
}

/**
 * Compute only the locally provable portion of the game's global-income multiplier.
 * VIP entitlements and clan income are supplied by separate authenticated runtime state,
 * which this read-only observer cannot currently access; they remain explicitly unknown.
 */
export function buildGlobalIncomeFactorPreview(save, cardCashback, timedEffects, capturedAtMs = Date.now(), externalIncomeRuntime = null) {
  const now = toFiniteNumber(capturedAtMs);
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
    ? Math.min(1.85, (timers.quizBoostUntil ? 1.2 : 1) *
      (timers.vipBoostUntil ? 1.35 : 1) * (timers.callBoostUntil ? 1.22 : 1) *
      (timers.wheelBoostUntil ? 1.3 : 1))
    : null;
  const cashbackFactor = cardCashback?.valid === true ? cardCashback.cashbackFactor : null;
  const whalePassFactor = whalePassActive === null ? null : (whalePassActive ? 1.2 : 1);
  const penaltyFactor = penalized === null ? null : (penalized ? 0.55 : 1);
  const knownLocalFactor = localInputsValid
    ? cashbackFactor * whalePassFactor * temporaryFactor * penaltyFactor
    : null;
  const externalValid = externalIncomeRuntime?.valid === true &&
    Array.isArray(externalIncomeRuntime.vipItems) &&
    Number.isFinite(externalIncomeRuntime.clanIncomePct) &&
    externalIncomeRuntime.clanIncomePct >= 0;
  const vipItems = externalValid ? externalIncomeRuntime.vipItems : null;
  const vipFactor = externalValid
    ? 1 + (vipItems.includes("vip_black_card") ? 0.3 : 0) +
      (vipItems.includes("vip_starter_crown") ? 0.15 : 0)
    : null;
  const clanFactor = externalValid
    ? 1 + Math.min(20, Math.max(0, externalIncomeRuntime.clanIncomePct)) / 100
    : null;
  const complete = localInputsValid && externalValid;
  const fullFactor = complete ? knownLocalFactor * vipFactor * clanFactor : null;
  return {
    valid: localInputsValid,
    complete,
    knownLocalFactor,
    fullFactor,
    externalInputsValid: externalValid,
    components: { cashbackFactor, whalePassFactor, temporaryFactor, penaltyFactor, vipFactor, clanFactor },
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
export function buildStarterBoostSnapshot(save, capturedAtMs = Date.now()) {
  const capturedAt = toFiniteNumber(capturedAtMs);
  const startedAt = toFiniteNumber(save?.stats?.startedAt);
  if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true ||
      capturedAt === null || capturedAt < 0 || startedAt === null || startedAt <= 0) {
    return { valid: false, active: null, clickMultiplier: null, passiveMultiplier: null,
      remainingSec: null, source: "local_save.stats.startedAt", capturedAtMs: capturedAt,
      actionMode: "advisory_only" };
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
export function buildProjectPurchasePreview(save, catalogue, capturedAtMs = Date.now()) {
  const projects = readRecordCollection(save?.projectsOwned);
  const capturedAt = toFiniteNumber(capturedAtMs);
  const valid = !!save && typeof save === "object" && !Array.isArray(save) &&
    save.hasStarted === true && Number.isFinite(save.balance) && save.balance >= 0 &&
    Number.isFinite(save.totalEarned) && save.totalEarned >= 0 &&
    Number.isInteger(save.prestigeCount) && save.prestigeCount >= 0 &&
    projects.valid && Array.isArray(catalogue) && capturedAt !== null && capturedAt >= 0;
  if (!valid) {
    return { valid: false, source: "local_save", capturedAtMs: capturedAt,
      actionMode: "advisory_only", reason: "incomplete_local_purchase_inputs", candidates: null };
  }
  return {
    valid: true,
    source: "local_save",
    capturedAtMs: capturedAt,
    actionMode: "advisory_only",
    reason: null,
    candidates: catalogue.map(item => ({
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
