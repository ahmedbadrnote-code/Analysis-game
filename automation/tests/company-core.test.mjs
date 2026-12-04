import test from "node:test";
import assert from "node:assert/strict";
import {
  COMPANY_SECTORS,
  calculateCompanyMacroPhase,
  calculateCompanyOperatingSnapshot,
  calculateCompanyHiringMarginalValue
} from "../company-core.mjs";

const baseCompany = {
  companyId: "company-1",
  sectorId: "food_retail",
  employees: 10,
  productLv: 1,
  marketingLv: 1,
  efficiencyLv: 1,
  healthScore: 100,
  lastMaintainedAtMs: 1_000_000,
  updatedAtMs: 1_000_000,
  isBankrupt: false
};

test("company sector catalogue matches all five verified game sectors", () => {
  assert.deepEqual(COMPANY_SECTORS.map(item => item.id), [
    "food_retail", "tech_ai", "real_estate", "fintech", "green_energy"
  ]);
});

test("company macro phase is deterministic within a 15-minute bucket and changes by bucket", () => {
  const first = calculateCompanyMacroPhase("food_retail", 1_800_000);
  const sameBucket = calculateCompanyMacroPhase("food_retail", 1_899_999);
  const nextBucket = calculateCompanyMacroPhase("food_retail", 2_700_000);
  assert.equal(first.bucket, sameBucket.bucket);
  assert.equal(first.phase, sameBucket.phase);
  assert.equal(first.revenueMult, sameBucket.revenueMult);
  assert.equal(nextBucket.bucket, first.bucket + 1);
  assert.equal(first.nextShiftInSec, 900);
  assert.equal(calculateCompanyMacroPhase("unknown", 1_800_000), null);
});

test("company operating model separates gross revenue, payroll and capped net profit", () => {
  const result = calculateCompanyOperatingSnapshot({
    company: baseCompany,
    enhancements: { hqLevel: 1 },
    nowMs: 1_000_000
  });
  assert.ok(result);
  assert.equal(result.effectiveHealth, 100);
  assert.ok(result.grossRevenuePerSec > 0);
  assert.ok(result.payrollPerSec > 0);
  assert.equal(
    result.netProfitPerSec,
    Math.min(25_000_000, Math.max(Math.round(result.grossRevenuePerSec * 0.12),
      result.grossRevenuePerSec - result.payrollPerSec))
  );
});

test("company model applies source health decay and enhancement multipliers", () => {
  const nowMs = 1_000_000 + 12 * 60 * 60 * 1000;
  const base = calculateCompanyOperatingSnapshot({
    company: baseCompany, enhancements: { hqLevel: 1 }, nowMs
  });
  const enhanced = calculateCompanyOperatingSnapshot({
    company: baseCompany,
    enhancements: {
      hqLevel: 2,
      branches: ["alexandria"],
      executives: ["cto", "cfo"]
    },
    nowMs
  });
  assert.equal(base.effectiveHealth, 92);
  assert.equal(enhanced.effectiveHealth, 92);
  assert.ok(enhanced.grossRevenuePerSec > base.grossRevenuePerSec);
  assert.ok(enhanced.payrollPerSec < base.payrollPerSec);
  assert.equal(enhanced.enhancementEffects.payrollDiscountPct, 22);
});

test("bankrupt companies produce zero operating income", () => {
  const result = calculateCompanyOperatingSnapshot({
    company: { ...baseCompany, isBankrupt: true },
    enhancements: { hqLevel: 1 },
    nowMs: 1_000_000
  });
  assert.equal(result.netProfitPerSec, 0);
  assert.equal(result.grossRevenuePerSec, 0);
  assert.equal(result.payrollPerSec, 0);
});

test("company model fails closed on missing sector or malformed required operating inputs", () => {
  assert.equal(calculateCompanyOperatingSnapshot({ company: { ...baseCompany, sectorId: "x" } }), null);
  assert.equal(calculateCompanyOperatingSnapshot({ company: { ...baseCompany, employees: null } }), null);
  assert.equal(calculateCompanyOperatingSnapshot({ company: baseCompany, enhancements: { hqLevel: 6 } }), null);
});

test("employee hiring marginal value includes nonlinear cost, VIP discount and net profit delta", () => {
  const args = {
    company: { ...baseCompany, sectorId: "tech_ai", employees: 100, healthScore: 100 },
    requestedCount: 10,
    balance: 10_000_000,
    reserve: 1_000_000,
    nowMs: 1_000_000
  };
  const standard = calculateCompanyHiringMarginalValue(args);
  const vip = calculateCompanyHiringMarginalValue({ ...args, hasTycoonVip: true });
  assert.ok(standard);
  assert.ok(vip);
  assert.ok(standard.cost > vip.cost);
  assert.equal(standard.eligible, standard.affordable && standard.marginalNetPerSec > 0);
  assert.equal(standard.paybackBasis, "current_macro_phase_only");
  assert.ok(standard.macroShiftInSec > 0);
  const currentEmployees = Math.max(1, args.company.employees);
  const scale = 1 + currentEmployees * 0.18 + Math.min(currentEmployees, 2500) ** 1.38 * 0.045;
  const baseCost = 24_500 * args.requestedCount * 1.55 * scale;
  assert.equal(standard.cost, Math.round(baseCost));
  assert.equal(vip.cost, Math.round(baseCost * 0.65));
});

test("employee hiring blocks reserve violations, nonpositive gains and the 10,000 employee cap", () => {
  const common = {
    company: { ...baseCompany, sectorId: "food_retail", employees: 9_999 },
    requestedCount: 2,
    balance: 1_000_000,
    reserve: 0,
    nowMs: 1_000_000
  };
  assert.equal(calculateCompanyHiringMarginalValue(common), null);
  const reserveCase = calculateCompanyHiringMarginalValue({
    ...common,
    company: { ...baseCompany, sectorId: "tech_ai", employees: 100 },
    requestedCount: 10,
    balance: 100,
    reserve: 100
  });
  assert.equal(reserveCase.affordable, false);
  assert.equal(reserveCase.eligible, false);
});
