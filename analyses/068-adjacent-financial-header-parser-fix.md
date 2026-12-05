# Analysis 068 — adjacent compact financial header parsing

Date: 2026-12-05
Input report: `incoming/income-calibration/egp-income-calibration-session-2026-12-05T18-11-31-059Z.txt`
Source evidence: `incoming/game-source/egp-game-source-2026-12-05T14-38-01-482Z-part-01.txt`
Branch: `automation-v1`

## 1. Review of the 18:11 capture

- Local save structure is valid and source compatibility is verified.
- Base passive income: 10,009.464215 EGP/sec.
- Global income factor: 1.08.
- Flash event is active with passive multiplier 1.15.
- Pre-policy passive income: 12,431.754555 EGP/sec.
- Active investor bonus: 8%; boosted passive income: 13,426.294920 EGP/sec.
- Auto-clicker level 5; click multiplier 49,621.7502; gross 111,648.93795 EGP/sec.
- Gross passive income: 125,075.232870 EGP/sec.
- Operating cost: 1,020.398414 EGP/sec.
- Effective / estimated cash net: 124,054.834456 EGP/sec.
- The visible header capture remained empty, so no screen-to-model comparison was available.

## 2. Refined diagnosis

The source component renders the positive passive value and negative expense as adjacent child spans inside a horizontal flex row:
- `+${K(Math.max(0,n))}/ث`
- `-${K(g)}/ث` (or `مصاريف 0`)

The earlier parser assumed each token would occupy a separate text line. A compact `innerText` representation can concatenate adjacent spans, e.g. `+12K/ث-1K/ث`, causing the anchored single-token matcher to reject the combined line.

This is a source-backed explanation for a plausible capture shape, not yet proof of the exact live DOM text serialization. The next live report is still required.

## 3. Implementation

Updated `automation/income-calibration.mjs` to extract each signed per-second token independently from a combined line:
- Positive token maps to `saved_passive`.
- Negative token maps to `operating_cost`.
- Existing compact suffix normalization and privacy whitelist remain in place.
- Raw page lines, balances, names, identifiers, and unrelated page content are not exported.

Added a regression test for the concatenated representation `+12K/ث-1K/ث`.

## 4. Verification

GitHub Actions [#640](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47552769075) completed successfully on `automation-v1`:
- 237/237 unit tests passed.
- Source syntax check passed.
- Browser bundle completed.
- Bundled-script syntax check passed.
- Artifact uploaded: `egp-empire-automation` (84,100 bytes).
- Artifact ID: 15946511216.
- SHA-256: `ec7e78b7792b2a5b199dd65b62c2164f1462f2221bd6ead960fe9a61fe77166d`.
- Expires 2027-03-05.

No game transactions or state-changing actions were executed. Nothing was merged to `main`.

## 5. Next gate

Run the artifact from Actions #640 on the game page and export a fresh income calibration report. Verify whether:
- `visibleIncomeLines` now contains both `saved_passive` and `operating_cost`.
- The operating-cost comparison becomes available and matches within tolerance.
- The positive header value is captured, noting that the local save's `passivePerSec` field was null in the 18:11 report, so its direct saved-value comparison may remain unavailable.

Do not mark live screen calibration complete until the fresh report demonstrates actual capture and the required comparisons. Company ranking, crisis validation, and financial/social dry-runs remain separate gates.
