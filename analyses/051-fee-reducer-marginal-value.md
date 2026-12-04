# Analysis 051 — fee-reducer marginal value model

Date: 2026-12-04
Branch: `automation-v1`
Sources: Analysis 045 special-upgrade source trace and verified `special_fee_reducer` formula.

## Source-verified fee effect

The per-trade fee multiplier is:

`max(0.3, 1 - level × 0.1 - (crisisRadarVip ? 0.2 : 0))`

The luxury market-fee factor is applied separately. Therefore, the value of another fee-reducer level depends on actual planned trading fees and the currently active luxury factor; it is not a passive-income bonus.

## Implementation

Added `calculateFeeReducerMarginalValue` to `automation/economy-core.mjs`.

- Compares the current and next source-level fee multipliers.
- Applies the separate luxury market-fee factor after the fee-reducer multiplier.
- Requires explicit expected base trading fees per hour, cost, spendable balance, current level and the crisis-radar VIP flag.
- Returns marginal fee savings/hour and gross payback hours.
- Returns no upgrade value when trading volume is zero, the fee floor prevents further reduction, or level 5 is reached.
- Fails closed for missing/invalid inputs and insufficient spendable balance.

Two tests cover ordinary fee reduction, VIP fee-floor behavior, max level, zero volume and affordability.

## Limitations and safety

- Expected trading fees must come from an explicitly selected strategy/horizon; no volume or market-price gains are invented.
- This is a fee-savings calculator only. It does not place trades, buy the upgrade or call an RPC.
- The live observer still cannot prove identity, cloud persistence or authoritative market state, so the helper cannot authorize a live purchase.

## CI verification

GitHub Actions run [#138](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47337276066) passed all 62 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.
