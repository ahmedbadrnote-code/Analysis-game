/** Pure validation helpers for observer-collected game state. */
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
