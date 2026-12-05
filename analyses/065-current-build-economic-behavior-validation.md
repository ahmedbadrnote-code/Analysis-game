# Analysis 065 — current-build economic behavior validation

Date: 2026-12-05
Branch: `automation-v1`
Scope: connect the exact December 5 source parser to the pure economy calculators and record the verified CI result.

## 1. Authoritative current source

The owner-provided source export captured at 2026-12-05 14:38:01 UTC identifies:
- Main bundle: `/assets/index-BYe1eSQ7.js`.
- Company panel: `/assets/PlayerCompaniesPanel-B_EqbQza.js`.
- 24 JavaScript resources, including 22 Vite-declared lazy dependencies.
- The current baseline manifest pins the raw-source SHA-256 values for those resources.

Analysis 064 is now marked historical/superseded because it described the previous `index-DJJ2hNZz.js` and `PlayerCompaniesPanel-DOcoykhS.js` paths.

## 2. Latest live diagnostic evidence

The owner's diagnostic session `session-2026-12-05T17-28-05-132Z` reports:
- Current source baseline: `2026-12-05-index-BYe1eSQ7`, exact manifest verified.
- Source adapters: 11/11 verified.
- Script coverage: 24/24 verified; 22/22 dependencies downloaded; no missing paths.
- Resource revalidation: 24 matched, zero changed, unavailable, unobserved, or unknown resources.
- Economic parser: version 4; all 14 sections valid and trusted by the exact current source manifest.
- Auction catalogue: 10 relics parsed.
- Company rows observed: 48.
- After source scanning, global income inputs and effective passive-income snapshot are available. The legacy `passiveIncomeAvailable` event flag refers only to the optional saved `save.passivePerSec` field; it is not the same as the derived `effectivePassiveAvailable` result.
- No active crisis was present, so no crisis solution plan was ready.

The diagnostic's `formulaProbeImpacts.status = not_run` is produced by the separate source-drift probe path, which is only run when the exact baseline is not verified. It must not be interpreted as meaning the 14 current-build economic parser sections were skipped; those sections were parsed and marked valid in this same report.

## 3. New source-to-calculator behavioral tests

Added `automation/tests/current-build-economic-behavior.test.mjs` with four integration-style unit tests. Each test parses the current-build fixture, requires every parser section to be valid, then passes the extracted values into the production pure calculators.

1. **Global multiplier:** uses the parsed 18% top Meeza cashback tier, VIP bonuses, clan cap, 1.65 temporary-boost cap, and 0.55 penalty factor.
2. **Passive base:** uses a project from the parsed project catalogue, the 5% per-level passive synergy, external company dividends, and the parsed stock-dividend diminishing-return threshold/cap.
3. **Effective passive income:** uses the parsed 5.5 multiplier cap, wealth-penalty parameters, starter boost, and separate auto-clicker income.
4. **Tax calculation:** uses the parsed tax brackets, investment shield, policy, gold exemption, and current 55% operating-overhead cap.

These tests validate the parser-to-calculator connection and representative arithmetic. The test harness promotes the parsed fixture to a valid parameter object only after asserting all parser sections; production runtime trust still depends on the independent exact-manifest and live-state gates.

## 4. CI verification

Commit: `87dcfe596ab08d6e470838b51dac5a57061ed3cf`

GitHub Actions run [#621](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47549227019) completed successfully:
- source syntax checks;
- full Node unit-test suite, including the four new tests;
- single-file browser bundle generation;
- bundled script syntax check;
- browser artifact upload.

No game action, company creation/acquisition, purchase, gift, theft, crisis click, or financial transaction was executed. Nothing was merged to `main`.

## 5. Remaining verification gates

- **Live income calibration:** compare the observer's derived base/effective passive values with the current visible in-game income values using a fresh read-only calibration export. Unit tests with fixture inputs do not replace this.
- **Company ranking:** the current company panel resource and source formulas are mapped, and 48 rows were observed, but a fresh complete market cache and comparable net-cashflow calculation are still needed before selecting a company.
- **Crisis response:** source and hook structure are verified, but a live active-crisis capture and mode-specific UI dry-run are still required.
- **Financial/social execution:** robbery, gifts, player transfers, company creation/acquisition, and all other state-changing operations remain blocked until their own fresh evidence and safety gates pass. Loans remain excluded by the user's strategy.

## 6. Read-only income calibration export

Implemented on `automation-v1`:
- The calibration export now reads visible game text from the game root element, not the whole document, so it does not accidentally compare the observer panel against itself.
- Visible lines are classified into safe metric labels: saved passive, base passive, effective passive, gross passive, operating cost, idle-cash tax, or generic passive income.
- The export retains only currency/per-second measurements and the safe category label. It never exports the raw visible line, player name, account identifier, balance-only line, or unrelated numbers.
- The export compares visible saved/base/effective values with their corresponding model outputs, reports deltas and a 0.5% (minimum 0.01 EGP/sec) tolerance, and leaves comparisons unavailable when the game does not expose a matching labeled value.
- The browser UI extracts visible text from `#root`, excluding the observer panel itself to prevent self-comparison.
- Added regression tests for Arabic/English labels, multiple income layers, redaction, and matching/mismatching values.

Latest code commit: `adc1ad5b9def9962c1796303458f7855f6a94604`

GitHub Actions run [#628](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47549687684) completed successfully. Syntax checks, all 233 unit tests (233 passed, 0 failed), browser bundling, bundle syntax validation, and artifact upload all passed. Artifact: `egp-empire-automation` (83,560 bytes).

## 7. Remaining verification gates and next work

The calibration export is implemented, but no fresh live calibration file has yet been supplied from the current game session. The next work item is to compare that live export's saved/base/effective/gross/operating-cost/tax/net values and visible game labels. This is still read-only and does not execute game actions.

After live income calibration:
- Reconcile the 48 observed company rows with a fresh complete company market cache and rank by actual net founder cashflow.
- Wait for a real active-crisis capture before testing crisis-plan generation and UI dry-run.
- Keep robbery, gifts, player transfers, company founding/acquisition, and all other state-changing operations behind fresh evidence and explicit execution safety gates. Loans remain excluded.
