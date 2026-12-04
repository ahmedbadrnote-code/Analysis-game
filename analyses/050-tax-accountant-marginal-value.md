# Analysis 050 — tax-accountant marginal value model

Date: 2026-12-04
Branch: `automation-v1`
Sources: Analysis 042 tax brackets and tax formula; Analysis 045 special-upgrade source trace; `automation/economy-core.mjs` verified tax profile.

## Source-verified effect

- Each `special_tax_accountant` level adds 6 percentage points to the combined extra tax discount.
- The combined discount is capped at 45%.
- The effective tax multiplier also has a 0.28 lower bound; therefore the nominal +6 points can produce less than a proportional reduction, or no further benefit when the effective multiplier is already at its floor.
- The discount affects the idle-cash tax rate and the operating-overhead rate through the same verified tax multiplier.

## Implementation

Added `calculateTaxAccountantMarginalValue` to `automation/economy-core.mjs`.

- Compares the current strict tax profile against the next level's discount, `min(45, currentDiscount + 6)`.
- Uses current gross passive income, balance, net worth, portfolio value, gold value, financial policy and Tycoon VIP state.
- Models the purchase cost reducing balance and modeled net worth, which can also change the applicable tax bracket and portfolio-ratio shield.
- Returns the snapshot-based reduction in combined idle-cash tax plus operating overhead per second, and a gross snapshot payback time.
- Blocks unaffordable purchases, invalid inputs, max level 5 and cases where the combined discount is already capped.
- Pure advisory calculation only; it does not purchase or mutate game state.

Two unit tests cover a positive incremental tax reduction and the combined cap/max-level/affordability/missing-input cases.

## Limitations

- This is a point-in-time estimate. It does not forecast future balance, net-worth bracket changes, portfolio shifts, income changes or temporary effects.
- The helper requires a trustworthy complete snapshot. The current observer is local-save only and cannot establish identity, cloud persistence or authoritative live state.
- No purchase or RPC was performed.
