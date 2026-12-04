# Analysis 002 — EGP Empire Blueprint V2 (Full Scan)

- Date received: 2026-12-04
- Source: user-provided extraction titled \`EGP EMPIRE BLUEPRINT V2 (FULL SCAN)\`
- Reported bundle size: 1,699.3 KB (same reported size as Analysis 001)
- Evidence type: live visible-button inventory plus selected minified-JS excerpts and symbol/keyword scans. This is a broader scan, but still not the complete raw bundle.
- Comparison baseline: \`analyses/001-egp-empire-blueprint.md\`

## 1. Executive comparison

V2 materially expands the evidence for the player-company system. Analysis 001 had only partial company navigation/props and did not find the tender or buyback text in its excerpts. V2 exposes:
- Live company controls and management subtabs.
- Company operations, staff hiring, four upgrade divisions, risky expansion, maintenance, treasury injection, exchange listing, and gem-based revival.
- Three contract/tender definitions, including the sovereign mega tender.
- Headquarters and branch progression tables.
- Temporary company decisions and dividend policies.
- A public-share buyback implementation fragment.
- Additional player-company market controls and company portfolio state.

V2 also adds detailed evidence for call outcomes, investment/VIP gamble outcomes, card tiers, higher-tier projects, stock metadata, and auction relic definitions/scheduling.

**No proof of a changed source bundle/version is available:** V1 and V2 both report 1,699.3 KB and the same source asset name. V2 is best treated as a richer extraction/live-state snapshot, not automatically as a later game build. The live prices and company balances below are runtime observations, not fixed constants.

## 2. Live visible UI snapshot

The scan reports the following visible controls on the user's current screen:
- Main navigation: الضغط، الترقيات، الأسواق، الشركات، المجتمع.
- Community: الدردشة، الأعضاء (20), المهام 5.
- Company market: شركات اللاعبين، البورصة العالمية، شركاتي (2/2), بورصة اللاعبين (42).
- Company subtabs: العمليات، الإدارة والعقود, المقر والأسهم.
- Operations visible for two owned companies, with levels and prices displayed.

Live market display at scan time:
| Asset | Displayed price | Displayed change |
|---|---:|---:|
| GOLD24 | 5,836 EGP | -0.05% |
| USD | 45.00 EGP | +0.00% |
| EUR | 48.00 EGP | +0.00% |
| SAR | 12.10 EGP | +0.00% |
| APEX | 175.89 EGP | +0.87% |
| BYTC | 2.37 million EGP | -2.37% |

These differ from Analysis 001 fallback values (GOLD24 4,250; USD 49.5; EUR 53.8; SAR 13.2; APEX 260; BTC 4,350,000). This is **not evidence that fallback constants changed**: V1 values were fallback constants while V2 values are live rendered prices from the current account/session. Also note V1 labels APEX/BTC IDs; V2 displays APEX and BYTC branding.

Visible company examples (runtime state, not defaults):
- One company: productLv 15, marketingLv 15, efficiencyLv 15, legalLv 14; shown revenue/capital context 3.38 billion EGP.
- Another: productLv 14, marketingLv 14, efficiencyLv 14, legalLv 14; shown context 2.03 billion EGP.
- Hiring: +1 employee displayed at 64.54 million EGP; +5 at 322.68 million EGP.
- Risky expansion displayed at 100.88 million EGP for both visible company cards.
- Maintenance: 11.17 million and 10.53 million EGP.
- Treasury injection: 702.78 million and 656.57 million EGP.
- Exchange listing: 25 gems.
- "Revive 100%" at 10 gems appears disabled in both cards.
These are screen-state prices and button states. Do not promote them to universal formulas.

## 3. Player companies: newly confirmed structure

The live companies component receives callbacks/props including:
- \`onRefresh\`, \`onFound\`, \`onHire\`, \`onUpgrade\`
- \`onRiskyExpansion\`, \`onBailout\`, \`onMaintainCompany\`
- \`onIssueAdditionalShares\`, \`onBuybackHostile\`
- \`onUpgradeHq\`, \`onOpenBranch\`, \`onLaunchDecision\`
- \`onChangeDividendPolicy\`, \`onHireExecutive\`
- \`onStartContract\`, \`onClaimContract\`
- \`onBuybackPublicShares\`, \`onPromoteCompany\`, \`onHealCompany\`
- \`onBuyShares\`, \`onSellShares\`
- \`companies\`, \`myCompanies\`, \`holdings\`, \`companyEnhancements\`, \`profilesById\`, \`riskyCooldowns\`, \`dividendPerSec\`, \`portfolioValue\`, \`maxOwnedCompanies\`, \`hasTycoonVip\`.

When the relevant live-company capability is unavailable, the UI instead displays a Google-account linking message saying live company founding/trading requires cloud ownership persistence. This is strong evidence that at least this player-company mode is gated on Google authentication/cloud persistence. It does not prove every company-related feature is server-authoritative.

### 3.1 Company management tabs and operational health
Company management has three subtabs:
- \`ops\`: operations.
- \`execs\`: label is "الإدارة والعقود" or "المناقصات •" when \`W\` is true.
- \`equity\`: headquarters and shares.

Operations UI exposes:
- Operating health/stability percentage and an "operational erosion" indicator.
- Hire 1 or 5 employees; buttons are disabled while busy or when balance is below the relevant cost.
- Four upgrade divisions: \`productLv\`, \`marketingLv\`, \`efficiencyLv\`, \`legalLv\`.
- Each division is capped at level 50 in the shown UI logic (\`De >= 50\` -> MAX).
- Upgrade disabled when busy, maxed, or balance below computed cost \`O2(sectorId, level, g)\`.
- Risky expansion, maintenance, treasury injection, exchange listing and gem revival controls are visible.

The formulas behind employee cost, upgrade cost, risky expansion, maintenance, treasury injection, listing, and revival are not fully present in the supplied excerpts.

### 3.2 Sovereign tender and contract definitions

V2 confirms the contract/tender data array contains at least these entries:

| Contract ID | Minimum employees | Minimum product level | Minimum health | Capital share multiplier | Duration | Payout multiplier | Treasury share | Share-price bump | Base risk |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| First contract (ID/title truncated in excerpt) | 3 | 1 | 55 | 65 | 120 sec | 1.22x | 25% | 3% | 16% |
| \`regional_project\` — مشروع شراكة إقليمية | 12 | 3 | 65 | 140 | 240 sec | 1.38x | 38% | 5% | 26% |
| \`sovereign_mega_tender\` — مناقصة سيادية كبرى | 28 | 5 | 75 | 260 | 360 sec | 1.58x | 50% | 8% | 36% |

The first row's title and ID are truncated; its description begins "توريد سريع لشبكة عملاء محليين بعائد متوازن ورفع تدريجي للخزينة." It is marked low risk. Do not invent its missing ID/title.

The sovereign tender is explicitly described as a high-risk, huge-return regional-market tender that boosts company reputation and share price. Its visible data requires 28 employees, productLv 5, health 75, 360 seconds, payout multiplier 1.58, treasury share 50%, share bump 8%, and base risk 36%.

The component exposes \`onStartContract\` and \`onClaimContract\`; company enhancement state includes \`activeContract\`, \`completedContractsCount\`, and \`lastContractAtMs\`. Exact contract payout calculation, random risk resolution, eligibility revalidation, and claim transaction are not fully included.

### 3.3 Headquarters and branches

Headquarters progression (\`Rd\`):
| Level | HQ | Cost multiplier | Revenue bonus | Share valuation bonus |
|---:|---|---:|---:|---:|
| 1 | مكتب مشترك | 0 | 0% | 0% |
| 2 | مقر إداري حديث | 2 | 18% | 10% |
| 3 | برج زجاجي ذكي | 6.2 | 42% | 24% |
| 4 | مجمع أعمال متكامل | 18 | 78% | 44% |
| 5 | ناطحة سحاب إمبراطورية | 52 | 125% | 72% |

Branch locations (\`lb\`):
| ID | Location | Cost multiplier | Revenue bonus | Share-price bump |
|---|---|---:|---:|---:|
| new_cairo | القاهرة الجديدة | 1.4 | 11% | 5% |
| alexandria | الإسكندرية | 2.8 | 14% | 6% |
| new_alamein | العلمين الجديدة | 5.8 | 18% | 8% |
| new_capital | العاصمة الإدارية | 12 | 24% | 10% |
| dubai | دبي الإقليمي | 28 | 32% | 14% |
| riyadh | الرياض المالي | 60 | 42% | 18% |

Cost multipliers are table parameters; their actual base-cost multiplication path is not fully shown.

### 3.4 Temporary company decisions

Three decision definitions (\`Sm\`):
| ID | Decision | Cost in share units | Duration | Cooldown | Revenue boost | Share-price bump | Health change |
|---|---|---:|---:|---:|---:|---:|---:|
| rd_sprint | أبحاث وتطوير منتج | 120 | 180 sec | 240 sec | +24% | +4% | +5 |
| viral_marketing | حملة تسويق فيروسية | 165 | 120 sec | 210 sec | +38% | +5% | +2 |
| expansion_deal | شراكة توسع إقليمي | 240 | 240 sec | 330 sec | +30% | +7% | +6 |

The UI labels the viral marketing decision "+38% income · 2 min". The decision effect is included only while \`activeDecision.expiresAtMs > now\`.

The revenue multiplier helper \`yd(company, now)\` calculates:
- HQ revenue bonus from the current HQ level.
- Sum of revenue bonuses for owned branches.
- Sum of executive revenue bonuses (roles looked up in \`Fd\`).
- Active decision revenue boost.
- \`revenueMult = 1 + (HQ + branches + executives + active decision bonuses)/100\`.
- Payroll discount is capped at 40%: \`Math.min(40, sum executive payrollDiscountPct)\`.
- Executive valuation bonus is summed and returned.
Exact executive-role table \`Fd\` is not included, so its role bonuses cannot yet be enumerated.

### 3.5 Dividend policies

Three dividend policy definitions (\`Pd\`):
| ID | Label | Founder payout rate | Public dividend rate |
|---|---|---:|---:|
| growth | إعادة استثمار | 42% | 16% |
| balanced | توزيع ذكي | 56% | 24% |
| generous | أرباح قصوى | 70% | 32% |

These are rates in the policy configuration. The exact base profit/distributable pool and payout cadence are not shown. Default company enhancement state uses \`dividendPolicy: "balanced"\`, \`lastClaimedDividendAtMs: 0\`, \`dividendPerSec\` supplied as a component prop.

### 3.6 Company state defaults and share buyback

Default enhancement object \`Ew\`:
- \`hqLevel: 1\`
- empty \`branches\` and \`executives\`
- \`activeDecision: null\`
- \`decisionCooldownUntilMs: 0\`
- \`dividendPolicy: "balanced"\`
- \`lastClaimedDividendAtMs: 0\`
- \`activeContract: null\`
- \`completedContractsCount: 0\`
- \`lastContractAtMs: 0\`
- \`shareBuybacksCount: 0\`

A public-share buyback implementation fragment is now visible (unlike Analysis 001):
- It updates a persisted company record with \`shareBuybacksCount + 1\`.
- Updates local company state: \`totalShares\`, \`availableShares\`, \`sharePrice\`, \`updatedAtMs\`.
- Plays celebration and reports: bought and cancelled a number of shares, with a stated percentage price increase and next share price.
- On error, refunds the charged cost, records an error, and returns failure.
The excerpt references \`ee.shares\`, \`ee.priceLiftPct\`, \`ee.nextSharePrice\`, \`ee.cost\`, and database update fields, but does not include the full calculation or exact eligibility/limits. The separate scan for the exact text "إعادة شراء 250 سهم" returned NOT FOUND; this does not contradict the generic buyback implementation.

Hostile takeover UI is also confirmed: it displays the hostile holder and share count, says 30% of net company profits are being withdrawn, and exposes a reclaim-control button costing \`nr\` when enabled. Exact hostile takeover initiation/threshold/reclaim mechanics remain incomplete.

## 4. Calls system: new outcome details

The call outcome handler includes:
- Answering a normal/positive call can raise hype by 45 or 50 points, capped at 96, and increments \`callsAnswered\`.
- \`roast_prank\`: caller IDs \`bahgat_saber\` or \`mortada_mansour\` trigger roast-call audio; penalty is \`min(outcomeAmount, floor(balance * 0.03))\), then balance is reduced; hype +35 capped at 96; callsAnswered increments; bankruptcy is recalculated.
- \`boost\`: activates \`callBoostUntil = now + 20,000ms\`; message says x1.45 for 20 seconds.
- \`fever_burst\`: sets hype to 100 and extends \`feverUntil\` to at least now +14,000ms; message says immediate x3.2 peak hype; increments callsAnswered.
- Developer call handling includes a refusal-to-hang-up mechanic: developer hangup counter increments, every third event can trigger a refusal dialogue; hype +35 capped at 96. A separate developer blessing outcome adds \`max(2,500, floor(balance * 0.08))\` to balance and totalEarned, adds +50 hype (cap 96), and updates earned bookkeeping.
- Code-entry call mode checks one character at a time; correct character advances enteredCode and completing the target code triggers "إحباط الاختراق!". Wrong input plays error and sets an error flash.
The excerpt does not include call generation probabilities, call cooldowns, full caller catalogue, full outcomes, or exact ordinary-call reward branches.

## 5. Quiz and VIP gamble: expanded V2 evidence

The correct/wrong quiz handler matches Analysis 001: minimum 1 second before answer; correct reward, quiz count, x1.35 UI message, 25-second quiz boost; wrong answer deducts up to penaltyCash and applies at least 10-second penalty; modal result lasts 3.0/3.4 seconds and close guard 450ms.

The VIP modal reveals additional gamble types and payout multipliers. Let \`te = clamp((1 - lossChance) * insiderMultiplier, 0.32, 0.76)\`, where \`insiderMultiplier = 1 + 0.06 * special_insider_radar level\`; \`xe\` is a random number:
- \`startup_seed\`: if \`xe < te * 0.78\`, return factor 1.95; otherwise 0.15.
- \`crypto_whale_signal\`: if \`xe < te * 0.76\`, factor 1.85; otherwise 0.20.
- \`leverage_gamble\`: if \`xe < te * 0.64\`, factor 2.25; otherwise factor -0.35 (described as liquidation/margin fine).
- \`north_coast_auction\`: below \`te * 0.45\`, factor 1.70; below \`te * 0.92\`, factor 1.10; otherwise 0.45.
- \`summer_movie_fund\`: below \`te * 0.46\`, factor 1.65; below \`te * 0.92\`, factor 1.08; otherwise 0.42.
- Other/default deal: below \`te * 0.5\`, factor 1.18; below \`min(0.82, te * 0.98)\`, factor 1.06; otherwise 0.78.
The result cash amount is \`floor(cost * factor)\`; net result is returned amount minus cost. Big-win, mediocre, and loss categories control messages/audio/UI. The final balance mutation excerpt is truncated; the exact handling of negative payout factor -0.35, minimum balance, and transaction persistence needs full callback context.

The existing fixed VIP offers remain: gold at 94% of market price (6% discount), BTC at 92% (8% discount), and x1.35 yield boost for 30 seconds.

## 6. Crisis handling: confirmation and detail

V2 repeats the same crisis handlers and confirms:
- Success reward: \`min(250,000,000, max(2,500, floor(max(0,balance)*0.025)))\`.
- Failure at balance >= 5,000: fine \`min(balance, max(5,000, floor(balance * w)))\`.
- Failure below 5,000: computes \`Oe = min(10,000,000, max(5,000, floor(min(totalEarned*0.01, 60,000,000) * w)))\`; lower balance guard uses \`Ge = min(balance, -45,000,000)\`; then \`xe = mn(max(Ge, balance - Oe))\).
- Recalculates bankruptcy, sets penaltyUntil to now +14 seconds, increments crisesFailed and may trigger bank seizure alarm.
The exact source and range of \`w\`, and behavior of \`mn\`/global lower bound remain open. Do not simplify the unusual negative-balance branch into a normal fine without further evidence.

## 7. Card tiers and milestones

The tier array \`nc\` excerpt exposes:
| Level | Card tier | Total-earned threshold | Cashback | Required gold grams |
|---:|---|---:|---:|---:|
| 0 | كلاسيك ميزة | 0 | 0% | 1 |
| 1 | البرونزية | 85,000 | 1% | 3 |
| 2 | الذهبية | 750,000 | 2.5% | 10 |
| 3 | البلاتينية | 18,000,000 | 4.5% | 30 |
| 4 | تيتانيوم | 450,000,000 | 7% | 120 |
| 5 | وورلد إيليت | 10,000,000,000 | 10% | 400 |
| 6 | رويال ماسية | 110,000,000,000 | 13% | 1,200 |
| 7 | السيادية الزمردية | 750,000,000,000 | 16% | 3,200 |
| 8 | النيل الإمبراطورية | 3,200,000,000,000 | 19% | 7,500 |

The array continues beyond the excerpt; do not assume level 8 is the maximum. Tier advancement helper \`c2\` checks totalEarned thresholds and additional requirements via \`Ix\`; the next tier can be blocked by requirements such as minimum clan donations. The exact full requirement schema and remaining tiers are pending.

## 8. High-tier projects

V2 adds these project definitions:
| ID | Project | Base cost | Cost multiplier | Income/sec | Unlock totalEarned |
|---|---|---:|---:|---:|---:|
| cd_27 | شهادات عائد 27% | 260 | 1.56 | 0.75 | 90 |
| dropshipping | متاجر الدروبشيبينج والمحتوى | 16,500 | 1.59 | 11 | 5,500 |
| real_estate_towers | صندوق أبراج العاصمة والساحل | 780,000 | 1.62 | 260 | 220,000 |
| global_hedge_fund | صندوق التحوط والموانئ العالمية | 55,000,000 | 1.66 | 7,200 | 15,000,000 |
| green_hydrogen | محطات الطاقة والبنك الرقمي | 8,500,000,000 | 1.70 | 520,000 | 2,200,000,000 |
| sovereign_wealth_fund | صندوق الثروة السيادي الخاص | 240,000,000,000 | 1.73 | 9,800,000 | 65,000,000,000 |
| nile_mega_corridor | ممر النيل اللوجستي القاري | 1,750,000,000,000 | 1.76 | 58,000,000 | 500,000,000,000 |
| global_central_reserve | بنك الاحتياط الإمبراطوري | 12,000,000,000,000 | 1.80 | 320,000,000 | 3,200,000,000,000 |

Nearby special projects also visible:
- \`special_fee_reducer\`: baseCost 260,000; costMultiplier 6.5; maxLevel 5; effect label says -10% on all fees, up to 50%; unlockAtEarned 120,000.
- \`special_insider_radar\`: baseCost 2,400,000; costMultiplier 6.8; maxLevel 4; effect label says stock radar +15% quiz rewards +3 seconds to crises; unlockAtEarned 950,000.
The source excerpt starts mid-array, so this is not a complete project catalogue.

## 9. Global stock metadata (partial)

The \`wd\` stock definitions begin with:
| ID | Display name | Ticker | Base price | Min | Max | Volatility | Fee | Dividend/share/sec | Unlock totalEarned |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| apple | Applex | APLX | 14,000 | 5,200 | 31,000 | 0.056 | 2.4% | 0.7 | 90,000 |
| microsoft | Macrosoft | MCRS | 40,000 | 15,000 | 90,000 | 0.058 | 2.5% | 1.9 | 190,000 |
| google | Googol | GOGL | 135,000 | 46,000 | 315,000 | 0.068 | 2.6% | 5.5 | 450,000 |
| amazon | Amazoon | AMZNX | 450,000 | 140,000 | 1,100,000 | 0.074 | 2.8% | 17 | 1,200,000 |
| meta | Meto | METO | 1,750,000 | 500,000 | 4,200,000 | 0.088 | 3.0% | 58 | 3,500,000 |
The Tesla row begins but is truncated; remaining stocks are unknown. These are stock-table base parameters, not current live quotes. This stock catalogue is distinct from the six currency/commodity/crypto ticker assets in Analysis 001.

## 10. Auction: new relic catalogue and timing/cache constants

Auction relic definitions (\`u0\`) include:
| Relic ID | Relic | Duration | Minimum bid | Passive bonus | Tax discount | Market-fee discount |
|---|---|---:|---:|---:|---:|---:|
| relic_central_bank_fee | رخصة عمولة البنك المركزي السيادية | 5 days | 50,000,000 | +35% | 20% | 10% |
| relic_gold_mine_monopoly | امتياز احتكار مناجم الذهب الملكية | 4 days | 75,000,000 | +45% | 12% | 25% |
| relic_suez_corridor | امتياز رسوم ممر قناة السويس الذهبي | 7 days | 120,000,000 | +40% | 22% | 18% |
| relic_sovereign_exchange | مفتاح الإعفاء الضريبي للبورصة العالمية | 3 days | 40,000,000 | +30% | 18% | 30% |

Each is described as a unique server owner (where stated in perk text). The second row's perk summary says 25% market trading fee discount while the data field \`taxDiscountPct\` is 12% and \`marketFeeDiscountPct\` is 25%; keep fields separate.

Auction local cache/pending bid keys:
- \`egp_empire_auction_cache_v1\`
- \`egp_empire_auction_pending_bid_v1\`

Pending bid parser \`Ou()\` reads localStorage JSON and accepts only objects with string \`auctionId\`, string \`uid\`, and finite positive numeric \`amount\`; otherwise returns null. \`Du\` sets/removes this key.

Other constants:
- \`GA = 12,000\`
- \`VA = 45,000\`
Their meanings are not proven by the supplied excerpt.
Auction DB column list includes auction_id, day_key, relic_id, relic_title, relic_perk, duration_days, min_bid, highest_bid, highest_bidder_id/name, bid_count, starts_at_ms, ends_at_ms, updated_at.
Schedule helper uses \`Africa/Cairo\` timezone and appears to calculate a 21:00 Cairo auction boundary; helper adjusts UTC offset by testing 2/3-hour offsets. Full schedule lifecycle, bidding validation, tie handling, and claim flow remain unverified.

## 11. Confirmed vs unresolved after V2

### Newly confirmed
- Player companies are a substantial subsystem with cloud-auth gating in the live-company path.
- Company management has ops/execs/equity tabs and the listed callbacks.
- Four operational upgrade tracks and level-50 UI cap.
- Sovereign tender exact visible configuration and two other contract configurations (first title/ID truncated).
- HQ levels 1–5 and six branch locations with bonus tables.
- Three timed company decisions, including viral marketing +38% for 120 sec.
- Three dividend policies and their configured founder/public rates.
- Default company enhancement state.
- Public-share buyback success/update/refund path fragment.
- Hostile takeover display states 30% net-profit siphon.
- Call boost x1.45/20 sec, fever burst x3.2/14 sec, prank loss up to 3% of balance, developer blessing reward.
- Additional VIP gamble types and return factors.
- Card tier thresholds through level 8 and required gold amounts.
- Eight named high-tier project definitions and two special-project configurations.
- Five initial public stock definitions (Tesla partial).
- Four auction relic definitions, auction cache/pending keys, Cairo timezone schedule logic.

### Still unresolved
- Whether V2 is a newer game build: same source asset name and reported size as V1; no hash/version metadata.
- Full press/hold earning, passive income, hype/fever income multiplier application.
- Full company revenue base, employee cost, upgrade cost, executive table, contract resolution, HQ/branch cost formulas, decisions cost and share-price formula, dividends payout cadence.
- Full public/hostile buyback calculations and share issuance.
- Full calls generation/cooldowns and all outcomes.
- Remaining card tiers and all tier requirements.
- Remaining projects and stock definitions.
- Auction exact GA/VA meanings, full bidding/scheduling/settlement and server validation.
- Save validation, anti-tamper, cloud sync authority, and server/client trust boundaries.
- Stable callable interfaces for future automation.

## 12. Automation relevance (analysis only; no implementation)

The company callback list is a strong candidate map for later controlled automation, but the functions must be traced to their definitions and their persistence/transaction behavior before invoking them. Do not automate by clicking text alone or mutating React state directly. Company operations may involve remote database transactions, rollback/refund behavior, cooldowns, and authentication checks.

The auction's pending-bid localStorage key is not evidence that localStorage alone authorizes a bid; treat it as a pending/retry cache until server-side validation is established.

No Eruda automation code has been designed or implemented. Continue source analysis until the user explicitly says **"خلصت"**.

## 13. Comparison against Analysis 001

| Topic | Analysis 001 | V2 update |
|---|---|---|
| Reported bundle size | 1,699.3 KB | Same |
| Companies | Partial navigation/props; mechanics largely unknown | Detailed component props, tabs, operations, contracts, HQ, branches, decisions, dividends, buyback fragments |
| Sovereign tender | Text not found in selected excerpt | Exact definition found; 28 employees, product Lv.5, health 75, 360s, 1.58x, 50% treasury, +8% share, 36% base risk |
| Public share buyback | Not found in selected excerpt | Success state update + rollback/refund fragment found |
| Hostile takeover | Not documented in baseline | UI says hostile holder siphons 30% net profits; reclaim action exposed |
| Market prices | Fallback constants | Live rendered prices differ; not a proven code constant change |
| Stock market | Six generic assets | Additional distinct public-stock catalogue begins with five entries |
| Quiz | Core correct/wrong behavior | Same core behavior confirmed |
| VIP | Gold/BTC discounts and yield boost | Same plus six gamble branches / payout factors |
| Calls | Not analyzed | Boost, fever, prank, developer outcomes and code-entry fragment |
| Crises | Core formulas | Same formulas confirmed in a second excerpt |
| Card tiers | Not captured | Thresholds/cashback/gold requirements through level 8 |
| High-tier projects | Not captured | Eight named projects plus two special project configs |
| Auction | Generic props only | Relics, local pending-bid keys, Cairo schedule logic |

