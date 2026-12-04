# EGP Empire — Main Entry Bundle X-Ray (index-BklVzDTD.js)

## Source identity and scope

- Repository path: `index-BklVzDTD.js`
- Retrieved from the repository default branch.
- Blob SHA: `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
- Extracted text length: 1,395,736 characters.
- This is a minified Vite/React main entry bundle, not a human-readable source tree and not the entire application by itself.
- Its Vite lazy-dependency map references 22 separately loaded feature chunks (admin analytics, clans, daily rewards, auction, financial summary, global chat, player companies, profile, private chat, referrals, stages/tax, vault opening, VIP store, and others). Those chunk files are not included in this one-file inspection.
- The main bundle does contain substantial core game state, economy calculations, click handling, persistence, and Supabase integration. Therefore this file is much more useful than a UI-only summary, but it does not expose SQL/RPC server implementations or all lazy-loaded feature code.

## 64. Full stage table and complete visible extra-requirement evaluator

The main bundle contains the complete `Ot` array for stages 1–35, resolving the previous gap for stages 1–15.

### Stages 1–15 thresholds

| Stage | Label | Threshold (EGP) |
|---:|---|---:|
| 1 | البداية النقية | 0 |
| 2 | شرارة الكسب | 8,000 |
| 3 | بوابة الأسواق | 35,000 |
| 4 | تاجر الذهب والعملات | 120,000 |
| 5 | صائد الصفقات | 400,000 |
| 6 | اقتحام البورصة | 1,200,000 |
| 7 | مؤسس الشركات | 3,000,000 |
| 8 | نادي الملايين | 8,000,000 |
| 9 | حوت السوق المصري | 20,000,000 |
| 10 | قطب الأعمال | 65,000,000 |
| 11 | برج العاصمة | 250,000,000 |
| 12 | الملياردير الصاعد | 1,200,000,000 |
| 13 | صانع الأسواق | 5,000,000,000 |
| 14 | إمبراطور الجنيه | 25,000,000,000 |
| 15 | سندات السيادة | 100,000,000,000 |

Stages 16–35 match the previously recorded V11 table in Analysis 011. The complete array also includes theme index, theme name, palette, emoji and perk summary for each stage.

### Extra requirements (kt)

The full visible evaluator checks four possible requirement types:
- `minProfitableTrades` against `profitableTradesCount`;
- `minLuxuryOwned` against `luxuryOwnedCount`;
- `minCompaniesOwned` against `ownedCompaniesCount`;
- `minClanDonated` against `clanContributedTotal`.

The helper returns `met` and a list of unmet labels. The stage array uses profitable-trade and luxury-owned requirements from stage 20 onward; stage 25 additionally requires clan contributions of at least 1,000,000. A company-owned check exists in the evaluator, but no `minCompaniesOwned` requirement is visible in the supplied stage rows.

The stage resolver `At(wealth, stats)` stops at the first stage whose wealth threshold or extra requirements are not met. It returns current/next stage, percentage progress and the next stage's unmet requirement labels. Thus stage progress is not merely a wealth threshold check.

## 65. Complete bank-card tiers and the real cashback application

The complete `Mt` array contains ten levels (0–9), resolving the partial V12 row:

| Level | Card | Threshold (EGP) | Cashback factor | Gold requirement |
|---:|---|---:|---:|---:|
| 0 | Classic Meeza | 0 | 0% | 1 g |
| 1 | Bronze Plus | 85,000 | 1% | 3 g |
| 2 | Gold | 750,000 | 2.5% | 10 g |
| 3 | Platinum | 18,000,000 | 4.5% | 30 g |
| 4 | Titanium | 450,000,000 | 7% | 120 g |
| 5 | World Elite | 10,000,000,000 | 10% | 400 g |
| 6 | Royal Diamond | 110,000,000,000 | 13% | 1,200 g |
| 7 | Sovereign Emerald | 750,000,000,000 | 16% | 3,200 g |
| 8 | Nile Imperial | 3,200,000,000,000 | 19% | 7,500 g |
| 9 | Imperial Black | 15,000,000,000,000 | 22% | 18,000 g |

### Important correction: card threshold metric

The core loop computes `De = ep(me)`, where `me` is the updated `totalEarned` value, and `ep` selects the highest `Mt.threshold` reached. It then raises `highestCardTier` and announces the tier upgrade. Therefore these card-tier thresholds are based on **total earned cash**, not net worth. The earlier V12 summary's tentative net-worth wording is corrected here.

### Cashback is implemented as a game-income multiplier

The core multiplier `Tt` begins with `1 + cashbackRate` and multiplies it by:
- VIP income factors: +30% Black Card, +15% Starter Crown, +20% active Whale Pass (additive in this factor);
- clan income factor, capped at +20%;
- timed quiz/VIP/call/wheel boosts, whose combined multiplier is capped at 1.85;
- a 0.55 factor while the temporary penalty is active.

The same `Tt` factor is applied in the main-click calculation and in passive/auto-click income calculations. This is not a separate rebate on purchases or a payment-card transaction refund in the visible implementation. It is a permanent tier-dependent multiplier on in-game earnings.

## 66. Power Fantasy is now resolved

The helper `Od(startedAt, now)` returns:
- inactive if there is no valid start timestamp, elapsed time is negative, or elapsed time is at least 180,000 ms;
- active during the first 180,000 ms (3 minutes) after `stats.startedAt`;
- `clickMultiplier: 1.5`;
- `passiveMultiplier: 1.35`;
- remaining seconds based on the same 180,000 ms window.

This is a time window from the game's recorded start timestamp, not a manually activated button shown in this code. It is distinct from the temporary vault boost, which has its own multiplier and expiry state. The click and passive formulas both consume the Power Fantasy multipliers.

## 67. Main click formula, hype/fever and click validation

The actual `handleMainClick` callback is present as `Dn`.

### Click validation and automation constraint

Before awarding a click, the handler:
- rejects clicks during bankruptcy/guard state;
- rejects during a temporary click lockout;
- keeps a rolling one-second list of click timestamps;
- returns zero when 14 prior timestamps remain in that one-second window;
- after at least 11 samples, calculates the last 10 intervals. If their average is below 95 ms and every interval is within 2.2 ms of that average, it applies a 2,500 ms lockout and clears the sample list.

This is direct evidence of client-side rapid-click and highly regular interval detection. A naive high-speed or fixed-interval click bot is likely to be blocked. This report records the guard as a compatibility constraint; it does not propose evading or bypassing it.

### Click amount and critical hits

The base effective click value is:
`max(1, (clickProjectFactor + grossPassivePerSec × 0.0012) × incomeBoostFactor × hypeFactor × luxuryClickFactor × otherClickFactors × taxPolicyClickMultiplier × powerFantasyClickMultiplier × vaultBoostMultiplier)`.

The handler then applies a random critical hit:
- chance = `min(35%, 4.5% + 4.5% × special_crit_clicks level)`;
- critical multiplier = random integer 5–10 plus `floor(special_crit_multiplier level × 0.75)`;
- non-critical multiplier = 1.

### Hype and fever

When hype is unlocked, each click increases hype by:
- 3.5 normally;
- 2.75 at hype >=45;
- 2.4 at hype >=75;
- 2.25 at hype >=88.

Reaching 100 triggers fever. Fever click multiplier is 2.1. Its duration is 11 seconds plus 2 seconds per `special_hype_stabilizer` level. During fever, hype is held at 100 and then reset to zero at expiry.

## 68. Passive income, auto-clicker and 250 ms game loop

The main economy loop runs every 250 ms while the page is visible and the game is not paused by its guard state.

### Base passive income

The source combines:
- project `incomePerSec` values;
- global stock dividends (`ownedShares × dividendPerSharePerSec`);
- player-company dividends from the company hook;
- the passive synergy project bonus.

The resulting gross passive amount is multiplied by the common income factor `Tt`, temporary boosts, luxury passive factor, tax-policy passive multiplier, active-investor bonus, Power Fantasy passive multiplier and vault boost. Operating costs and idle-cash tax are deducted. The balance and totalEarned are updated in quarter-second slices.

### Auto-clicker

The special project `special_auto_clicker` contributes automatic click income. The visible per-second calculation is based on:
`autoClickerLevel × 0.45 × effective click-factor stack`.

The 250 ms loop adds one quarter of the per-second auto-click amount each tick. The click-factor stack includes click projects, income boosts, luxury click effects, tax-policy click multiplier, Power Fantasy click multiplier and vault boost.

This is a genuine local automatic-income mechanism; it is distinct from externally simulating user clicks.

## 69. Local persistence, cloud synchronization and backend boundary

### Local saves

The main bundle defines:
- `egp_empire_save_v1` — primary local save;
- `egp_empire_save_backup_safe_v1` — backup save;
- `egp_empire_save_uid_<uid>` — account-associated local copy;
- `egp_empire_last_active_ms_v1` — last-active timestamp.

The save callback serializes normalized state to localStorage. A watcher checks for state changes every 8 seconds, while visibility-hidden/pagehide handlers also trigger a save. The 250 ms economy loop exits when the document is hidden, so this file does not establish passive-income accumulation while the page is hidden.

### Cloud

The bundle initializes a Supabase client and exposes online authentication, profile/leaderboard reads, cloud hydration and RPC calls. Confirmed RPC names include:
- `save_player_progress`;
- `reset_player_bankruptcy`;
- `delete_my_account_data`.

Cloud save requires an authenticated non-anonymous account and online/non-maintenance conditions. The save path performs a pre-save cloud comparison and blocks a stale local overwrite when local `totalEarned` is below 95% of the remembered cloud value (subject to the bankruptcy guard). It also applies a client-side anti-cheat/eligibility guard before the save RPC. The server's actual validation, database schema, transaction rules and RPC function bodies are not included in this JavaScript file.

The source also contains network retry/backoff handling, online/offline listeners, and cloud-hydration conflict checks. These are relevant to reliability but do not make local state authoritative.

## 70. Automation feasibility assessment from this bundle

### Confirmed local mechanics that can be modelled accurately
- Click income formula and its visible modifiers.
- Hype/fever progression and critical-hit distribution.
- Power Fantasy's first-three-minute click/passive multipliers.
- Passive income composition and auto-clicker contribution.
- Project purchase unlock/cost formula and local affordability checks.
- Market buy/sell calculations and portfolio concentration checks, already partly covered in earlier reports.
- Local save format and save cadence.
- Full stage thresholds, stage extra requirements and full card-tier progression.

### Constraints and unknowns that still matter
- The click handler contains anti-rapid-click and regular-interval detection. Do not assume synthetic clicking will work.
- Local UI success does not prove that online RPC/database actions will be accepted by the server.
- Company, clan, auction, referral, vault reward, VIP fulfillment and other online systems still depend on lazy chunks and/or server-side handlers not inspected here.
- The 22 lazy-loaded chunks are separate source artifacts and should be examined individually where they contain logic relevant to the chosen automation scope.
- Supabase RPC definitions and server-side enforcement remain unavailable from this bundle.
- The game loop pauses while hidden; no offline passive-income credit was established in this source.
- The bundle is minified and has no source-level names/comments, so function boundaries and variable meaning must continue to be validated through callsites rather than guessed from short identifiers.

### Practical conclusion

This file materially changes the feasibility assessment: we now have the actual core local economy loop, not just UI descriptions. A limited growth assistant can be designed around verified calculations and supported in-game actions. A reliable full-game autonomous bot is not yet justified because of the click guard, lazy-loaded feature modules and server-authoritative online operations.

Analysis only. Do not start implementation until the user explicitly says «خلصت».
