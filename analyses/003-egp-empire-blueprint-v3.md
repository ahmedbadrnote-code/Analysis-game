# Analysis 003 — EGP Empire Blueprint V3 (Endgame & Arbitrage Scan)

- Date: 2026-12-04
- Reported size: 1,699.3 KB, same source asset and size reported in 001/002.
- Evidence: selected minified-JS excerpts plus a live personal economy snapshot; not the complete raw bundle.
- Build identity: no hash/version evidence; treat V3 as a deeper targeted extraction, not proof of a newer compiled release.
- Baseline: Analysis 002.

## 1. Executive summary

V3 adds implementation-level evidence for: generic asset price engines (PE and partial IE), the idle-cash/operating-tax formula (L1), company financial formulas (Gx/Pn), bank/loan UI callbacks, nine crisis types with different interaction modes, and the click/special upgrade catalogue. It also provides a live account snapshot. Runtime values below must not be mistaken for constants.

## 2. Live economy snapshot — runtime only

- Balance: 3,616,196,923.854956 EGP; total earned: 211,975,685,864.9599 EGP.
- Active policy: tax_shelter.
- Project levels: special_auto_clicker 5; cd_27 33; click_boost 23; dropshipping 20; special_crit_clicks 5; click_quant_algo 11; special_hype_stabilizer 4; real_estate_towers 11; click_central_ops 4; global_hedge_fund 2; special_insider_radar 3; special_fee_reducer 5; green_hydrogen 1.
- Gold: 20,915,011.90242049 grams; quote 4,469.07; average cost 4,975.4611948266565; phase accumulation; ticks 7.
- BTC: 0.48878391844633556; quote 2,765,277.02; average cost 1,757,946.5436000002; phase boom; ticks 24.
- USD/EUR/SAR/APEX holdings are zero. Quotes/phases are only this snapshot.
- bankLoans is null in this snapshot; this does not prove the loan system is disabled or no separate activeLoan exists.
- Two company records: both HQ 5, all six branches, executives CFO/CTO/CMO, generous dividend policy, active viral_marketing decisions and sovereign_mega_tender contracts. Each has completedContractsCount 2 and shareBuybacksCount 4.
- Active contract snapshot per company: investedCapital 276,102,320; expectedPayout 635,167,865; treasuryReward 138,051,160; shareBumpPct 8; riskPct 5. V2 static tender baseRiskPct was 36%; 5% is a runtime effective value, plausibly modified by executive reductions, but the exact transformation is not shown.
- dailyReward: firstPlayedDayKey 2026-12-01, streakDay 2, lastClaimDayKey and lastWheelSpinDayKey 2026-12-02, totalClaims 2.
- luxuryOwned and royalLuxuryIds are empty in this snapshot.

## 3. Generic market engine PE(t,r)

The excerpt exposes phase transitions and price updates:
- Phase countdown is decremented from phaseTicksLeft (fallback 20).
- Risk coefficient: safe .25; moderate .85; other risk levels 1.15.
- Risk-adjusted transition factor d=max(.28, 1-lossChance*coefficient).
- When countdown expires:
  - accumulation -> boom with probability min(.58,d*.68), else dip; duration 14–31 ticks (high risk 16–33).
  - boom -> correction with probability min(.86,.64+lossChance*.25*coefficient), else accumulation; duration 12–27 (high risk 16–31).
  - correction -> dip with probability min(.8,.5+lossChance*.35*coefficient), else accumulation; duration 13–30 (high risk 18–35).
  - remaining phase branch (apparently dip) -> boom with probability max(.36,.64-lossChance*.32*coefficient), else accumulation; duration 14–29 (high risk 15–30).
- Current valid price is used, otherwise basePrice. Relative ratio f=price/basePrice.
- Drift by risk:
  - safe: boom +0.55%; dip -0.48%; correction -0.28%; accumulation GOLD24 +0.12%, other assets +0.02%; subtract bearBias*.12.
  - moderate: boom +1.9%; dip -2.2%; correction -1.4%; accumulation 0%; subtract bearBias*.45.
  - other/high risk: boom +2.8%; dip -3.3%; correction -2%; accumulation 0%; subtract bearBias*.7.
- Mean reversion: if f>1.48 subtract 1.8%; if f<.72 add 1.7%.
- Safe assets use only 25% of the volScale excess; other risks use full volScale. Random volatility is (random-.5)*2*assetVolatility*multiplier.
- Clamp to min/max, round to 2 decimals, invalid/nonpositive falls back to basePrice. changePct is rounded to 2 decimals; history retains 39 old values plus new quote.

The fallback risk branch applies to anything other than safe/moderate; exact risk labels and engine call sites are not included.

## 4. Separate engine IE(t,r) — partial

A second engine has distinct transition logic and larger sudden-event moves:
- Phase countdown fallback 12.
- accumulation -> boom/dip probability depends on price/base ratio and lossChance.
- boom -> correction below .56, dip below .94, otherwise accumulation.
- correction -> dip probability min(.82,.58+lossChance*.25).
- dip -> boom probability depends on whether price ratio is below .62.
- Drift: boom +2.6%; dip -3.6%; correction -2.3%; accumulation -0.15%; subtract bearBias*.55.
- Price-ratio corrections: above 1.5 subtract 3%; above 1.95 subtract another 4.4%; below .65 add 2.9%; below .45 add 4.5%.
- Sudden-event logic can force a 9-tick boom/dip with headline from Yi.surge/Yi.crash. Visible random event moves include +8–20%, -9–25%, and -10–26%.
- The function truncates before final price equation/clamps/return. Do not assume IE is identical to PE or identify its asset class without call sites.

## 5. Asset fallback definitions — confirms V1

| Asset | Base | Min | Max | Fee | Risk | Volatility |
|---|---:|---:|---:|---:|---|---:|
| GOLD24 | 4,250 | 3,600 | 7,800 | 1.2% | safe | .011 |
| USD | 49.5 | 45 | 66 | 1.0% | safe | .009 |
| EUR | 53.8 | 48 | 72 | 1.3% | safe | .011 |
| SAR | 13.2 | 12.1 | 17.5 | 0.8% | safe | .0065 |
| APEX | 260 | 115 | 880 | 2.0% | moderate | .044 |
| BTC/BYTC | 4,350,000 | 1,900,000 | 12,500,000 | 2.8% | extreme | .06 |

Initial phases/countdowns: GOLD accumulation/32; USD accumulation/40; EUR boom/28; SAR accumulation/45; APEX dip/22; BTC accumulation/18. These are initialization values, not live state. V3 confirms the fallback prices from Analysis 001; changed live quotes are not evidence of changed constants.

## 6. Tax and investment shield — major new formula

Visible policies:
- aggressive: click 1.15, passive 1.12, tax 1.32; +15% click and +12% project/share income; +32% taxes/operating costs.
- tax_shelter: click .85, passive .98, tax .8; -15% manual click and -2% passive income.
- The preceding policy appears neutral with click/passive/tax multipliers all 1; its ID/name are truncated.

L1(t) calculation:
1. Select highest net-worth bracket from nl; the bracket table is not included.
2. Invested ratio T=round(clamp(portfolioValue/max(1,netWorth)*100,0,100)).
3. Investment shield discount: >=75% invested -> 38%; >=55 -> 28%; >=35 -> 18%; >=18 -> 8%; otherwise 0%.
4. Active investor bonus: >=70% -> 12%; >=50 -> 8%; >=30 -> 4%; otherwise 0%.
5. Gold exemption bonus N=round(max(0,goldValueEgp)*.45).
6. Idle cash allowance z=bracket.idleCashAllowance+N; taxable idle cash J=max(0,balance-z).
7. Multipliers: shield se=1-discount/100; Tycoon VIP D=.85 if active else 1; extra discount ue=1-min(45,max(0,extraTaxDiscountPct))/100.
8. Effective tax multiplier L=max(.28,se*policy.taxMult*D*ue).
9. Effective idle rate/min = bracket idleCashRatePerMin*L; idle tax/sec=J*rate/60.
10. Operating overhead=min(.58, bracket operatingOverheadRate*L); operating cost/sec=max(0,grossPassivePerSec)*overhead.
11. Total drain/sec=idle tax/sec+operating cost/sec.

Interpretation:
- 38% is a discount to the tax multiplier, not a 38% yield.
- Gold raises the idle-cash allowance by 45% of its EGP value.
- Discounts multiply, with a .28 lower floor; operating overhead is capped at 58%.
- Exact EGP drain cannot be calculated without nl bracket values, Fs and all input-source details.
- The policy's UI description (-20% tax) agrees with tax multiplier .8.

## 7. Company executives and financial formula

Executive table Fd:

| Role | Cost multiplier | Payroll discount | Revenue bonus | Valuation bonus | Contract risk reduction | Contract payout bonus | Contract speed bonus |
|---|---:|---:|---:|---:|---:|---:|---:|
| CFO | 1.9 | 22% | 0% | 8% | 4% | 15% | 0% |
| CTO | 2.3 | 0% | 20% | 10% | 10% | 5% | 0% |
| CMO | 2.1 | 0% | 8% | 16% | 0% | 10% | 20% |

Gx(company,enhancements,now):
- Select sector from pr, calculate effective health via Od and enhancement multiplier via yd.
- employees f=max(1,employees); workforce scale f^.78.
- product/marketing multiplier = 1 + max(0,productLv-1)*.14 + max(0,marketingLv-1)*.11.
- health factor=max(.2,effectiveHealth/100).
- gross revenue/sec = round(workforceScale * sector.baseRevenuePerEmp * product/marketing multiplier * health factor * enhancement revenue multiplier * macro revenue multiplier).
- efficiency factor=max(.42,1-max(0,efficiencyLv-1)*.07).
- payroll factor=max(.55,1-payrollDiscountPct/100).
- payroll/sec=round(employees*sector.payrollPerEmpPerMin/60*efficiencyFactor*payrollFactor).
- net profit is at least 12% of gross revenue and at most unknown global cap Fs: min(Fs,max(gross*.12,gross-payroll)).
- payroll ratio cap 120%; margin clamped 12–92%.
- market cap=max(0,round(sharePrice*totalShares)).
- hourly profit proxy=netProfitPerSec*3600.
- P/E-like ratio=min(999,marketCap/hourlyProfit).
- dividend yield=min(999,hourlyProfit*dividendRate/marketCap*100).
- Rating score combines macro condition, margin, HQ/executive count, completed contracts, and product/efficiency/legal levels. Labels AAA/AA/A/B/C thresholds 76/58/40/24.
- Bankrupt company returns zero financial metrics, zero health and rating C.

Other helpers:
- Pn is a separate profit estimate using workforce exponent .78, sector base revenue, product/marketing, health and efficiency payroll reduction; applies a 12% gross floor and Fs cap. It does not visibly include the full enhancement/macro terms in Gx, so they are not interchangeable.
- Vx computes hiring cost from sector payroll cost, employee count, growth factor 1+employees*.18+min(employees,2500)^1.38*.045 and optional .65 discount; exact arguments partly obscured.
- O2 division upgrade cost = sector foundingCost*.28*1.66^(level-1), optional .65 discount.
- D2(sharePrice)=max(80,000,round(sharePrice*95)); exact caller semantics not fully visible.
- $2 executive hire cost = sector foundingCost*role costMultiplier, optional .65 discount.
- B2 contract calculation sums executive contract payout bonuses, risk reductions and speed bonuses, then applies an optional .85 factor; rest is truncated.

Contract comparison:
V2 static sovereign tender baseRiskPct=36%, payout=1.58x, treasury=50%, share bump=8%, duration=360s. V3 live snapshot riskPct=5% and share bump=8%. The 5% may reflect executive reductions/modifiers, but the exact transformation is not proven.

## 8. Bank and loans — callback surface confirmed

The bank tab passes balance, netWorth, gems, time, activeLoan, bank freeze state/time, active tax notice, black-swan warning timer and callbacks:
- takeBankLoan
- repayBankLoan
- rescueLoan
- payTaxNotice
- evadeTaxNotice
- open gem store

This confirms UI wiring, not the internals. Unknown: principal limits, interest, repayment schedule, default penalties, gem rescue cost, freeze triggers/duration, tax notice amounts, and server authority. Snapshot bankLoans:null does not mean the system is disabled.

## 9. Crisis catalogue and modes

Catalogue yw:
1. cyber_code_breach
2. liquidity_freeze
3. market_flash_crash
4. server_blackout
5. regulatory_audit
6. fake_invoice_hunt
7. vault_wire_defuse
8. quick_math_ledger
9. virus_firewall_purge

OE(...) excludes the previous crisis type when provided. Visible calculations: duration offset n*3,000ms plus optional 5,000ms; base loss fraction min(.18,.11+risk*.008+random*.03); final loss fraction max(.04,base*(1-n*.15)). Exact argument meanings are not fully visible.

Visible mechanics:
- cyber_code_breach: five-digit code; any wrong digit resets entry; expiry minimum 13s plus risk scaling and duration offset.
- liquidity_freeze: sequence puzzle; four valid steps ordered 1–4 and two decoys; expiry minimum 14s plus modifiers.
- market_flash_crash: hit a narrow moving zone three times; wrong hit costs an attempt; zone narrows and speed increases with risk; expiry 18s plus offset.
- server_blackout: generator starts at 10%; tap gain max(6.2,7.2-risk*.1); drain/tick min(2.15,1.45+risk*.08); expiry 15s plus offset.
- fake_invoice_hunt: three fake and three legitimate invoices; tap only fakes; tapping a legitimate invoice costs 2 seconds; expiry 18s plus offset.
- Final four types are identified only; their exact mechanics are not visible.

V2's generic code-entry fragment is now linked to cyber_code_breach and its five-digit reset behavior.

## 10. Click and special upgrade catalogue

| ID | Base cost | Cost multiplier | Effect / unlock |
|---|---:|---:|---|
| click_boost | 85 | 1.92 | +1.3 click; unlock 0 |
| click_quant_algo | 48,000 | 2.04 | +65 click; unlock 22,000 earned |
| click_central_ops | 115,000,000 | 2.14 | +36,000 click; unlock 42m earned |
| click_imperial_desk | 340,000,000,000 | 2.22 | +26,000,000 click; unlock 130bn earned |
| special_auto_clicker | 5,500 | 6.2 | +0.45 auto clicks/sec per level; max 5; unlock 2,500 |
| special_crit_clicks | 24,000 | 6.2 | +5 percentage points x3 click chance/level, max 25%; max 5; unlock 11,000 |
| special_hype_stabilizer | 75,000 | 6.4 | -14% hype decay and +2s peak per level; max 4; unlock 35,000 |
| special_fee_reducer | 260,000 | 6.5 | -10% listed trading fees/level; max 5/50%; unlock 120,000 |
| special_insider_radar | 2,400,000 | 6.8 | radar +15%, quiz rewards and +3s crisis time per level; max 4; unlock 950,000 |

V2 already had fee reducer and insider radar. V3 adds the click upgrade definitions, including click_imperial_desk for billion/trillion progression. The snapshot already owns auto-clicker level 5; that does not establish how it invokes or simulates the main click handler.

## 11. Additional evidence

- Yi.surge has five positive market headlines; Yi.crash has six negative headlines.
- The state action map wires bank, social, daily rewards, lucky wheel, loans, tax notices, company actions, crisis handlers, achievements, bankruptcy restart and reset. Action names do not reveal full internal rules.
- Active auction buff sanitization bounds passive boost <=60%, tax discount <=35%, market fee discount <=40%, defense bonus <=25%, and expiry <= now+8 days. This is a save-normalization bound, not proof all effects are applied.
- royalLuxuryLevels are normalized to integer levels 1–5.
- Sanitization temporarily sets isBankrupt false and then recalculates it; this is not evidence bankruptcy cannot persist.
- Caller array begins with celebrity/public-figure entries and per-caller wealth/bonus/joke data, but is truncated.

## 12. Comparison with Analysis 002

Repeated/confirmed:
- Same six generic asset IDs and fallback prices; V3 adds bounds, volatility, fees, initial phases and risk labels.
- Same company contracts, HQ, branches and executive roles; V3 provides full executive effects and financial formulas.
- Same fee reducer and insider radar.
- Same crisis/click/call architecture; V3 clarifies the code-entry crisis.
- Same reported bundle size; no proof of a changed deployed build.

New in V3:
- Full PE and partial IE market engines.
- Exact tax and investment shield formula.
- tax_shelter/aggressive multipliers.
- Full CFO/CTO/CMO table.
- Company revenue/payroll/profit/market-cap/P-E/dividend-yield/rating formulas.
- Hiring, division upgrade and executive cost helpers; partial contract calculation.
- Bank loan/tax notice callback surface.
- Nine crisis types and five visible mechanics.
- click_imperial_desk, auto-clicker, critical clicks and hype stabilizer definitions.
- Live snapshot of two active companies/contracts and current assets/projects.
- Auction buff and royal luxury sanitization limits.

Still unknown:
- Whether V3 is a newer deployed build.
- Full IE return and call sites.
- nl tax brackets, Fs cap, pr sector definitions and macro/health functions.
- Loan math and rescue costs.
- Four remaining crisis mechanics and exact risk argument semantics.
- Contract resolution and server validation.
- Actual dividend cadence, share pricing/buyback math.
- Main click/hold/auto-click timing and passive/offline income.
- Full caller/project catalogues and cloud authority.

## 13. Automation relevance — analysis only

Potential later targets, only after the user explicitly says «خلصت»:
- Read-only extraction of holdings, quotes, tax factors and company metrics.
- Deterministic calculator mirroring L1/Gx after all missing input tables are recovered.
- Avoid automating loans, tax evasion, crises or trades until handlers and server authority are understood.
No automation or game-state modification was performed.

## 14. Next extraction targets

1. Full nl tax brackets and Fs global profit cap.
2. Complete takeBankLoan/repayBankLoan/rescueLoan and tax notice handlers.
3. Full IE function and call sites.
4. Full crisis handlers for regulatory audit, wire defuse, quick math and virus purge.
5. Contract resolution and company server functions.
6. Main click handler, auto-clicker integration, hype decay and passive income.
7. Source hash/build version.

---
**Status:** Analysis only. Await next file. Do not begin automation until the user explicitly says «خلصت».
