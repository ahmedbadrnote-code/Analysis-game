import test from "node:test";
import assert from "node:assert/strict";
import { isMissionStateForDay } from "../observer-core.mjs";

test("daily mission cache follows the game-provided Cairo day key", () => {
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
