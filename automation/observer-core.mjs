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
