# Analysis 048 — hype-stabilizer source mechanics and measured marginal value

Date: 2026-12-04
Branch: `automation-v1`
Source: verified browser bundle `index-BklVzDTD.js`, SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`; click handler around offsets 852,700–853,600 and passive/hype decay tick around 839,700–842,200.

## Source-verified mechanics

1. The click handler sets the fever duration to `11,000 + level × 2,000` milliseconds. One additional level therefore adds exactly 2 seconds to each fever activation.
2. The periodic hype decay calculation uses `baseDecay × max(0.42, 1 - level × 0.14)`. For levels 0 through 4, the decay multipliers are 1.00, 0.86, 0.72, 0.58 and 0.44. At max level, decay is 56% lower than the level-0 baseline. The 0.42 floor is not reached within the catalogue's max level of 4.
3. During fever, the click handler treats hype as 100 and the click path receives the fever-active flag. The previously traced effective click multiplier is 2.1× during the fever state.
4. The catalogue subtitle/effect text is not a precise source description: the source shows a direct per-level decay factor and fever-duration extension. Automation must use source formulas, not the UI's rounded “-14% and +2s” wording as an independent guarantee.

## Implementation

Added `calculateHypeStabilizerMarginalValue` to `automation/economy-core.mjs`.

- Values the exact +2 seconds per fever activation for the next level.
- Requires observed fever activations/hour, accepted manual clicks/second during fever, base click value, fever multiplier and purchase cost.
- Allows decay-related additional fever seconds only as an explicitly measured input from comparable sessions. It defaults conservatively to zero; it does not invent an uptime estimate from the decay formula alone.
- Returns gross active-click value/hour and gross payback hours. It excludes passive income, taxes and idle periods.
- Bank freeze yields zero click value; level 4 is non-upgradeable; malformed or missing required measurements fail closed, including a fever multiplier below 1. The base click value is explicitly the pre-fever value.

Two tests cover measured +2-second valuation, missing measurements, bank freeze and max level.

## Safety and limitations

- This is an advisory calculator only; it does not read live state, trigger fever, click, purchase, or call any RPC.
- Do not treat raw attempted clicks as accepted clicks; use measured accepted click rate under the game's native rate limits.
- A reliable decay/uptime benefit requires matched before/after sessions with similar click rate and baseline hype conditions. Until such evidence exists, only the explicit +2-second duration component is valued.
- No game state was mutated.
