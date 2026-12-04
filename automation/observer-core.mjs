/** Pure validation helpers for observer-collected game state. */
export function isMissionStateForDay(value, expectedDayKey) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if (typeof expectedDayKey !== "string" || !/^\\d{4}-\\d{2}-\\d{2}$/.test(expectedDayKey)) return false;
  return value.dayKey === expectedDayKey;
}
