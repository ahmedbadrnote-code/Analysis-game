# Analysis 066 — live income calibration review

Date: 2026-12-05
Input: `incoming/income-calibration/egp-income-calibration-session-2026-12-05T17-50-36-997Z.txt`
Captured: 2026-12-05 17:53:56.597Z local report timestamp
Scope: read-only review of the owner's live income calibration.

## 1. Source and save trust

- Local save structure: valid.
- Current source compatibility: verified.
- Source status: baseline_verified.
- Base passive, global income, external runtime, and effective income snapshots all report valid.
- Saved `passivePerSec` is null. This is not treated as zero; the model reconstructs base passive income from its source-backed components.
- No visible income lines were captured, so there is no screen-to-model comparison. All three saved/base/effective comparisons are unavailable, not pass/fail.

## 2. Reconstructed base passive income

| Component | EGP/sec |
|---|---:|
| Project income | 0 |
| Project income after synergy | 0 |
| Company stock dividends | 48.464215 |
| External company dividends | 9,961.000000 |
| **Base passive income** | **10,009.464215** |

The project catalogue contribution is currently zero in this snapshot. External company dividends are the dominant base-passive component.

## 3. Active global and event factors

- Global income factor is complete: 1.08.
- The 1.08 factor is fully explained by the 8% cashback component.
- Whale Pass, temporary boosts, penalty, VIP, and clan components are neutral (factor 1) in this snapshot.
- The separate Flash event is valid and active, with passive multiplier 1.05.
- Active investor bonus: 8%.
- Luxury, policy, starter, and vault multipliers are all 1.

Arithmetic cross-check:
`10,009.464215122562 × 1.08 × 1.05 = 11,350.732419948987` EGP/sec, matching the reported pre-policy passive value.

Applying the 8% active-investor bonus gives `12,258.791013544906` EGP/sec, matching boosted passive income.

## 4. Auto-clicker and final cash flow

| Component | EGP/sec |
|---|---:|
| Boosted passive income | 12,258.791014 |
| Auto-clicker gross income | 101,940.334650 |
| **Gross passive income** | **114,199.125664** |
| Operating cost | -931.668117 |
| Idle-cash tax | 0 |
| Loan drag | 0 |
| **Effective / estimated cash net** | **113,267.457547** |

The auto-clicker supplies about 89.3% of gross income and is the dominant source in this snapshot. Its reported gross value is consistent with the source formula `level × 0.45 × effectiveClickBase`; however, this report version did not include the raw auto-clicker level or effective click base, so those drivers could not be independently cross-checked from the export.

## 5. Interpretation and confidence

**What is verified by this capture**
- The source-compatible model successfully reconstructed the base passive components.
- The 8% cashback and 5% Flash factors reproduce the reported pre-policy value.
- The active-investor bonus reproduces boosted passive income.
- Gross income less operating cost reproduces effective passive income; idle-cash tax and loan drag are both zero.
- The values are internally arithmetically consistent.

**What is not yet verified**
- No visible game income labels were captured; model-to-screen matching remains unavailable.
- Auto-clicker input drivers are not exported in this report version.
- This is a local runtime estimate, not proof of server persistence or actual credited wallet growth.
- It does not validate company ranking, acquisition returns, crisis actions, or other state-changing operations.

## 6. Follow-up implementation

Extended the income calibration export to include auto-clicker level, effective click multiplier, auto-clicker cap, Flash click multiplier, global passive cap, and passive wealth multiplier. The visible-value parser now recognizes compact K/M/B/T per-second values and generic income labels while still exporting only the classified label and numeric measurement, never the original page text.

Added a regression test for the auto-clicker driver fields and compact `K/ث` values.

GitHub Actions [#630](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47550789875) completed successfully:
- source syntax checks;
- all 234 unit tests;
- single-file browser bundle;
- bundled-script syntax validation;
- browser artifact upload.

No game action or financial transaction was executed. No changes were merged to `main`.

## 7. Next gate

Run the updated #630 browser artifact and export a fresh income calibration report. Confirm that visible income labels are now captured and that auto-clicker level/click multiplier are present. Only after screen comparison passes should the income model be marked calibrated. Company ranking remains blocked pending a fresh complete company market cache and verified net founder cashflow.
