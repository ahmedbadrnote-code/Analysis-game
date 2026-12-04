import test from "node:test";
import assert from "node:assert/strict";
import { selectNextAction, canRetryAfterAmbiguousResult } from "../decision-core.mjs";

const safeAction = {
  id: "daily_claim",
  priority: 900,
  expectedNetValue: 1000,
  spendAmount: 0,
  risk: "low",
  verified: true,
  preconditionsMet: true
};

test("scheduler blocks all mutations until persistence is verified", () => {
  const result = selectNextAction([safeAction], { online: true, pageVisible: true, persistenceReady: false });
  assert.equal(result.action, null);
  assert.deepEqual(result.blocked, ["persistence_unverified", "game_state_unverified", "account_identity_unverified"]);
});

test("scheduler serializes and blocks when busy, hidden, offline or modal is active", () => {
  for (const context of [
    { busy: true },
    { pageVisible: false },
    { online: false },
    { activeModal: true }
  ]) {
    assert.equal(selectNextAction([safeAction], { ...context, persistenceReady: true }).action, null);
  }
});

test("scheduler chooses highest priority verified eligible candidate", () => {
  const result = selectNextAction([
    { ...safeAction, id: "lower", priority: 10 },
    { ...safeAction, id: "higher", priority: 20 },
    { ...safeAction, id: "unverified", priority: 1000, verified: false }
  ], { persistenceReady: true, stateVerified: true, identityVerified: true, online: true, pageVisible: true, maxRisk: "low" });
  assert.equal(result.action.id, "higher");
});

test("scheduler respects reserve, exclusions, risk and authentication", () => {
  const candidates = [
    { ...safeAction, id: "too_expensive", spendAmount: 90 },
    { ...safeAction, id: "excluded", excluded: true },
    { ...safeAction, id: "risky", risk: "high" },
    { ...safeAction, id: "auth", requiresAuth: true },
    { ...safeAction, id: "eligible", spendAmount: 40 }
  ];
  const result = selectNextAction(candidates, {
    persistenceReady: true, stateVerified: true, identityVerified: true, online: true, pageVisible: true,
    balance: 100, reserve: 50, maxRisk: "medium", authenticated: false
  });
  assert.equal(result.action.id, "eligible");
});

test("ambiguous retry is denied until server reconciliation is complete", () => {
  assert.equal(canRetryAfterAmbiguousResult({ serverReconciled: false, actionIdMatches: true, stateMatchesExpected: false }), false);
  assert.equal(canRetryAfterAmbiguousResult({ serverReconciled: true, actionIdMatches: true, stateMatchesExpected: false }), true);
  assert.equal(canRetryAfterAmbiguousResult({ serverReconciled: true, actionIdMatches: true, stateMatchesExpected: true }), false);
});

test("scheduler requires both trusted game state and verified account identity", () => {
  const base = { persistenceReady: true, online: true, pageVisible: true, stateVerified: true, identityVerified: true };
  assert.equal(selectNextAction([safeAction], { ...base, stateVerified: false }).action, null);
  assert.deepEqual(selectNextAction([safeAction], { ...base, stateVerified: false }).blocked, ["game_state_unverified"]);
  assert.equal(selectNextAction([safeAction], { ...base, identityVerified: false }).action, null);
  assert.deepEqual(selectNextAction([safeAction], { ...base, identityVerified: false }).blocked, ["account_identity_unverified"]);
});
