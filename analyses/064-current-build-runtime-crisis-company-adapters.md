> **Historical notice — superseded.** This analysis describes the earlier `index-DJJ2hNZz.js` / `PlayerCompaniesPanel-DOcoykhS.js` build. The owner-provided 2026-12-05 14:38 UTC export superseded those paths with `index-BYe1eSQ7.js` and `PlayerCompaniesPanel-B_EqbQza.js`. Use [Analysis 063 — current game source update](063-current-game-source-2026-12-05-1438.md), the current baseline manifest, and Analysis 065 for current-build facts. The hook indexes were rechecked against the newer export; do not treat the old resource paths below as current.

# Analysis 064 — current-build runtime, company and crisis adapters

Date: 2026-12-05
Branch: `automation-v1`
Scope: current-build source mapping, React runtime hook verification, read-only crisis-state extraction, and company source coverage.

## 1. Current-build source mapping

The December 5 manifest pins the current main bundle at `/assets/index-DJJ2hNZz.js`. The company panel's current lazy resource is `/assets/PlayerCompaniesPanel-DOcoykhS.js`.

Current adapter mappings now explicitly require:
- `external_income_runtime`: current main bundle, plus a verified current React hook layout.
- `company_cashflow_ranking`: current main bundle and current PlayerCompaniesPanel lazy chunk.
- `crisis_solver`: current main bundle, plus the verified current React hook layout.

The legacy `requiredResources` paths remain unchanged for the legacy source profile. Current-build mappings are not inferred from legacy paths.

## 2. React runtime hook layout

The actual current source export was inspected at `function jp(){`:
- one `useRef` precedes the component state hooks;
- `activeCrisis` is the sixth `useState` value, at React hook index 6;
- `activeFlashEvent` is the ninth `useState` value, at React hook index 9;
- the component's returned state object exports both `activeCrisis:d` and `activeFlashEvent:_`.

A static source inspector now verifies these exact anchors and hook counts before setting `hookIndexCompatible`. A changed or missing hook layout fails closed. The actual source export count is 5 state hooks before `activeCrisis`, 8 before `activeFlashEvent`, and one earlier ref hook in both cases.

## 3. Read-only crisis snapshot

The observer's React runtime reader now extracts `activeCrisis` from hook index 6 only when the current source layout is verified. The normalized snapshot is advisory/read-only and validates the crisis type, action mode, timing, loss value, and puzzle-specific state before exposing it.

Supported source-backed modes:
1. `code_entry` — five-digit code; incorrect digits reset the entered code.
2. `sequence` — four ordered rescue steps; trap options are present.
3. `timing_zone` — three successful stops in the moving zone; a miss reduces progress.
4. `drain_charge` — charge the emergency generator to 100 while it drains.
5. `multi_choice` — two audit questions; a wrong answer triggers failure.
6. `spot_fake` — identify three fake invoices among six; clicking a legitimate invoice shortens the timer.
7. `wire_cut` — cut only required wires in the required order; a wrong cut triggers failure.
8. `math_shield` — solve two equations; the second mistake triggers failure.
9. `spam_purge` — clear two virus waves while avoiding safe nodes; clicking a safe node converts it into a virus node and flags an error.

All crisis callbacks reject input during the first second after creation. The failure path applies a loss based on the generated `lossPercent`, marks a temporary penalty and increments the failure statistic. The success path grants a cash reward calculated as 2% of balance, bounded between EGP 2,500 and EGP 30,000,000. These are game-source rules, not permission for the automation to trigger any action.

The runtime reader exposes puzzle inputs only after structural validation. A separate `buildCrisisSolutionPlan` now derives an advisory plan for the seven static puzzle modes. It identifies the remaining digits, ordered sequence items, correct audit-choice indexes, fake invoice IDs, ordered wire IDs, math answers, and current virus targets. Timing-zone and generator-charge puzzles remain marked as requiring live pacing. Ambiguous wire ordering and missing puzzle evidence fail closed.

The observer snapshot and diagnostic export now include `crisisSolutionPreview`. Every plan explicitly carries `executionAuthorized: false`; it does not click buttons, submit answers, change game state, or claim cloud persistence.

## 4. Company cashflow evidence

The current lazy company panel is now a required current-build resource rather than an obsolete related-UI path. The source shows founder payout is derived from `netProfitPerSec * founderPayoutRate`. When a hostile holder is active, the displayed founder payout is reduced to 70% of that amount, matching the 30% hostile-holder drain described in the panel.

This verifies the current source location and payout relationship. Ranking all available companies still requires complete current company records and comparable source-backed cashflow inputs; no company has been created, acquired, bought or sold by the automation.

## 5. Verification and remaining limitations

The GitHub Actions run for commit `05347979e0fdaad458f43a38ffefe5812d9106d0` passed:
- source syntax checks;
- all 224 unit tests (224 passed, 0 failed);
- single-file browser bundle generation;
- bundled script syntax check;
- browser artifact upload.

The tests cover both current React hook indexes, read-only active-crisis extraction, all nine crisis snapshot shapes, advisory solution plans, timing/charge pacing limitations, fail-closed wire ordering, a complete current-manifest-to-adapter resource revalidation, all nine active-crisis state shapes, and source-backed dialog/button event descriptors, and a read-only DOM resolver that requires one visible, enabled, interactive button inside the correct alert dialog. It rejects duplicate targets, hidden/disabled controls, pointer-events-blocked grace periods, and safe virus nodes. Every proposed crisis action requires a fresh state read before the next action.

Still required before any automated crisis response:
- capture a live session with an active crisis to verify the runtime hook snapshot against a real React tree;
- validate the nine mode-specific UI selectors and safe click targets;
- test each solver in advisory/dry-run mode before allowing any game-state interaction.

Still required before company selection:
- refresh the live company market cache and verify complete, fresh records;
- compare founder net payout after hostile-holder effects, treasury/operating costs and acquisition price;
- preserve the user's rule to prefer the highest-value eligible company and not use loans.

No financial action was executed. No game action was executed. No merge to `main` was made.
