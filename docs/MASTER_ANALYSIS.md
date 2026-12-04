# Master Game Analysis

> Consolidated current understanding. Historical observations remain in CHANGELOG and individual analyses. Findings are limited to user-supplied extraction excerpts; neither snapshot is the complete raw bundle.

## Identity and architecture
- EGP Empire / «إمبراطورية الجنيه», source asset reported as \`https://egp-empire.pages.dev/assets/index-C_fJqrUY.js\`.
- React-based bundled client (JSX runtime/hooks visible).
- Analysis 001 and 002 both report 1,699.3 KB. V2 is a broader scan/live-state extraction, not proven to be a newer compiled game version.

## Runtime and UI
- «اضغط للربح» buttons expose pointer down/up/cancel handlers; exact press/hold logic pending.
- Navigation includes pressure, upgrades, markets, companies, community.
- React callbacks/updaters drive state transitions.
- V2 live screen showed company market and management controls; live button prices/counts are session-specific.

## Persistence and auction local state
Main keys: \`egp_empire_save_v1\`; \`egp_empire_save_backup_safe_v1\`; \`egp_empire_last_active_ms_v1\`; per-user key builder \`egp_empire_save_uid_\${uid}\`. Nearby marker \`_2=1\`. Serialization, validation, cloud authority, anti-tamper unresolved.
Auction keys: \`egp_empire_auction_cache_v1\`; \`egp_empire_auction_pending_bid_v1\`. Pending-bid parser accepts string auctionId/uid and finite positive numeric amount. This is only local pending state, not proof of bid authorization.

## Market and economy
Six generic assets from Analysis 001:
| ID | Asset | Fallback EGP |
|---|---|---:|
| GOLD24 | 24-karat gold | 4,250 |
| USD | US dollar | 49.5 |
| EUR | Euro | 53.8 |
| SAR | Saudi riyal | 13.2 |
| APEX | APEX stock | 260 |
| BTC | BYTC | 4,350,000 |
Visible actions: buy 10%, buy 25%, buy all, sell all, convert USD/EUR/SAR to gold. Conversion uses unknown fee \`te\`, updates weighted average gold cost, clears USD/EUR/SAR holdings, updates biggestTrade. Trade callback internals unknown.
V2 live prices (GOLD24 5,836; USD 45; EUR 48; SAR 12.10; APEX 175.89; BYTC 2.37m) differ from fallback values but are runtime quotes, not evidence of changed fallbacks.

## Market pricing and risk
\`gw\` returns interpolated arrays:
- lossChance [.16,.21,.28,.35,.43,.50,.56,.61,.65,.68]
- volScale [1,1.04,1.10,1.16,1.22,1.28,1.35,1.42,1.48,1.54]
- bearBias [0,.0018,.0042,.0075,.011,.0145,.018,.021,.024,.027]
\`EE\` applies event shifts (+4.4% luxury_boom, -4.8% luxury_crash), ratio correction, random volatility, min/max clamp, integer rounding. Tier thresholds and full asset parameters/tick interval unknown.

## Quiz, VIP and crises
- Quiz correct answer adds rewardCash, increments quizzesWon, sets 25-second quizBoostUntil; UI states x1.35. Wrong answer deducts up to penaltyCash and applies at least 10-second penalty.
- VIP gold discount 6%; BTC discount 8%; yield surge x1.35 for 30 seconds. V2 adds gamble factors: startup_seed 1.95/0.15; crypto_whale_signal 1.85/0.20; leverage_gamble 2.25/-0.35; north_coast_auction 1.70/1.10/0.45; summer_movie_fund 1.65/1.08/0.42; default 1.18/1.06/0.78. Probability threshold clamps 0.32–0.76 and is affected by insider radar.
- Crisis success reward: min(250,000,000, max(2,500, floor(max(0,balance)*0.025))). Failure branches at balance 5,000; penaltyUntil=now+14s; updates crisesFailed and may trigger bankruptcy/bank seizure. Exact risk input \`w\` and global lower bound unresolved.

## Calls
V2: normal answered calls can add +45/+50 hype (cap 96); roast_prank can deduct up to 3% balance; boost sets x1.45 for 20s; fever_burst sets hype 100 and x3.2 fever for at least 14s; developer blessing adds max(2,500, floor(balance*0.08)) and +50 hype (cap 96). Full call generation/probabilities/cooldowns/outcomes pending.

## Companies
V2 confirms a substantial player-company subsystem, with Google-account/cloud-persistence gating in the live mode. Component callback surface includes founding, hiring, division upgrades, risky expansion, bailout, maintenance, additional share issuance, hostile/public buybacks, HQ, branches, decisions, dividends, executives, contracts, promotion, gem healing, and public share trading.
- Management tabs: ops, execs/contracts, equity.
- Four divisions: productLv, marketingLv, efficiencyLv, legalLv; UI max level 50.
- HQ levels 1–5: revenue bonuses 0/18/42/78/125%; valuation bonuses 0/10/24/44/72%.
- Six branches: new_cairo, alexandria, new_alamein, new_capital, dubai, riyadh; revenue bonuses 11/14/18/24/32/42%; share bumps 5/6/8/10/14/18%.
- Three decisions: R&D +24% revenue for 180s (cooldown 240s); viral marketing +38% for 120s (cooldown 210s); expansion +30% for 240s (cooldown 330s).
- Revenue multiplier helper sums HQ + branch + executive + active decision revenue bonuses. Executive payroll discount capped at 40%.
- Dividend policies: growth founder/public 42%/16%; balanced 56%/24%; generous 70%/32%. Default enhancement state uses balanced.
- Contracts: regional_project requires 12 employees/product Lv.3/health 65; 240s, payout 1.38x, treasury 38%, share bump 5%, risk 26%. Sovereign mega tender requires 28 employees/product Lv.5/health 75; 360s, payout 1.58x, treasury 50%, share bump 8%, risk 36%. First low-risk contract is partly truncated: 3 employees/Lv.1/health55, 120s, payout1.22x, treasury25%, share bump3%, risk16%.
- Public buyback fragment updates share counts/price and buyback count; on failure it refunds cost. Full formulas/limits unresolved.
- Hostile takeover UI reports rival owns shares and siphons 30% of net company profits; reclaim action shown.
Full company revenue base, employee cost, upgrade cost, executive table, contract resolution, buyback math, dividend payout cadence, server validation remain unknown.

## Card tiers and projects
V2 card tiers captured through level 8:
| Level | Tier | Earned threshold | Cashback | Required gold grams |
|---:|---|---:|---:|---:|
| 0 | Classic Meeza | 0 | 0% | 1 |
| 1 | Bronze | 85,000 | 1% | 3 |
| 2 | Gold | 750,000 | 2.5% | 10 |
| 3 | Platinum | 18,000,000 | 4.5% | 30 |
| 4 | Titanium | 450,000,000 | 7% | 120 |
| 5 | World Elite | 10,000,000,000 | 10% | 400 |
| 6 | Royal Diamond | 110,000,000,000 | 13% | 1,200 |
| 7 | Sovereign Emerald | 750,000,000,000 | 16% | 3,200 |
| 8 | Nile Imperial | 3,200,000,000,000 | 19% | 7,500 |
More tiers may follow. Tier requirements can include clan donations.
High-tier projects include cd_27, dropshipping, real_estate_towers, global_hedge_fund, green_hydrogen, sovereign_wealth_fund, nile_mega_corridor, global_central_reserve; see Analysis 002 for full costs, multipliers, income and unlock thresholds. Special fee reducer max 5 levels (-10% per level, up to 50%); insider radar max 4 levels.

## Public stocks
V2 public stock catalogue is separate from six generic market assets. First five definitions:
- Applex/APLX: base 14,000; bounds 5,200–31,000; volatility .056; fee 2.4%; dividend .7/share/sec; unlock 90,000 earned.
- Macrosoft/MCRS: 40,000; 15,000–90,000; .058; 2.5%; 1.9; unlock 190,000.
- Googol/GOGL: 135,000; 46,000–315,000; .068; 2.6%; 5.5; unlock 450,000.
- Amazoon/AMZNX: 450,000; 140,000–1,100,000; .074; 2.8%; 17; unlock 1,200,000.
- Meto/METO: 1,750,000; 500,000–4,200,000; .088; 3%; 58; unlock 3,500,000.
Tesla row and remaining stocks are truncated.

## Auction
V2 relics:
- Central bank fee license: 5 days, min bid 50m, passive +35%, tax -20%, market fee -10%.
- Gold mine monopoly: 4 days, min bid 75m, passive +45%, tax -12%, market fee -25%.
- Suez corridor: 7 days, min bid 120m, passive +40%, tax -22%, market fee -18%.
- Sovereign exchange key: 3 days, min bid 40m, passive +30%, tax -18%, market fee -30%.
Auction DB schema includes auction/day/relic/title/perk/duration/min/highest bid/bidder/count/start/end/update fields. Scheduling uses Africa/Cairo timezone and appears to use 21:00 local boundary. Constants GA=12,000 and VA=45,000 meanings unknown.

## Automation and remaining gaps
No automation implemented. Prove stable callable interfaces, server/local state behavior, save validation, and transaction semantics before Eruda implementation. Do not automate via text-only clicks or direct React state mutation.
Detailed evidence: \`analyses/001-egp-empire-blueprint.md\`, \`analyses/002-egp-empire-blueprint-v2.md\`.


## V3 additions — market, taxes, loans, endgame

Detailed report: [Analysis 003](../analyses/003-egp-empire-blueprint-v3.md).

### Asset engines and definitions
V3 confirms the six V1 fallback prices and adds bounds, volatility, fees, initial phases and risk labels:
- GOLD24: 4,250; 3,600–7,800; fee 1.2%; safe; volatility .011.
- USD: 49.5; 45–66; 1.0%; safe; .009.
- EUR: 53.8; 48–72; 1.3%; safe; .011.
- SAR: 13.2; 12.1–17.5; .8%; safe; .0065.
- APEX: 260; 115–880; 2%; moderate; .044.
- BTC/BYTC: 4.35m; 1.9m–12.5m; 2.8%; extreme; .06.
V3 exposes PE's phase transition, risk drift, mean reversion, volatility and clamping rules. A second engine IE has separate phase/event behavior but is truncated before its return; its asset call sites are unknown.

### Tax formula
L1 calculates invested ratio from portfolioValue/netWorth. Investment shield discounts tax multiplier by 8% at 18% invested, 18% at 35%, 28% at 55%, and 38% at 75%. Active investor bonus is 4/8/12% at 30/50/70%. Gold adds 45% of its EGP value to idle-cash allowance. VIP factor .85; extra discount capped at 45%; effective multiplier floor .28. Operating overhead is capped at 58%. The nl bracket table and actual values remain unknown.

Policy multipliers: aggressive click/passive/tax = 1.15/1.12/1.32; tax_shelter = .85/.98/.80; neutral appears 1/1/1.

### Company financials
Executive rows: CFO cost 1.9, payroll discount 22%, valuation +8%, contract risk -4%, payout +15%; CTO cost 2.3, revenue +20%, valuation +10%, risk -10%, payout +5%; CMO cost 2.1, revenue +8%, valuation +16%, payout +10%, speed +20%.
Gx calculates revenue using employees^.78, product +14%/level, marketing +11%/level, health, enhancements and macro; payroll includes efficiency reduction and executive discount. Net profit is floored at 12% gross and capped by unknown Fs. Market cap, P/E-like ratio, dividend yield and AAA/AA/A/B/C rating are calculated. Pn is a separate simpler estimate and should not be conflated with Gx.
Helpers reveal division upgrade cost = foundingCost*.28*1.66^(level-1), executive cost = foundingCost*role multiplier, and optional .65 discount factors. Contract helper B2 remains truncated.

### Bank and crises
Bank UI exposes activeLoan, bank freeze, tax notice, black-swan warning and handlers takeBankLoan, repayBankLoan, rescueLoan, payTaxNotice, evadeTaxNotice. Loan terms and server validation remain unknown.
Nine crisis types are enumerated: cyber_code_breach, liquidity_freeze, market_flash_crash, server_blackout, regulatory_audit, fake_invoice_hunt, vault_wire_defuse, quick_math_ledger, virus_firewall_purge. First five mechanics are partly/mostly visible; final four exact interactions remain unknown.

### Click upgrades and snapshot
V3 adds click_imperial_desk (base 340bn, multiplier 2.22, +26m click, unlock 130bn earned), auto-clicker (max 5, +.45 clicks/sec/level), critical clicks (max 5, +5 percentage points x3 chance/level), and hype stabilizer (max 4, -14% hype decay and +2s peak/level). Existing fee reducer and insider radar are confirmed.
The V3 live snapshot is session-specific: balance 3.616bn, total earned 211.976bn, tax_shelter policy, gold/BTC holdings, project levels and two active companies/contracts. It is not a set of game defaults. Static sovereign tender risk 36% differs from live contract riskPct 5%; modifiers are plausible but not proven.
