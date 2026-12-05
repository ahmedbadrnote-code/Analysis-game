# 070 — Live Income Calibration: Auto-Clicker and Financial Header

Date: 2026-12-05
Branch: `automation-v1`
Status: **three live flash-state calibration samples verified; same-snapshot observer comparison and saved-passive calibration remain pending**

## Evidence

The 19:05:40 income-calibration report reports:
- global income factor: 1.08
- active flash: true; flash passive multiplier: 1.15
- flash click multiplier: 1.15
- luxury click factor: 1
- policy, starter and vault multipliers: 1
- auto-clicker level: 5
- base click power reconstructed from the owned click-project levels and source catalogue: 27,453.1
- auto-clicker click multiplier: 34,096.7502
- auto-clicker gross income: 76,717.68795 per second
- effective passive income: 89,123.58445570743 per second
- operating cost: 1,020.3984138893568 per second

The auto-clicker multiplier is exactly:
`27,453.1 × 1.08 × 1.15 = 34,096.7502`

The gross auto-clicker income is exactly:
`5 × 0.45 × 34,096.7502 = 76,717.68795`

This agrees with the source formula in the current game bundle: base click power multiplied by the capped product of global income, active flash click, luxury click, policy click, starter click and vault factors; auto-clicker gross is level × source per-level rate × resulting click multiplier.

The financial header showed `+89.1 ألف ج.م/ث` and `-1,020 ج.م/ث`. The reconstructed effective passive value rounds to the positive header display, and operating cost matches within the calibration tolerance. The positive header is intentionally classified as `header_passive_rate`, not as a saved-passive field. The header is rounded and the report therefore does not claim an exact numeric equality for effective passive income.

## Earlier snapshot reconciliation

The 18:58 observer comparison showed a different auto-clicker multiplier (43,149.348) while its exposed factor fields were 1. That snapshot predates the 19:05 calibration and is not internally sufficient to explain its own click multiplier. The 19:05 report has an active 1.15 flash and its click calculation is internally exact. Do not combine values from different capture times or infer that the flash was active in the earlier snapshot. Further same-timestamp observer/calibration sampling is required before declaring all temporal transitions verified.

The React factor scan reported luxury `clickFactor: 1`; repeated `clickBoostPct` values came from catalogue-like React data and are not evidence that all listed bonuses are owned. A stored vault multiplier of 2.5 is not itself proof that the timed vault boost is currently active.

## Code correction

Updated `automation/income-calibration.mjs` so its fallback classifier also labels a positive unlabeled per-second header token as `header_passive_rate`. The primary compact-rate extraction already used that category; this aligns the fallback path with the documented schema and prevents accidental misclassification as `saved_passive`.

## Remaining checks

1. Confirm GitHub Actions after the classifier correction.
2. Capture another same-time observer + income-calibration pair, with active flash state included, and compare every click factor.
3. Keep saved passive calibration marked unavailable until a genuinely labeled saved-passive value is found.
4. Do not execute game actions or financial transactions for calibration.
5. No merge to `main` is authorized or performed.


## Second live calibration sample — 19:13:00

A later report captured active flash with multiplier 1.05 (the prior 19:05 sample had 1.15). The global income factor remained 1.08; luxury click, policy, starter and vault factors remained 1.

Using the same reconstructed base click power of 27,453.1:
- `27,453.1 × 1.08 × 1.05 = 31,131.8154`, exactly matching reported `autoClickerClickMultiplier`.
- `5 × 0.45 × 31,131.8154 = 70,046.58465`, exactly matching reported `autoClickerGrossPerSec`.

The effective passive model value was 81,373.70754651549 per second; the visible header rounded to `+81.4 ألف ج.م/ث`. Operating cost was 931.668117 per second and the visible label rounded to `-931 ج.م/ث`, within the parser's tolerance.

Together with the 19:05 sample, this is evidence that the calibration formula responds correctly across two observed active-flash multiplier values (1.15 and 1.05). It is not a same-instant observer-versus-calibration pair, so it does not close the separate temporal observer snapshot discrepancy. Saved passive income remains unavailable.


## Third live calibration sample — 19:16:34

The third report captured no active flash. The global income factor remained 1.08, while luxury click, policy click, starter click and vault factors were 1.

Using the reconstructed base click power of 27,453.1:
- `27,453.1 × 1.08 × 1.00 = 29,649.348`, exactly matching reported `autoClickerClickMultiplier`.
- `5 × 0.45 × 29,649.348 = 66,711.033`, exactly matching reported `autoClickerGrossPerSec`.

The effective passive model value was 77,498.76909191953 per second; the visible header rounded to `+77.5 ألف ج.م/ث`. Operating cost was 887.3029685994408 per second and the visible label rounded to `-887 ج.م/ث`, within the parser's tolerance.

Across the three calibration reports, the active-flash multipliers 1.15, 1.05 and 1.00 each produce the exact expected auto-clicker click multiplier and gross income. This verifies the calibration arithmetic across these three observed states. It does not independently verify the observer's separate 18:58 snapshot.

## Observer access-path correction

The current bundle's public entry point is `window.__EGP_AUTOMATION_V1__`. The modular bootstrap spreads the observer API onto this object, including `collect()` and `status()`. The observer's `collect()` function creates one normalized snapshot and stores it as `lastSnapshot`; the exact income runtime read is performed from the game's `#root` React container by the source-guarded `readReactExternalIncomeState` adapter.

A later generic traversal of enumerable `window` properties failed to find the observer object. That result is a failed heuristic lookup, not evidence that the observer is unavailable. The next live check must call the documented public `collect()` entry point once and emit a privacy-minimal subset of that single snapshot, preserving its capture timestamps. The cross-check remains pending until that paired live output is received.

Saved passive income remains unavailable (`savedPassivePerSec: null` in all three reports). No gameplay action or financial transaction was used for these checks, and no merge to `main` was performed.
