# December 7, 2026 — compact header expense formula (corrected)

## Exact source formula

The pinned game source constructs a financial summary object in the parent game component and passes its `estimatedExpensePerSec` to the bank-card header. The exact component inputs are:
- `grossPassivePerSec = max(0, game.grossPassivePerSec || netPassivePerSec + operatingCostPerSec)`
- `incomeTaxPerSec = min(grossPassivePerSec * 0.45, taxProfile.operatingCostPerSec)`
- `idleCashTaxPerSec = min(taxProfile.idleCashTaxPerSec, grossPassivePerSec * 0.30, netPassivePerSec * 0.85)` (with the source's nonnegative guards)
- `loanDragPerSec = activeLoan && !interestFrozen ? max(0, amountOwed * interestRatePerMin / 60) : 0`

`estimatedExpensePerSec = idleCashTaxPerSec + incomeTaxPerSec + loanDragPerSec`

The earlier calibration treated the raw idle-cash tax as the header value and did not apply the two header-specific caps. That has been corrected. More importantly, the model values are not accepted as proof of the live React values.

## New direct runtime evidence

The observer now reads, without invoking hooks or changing state:
- the actual `passivePerSec` and `estimatedExpensePerSec` props passed to the React header;
- the parent's memoized financial-summary object containing `grossPassivePerSec`, `netPassivePerSec`, `incomeTaxPerSec`, `idleCashTaxPerSec`, `loanDragPerSec`, and its `taxProfile` operating cost;
- deltas between those live values and the reconstructed observer model.

The reader rejects missing or ambiguous React matches instead of guessing. Its output is privacy-minimal and advisory-only; it does not include balances, holdings, account identifiers, or credentials.

## December 7, 14:42 live mismatch

The report showed a model estimate of about 7.159M EGP/sec versus a visible header of about 2.310M EGP/sec. This mismatch is not yet explained. The next capture should establish whether the model's reconstructed operating cost and gross passive values differ from the actual parent component's memoized summary. No purchase/sale or loan action is involved.

## Safety and status

- Read-only; no game state mutation or RPC calls.
- No bank loans are planned or required.
- No company is bought or sold.
- No merge to `main`.
- Code-side tests cover the live React extraction, ambiguity rejection, exact header tax caps, parsing and privacy filtering.