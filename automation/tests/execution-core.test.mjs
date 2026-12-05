import test from "node:test";
import assert from "node:assert/strict";
import { createExecutionController, validateExecutionIntent } from "../execution-core.mjs";

const now = 1_800_000_000_000;
const candidate = {
  id: "local-upgrade-level-1", verified: true, preconditionsMet: true,
  localOnly: true, requiresInternet: false, requiresAuth: false,
  requiresServerConfirm: false, risk: "low", spendAmount: 20
};
const context = {
  executionEnabled: true, sourceCompatibilityVerified: true, busy: false,
  pageVisible: true, stateVerified: true, localSaveVerified: true,
  activeModal: false, nowMs: now, capturedAtMs: now - 100,
  maxSnapshotAgeMs: 2_000, balance: 100, reserve: 50
};

test("execution intent requires every explicit local-only and runtime safety signal", () => {
  assert.deepEqual(validateExecutionIntent(candidate, context), { eligible: true, blocked: [] });
  for (const [key, value] of [
    ["executionEnabled", false], ["sourceCompatibilityVerified", false],
    ["busy", true], ["pageVisible", false], ["stateVerified", false],
    ["localSaveVerified", false], ["activeModal", true]
  ]) {
    const result = validateExecutionIntent(candidate, { ...context, [key]: value });
    assert.equal(result.eligible, false, key);
    assert.ok(result.blocked.length > 0, key);
  }
});

test("unknown dependency declarations, non-local actions and non-low risk are blocked", () => {
  for (const changed of [
    { requiresInternet: undefined }, { requiresAuth: true },
    { requiresServerConfirm: true }, { localOnly: false }, { risk: "medium" }
  ]) assert.equal(validateExecutionIntent({ ...candidate, ...changed }, context).eligible, false);
});

test("stale snapshots and reserve violations are blocked", () => {
  assert.ok(validateExecutionIntent(candidate, { ...context, capturedAtMs: now - 5_000 }).blocked.includes("snapshot_stale_or_unverified"));
  assert.ok(validateExecutionIntent(candidate, { ...context, reserve: 95 }).blocked.includes("reserve_or_spend_invalid"));
});

test("executor never calls an adapter when preflight fails", async () => {
  const executor = createExecutionController();
  let calls = 0;
  const result = await executor.execute({
    candidate, context: { ...context, sourceCompatibilityVerified: false },
    adapter: { perform: async () => { calls++; return { dispatched: true }; }, verify: async () => ({ confirmed: true }) }
  });
  assert.equal(result.status, "blocked");
  assert.equal(calls, 0);
});

test("executor performs one action then requires positive post-action verification", async () => {
  const events = [];
  const executor = createExecutionController({ onEvent: event => events.push(event.type) });
  let performed = 0;
  const result = await executor.execute({
    candidate, context,
    adapter: {
      perform: async () => { performed++; return { dispatched: true, marker: "one" }; },
      verify: async ({ dispatched }) => ({ confirmed: dispatched.marker === "one", evidence: "state-delta" })
    }
  });
  assert.equal(result.status, "confirmed");
  assert.equal(performed, 1);
  assert.equal(executor.status().completedIntentCount, 1);
  assert.ok(events.includes("execution.confirmed"));
});

test("ambiguous outcomes are quarantined and never automatically retried", async () => {
  const executor = createExecutionController();
  let performed = 0;
  const adapter = {
    perform: async () => { performed++; throw new Error("connection lost after dispatch"); },
    verify: async () => ({ confirmed: false })
  };
  const first = await executor.execute({ candidate, context, adapter });
  const second = await executor.execute({ candidate, context, adapter });
  assert.equal(first.status, "ambiguous");
  assert.equal(second.status, "blocked");
  assert.deepEqual(second.blocked, ["ambiguous_intent_requires_external_reconciliation"]);
  assert.equal(performed, 1);
});

test("confirmed intent IDs cannot be executed twice in one session", async () => {
  const executor = createExecutionController();
  let performed = 0;
  const adapter = {
    perform: async () => { performed++; return { dispatched: true }; },
    verify: async () => ({ confirmed: true })
  };
  await executor.execute({ candidate, context, adapter });
  const second = await executor.execute({ candidate, context, adapter });
  assert.equal(second.status, "blocked");
  assert.deepEqual(second.blocked, ["duplicate_completed_intent"]);
  assert.equal(performed, 1);
});

test("concurrent calls are serialized", async () => {
  const executor = createExecutionController();
  let release;
  let performed = 0;
  const wait = new Promise(resolve => { release = resolve; });
  const first = executor.execute({
    candidate, context,
    adapter: {
      perform: async () => { performed++; await wait; return { dispatched: true }; },
      verify: async () => ({ confirmed: true })
    }
  });
  await Promise.resolve();
  const second = await executor.execute({
    candidate: { ...candidate, id: "another-intent" }, context,
    adapter: { perform: async () => { performed++; return { dispatched: true }; }, verify: async () => ({ confirmed: true }) }
  });
  assert.equal(second.reason, "executor_busy");
  release();
  assert.equal((await first).status, "confirmed");
  assert.equal(performed, 1);
});
