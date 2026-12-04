# Analysis 043 — marginal after-tax ROI for passive project levels

Date: 2026-12-04  
Source: verified project catalogue `Ft`, passive-income calculation around main bundle offsets 831,300–835,500 and 840,200–843,100, tax helper `Ct`.

## Model

Added `calculateProjectMarginalNetIncome` as a pure, fail-closed calculation for one passive-project level.

- Incremental project base income is `incomePerSec * (1 + passiveSynergyLevel * 0.05)`. The synergy applies to project income, not stock/company dividends.
- Tax-helper gross passive base is the full current passive base (plus the project increment) multiplied by global income, Whale Pass passive and luxury/auction passive factors.
- Actual passive cashflow then applies financial-policy passive multiplier, active-investor bonus, starter passive multiplier and vault multiplier.
- Operating overhead is recomputed before and after the purchase using the exact tax helper.
- Idle-cash tax is recomputed before and after using balance and modeled net worth reduced by the purchase cost. Project holdings are not part of the net-worth portfolio sum in the traced game calculation.
- Marginal net income is after-tax cashflow after minus before. Payback is cost divided by positive marginal net income; zero/negative gain yields Infinity.
- Bank freeze forces modeled cashflow and marginal return to zero.

## Required inputs and fail-closed behavior

Requires explicit finite nonnegative values for cost, project income, current base passive income, synergy level, balance, net worth, portfolio, gold, all multiplier factors, investor bonus and tax discount. Also requires a supported financial policy and explicit boolean VIP/freeze state.

Rejects missing/invalid inputs, unaffordable cost and tax profiles that cannot be computed. No missing values are defaulted to zero.

## Scope and caveats

- This model evaluates passive projects only. Click upgrades need active click rate and session horizon; special upgrades need individual source-specific effect models.
- Assumes purchase reduces cash balance and displayed net worth by cost, matching the traced net-worth composition; it does not model a hidden project asset valuation.
- Uses current tax bracket and portfolio composition before/after the purchase. Future changes in market prices, passive multipliers, boosts, or tax bracket are not forecast.
- This is a dry-run model, not a purchase executor. Observer data provenance/freshness and server-side persistence/settlement remain unresolved.
- No live action or RPC was executed.

## Verification

Unit tests cover synergy, multiplier order, overhead and idle-tax deltas, payback, incomplete state, unaffordability and bank freeze. CI result is recorded in the project status once the workflow completes.
