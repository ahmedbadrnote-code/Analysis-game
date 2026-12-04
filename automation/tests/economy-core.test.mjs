import test from "node:test";
import assert from "node:assert/strict";
import {
  projectCost,
  computeBaseClickPower,
  computeBasePassiveIncome,
  computeAutoClickerGrossPerSecond,
  paybackSeconds,
  rankInvestmentCandidates
} from "../economy-core.mjs";

test("project cost matches the game's floor(baseCost * multiplier^level) rule", () => {
  assert.equal(projectCost(85, 1.92, 0), 85);
  assert.equal(projectCost(85, 1.92, 1), Math.floor(85 * 1.92));
  assert.equal(projectCost(260, 1.56, 2), Math.floor(260 * 1.56 ** 2));
});

test("invalid and overflowing project costs fail closed", () => {
  assert.equal(projectCost(-1, 1.5, 0), Infinity);
  assert.equal(projectCost(100, -1, 0), Infinity);
  assert.equal(projectCost(1e299, 10, 2), Infinity);
});

test("base click power sums only click category projects", () => {
  const catalogue = [
    { id: "click_a", category: "click", clickBonus: 1.3 },
    { id: "passive", category: "project", incomePerSec: 10 }
  ];
  assert.equal(computeBaseClickPower({ click_a: 2, passive: 99 }, catalogue), 3.6);
});

test("base passive includes synergy and company dividends", () => {
  const catalogue = [{ id: "p", category: "project", incomePerSec: 10 }];
  assert.equal(computeBasePassiveIncome({
    projectsOwned: { p: 2 },
    catalogue,
    companyStockDividends: 3,
    companyDividends: 7,
    passiveSynergyLevel: 2
  }), 34);
});

test("auto-clicker gross contribution is 0.45 clicks/sec per level", () => {
  assert.equal(computeAutoClickerGrossPerSecond(2, 100), 90);
  assert.equal(computeAutoClickerGrossPerSecond(0, 100), 0);
});

test("payback rejects zero or invalid marginal net income", () => {
  assert.equal(paybackSeconds(100, 20), 5);
  assert.equal(paybackSeconds(100, 0), Infinity);
});

test("investment ranking respects reserve, horizon and net return", () => {
  const ranked = rankInvestmentCandidates([
    { id: "fast", cost: 100, marginalNetPerSec: 10 },
    { id: "slow", cost: 200, marginalNetPerSec: 1 },
    { id: "unaffordable", cost: 500, marginalNetPerSec: 100 },
    { id: "negative", cost: 20, marginalNetPerSec: -1 }
  ], { balance: 300, reserve: 100, horizonSeconds: 60 });
  assert.deepEqual(ranked.map(item => item.id), ["fast"]);
});
