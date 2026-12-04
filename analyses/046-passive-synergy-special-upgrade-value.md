# Analysis 046 — passive-synergy special-upgrade marginal value

Date: 2026-12-04
Branch: `automation-v1`
Sources: Analysis 045 special-upgrade audit; Analysis 042 verified 25-entry catalogue and tax model; Analysis 043 passive-project marginal ROI.

## Confirmed source behavior

- `special_passive_synergy` adds 5% per level to project income only, with a maximum level of 5.
- Stock dividends and external player-company dividends are added after the project-synergy calculation and therefore do not receive this bonus.
- A correct marginal model must value only the next 5% increment on raw project income, not 5% of total passive income.

## Implementation

Added `calculatePassiveSynergyMarginalValue` to `automation/economy-core.mjs`.

- Requires explicit raw project income, current base passive income, current synergy level and the complete purchase/tax context.
- Converts the next 5% project-only increment into the already-tested passive-project tax/overhead valuation path.
- Includes the purchase cost's effect on balance and net worth through the existing marginal model.
- Rejects missing/invalid inputs and invalid levels; returns a non-upgradeable result at level 5.
- Pure calculation only. It does not inspect browser state, select a live action, purchase an upgrade or call an RPC.

Added two unit tests: project-only incremental bonus and fail-closed/max-level behavior.

## Limitations and next work

- The helper still needs trusted, fresh live inputs before it can be used for decision-making.
- No observer provenance, authenticated identity, cloud persistence or server-side purchase confirmation was added.
- No live purchase or game mutation was performed.
- Next: audit the insider-radar challenge reward/time effects and hype-stabilizer fever uptime; keep both unscored until the full event/session model is source-verified.
