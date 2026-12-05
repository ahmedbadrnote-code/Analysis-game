# Analysis 067 — unlabeled financial header calibration fix

Date: 2026-12-05
Input report: `incoming/income-calibration/egp-income-calibration-session-2026-12-05T18-00-39-346Z.txt`
Source evidence: `incoming/game-source/egp-game-source-2026-12-05T14-38-01-482Z-part-01.txt`
Branch: `automation-v1`

## 1. Review of the 18:00 calibration capture

- Local save structure and source compatibility remain valid.
- Base passive income: 10,009.464215 EGP/sec.
- Global income factor: 1.08.
- Flash event is valid but inactive; its passive multiplier is 1.00 in this capture.
- Pre-policy passive income: 10,810.221352 EGP/sec.
- Active investor bonus: 8%; boosted passive income: 11,675.039061 EGP/sec.
- Auto-clicker: level 5, click multiplier 43,149.348, gross 97,086.033 EGP/sec.
- Auto-clicker arithmetic: 5 × 0.45 × 43,149.348 = 97,086.033.
- Gross passive income: 108,761.072061 EGP/sec.
- Operating cost: 887.302969 EGP/sec.
- Effective / estimated cash net: 107,873.769092 EGP/sec.
- The model is internally consistent. No visible lines were captured, so screen calibration was still unavailable.

## 2. Root cause found in the current game source

The current game source shows a compact financial header that renders two values without descriptive text labels:
- `+K(Math.max(0, passivePerSec))/ث`
- `-K(estimatedExpensePerSec)/ث`, or `مصاريف 0`

The calibration classifier previously required words such as "الدخل" or "مصروفات" before it would keep a line. Therefore these real visible values were discarded even though they were present in the page text. This explains the empty `visibleIncomeLines` without requiring a different DOM root or a broader, unsafe page-text export.

## 3. Implementation on automation-v1

Updated `automation/income-calibration.mjs` to:
- Recognize the exact unlabeled positive per-second header value as the displayed saved passive metric.
- Recognize the negative per-second header value and the `مصاريف 0` variant as operating cost.
- Parse compact K/M/B/T and Arabic ألف/مليون/مليار/تريليون suffixes.
- Normalize a displayed negative expense to a positive cost magnitude for comparison with the model's positive operating-cost field.
- Add a visible operating-cost comparison while retaining the privacy whitelist and never exporting raw page lines.

Added two regression tests in `automation/tests/income-calibration.test.mjs` for the compact header, expense comparison, zero-cost variant, and Arabic compact suffix.

## 4. Verification

GitHub Actions [#638](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47551917963) completed successfully on `automation-v1`:
- 236/236 unit tests passed.
- Source syntax check passed.
- Single-file browser bundle completed.
- Bundled-script syntax check passed.
- Browser artifact uploaded: `egp-empire-automation` (84,003 bytes).
- Artifact ID: 15946215734.
- Artifact expires 2027-03-05.

No game transactions or state-changing actions were executed. Nothing was merged to `main`.

## 5. Next gate

Install/run the browser artifact from Actions run #638 on the game page, then export a fresh income calibration report. Confirm that:
- `visibleIncomeLines` contains `saved_passive` and `operating_cost` values when the financial header is visible.
- `savedPassivePerSec` and `operatingCostPerSec` comparisons are available when their model inputs exist.
- The values match within the configured 0.5% tolerance (minimum 0.01 EGP/sec).

This is a targeted parser fix backed by source inspection and unit tests. It is not yet proof that the live browser capture will populate the lines, nor does it complete full screen-to-model calibration. Company ranking, crisis validation, and financial/social dry-runs remain separate gates.
