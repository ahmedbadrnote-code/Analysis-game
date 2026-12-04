# Master Game Analysis

> Consolidated current understanding. Historical observations remain in CHANGELOG and individual analyses.

## Identity and architecture
- EGP Empire / «إمبراطورية الجنيه», based on source URL and UI strings.
- React-based bundled client (JSX runtime/hooks visible).
- First snapshot: index-C_fJqrUY.js, reported 1,699.3 KB; excerpts only, not full bundle.

## Runtime and UI
- «اضغط للربح» buttons expose pointer down/up/cancel handlers; exact press/hold logic pending.
- Navigation tabs for upgrades, market, companies are feature-flagged.
- React callbacks/updaters drive state transitions.

## Persistence
Keys: egp_empire_save_v1; egp_empire_save_backup_safe_v1; egp_empire_last_active_ms_v1; per-user key builder egp_empire_save_uid_\${uid}. Nearby marker _2=1. Serialization, validation, cloud authority, anti-tamper unresolved.

## Market and economy
| ID | Asset | Fallback EGP |
|---|---|---:|
| GOLD24 | 24-karat gold | 4,250 |
| USD | US dollar | 49.5 |
| EUR | Euro | 53.8 |
| SAR | Saudi riyal | 13.2 |
| APEX | APEX stock | 260 |
| BTC | BYTC | 4,350,000 |
Visible actions: buy 10%, buy 25%, buy all, sell all, convert USD/EUR/SAR to gold. Conversion uses unknown fee te, updates weighted average gold cost, clears USD/EUR/SAR holdings, updates biggestTrade. Trade callback internals unknown.

## Market pricing and risk
gw returns interpolated arrays:
- lossChance [.16,.21,.28,.35,.43,.50,.56,.61,.65,.68]
- volScale [1,1.04,1.10,1.16,1.22,1.28,1.35,1.42,1.48,1.54]
- bearBias [0,.0018,.0042,.0075,.011,.0145,.018,.021,.024,.027]
EE applies event shifts (+4.4% luxury_boom, -4.8% luxury_crash), ratio correction, random volatility, min/max clamp, integer rounding. Tier thresholds and asset parameters/tick interval unknown.

## Quiz and VIP
- Quiz correct answer adds rewardCash, increments quizzesWon, sets 25-second quizBoostUntil; UI states x1.35.
- Wrong answer deducts up to penaltyCash and applies at least 10-second penalty.
- VIP gold discount 6%; BTC discount 8%; yield surge x1.35 for 30 seconds.
- special_insider_radar adds 6% per owned level to one offer probability factor.
- Full generation and income application logic pending.

## Crises
- Success reward: min(250,000,000, max(2,500, floor(max(0,balance)*0.025))).
- Failure branches at balance 5,000; penaltyUntil=now+14s; updates crisesFailed and may trigger bankruptcy/bank seizure.
- Separate Dh helper uses 35% first fine component and secondary component capped at 15,000,000; exact call sites/global bounds unknown.

## Timers observed
Quiz answer minimum 1s; result display 3s correct/3.4s wrong; quiz boost 25s; quiz penalty >=10s; VIP yield surge 30s; crisis failure penalty 14s; close guard 450ms. Passive/offline income not analyzed.

## Other systems partially detected
Companies/contracts/buybacks not found in excerpts. Auction props expose activeAuctionBuff and bid state, implementation absent. Prestige UI receives prestigeCount:0 at one call site only. Social props expose steals, gifts, clans, friends, espionage, shields; implementations absent.

## Automation
No automation implemented. Prove stable callable interfaces and server/local state behavior before Eruda implementation. Detailed evidence and unknowns: analyses/001-egp-empire-blueprint.md.
