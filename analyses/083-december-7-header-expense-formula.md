# December 7, 2026 — compact header expense formula

## Source finding

The pinned December 7 game source (`incoming/game-source/egp-game-source-2026-12-07T07-10-03-906Z-part-01.txt`) shows that the financial header receives `estimatedExpensePerSec` as a separate prop. Its display renders the positive income prop and the negative estimated-expense prop side by side; it does not render `operatingCostPerSec` directly.

The parent calculation builds the displayed estimate from:
- idle-cash tax,
- income tax, calculated as `min(grossPassivePerSec * 0.45, operatingCostPerSec)`,
- active-loan drag.

Therefore the calibrated estimate is:

`estimatedExpensePerSec = idleCashTaxPerSec + min(grossPassivePerSec * 0.45, operatingCostPerSec) + loanDragPerSec`

The observer now calculates this combined estimate only when all four required inputs are known. It compares the negative header value (absolute magnitude) against that combined estimate, and continues to compare `operatingCostPerSec` only against an explicitly labelled operating-cost line. Missing components remain unknown; they are never silently treated as zero.

## Live report discrepancy requiring investigation

The user's December 7, 14:15 report contained:
- visible header expense: approximately 1.71 million EGP/sec,
- model operating cost: approximately 4.020 million EGP/sec,
- model idle-cash tax: approximately 718 thousand EGP/sec,
- model loan drag: zero.

Using the source-derived combined formula and those model values gives an expected header expense of approximately 4.738 million EGP/sec. This does **not** match the visible 1.71 million EGP/sec. The comparison is intentionally exposed as a mismatch, not normalized away.

This mismatch does not yet prove which input is wrong: the model's `grossPassivePerSec` / tax inputs may not be equivalent to the live React values used by the game header, or the captured source identity may need another live confirmation. The next diagnostic must inspect the exact live values feeding `estimatedExpensePerSec` and compare their components independently.

## Safety and status

- Advisory-only; no gameplay action is performed.
- No bank loan is required or planned.
- No company is bought or sold.
- No merge to `main`.
- Code-side tests cover the combined formula, missing-input behavior and compact header parsing.