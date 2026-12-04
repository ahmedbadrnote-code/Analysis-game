# Analysis 047 — insider-radar challenge rewards and crisis-time effect

Date: 2026-12-04
Baseline: `index-BklVzDTD.js`, SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`.
Source regions: random event scheduler around offsets 849,800–850,900; crisis generator `pp` around 814,400–818,800.

## Verified effects of `special_insider_radar`

The live event scheduler reads the owned level `a = projectsOwned.special_insider_radar ?? 0`.

1. **Quiz reward cash:** `floor(max(balance × 0.038, totalEarned × 0.008) × (1 + level × 0.15))`, bounded below by 2,500 and capped at 35,000,000 EGP. Thus each level adds 15% to the pre-cap quiz reward basis; the cap can erase some or all marginal value at high balances.
2. **Crisis time allowance:** the crisis generator adds `level × 3,000 ms` to the base expiry for all nine generated crisis types. This is an actual deadline extension, not a cash payout. The separate `vip_crisis_radar` entitlement adds another 5,000 ms.
3. **Quiz penalty:** the quiz loss percentage is calculated separately as `min(0.07, 0.045 + stageIndex × 0.003)`; no insider-radar multiplier appears in that formula.
4. **Quiz time:** the quiz duration uses `max(14,000 ms, 18,000 ms - stageIndex × 350 ms)`, plus the separate event grace term; no insider-radar level factor appears there.

## Automation implications

- The reward component can be valued only from the expected number of eligible quizzes, actual current balance/totalEarned, level, and the 35m cap. Event appearance is probabilistic and cooldown/eligibility gated, so a fixed guaranteed quiz frequency must not be assumed.
- The crisis component is a risk-reduction/time-budget benefit, not direct income. Its value depends on solver success probability under the actual deadline and the loss avoided; it must not be converted into an invented cash ROI.
- Existing crisis adapter remains experimental and disabled by default. Its success verification and live DOM/event behavior are still open gates.
- No event was triggered, no quiz answered, no crisis solved and no game state mutated during this source analysis.

## Open work

- Trace the remaining crisis adapter DOM/event assumptions against captured real modal states.
- Model expected quiz reward using an explicitly observed event rate and cap-aware outcomes, if the observer can collect enough trustworthy history.
- Do not enable an insider-radar purchase from the displayed label alone.
