# Analysis 004 — EGP Empire Blueprint V4 (Whales, Steal, Gifts & Caps)

- Date: 2026-12-04.
- Reported size: **1,725.8 KB**, versus 1,699.3 KB in V1–V3 (+26.5 KB, about 1.56%). This suggests a different-sized artifact, but no hash/build ID/full bundle proves deployment/version identity.
- Evidence is targeted minified excerpts, not the full raw bundle.

## 1. Caps
- Global cap regex for \`xi/Gd\`: NOT FOUND.
- Company profit cap regex for \`Fs\`: NOT FOUND.
This does not prove caps are absent. V1 had references to Gd/xi and V3 had an unresolved Fs cap; V4 supplies no numeric values.

## 2. Wealth stages
Visible stages 12–25 and a partial stage 26:

| Stage | Threshold | Numeric value | Label |
|---:|---:|---:|---|
| 12 | 12e8 | 1.2 billion | الملياردير الصاعد |
| 13 | 5e9 | 5 billion | صانع الأسواق |
| 14 | 25e9 | 25 billion | إمبراطور الجنيه |
| 15 | 1e11 | 100 billion | سندات السيادة |
| 16 | 45e10 | 450 billion | بنك النيل الإمبراطوري |
| 17 | 2e12 | 2 trillion | عاصمة المال العالمية |
| 18 | 18e12 | 18 trillion | إمبراطور التريليونات |
| 19 | 75e12 | 75 trillion | سيد الاحتياطي الدولي |
| 20 | 25e13 | 250 trillion | الأسطورة الخالدة |
| 21 | 25e14 | 2.5 quadrillion | بوابة الكوادريليون |
| 22 | 4e16 | 40 quadrillion | إمبراطور الكوادريليونات |
| 23 | 8e17 | 800 quadrillion | سيد الكوينتيليون |
| 24 | 2e19 | 20 quintillion | حارس الخزائن الكونية |
| 25 | 1e21 | 1 sextillion | عاهل السكستيليون |
| 26 | 5e23 | 500 sextillion | Remaining fields truncated |

Extra requirements:
- Stage 20: 5 profitable trades, 2 luxury items.
- Stage 21: 8 profitable trades, 3 luxury items.
- Stage 22: 10 profitable trades, 4 luxury items.
- Stage 23: 12 profitable trades, 5 luxury items.
- Stage 24: 15 profitable trades, 6 luxury items.
- Stage 25: 18 profitable trades, 6 luxury items, and clan donations >= 1,000,000.
Stages 0–11 and full stage 26+ are not included. Perk summaries are not proof that all perks are granted automatically.

## 3. Steal, espionage and gifts
Social hook exposes: \`estimateStealChance\`, \`estimateStealBounds\`, \`scoutedTargets\`, \`isTargetScouted\`, \`estimateEspionageFee\`, \`executeEconomicEspionage\`, \`executeSteal\`, \`sendCashGift\`. State actions include \`applyStealOutcome\`, \`applyGiftSent\`, \`applyIncomingInteractions\`.

Fallback profile values shown: netWorth 50,000; cashVisible 25,000; shieldUntilMs 0; stealsWon/giftsSent 0; empty luxury/vip arrays. These are fallback placeholders, not proven player defaults or transaction bounds.

The supplied excerpt does **not** include the actual steal chance/bounds/outcome function bodies. The nearby gift handler text shows:
- success message promises the recipient an immediate 20-minute protection shield;
- same-player support is blocked for 10 minutes;
- error paths cover server busy, recent/blocked support, slow connection and generic failure;
- busy state is cleared in finally.
Gift amount choices, sender debit, recipient credit, server RPC/table, shield enforcement, and incoming-event validation remain unknown. Do not mistake the gift cooldown for a steal cooldown.

Unread inbox count filters incoming events against \`socialState.processedInteractionIds\`; this is client-visible bookkeeping, not proof of server-side authorization.

## 4. Fine / bankruptcy helper Fh
Visible formula:
- Normalize requested fine \`n\`: finite positive input, otherwise 0.
- First deduction \`i=min(n,floor(max(0,balance)*0.35))\`.
- Remaining amount \`o=max(0,n-i)\`.
- Additional deduction \`d=o>0 ? min(o,15,000,000) : 0\`.
- Candidate balance \`u=balance-i-d\`.
- Clamp \`p=max(Jd,min(gi,max(min(balance,-45,000,000),u)))\`.
- Return \`{nextBalance:p,actualFine:max(0,floor(balance-p))}\`.
This confirms a 35%-of-positive-balance first portion and up to 15m additional portion. Outer bounds Jd/gi and the caller/trigger are unknown; do not assume this is exclusively a steal penalty.
Adjacent unexplained constants: UE=270k, jw=210k, qE=270k, FE=240k, io=1k, zE=145k, HE=165k, _w=780k, Nw=290k.

## 5. Company share, hostile and valuation formulas

### Hostile threshold and buyback
- \`_T(t)=max(100,floor(max(100,t)*0.4))\`.
- \`r0(t)=ceil(_T(t)*0.51)\`.
Thus for ordinary large share totals the threshold is approximately 20.4% of total shares (51% of a 40% tranche), not 51% of all shares.
- \`W2(t)=max(150,000,round(max(1,floor(hostileShares || r0(totalShares)))*sharePrice*1.15))\`: buyback estimate with 15% premium and 150k floor. Actual server charge not proven.

### Health and another company estimate
- \`qd(t,now)\`: healthScore clamped 0–100 (fallback 85); uses lastMaintainedAtMs or updatedAtMs or now; loses 4 health points per complete 6-hour interval, with floor 20 (bounded by starting health).
- \`G2(t)=max(25,000,round((revenuePerSec*12+sharePrice*18)*((max(5,100-health))/100)))\`.
The excerpt does not name the business purpose of G2; record as formula only.

### Issue additional shares
- New shares = clamp(round(totalShares*0.25), 2,000, 50,000).
- Dilution ratio = totalShares/(totalShares+newShares).
- New price = max(10,round(sharePrice*(0.94*dilutionRatio+0.06))).
- Fee = max(100,000,round(sharePrice*newShares*0.04)).
Returns newShares, fee, nextSharePrice.

### Full company acquisition
- \`hm(t)=clamp(round(sharePrice*totalShares*1.2),2,500,000,800,000,000,000)\`.
Callback checks owned-company limit, sufficient balance, online status and busy guard; debits, updates database founder fields and clears hostile holder fields; on failure refunds. This shows network-backed ownership mutation with client optimistic debit/refund, not the complete authorization policy.

### Buy public shares: Xx
- price \`i=max(10,round(t))\`; supply \`o=max(100,n)\`; quantity \`d=max(1,floor(r))\`.
- \`u=0.75/o*d\`; \`p=exp(u)\`.
- Average execution price \`x=i*(p-1)/u\` when u>1e-6, else i.
- Price lift \`b=min(0.1,p-1)\`.
- Next price \`min(hi,max(i,floor(i*(1+b))))\`; adjacent \`hi=50,000,000\`.
- Cost \`max(10,round(d*x*1.025))\` (2.5% factor).
- Treasury addition \`round(d*x*0.45)\`.

### Sell public shares: NT
- \`i=max(10,round(t))\`; \`o=max(100,n)\`; \`d=max(1,floor(r))\`.
- \`u=0.85/o*d\`; \`p=1-exp(-u)\`.
- Average execution price \`x=i*p/u\` when u>1e-6, else i.
- Next price \`max(10,min(i,ceil(i*(1-min(0.11,p))))))\`.
- Net proceeds \`max(1,round(d*x*0.975))\` (2.5% factor).
The sell-side per-operation decline is capped at 11% in this helper. Caller constraints and server validation remain unknown.

### Other helpers
- \`K2(t)\`: bankrupt company: max(120k, sharePrice*260); otherwise clamp max(revenuePerSec*70,sharePrice*260) to 120k–250b.
- \`um(t)\`: bankrupt company value max(50k, 35% sector founding cost). Otherwise combines 60% of total shares * sharePrice *72%, 75% of treasury (capped at 250b), and 65% founding cost; final value bounded below by 65% founding cost and above by 500b.
- \`Yx(sectorId,VIP)\`: sector founding cost, multiplied by .65 with Tycoon VIP.
- \`Jx\` begins detailed company finance and returns zero metrics for bankrupt companies; rest truncated.
- Adjacent constants qs=25m, yT=60m, hi=50m, so=250b, vT=180k, wT=45k, kT=5k, jT=.3. Only hi and so have meanings established by visible helper use.

## 6. Royal luxury, auction buffs and bank loans
Action/state surface confirms buy/sell luxury, buy/upgrade royal luxury with gems, luxury click/defense/strategic perk fields, and bank take/repay/rescue actions. Royal luxury levels normalize to 1–5 for IDs found in save/entitlement arrays.
Active auction buff normalization clamps passiveBoostPct 0–60, taxDiscountPct 0–35, marketFeeDiscountPct 0–40, defenseBonusPct 0–25, and expiration to no more than 8 days from normalization time.
The excerpts around royalLuxury, buyLuxuryItem and takeBankLoan show neighboring state/action exports rather than implementation bodies. Luxury catalogue/prices/perks and loan principal, interest, term, penalties and server rules remain unknown.

## 7. Repeated findings
- Save keys recur unchanged: \`egp_empire_save_v1\`, \`egp_empire_save_backup_safe_v1\`, \`egp_empire_last_active_ms_v1\`, and per-user \`egp_empire_save_uid_\${uid}\`.
- Market risk arrays and updater repeat V1; not a new mechanic.
- Company and social action surfaces overlap V2; V4 adds formulas and social hook detail.
- Bank loan and luxury action names were already surfaced; their internals remain absent.

## 8. Comparison to Analysis 003
New in V4:
1. Size +26.5 KB.
2. Wealth progression stage 12–25 plus partial 26 and high-tier trade/luxury/clan requirements.
3. Steal/espionage/gift handler surface; gift 20-minute shield message and 10-minute repeat-support block.
4. Fine helper with staged deductions.
5. Company hostile threshold/buyback, health decay, G2 estimate, share issuance dilution/fee, full acquisition cost, sale valuation and buy/sell slippage/fee formulas.
6. Royal luxury level normalization and auction buff field caps.
Reconfirmed: save key family, market risk arrays, company/social action surface, bank and luxury actions.
Still unknown: xi/Gd/Fs values; steal bounds/chance/outcomes; gift transfer and event validation; Jd/gi; full luxury and loan definitions; complete stage catalogue; server authorization/trust boundary; whether V4 is a new deployed build.

## 9. Automation relevance — analysis only
Company formulas may help a future analyzer, but client calculations are not server truth. Identify authoritative server calls and response reconciliation before any automation. Steal/gift/loan flows are especially unsafe to replay blindly due to cooldowns, shields, anti-abuse and financial side effects. Do not begin implementation until the user explicitly says **«خلصت»**.
