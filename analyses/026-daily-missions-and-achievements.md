# Analysis 026 — daily missions and achievement rewards

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source region: mission UI/state around 465,000; achievement claim handlers around 875,000.

## 1. Daily mission catalogue

The game has five daily missions. Let:

`E = max(700, min(800,000,000, round(max(0, netWorth) × 0.018)))`

| ID | Requirement | Reward |
|---|---|---:|
| click_sprint | 35 main clicks | round(E × 0.75) |
| buy_upgrade | Buy one project/upgrade | round(E × 0.90) |
| market_trade | Complete one gold or stock market trade | round(E × 1.05) |
| rival_action | Inspect a rival or send a gift | round(E × 1.10) |
| community_action | Donate to clan or develop a company | round(E × 1.25) |

The progress target counts are: click_sprint 35; buy_upgrade 1; market_trade 1; rival_action 1; community_action 1.

Completing all five and claiming them unlocks the daily grand chest:
- Cash = max(2,500, round(E × 2.4))
- 3 gems
- x1.65 income boost for 45 seconds

The daily mission UI tracks progress/claims by the device's local calendar date (using JavaScript local year/month/day) in localStorage. This differs from the daily streak and wheel, which use the Cairo game-day key. Claiming a mission calls the game state helpers to mark the mission and add the cash reward. The grand chest similarly updates local save state and applies cash, gems and timed boost.

## 2. User-scope compatibility

- `rival_action` offers two paths: inspect a rival **or** send a gift. The replacement may use the inspect-only path if it is confirmed to increment the mission counter; it must never send a gift.
- `community_action` offers clan donation **or** company development. The replacement should prefer a profitable company development action and must not donate automatically unless its cost is independently justified.
- `market_trade` should use the smallest permitted safe-asset transaction that completes the mission, not an unnecessary speculative trade.
- `buy_upgrade` should be satisfied by an upgrade already approved by the ROI engine; do not buy a bad upgrade solely to collect the mission reward.
- The 35-click mission aligns with normal tapping and free vault generation.

## 3. Automation policy

Daily missions are a high-priority growth loop because the rewards scale with net worth and the grand chest adds gems and a timed multiplier. The scheduler should:
1. Read today's mission progress and claimed flags.
2. Complete safe missions using actions already justified by the main strategy.
3. Prefer inspect-only rival action; skip if the game does not count it.
4. Prefer company development only when the incremental company ROI is positive after cost and risk.
5. Claim each completed mission once.
6. Claim the grand chest immediately after all five are claimed, then prioritize income-generating actions during the 45-second x1.65 boost.
7. Verify mission day key, claimed flags, cash/gem deltas and cloud save.

No gift, clan donation, or other excluded player-to-player financial interaction is needed by the default mission policy.

## 4. Achievement rewards

The achievement claim handler checks that the achievement is unlocked (or that the metric has reached its target), prevents duplicate claims using `claimedAchievements`, and awards `round(rewardCash × prestigeMultiplier)`. The bulk-claim handler loops through every eligible achievement, marks them claimed and credits the summed reward in one local state update.

Achievement rewards are free and should be claimed in bulk whenever eligible. The exact achievement catalogue and all target thresholds are not repeated here; the main bundle defines them in `Jt`.

## 5. Evidence limits

Mission state and claims are client-side local state/localStorage; achievement rewards are local save mutations. Durable confirmation requires the normal cloud save and subsequent reconciliation. The inspect-only rival mission path still needs a runtime check to confirm it increments the mission counter. No mission or achievement was claimed during analysis.
