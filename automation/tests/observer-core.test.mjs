import test from "node:test";
import assert from "node:assert/strict";
import { isMissionStateForDay } from "../observer-core.mjs";

test("daily mission cache follows the game's local calendar day", () => {
  const state = { dayKey: "2026-12-04", completed: {}, claimed: {} };
  assert.equal(isMissionStateForDay(state, "2026-12-04"), true);
  assert.equal(isMissionStateForDay(state, "2026-12-03"), false);
});

test("daily mission cache rejects malformed or missing state", () => {
  assert.equal(isMissionStateForDay(null, "2026-12-04"), false);
  assert.equal(isMissionStateForDay([], "2026-12-04"), false);
  assert.equal(isMissionStateForDay({ dayKey: "not-a-day" }, "2026-12-04"), false);
  assert.equal(isMissionStateForDay({ dayKey: "2026-12-04" }, "invalid"), false);
});


test("company cache is fresh only within the verified 18-minute refresh window", async () => {
  const { isCompanyCacheFresh } = await import("../observer-core.mjs");
  const now = 2_000_000;
  assert.equal(isCompanyCacheFresh(now - 18 * 60 * 1000, now), true);
  assert.equal(isCompanyCacheFresh(now - 18 * 60 * 1000 - 1, now), false);
  assert.equal(isCompanyCacheFresh(now + 1, now), false);
  assert.equal(isCompanyCacheFresh(0, now), false);
});

test("numeric normalization distinguishes a real zero from missing or invalid data", async () => {
  const { toFiniteNumber } = await import("../observer-core.mjs");
  assert.equal(toFiniteNumber(0), 0);
  assert.equal(toFiniteNumber("0"), 0);
  assert.equal(toFiniteNumber(null), null);
  assert.equal(toFiniteNumber(undefined), null);
  assert.equal(toFiniteNumber(""), null);
  assert.equal(toFiniteNumber("   "), null);
  assert.equal(toFiniteNumber(true), null);
  assert.equal(toFiniteNumber("not-a-number"), null);
  assert.equal(toFiniteNumber("12.5"), 12.5);
});
