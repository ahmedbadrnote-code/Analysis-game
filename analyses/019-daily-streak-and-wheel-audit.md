# Analysis 019 — Daily streak and lucky-wheel reward paths

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Related lazy UI: `DailyRewardsModal-DkXP8jdX.js` SHA256 `0b964939f392848448a05ac0b33ab4f8918b6da1b598c09dd4cacdf287f36705`

## 1. Daily streak reward

The handler `ar` uses the Cairo/game day key and rejects a second claim when `lastClaimDayKey` already equals today's key. It advances the streak when the prior claim key equals yesterday; otherwise it restarts at day 1. The streak is capped at 7 and then cycles back to day 1.

The seven-day catalogue is:

| Day | Cash floor | Cash % of current balance | Gems | Other reward |
|---|---:|---:|---:|---|
| 1 | 2,500 | 3% | 0 | +30 hype |
| 2 | 6,000 | 4% | 1 | 1.5g gold |
| 3 | 12,000 | 5% | 2 | 50s wheel boost, +45 hype |
| 4 | 22,000 | 6% | 2 | 60m shield |
| 5 | 45,000 | 7% | 3 | 3g gold, +70 hype |
| 6 | 90,000 | 9% | 4 | 3g gold, 60s boost, 45m shield |
| 7 | 250,000 | 12% | 10 | 6g gold, 75s boost, 120m shield, +100 hype, guaranteed legendary vault |

Cash is `min(globalCashCap × 3%, max(dayCashFloor, floor(currentBalance × dayCashPct)))`. The handler mutates the local game state, updates daily streak fields and queues a guaranteed legendary vault on day 7 if pending-vault capacity is below six. If the day includes gems, it subsequently calls the gem synchronization helper `Sd(gems, "daily_streak")` and applies a returned server gem balance when present.

Streak rescue is separate and costs 3 gems. It changes the local last-claim day key to yesterday so the regular daily claim can proceed. The new automation will not buy rescue automatically until gem opportunity cost is evaluated.

## 2. Lucky wheel

The wheel UI chooses a prize from the eight-entry `bi` catalogue using a weighted random selection. Weights sum to 100:

| Prize | Weight | Effect applied by the main-bundle callback |
|---|---:|---|
| Cash small | 22 | `min(globalCap×2%, max(4,500, floor(balance×5%)))` |
| Boost | 16 | x1.30 for 45 seconds |
| Gold small | 16 | 1.5g gold |
| Shield | 14 | 45-minute shield |
| Fever | 12 | x2.1 for 16 seconds |
| Gold | 9 | 3g gold |
| Hype | 7 | +75 hype and `min(globalCap×1.5%, max(2,500, floor(balance×3%)))` cash |
| Cash jackpot | 4 | `min(globalCap×5%, max(25,000, floor(balance×14%)))` cash |

The callback `or(prizeId)` checks `lastWheelSpinDayKey`, applies the selected effect to local state and updates the daily wheel key. In the inspected path, the prize selection and reward mutation are client-side; unlike the daily streak's gem branch, no separate server reward RPC is visible in this callback.

## 3. Automation implications

- Daily claim and wheel spin are high-priority free-reward candidates, but not yet marked as fully verified server transactions.
- The bot must use the game's normal UI interaction path rather than inventing prize IDs or bypassing the wheel selection.
- Before claiming, read the day keys and current streak; after claiming, confirm the local day key and reward deltas.
- Then wait for cloud-save synchronization and, where possible, reload/refresh the authoritative account state before recording the reward as durable.
- Never auto-spend 3 gems to rescue a streak until the expected value of preserving the streak is compared with the alternative uses of those gems.
- The day-7 legendary vault is a follow-up free-reward candidate; opening it should be separately verified because vault reward generation has its own state machine.

## 4. Evidence limits

This is client-side source evidence. It does not establish the server's independent daily eligibility checks, anti-repeat enforcement, or the authoritative persistence timing for all reward fields. No reward was claimed and no live action was executed during analysis.
