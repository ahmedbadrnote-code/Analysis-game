# Analysis 035 — daily reward and wheel settlement audit

Date: 2026-12-04
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt` (verified 23-file extraction, 2026-12-04)

## Scope
Trace the daily streak claim and lucky-wheel claim callbacks from the game hook through local state mutation and any visible synchronization. This is a client-source trace, not proof of server authority.

## Verified daily streak claim
- The game hook exposes `claimDailyStreakReward: ar`.
- `ar` reads the current state from `N.current` and the game-local day key from `Ud()`.
- It rejects a second claim when `dailyReward.lastClaimDayKey === today`.
- The streak calculation uses yesterday's game-local date from `qf()`; if the prior claim day equals yesterday it advances the streak, otherwise it restarts at day 1 (with the visible 7-day wrap behavior).
- Reward values are selected from the internal `yi` streak reward table. The cash reward is computed from the current balance, a configured cash minimum/percentage and the global cash cap. Other visible reward fields include gems, gold grams, hype, a temporary wheel boost, a shield, and a day-7 legendary pending vault.
- The callback optimistically updates `N.current`, then the React state updater mutates balance, gems, total earned, daily-earned counters, hype, boost expiry, optional GOLD24 ownership, optional shield, streak day, last-claim day, total claims and pending vaults.
- The updated state is passed to `V(d)` (the game's persistence callback).
- When the gem reward is positive, the callback additionally invokes `Sd(c, "daily_streak")`. If that promise returns a finite gem balance, the client replaces its local gem count with that returned value and persists again.
- The implementation of `Sd` was not fully traced in this analysis. Its call alone does not establish server-authoritative reward settlement.

## Verified lucky-wheel claim
- The game hook exposes `claimLuckyWheelPrize: or`.
- `or` rejects a second spin when `dailyReward.lastWheelSpinDayKey === today`.
- It accepts a prize identifier and resolves it against the client-side `bi` prize catalogue; if no match is found, it falls back to the first catalogue entry.
- The callback computes cash, gold, boost, fever/hype or shield effects locally, updates the daily wheel key, and passes the resulting state to `V(n)`.
- No explicit server-side settlement call is visible inside this callback's traced body. The callback therefore cannot be treated as proof of an authoritative reward grant.
- The UI supplies the callback to the daily-reward modal. Automation must not call the hook directly with a chosen prize identifier; any eventual interaction must use the supported UI flow and verify the resulting persisted state.

## Excluded / unsafe adjacent path
- Daily streak rescue callback `cr` requires 3 gems and changes the previous claim day to restore the streak. It spends premium currency and is not part of the free-claim automation scope.
- This is distinct from the user's excluded loan-rescue operation; neither is to be automated by this project without an explicit scope change.

## Observer defect fixed in this analysis
- Previously the observer used `dailyReward.lastClaimDayKey !== today` and the equivalent wheel comparison without validating the save object or keys. Missing fields therefore appeared as "available".
- Added `getDailyRewardAvailability` to return `null` eligibility when the reward object or day keys are missing/malformed.
- The observer now distinguishes available, already claimed, and unknown states.

## Automation decision
| Action | Client behavior | Settlement confidence | Current policy |
|---|---|---|---|
| Daily streak claim | Local state mutation + persistence callback; optional gem sync | Partial; sync helper not traced | Observe only |
| Lucky-wheel prize | Local state mutation + persistence callback | Local callback only in traced body | Observe only |
| Streak rescue | 3-gem spend + local state mutation | Not fully traced | Excluded from automation |

## Tests and CI
- Added tests for default empty day keys, already-claimed state, missing reward state and malformed keys.
- GitHub Actions run `47319691278` passed all 37 unit tests, source syntax checks, browser bundle build, bundled syntax and artifact upload.

## Remaining unknowns
- Full implementation and server contract of `Sd`.
- Whether `V` persistence is local-only, cloud-backed, or reconciled later in the normal session sync lifecycle for these exact actions.
- Server-side duplicate-claim protection and wheel prize validation.
- Exact UI animation timing and the full prize-catalogue odds are outside this trace.

No action was executed against a live game account. The automation remains read-only.
