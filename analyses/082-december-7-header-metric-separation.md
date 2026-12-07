# Analysis 082 — December 7 live header metric separation

Date: 2026-12-07
Branch: `automation-v1`
Input: live income-calibration report generated at `2026-12-07T14:05:31.690Z`

## Findings

The new live report successfully reconstructed the base passive income and global multiplier. However, its visible header values did not establish a valid comparison between the compact negative header rate and modeled operating overhead.

The compact game header renders an unlabeled positive `passivePerSec` value and a negative `estimatedExpensePerSec` value. The observer's model separately exposes `operatingCostPerSec`. The source evidence does not establish that `estimatedExpensePerSec` and `operatingCostPerSec` are the same quantity. Treating them as equivalent produced a misleading 2.33M EGP/sec mismatch in the live report.

## Code correction

Updated `automation/income-calibration.mjs`:

- Classify the negative compact header value as `header_expense_rate`, not `operating_cost`.
- Normalize its displayed negative sign to a positive magnitude for reporting.
- Keep `headerExpenseRatePerSec` explicitly non-comparable until a verified model equivalent is captured.
- Compare the positive header rate with `snapshot.passivePerSec` when that value exists; do not substitute base or effective passive income.
- Continue comparing `operatingCostPerSec` only against explicitly labeled operating-cost values, including the explicit zero-cost label.

Regression tests cover adjacent signed header values, Arabic compact units, currency labels, and explicit zero operating cost.

## Verification

GitHub Actions run [#886](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47838457464) passed:

- 303/303 tests
- source syntax checks
- browser bundle build and syntax check
- browser artifact upload and publication

Artifact: [egp-empire-automation #16068337177](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47838457464/artifacts/16068337177).

## Remaining live gate

Run the new browser artifact and export another income-calibration report. Confirm that the positive header rate is compared only when `passivePerSec` is present, and that the compact negative header appears as `headerExpenseRatePerSec` with `reason: no_verified_model_equivalent`. A separately labeled operating-cost value is still required to validate the modeled overhead.

No in-game purchase, sale, loan, or other state-changing action was executed. Nothing was merged to `main`.
