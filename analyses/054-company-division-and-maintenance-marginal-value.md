# Analysis 054 — company division upgrades and maintenance marginal value

Date: 2026-12-04
Branch: `automation-v1`
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, company division/maintenance helpers around offsets 1,215,380–1,215,700 and callbacks around 1,231,315 and 1,251,938.
Related: [Analysis 017](./017-company-economics-and-settlement-audit.md), [Analysis 053](./053-company-operating-and-hiring-marginal-value.md).

## 1. Division-upgrade cost and effect

The source helper `w_` computes:

`round(sector.foundingCost × 0.28 × 1.66 ^ max(0, currentLevel - 1) × vipFactor)`

where `vipFactor` is 0.65 with Tycoon VIP and 1 otherwise.

Important detail: the callback passes the **current** division level to `w_`, not the next level. The handler supports four keys: `productLv`, `marketingLv`, `efficiencyLv`, and `legalLv`. It blocks upgrades at current level 50 or above. After upgrade:
- Product, marketing and efficiency each add 2 company-health points.
- Legal adds 6 health points.
- The selected division level increments by one.
- The handler uses the shared company update path and refunds the local debit on an update error.

## 2. Operating-value model

Added `calculateCompanyDivisionUpgradeMarginalValue`. It:
- Calculates before/after company operating profit with the same timestamp and current macro phase.
- Applies the correct division-level increment and health increase.
- Uses the exact current-level cost exponent and VIP factor.
- Checks affordability after the cash reserve.
- Returns marginal net profit/second and payback only when the marginal gain is positive.
- Rejects unknown keys, malformed levels, max level, bankrupt companies and incomplete inputs.

The helper intentionally excludes speculative share-price appreciation from cashflow ROI. It also labels payback as current-macro-phase-only; this is not a long-term guarantee.

## 3. Maintenance cost and effect

The source maintenance cost helper is:

`max(25,000, round((revenuePerSec × 12 + sharePrice × 18) × max(5, 100-effectiveHealth)/100))`

The callback refuses maintenance when effective health and stored health are both at least 99. Otherwise it restores health to 100, recalculates the stored revenue field, and uses the shared update helper with error/refund handling.

Added `calculateCompanyMaintenanceMarginalValue`. It compares current operating profit against the source-restored 100-health state, computes the exact maintenance cost, and checks the cash reserve. Already-healthy companies return a non-eligible result with zero cost.

## 4. Model boundaries

The current/after profit comparison uses the live operating helper `x_`, including the current sector macro. The source callbacks persist `revenue_per_sec` using `S_` and an enhancement multiplier, which differs from the live display helper. These models therefore remain advisory and current-phase-only. They do not prove server persistence, ownership or future macro earnings.

No maintenance, division upgrade, company mutation or RPC was executed. The helpers are calculation-only and are not wired to an executor.

## 5. Verification

GitHub Actions run [#162](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47340715649) completed successfully:
- 77 tests passed, 0 failed.
- Source syntax checks passed.
- Browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.
