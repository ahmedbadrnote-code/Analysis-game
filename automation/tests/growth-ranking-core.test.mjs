import test from "node:test";
import assert from "node:assert/strict";
import { normalizeGrowthCandidate, rankGrowthCandidates } from "../growth-ranking-core.mjs";

const local = {
  id: "project_a", category: "passive_project", localOnly: true, requiresInternet: false, requiresAuth: false, requiresServerConfirm: false,
  verified: true, preconditionsMet: true, risk: "low",
  cost: 100, expectedNetValuePerHour: 50, confidence: 0.9, cooldownUntilMs: 0,
  metricBasis: "after_tax_recurring_cashflow", capturedAtMs: 1000, valuationHorizonHours: 24
};

test("ranks candidates by confidence-adjusted net EGP per hour", () => {
  const result = rankGrowthCandidates([
    { ...local, id: "slower", expectedNetValuePerHour: 40 },
    { ...local, id: "faster", expectedNetValuePerHour: 60, confidence: 0.8 }
  ], { localOnlyMode: true, balance: 1000, reserve: 100, maxRisk: "low", horizonHours: 24, nowMs: 1000 });
  assert.equal(result.best.id, "faster");
  assert.equal(result.count, 2);
  assert.equal(result.executionEnabled, false);
});

test("rejects missing confidence, unverified and excluded candidates", () => {
  assert.equal(normalizeGrowthCandidate({ ...local, confidence: undefined }, { balance: 1000, reserve: 0 }), null);
  assert.equal(normalizeGrowthCandidate({ ...local, verified: false, confidence: 1 }, { balance: 1000, reserve: 0 }), null);
  assert.equal(normalizeGrowthCandidate({ ...local, excluded: true }, { balance: 1000, reserve: 0 }), null);
});

test("local-only mode rejects social and server-dependent actions", () => {
  assert.equal(normalizeGrowthCandidate({
    ...local, localOnly: false, requiresInternet: true
  }, { localOnlyMode: true, balance: 1000, reserve: 0, nowMs: 1000 }), null);
  assert.equal(normalizeGrowthCandidate({
    ...local, requiresServerConfirm: true
  }, { localOnlyMode: true, balance: 1000, reserve: 0, nowMs: 1000 }), null);
});

test("all growth candidates must explicitly declare internet, auth and server dependencies", () => {
  for (const patch of [
    { requiresInternet: undefined },
    { requiresAuth: undefined },
    { requiresServerConfirm: undefined }
  ]) {
    assert.equal(normalizeGrowthCandidate({ ...local, ...patch }, {
      localOnlyMode: false, online: true, identityVerified: true,
      serverConfirmationAvailable: true, balance: 1000, reserve: 0, nowMs: 1000
    }), null);
  }
});

test("online mode requires the relevant network, identity and settlement evidence", () => {
  const online = { ...local, localOnly: false, requiresInternet: true, requiresAuth: true, requiresServerConfirm: true };
  assert.equal(normalizeGrowthCandidate(online, { balance: 1000, reserve: 0, online: true, nowMs: 1000 }), null);
  assert.ok(normalizeGrowthCandidate(online, {
    balance: 1000, reserve: 0, online: true, identityVerified: true,
    serverConfirmationAvailable: true, nowMs: 1000
  }));
});

test("enforces reserve, payback horizon, cooldown and risk ceiling", () => {
  assert.equal(normalizeGrowthCandidate({ ...local, cost: 950 }, {
    localOnlyMode: true, balance: 1000, reserve: 100, nowMs: 1000
  }), null);
  assert.equal(normalizeGrowthCandidate({ ...local, cost: 2000 }, {
    localOnlyMode: true, balance: 5000, reserve: 0, horizonHours: 24, nowMs: 1000
  }), null);
  assert.equal(normalizeGrowthCandidate({ ...local, cooldownUntilMs: 1001 }, {
    localOnlyMode: true, balance: 1000, reserve: 0, nowMs: 1000
  }), null);
  assert.equal(normalizeGrowthCandidate({ ...local, risk: "high" }, {
    localOnlyMode: true, balance: 1000, reserve: 0, maxRisk: "low", nowMs: 1000
  }), null);
});

test("rejects malformed and non-positive normalized values", () => {
  assert.equal(normalizeGrowthCandidate({ ...local, expectedNetValuePerHour: "unknown" }, {
    localOnlyMode: true, balance: 1000, reserve: 0, nowMs: 1000
  }), null);
  assert.equal(normalizeGrowthCandidate({ ...local, confidence: 1.1 }, {
    localOnlyMode: true, balance: 1000, reserve: 0, nowMs: 1000
  }), null);
  assert.equal(normalizeGrowthCandidate({ ...local, expectedNetValuePerHour: 0 }, {
    localOnlyMode: true, balance: 1000, reserve: 0, nowMs: 1000
  }), null);
});

test("social opportunity rate is never inferred by the ranker", () => {
  const perEventOnly = { ...local, category: "social_robbery", expectedNetValuePerHour: undefined, expectedNetValuePerEvent: 500 };
  assert.equal(normalizeGrowthCandidate(perEventOnly, {
    localOnlyMode: false, online: true, identityVerified: true,
    serverConfirmationAvailable: true, balance: 1000, reserve: 0, nowMs: 1000
  }), null);
});


test("local-only candidates must explicitly declare all online dependencies false", () => {
  const incomplete = { ...local, requiresAuth: undefined };
  assert.equal(normalizeGrowthCandidate(incomplete, {
    localOnlyMode: true, balance: 1000, reserve: 0, nowMs: 1000
  }), null);
});


test("growth ranking requires explicit reserve and cooldown even when their intended value is zero", () => {
  const { cooldownUntilMs, ...withoutCooldown } = local;
  assert.equal(normalizeGrowthCandidate(withoutCooldown, {
    localOnlyMode: true, balance: 1000, reserve: 0, nowMs: 1000
  }), null);
  assert.equal(normalizeGrowthCandidate(local, {
    localOnlyMode: true, balance: 1000, nowMs: 1000
  }), null);
});


test("growth ranking refuses mixed valuation bases, timestamps and horizons", () => {
  const context = { localOnlyMode: true, balance: 1000, reserve: 0,
    maxRisk: "low", horizonHours: 24, nowMs: 1000 };
  for (const second of [
    { ...local, id: "other_basis", metricBasis: "gross_operating_profit" },
    { ...local, id: "other_time", capturedAtMs: 999 },
    { ...local, id: "other_horizon", valuationHorizonHours: 12 }
  ]) {
    const result = rankGrowthCandidates([local, second], context);
    assert.equal(result.valid, false);
    assert.equal(result.reason, "mixed_valuation_basis_or_snapshot");
    assert.equal(result.best, null);
    assert.equal(result.count, 0);
  }
});

test("growth candidates require an explicit metric basis, capture time and valuation horizon", () => {
  for (const patch of [
    { metricBasis: undefined },
    { capturedAtMs: undefined },
    { valuationHorizonHours: undefined },
    { valuationHorizonHours: 12 }
  ]) {
    assert.equal(normalizeGrowthCandidate({ ...local, ...patch }, {
      localOnlyMode: true, balance: 1000, reserve: 0,
      horizonHours: 24, nowMs: 1000
    }), null);
  }
});
