# Analysis 024 — effective passive multiplier cap and net-worth penalty

Date: 2026-12-05  
Branch: `automation-v1`  
Source baseline: `2026-12-05-index-DJJ2hNZz`

## 1. Source formula discovery

The current main bundle computes effective passive income as:

`basePassive × min(5.5, combinedPassiveFactors) × mp(netWorth) + autoClickerGross`

It then subtracts operating costs to produce effective passive income. The combined passive factors include global income, flash passive multiplier, luxury passive factor, policy passive multiplier, active-investor bonus, starter boost, and vault multiplier.

The same source caps the auto-clicker multiplier factor at 5.5 before multiplying by base click power. The separate regular-click cap is 8.5 and is parsed but not used by the passive-income calculation.

The source defines `netWorth = balance + assets/stock/luxury value + company portfolio value`. The observer's net-worth calculation uses the same components.

## 2. Wealth penalty `mp(netWorth)`

Parsed source parameters:
- First threshold: 50,000,000,000 EGP.
- Second threshold: 1,000,000,000,000 EGP.
- At or below the first threshold: multiplier 1.
- Between thresholds: `max(0.45, 1 / (1 + log10(netWorth / threshold1) × 0.45))`.
- Above the second threshold: `max(0.15, 0.45 / (1 + log10(netWorth / threshold2) × 0.7))`.

## 3. Implementation

- Added `calculatePassiveWealthMultiplier()` with validation and both logarithmic bands/floors.
- Updated `calculateEffectivePassiveIncome()` to cap the combined passive multiplier at the source-defined 5.5 and apply the wealth penalty.
- Updated the observer's auto-clicker factor to apply the source-defined 5.5 cap before multiplying by base click power.
- Kept the tax-profile gross-income input separate: the current game computes it before the effective passive cap/wealth penalty, and the observer preserves that distinction.
- Added explicit fail-closed gates: the effective passive model refuses to run if the formula shape or cap/wealth parameters are unavailable.
- Updated current-build adapter requirements so effective passive income is verified only when its source formula and cap/wealth sections both pass.

## 4. Verification

- Added tests for both wealth-penalty bands and floors, the 5.5 cap, and the effective passive result.
- Added source-fixture assertions for the exact `mp` function, 5.5/8.5 caps, and effective passive formula.
- Added observer fail-closed tests for missing formula/cap sections.
- Current adapter test now expects 8/11 verified when the current manifest and all mapped sections pass. Three remain blocked: external runtime state, company cashflow ranking, and crisis solver.
- CI run [#538](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47491549013) passed 212/212 tests, syntax checks, browser bundle validation and artifact upload. Artifact [15920578114](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47491549013/artifacts/15920578114).

No gameplay action was executed or enabled. The current source manifest still requires live page verification. Loans remain excluded.
