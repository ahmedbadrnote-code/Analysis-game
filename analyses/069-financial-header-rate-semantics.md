# 069 — Financial header rate semantics and income-model reconciliation

Date: 2026-12-05

## Status
- Source inspection: partial / verified for the header component contract.
- Live DOM extraction: verified by the user's 18:38 calibration report.
- Operating-cost comparison: matched within rounding tolerance.
- Header income semantic mapping: not yet fully verified.
- No game actions performed. No merge to main.

## Evidence

### Live report (2026-12-05 18:38:11)
- Visible positive header token: `+77.5 ألف ج.م/ث` (normalized to 77,500).
- Visible expense token: `-887 ج.م/ث` (normalized to 887).
- Reconstructed base passive: 10,009.464215 EGP/sec.
- Reconstructed effective passive: 107,873.769092 EGP/sec.
- Reconstructed operating cost: 887.302969 EGP/sec.
- Expense comparison matches; visible positive token cannot yet be compared to a saved value because `snapshot.passivePerSec` is null.

### Game source inspection
Source file:
`incoming/game-source/egp-game-source-2026-12-05T14-38-01-482Z-part-01.txt`
Blob: `06c9d55c41b91b5f559326a8bf0ffa38eb0e1e8d`

The financial card component `Vr` receives props:
- `passivePerSec`
- `estimatedExpensePerSec`

It computes a display split from `Math.max(0, passivePerSec)` and `Math.max(0, estimatedExpensePerSec)`, and renders the positive and negative per-second labels from those props. The root render passes `passivePerSec: cn` and `estimatedExpensePerSec: vr`.

A separate game calculation in the bundle computes:
- `en`: gross passive estimate, including the investor bonus and an additional `$t` component.
- `tn`: `Math.max(0, en - Gt.operatingCostPerSec)`.

The app's financial-summary aggregation later uses a `cn` value as `netPassivePerSec`, then adds operating cost to derive `grossPassivePerSec`. However, the minified bundle excerpt inspected so far does not establish the exact definition/lineage of the `cn` value passed to the card component. Do not assume `cn === tn` until its assignment is located and independently checked.

## Interpretation
The previous comparison of 77,500 with 107,873.769 was not a valid like-for-like comparison. The UI prop is a game-level `passivePerSec` input; the observer's `effectivePassivePerSec` is a reconstructed metric with its own formula and included components. The report's current category label `saved_passive` is provisional and potentially misleading because the local-save field is null.

## Next actions
1. Trace the exact source of the `cn` prop passed into `Vr`, including any hook/provider state and its update path.
2. Trace the game-side formula for that value and compare components one by one with observer outputs.
3. Until then, relabel the captured UI token as a neutral `header_passive_rate` (or equivalent), not `saved_passive`.
4. Keep operating-cost matching as a separate successful calibration.
5. Add tests for the confirmed semantic mapping only after source lineage is established.

## Safety / scope
Read-only source and report analysis only. No clicking, purchases, transfers, loans, steals, gifts, or other game-state mutations. Work remains on `automation-v1`; do not merge to `main`.
