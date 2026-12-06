import test from "node:test";
import assert from "node:assert/strict";
import { selectNextAction, canRetryAfterAmbiguousResult } from "../decision-core.mjs";

const trustedContext = {
  busy: false, pageVisible: true, online: true,
  persistenceReady: true, stateVerified: true,
  identityVerified: true, activeModal: false,
  balance: 100, reserve: 0, now: 1000
};

const safeAction = {
  id: "daily_claim",
  priority: 900,
  expectedNetValue: 1000,
  spendAmount: 0,
  cooldownUntil: 0,
  requiresInternet: false,
  requiresAuth: false,
  requiresServerConfirm: false,
  risk: "low",
  verified: true,
  preconditionsMet: true
};

test("scheduler blocks all mutations until persistence is verified", () => {
  const result = selectNextAction([safeAction], { ...trustedContext, persistenceReady: false });
  assert.equal(result.action, null);
  assert.deepEqual(result.blocked, ["persistence_unverified"]);
});

test("scheduler serializes and blocks when busy, hidden, offline or modal is active", () => {
  for (const context of [
    { busy: true },
    { pageVisible: false },
    { online: false },
    { activeModal: true }
  ]) {
    assert.equal(selectNextAction([safeAction], { ...trustedContext, ...context }).action, null);
  }
});

test("online scheduler requires explicit finite balance and reserve", () => {
  for (const patch of [
    { balance: undefined },
    { reserve: undefined },
    { balance: "unknown" },
    { reserve: 101 }
  ]) {
    const result = selectNextAction([safeAction], { ...trustedContext, ...patch });
    assert.equal(result.action, null);
    assert.ok(result.blocked.includes("balance_or_reserve_unverified"));
  }
});

test("online scheduler rejects candidates with missing or invalid spend and return", () => {
  for (const patch of [
    { spendAmount: undefined },
    { spendAmount: -1 },
    { expectedNetValue: undefined },
    { expectedNetValue: "unknown" }
  ]) {
    const result = selectNextAction([{ ...safeAction, ...patch }], trustedContext);
    assert.equal(result.action, null);
  }
});

test("scheduler chooses highest priority verified eligible candidate", () => {
  const result = selectNextAction([
    { ...safeAction, id: "lower", priority: 10 },
    { ...safeAction, id: "higher", priority: 20 },
    { ...safeAction, id: "unverified", priority: 1000, verified: false }
  ], { ...trustedContext, maxRisk: "low" });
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
    ...trustedContext,
    balance: 100, reserve: 50, maxRisk: "medium", authenticated: false
  });
  assert.equal(result.action.id, "eligible");
});

test("ambiguous retry is denied until server reconciliation is complete", () => {
  assert.equal(canRetryAfterAmbiguousResult({ serverReconciled: false, actionIdMatches: true, stateMatchesExpected: false }), false);
  assert.equal(canRetryAfterAmbiguousResult({ serverReconciled: true, actionIdMatches: true, stateMatchesExpected: false }), true);
  assert.equal(canRetryAfterAmbiguousResult({ serverReconciled: true, actionIdMatches: true, stateMatchesExpected: true }), false);
});

test("online scheduler rejects candidates with unknown dependency declarations", () => {
  for (const patch of [
    { requiresInternet: undefined },
    { requiresAuth: undefined },
    { requiresServerConfirm: undefined }
  ]) {
    const result = selectNextAction([{ ...safeAction, ...patch }], {
      ...trustedContext, maxRisk: "low", balance: 100, reserve: 0
    });
    assert.equal(result.action, null);
  }
});

test("scheduler requires both trusted game state and verified account identity", () => {
  const base = { ...trustedContext };
  assert.equal(selectNextAction([safeAction], { ...base, stateVerified: false }).action, null);
  assert.deepEqual(selectNextAction([safeAction], { ...base, stateVerified: false }).blocked, ["game_state_unverified"]);
  assert.equal(selectNextAction([safeAction], { ...base, identityVerified: false }).action, null);
  assert.deepEqual(selectNextAction([safeAction], { ...base, identityVerified: false }).blocked, ["account_identity_unverified"]);
});


test("scheduler fails closed when any runtime safety signal is missing", () => {
  const result = selectNextAction([safeAction], {});
  assert.equal(result.action, null);
  assert.deepEqual(result.blocked, [
    "busy", "page_hidden", "offline", "persistence_unverified",
    "game_state_unverified", "account_identity_unverified", "modal_active",
    "balance_or_reserve_unverified"
  ]);
});


test("explicit local-only mode works offline without cloud persistence or authenticated identity", () => {
  const local = {
    id: "local_project_upgrade", localOnly: true, requiresInternet: false,
    requiresAuth: false, requiresServerConfirm: false,
    priority: 50, expectedNetValue: 500, spendAmount: 10, cooldownUntil: 0,
    risk: "low", verified: true, preconditionsMet: true
  };
  const social = {
    ...local, id: "online_robbery", localOnly: false,
    requiresInternet: true, requiresAuth: true, requiresServerConfirm: true,
    priority: 1000
  };
  const result = selectNextAction([social, local], {
    localOnlyMode: true, localSaveVerified: true,
    busy: false, pageVisible: true, stateVerified: true, activeModal: false,
    online: false, persistenceReady: false, identityVerified: false,
    balance: 100, reserve: 20, maxRisk: "low"
  });
  assert.equal(result.action.id, "local_project_upgrade");
  assert.deepEqual(result.blocked, []);
});

test("local-only mode fails closed without a valid local save and rejects online actions", () => {
  const local = {
    id: "local_project_upgrade", localOnly: true, priority: 50,
    expectedNetValue: 500, spendAmount: 10, risk: "low",
    verified: true, preconditionsMet: true
  };
  const result = selectNextAction([local], {
    localOnlyMode: true, localSaveVerified: false,
    busy: false, pageVisible: true, stateVerified: true, activeModal: false,
    balance: 100, reserve: 20, now: 1000
  });
  assert.equal(result.action, null);
  assert.deepEqual(result.blocked, ["local_save_unverified"]);
});

test("local-only planning requires an explicit verified balance and reserve", () => {
  const local = {
    id: "local_project_upgrade", localOnly: true,
    requiresInternet: false, requiresAuth: false, requiresServerConfirm: false,
    priority: 50, expectedNetValue: 500, spendAmount: 0, cooldownUntil: 0, risk: "low",
    verified: true, preconditionsMet: true
  };
  const base = {
    localOnlyMode: true, localSaveVerified: true,
    busy: false, pageVisible: true, stateVerified: true, activeModal: false,
    balance: 100, reserve: 20, now: 1000
  };
  for (const patch of [
    { balance: undefined },
    { reserve: undefined },
    { balance: "unknown" },
    { reserve: 101 }
  ]) {
    const result = selectNextAction([local], { ...base, ...patch });
    assert.equal(result.action, null);
    assert.ok(result.blocked.includes("balance_or_reserve_unverified"));
  }
});

test("local-only planning rejects candidates with missing or invalid cost and return", () => {
  const base = {
    id: "local_project_upgrade", localOnly: true,
    requiresInternet: false, requiresAuth: false, requiresServerConfirm: false,
    priority: 50, expectedNetValue: 500, spendAmount: 10, cooldownUntil: 0, risk: "low",
    verified: true, preconditionsMet: true
  };
  const context = {
    localOnlyMode: true, localSaveVerified: true,
    busy: false, pageVisible: true, stateVerified: true, activeModal: false,
    balance: 100, reserve: 20, now: 1000
  };
  for (const patch of [
    { spendAmount: undefined },
    { spendAmount: -1 },
    { expectedNetValue: undefined },
    { expectedNetValue: "unknown" }
  ]) {
    const result = selectNextAction([{ ...base, ...patch }], context);
    assert.equal(result.action, null);
  }
});

test("local-only planning requires explicit false declarations for online dependencies", () => {
  const local = {
    id: "local_project_upgrade", localOnly: true,
    requiresInternet: false, requiresAuth: false, requiresServerConfirm: false,
    priority: 50, expectedNetValue: 500, spendAmount: 10, cooldownUntil: 0, risk: "low",
    verified: true, preconditionsMet: true
  };
  const context = {
    localOnlyMode: true, localSaveVerified: true,
    busy: false, pageVisible: true, stateVerified: true, activeModal: false,
    balance: 100, reserve: 20, now: 1000
  };
  for (const patch of [
    { requiresInternet: undefined },
    { requiresAuth: true },
    { requiresServerConfirm: undefined }
  ]) {
    assert.equal(selectNextAction([{ ...local, ...patch }], context).action, null);
  }
});



test("scheduler rejects missing and malformed cooldown timestamps", () => {
  const { cooldownUntil, ...missing } = safeAction;
  assert.equal(selectNextAction([missing], trustedContext).action, null);
  assert.equal(selectNextAction([{ ...safeAction, cooldownUntil: "unknown" }], trustedContext).action, null);
});
