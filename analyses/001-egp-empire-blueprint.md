# Analysis 001 — EGP Empire Blueprint

## Source and evidence limits
- URL: https://egp-empire.pages.dev/assets/index-C_fJqrUY.js
- Reported bundle size: 1,699.3 KB.
- Received: extracted blueprint with DOM/React scan and selected excerpts, not the complete raw bundle. Findings are limited to supplied evidence.
- First/oldest snapshot; establishes baseline for future comparisons.

## DOM and navigation
- «اضغط للربح»: 2 targets; buttons expose onPointerDown/onPointerUp/onPointerCancel. Likely press/hold interaction; handler logic is absent.
- «الشركات»: 4 matches; one chain includes disabled button with onClick.
- «الأسواق»: 1 button with onClick; «الضغط»: 6 matches; «الترقيات»: 3 matches.
- Navigation conditionally renders upgrades (B.projects), market (B.market), and companies (fl). Tab selection updates React state and plays menu-open sound when switching; company tab may select players subpanel.
- Targeted click-button/hype section: NOT FOUND.

## Market assets and fallback prices
| ID | Name | EGP |
|---|---|---:|
| GOLD24 | ذهب عيار 24 | 4,250 |
| USD | الدولار الأمريكي | 49.5 |
| EUR | اليورو الأوروبي | 53.8 |
| SAR | الريال السعودي | 13.2 |
| APEX | سهم البورصة APEX | 260 |
| BTC | بايت كوين (BYTC) | 4,350,000 |
IDs are GOLD24, USD, EUR, SAR, APEX, BTC. Ticker uses saved finite positive prices or fallback; invalid changePct becomes 0. Broadcasts must be unexpired and non-empty. Clicking ticker calls onSelectAsset(id).

## Trading and gold conversion
- Visible actions: buy 10% via x(h,.1) in one branch; buy 25% via x(h,.25); buy all via x(h,1); sell all via b(h,1), displayed proceeds Q(z*(1-T)); convert USD/EUR/SAR to gold via g(), visually enabled when H>=10.
- A branch shows a 25% cap/disabled state; another offers Buy All. Callback definitions absent, so exact fees, spread, caps, eligibility, and mutation rules remain unknown.
- Conversion updater sums owned*price across assets in j. If gross value <10 or gold price <=0, no change. Gold grams = gross*(1-te)/gold price; adds to GOLD24, recalculates weighted average cost, resets USD/EUR/SAR owned and avgBuyPrice to zero, and updates stats.biggestTrade. te and exact source asset set unresolved.

## Quiz
Callback ml rejects if no active quiz, already answered, or <1,000 ms since start.
- Correct: adds rewardCash to balance/totalEarned, updates earned bookkeeping via ts, increments quizzesWon, sets quizBoostUntil=now+25,000 ms; message states x1.35; result expires +3,000 ms.
- Wrong: deducts min(nonnegative balance, penaltyCash); penaltyUntil at least now+10,000 ms; result expires +3,400 ms.
- Closing requires answered state and 450 ms since answer.
Question generation, reward calculation, timeout, and actual income effect of quizBoostUntil absent.

## VIP offers
Handler rn checks active offer and sufficient balance.
- discount_gold: buys gold at 94% of current price (6% discount), updates weighted average cost and vipDealsTaken.
- discount_btc: buys BTC at 92% of current price (8% discount), updates weighted average cost and vipDealsTaken.
- yield_surge: charges cost, sets vipBoostUntil=now+30,000 ms; message states x1.35; increments vipDealsTaken.
- special_insider_radar contributes M=1+owned*0.06 to one visible probability calculation.
- Other offer chance is clamped to .32–.76 using (1-lossChance)*M; branch truncated. Scheduling/cooldowns/full offer list unknown.

## Crises
Success handler kt grants min(250,000,000, max(2,500, floor(max(0,balance)*0.025))). Adds reward to balance/totalEarned, updates earned bookkeeping, increments crisesRepelled, closes UI.
Failure handler Dt receives loss fraction w:
- If balance>=5,000: fine=min(balance,max(5,000,floor(balance*w))); balance normalized through mn.
- If balance<5,000: Oe=min(10,000,000,max(5,000,floor(min(totalEarned*0.01,60,000,000)*w))); Ge=min(10,000,000,max(5,000,balance-45,000,000)); next balance=mn(max(Ge,balance-Oe)).
- Recalculates bankruptcy via Es, sets penaltyUntil=now+14,000 ms, increments crisesFailed, may play bank-seizure alarm.
Crisis selection/chance and source of w absent.

## Net-worth risk and market pricing
gw(t) selects tier from nl by minNetWorth and interpolates (up to 70% within-tier progress):
- lossChance: [.16,.21,.28,.35,.43,.50,.56,.61,.65,.68]
- volScale: [1,1.04,1.10,1.16,1.22,1.28,1.35,1.42,1.48,1.54]
- bearBias: [0,.0018,.0042,.0075,.011,.0145,.018,.021,.024,.027]
Returns lossChance, volScale, bearBias. Actual nl thresholds absent.
EE(t,r,n): starts from valid current price or basePrice; luxury_boom +4.4%, luxury_crash -4.8%. Otherwise ratio current/base: >1.42 subtract 2.8%; >1.16 subtract 1% plus half bearBias; <.72 add 2.8%; <.86 add .8%; otherwise subtract .35*bearBias. Adds random (Math.random()-.5)*2*volatility*volScale; clamps minPrice/maxPrice, rounds integer, falls back to basePrice if invalid/nonpositive; changePct rounded to one decimal. Asset volatility/bounds and update interval absent.

## Persistence and numeric helpers
- Main key: egp_empire_save_v1
- Backup: egp_empire_save_backup_safe_v1
- Last active: egp_empire_last_active_ms_v1
- Per-user key builder: egp_empire_save_uid_\${uid}
- Nearby marker _2=1; exact usage unconfirmed.
- Nearby constants: 270000, 210000, 270000, 240000, 1000, 145000, 165000, 225000, 290000; meanings unknown.
Dh(t,r): first fine component i=min(n,floor(max(0,t)*.35)); remainder c=max(0,n-i); secondary d=min(c,15,000,000) if c>0; candidate h=t-i-d; clamps with globals Gd/xi and a lower expression involving -45,000,000; returns nextBalance and actualFine. Exact globals/call sites unknown; do not conflate with crisis handler.
mn(t) returns finite t clamped to at least Gd; non-finite input returns 0.

## Other systems detected, not established
- Company contract phrase «مناقصة سيادية كبرى»: NOT FOUND.
- Buyback phrase «إعادة شراء 250 سهم»: NOT FOUND.
- Auction component receives activeAuctionBuff, schedule, auction, minNextBid, loading/bidding/status, onPlaceBid; implementation absent.
- A UI call passes prestigeCount:0; this does not prove prestige disabled.
- Social profile props expose steals, gifts, clans, friends, espionage, shields, stats; implementations absent.
- Fallback profile has netWorth 50,000, cashVisible 25,000, cardTierName «كلاسيك ميزة», prestigeCount 0; not necessarily live-player defaults.

## Automation-relevant observations
No automation was written. Inspect actual pointer handler semantics before simulating press/hold. Navigation is React-driven and feature-flagged. State transitions use React updater callbacks; DOM text changes alone do not reproduce them. Save keys are known, but serialization, anti-tamper validation, save timing, and cloud sync are unknown.

## Open questions
1. Full press/hold earning, fever/hype, passive income, upgrades.
2. Definitions/values of xi, Gd, te, nl, j, T, buy/sell callbacks.
3. Asset definitions, price bounds, volatility, tick scheduler.
4. Company income/contracts/decisions/buybacks.
5. Full quiz, crisis, VIP, auction, prestige implementations.
6. Save validation, backup restore, per-user saves, cloud state.
7. Server-authoritative versus client-only state.
8. Stable safe Eruda callable entry points.

## Baseline conclusion
Snapshot confirms React client, market assets/trading, gold conversion, quizzes, VIP deals, crisis rewards/penalties, net-worth risk tiers, market price movement, and local save-key identifiers. It is insufficient alone for reliable automation; missing behavior must be established from later source evidence.
