# Analysis 011 — EGP Empire Full X-Ray V9, Part 1

## Source identity and scope
- User-supplied main bundle: `https://egp-empire.pages.dev/assets/index-BklVzDTD.js`.
- Reported main bundle size: **1363.0 KB**.
- This is materially smaller than the earlier V8 bundle reported at 1725.8 KB. The filename/hash-like asset name and size identify a distinct bundle artifact, but without deployment metadata or a content hash comparison they do not establish chronology, release order, or intentional feature removal.
- This report covers only the excerpts supplied in V9 Part 1. The default-state excerpt and project/stock tables are truncated; no claims are made about unseen tails.

## 1. Discovered lazy-loaded chunks
Twenty-one chunk files were listed:
1. `AdminAnalyticsModal-CkNpUyVJ.js` — 55.7 KB
2. `ClanEmblem-BuhiUnY-.js` — 27.9 KB
3. `ClanSideDrawer-bJbnqsGs.js` — 22.8 KB
4. `ClansPanel-CBySRFNG.js` — 46.1 KB
5. `DailyRewardsModal-DkXP8jdX.js` — 22.5 KB
6. `EmpireAuctionPanel-CES066ZY.js` — 17.8 KB
7. `FinancialSummaryModal-BKksFdaa.js` — 9.9 KB
8. `GlobalChatDrawer-CrU9ijyt.js` — 2.5 KB
9. `PlayerCompaniesPanel-CHUmmaJG.js` — 48.8 KB
10. `PlayerProfileModal-Cz-qjecW.js` — 40.4 KB
11. `PrivateChatModal-DYZyJ9cG.js` — 5.0 KB
12. `ReferralInviteModal-Dz9RHdfd.js` — 8.3 KB
13. `StagesAndTaxModal-CxPXVCK0.js` — 16.5 KB
14. `SupportAndShareModals-Cmw-WaJz.js` — 23.4 KB
15. `VaultOpeningModal-vkPR9OOL.js` — 12.5 KB
16. `VipStoreModal-C1R8W5vV.js` — 60.8 KB
17. `activity-DKE-QuVC.js` — 0.2 KB
18. `award-C7K9Hdx3.js` — 0.3 KB
19. `circle-plus-DS-JiNzp.js` — 0.2 KB
20. `image-B5FD_qxz.js` — 0.3 KB
21. `phone-call-CBzGZADj.js` — 0.4 KB

Interpretation: the main bundle is not the entire application payload. Admin analytics, clans, companies, profiles, vault opening, VIP store, rewards, chat and other interfaces have separately named chunks. Their names and sizes establish chunk discovery only; their internal behavior must be inspected from the chunk contents.

## 2. Default-state merge and conflict resolution
The supplied excerpt is inside a save-merge function and exposes two principal paths.

### 2.1 Different bankruptcy counts
- It normalizes the two `bankruptcyCount` values as integers.
- If they differ, the save with the higher bankruptcy count becomes the base object (`choseCloudBase` is true when the second argument has the higher count).
- The merge then preserves the maximum of several progression/entitlement fields across both saves, including gems, `syncedGrantedGemsTotal`, Whale Pass expiry and claimed-day count, revenge tickets, name-frame expiry, referral count, and selected other state.
- Royal luxury IDs are unioned and capped at 12. Royal luxury levels are merged per ID using the maximum normalized level, clamped to integer levels 1–5.
- Referral milestone claims and claimed compensation IDs are unioned/deduplicated; compensation IDs are capped at 50.
- Additional merge helpers are applied to `claimedClanChests`, `dailyMissionsClaimed`, `compensatedVipItems`, `companyEnhancements`, and `behaviorState`.
- The excerpt shows a later name-frame style selection based on which save has the later expiry.

Important consequence: this path deliberately prioritizes the save with more bankruptcies as the base, while retaining maxima/unions for selected progression fields. This is an observed merge policy, not proof that it is always the most desirable recovery policy.

### 2.2 Equal bankruptcy counts / general comparison path
The excerpt computes several comparison signals:
- `c` and `l`: maximum of helper `fr(save)`, `totalEarned`, and `balance` for each save.
- `u` and `d`: values returned by helper `pr(save)`.
- `f` and `p`: normalized `stats.totalClicks`.
- `m` and `h`: a composite score made from gems + 100 per royal luxury ID + 200 when Whale Pass is currently active.

Selection behavior visible in the code:
- If the second save's wealth signal exceeds the first by more than 0.5%, choose the second; if the first exceeds the second by more than 0.5%, choose the first.
- If wealth is within that tolerance, compare `pr` values.
- If those are equal, compare the composite gems/royal-luxury/active-Whale-Pass score.
- If still equal, compare total clicks.
- If still tied, a started save can be preferred over a not-yet-started save.
- If `pr` values differ, the greater one is preferred.

The selected save is then merged with maxima/unions for several fields, including `hasStarted`, `totalEarned`, gems, granted-gem total, Whale Pass, revenge tickets, name frame, royal luxury IDs/levels, surpassed milestones, completed challenges, unlocked achievements and claimed achievements. The user-provided excerpt ends partway through this object, so the complete merge-field inventory is not available.

Unknown helpers: `fr`, `pr`, `lr`, `mr`, `W`, `or`, `Un`, `Jn`, and `Vn` are not defined in this excerpt. In particular, do not label `pr` as a specific prestige formula or `fr` as a specific net-worth formula until their definitions are found.

## 3. Click upgrades and special skills
The V9 `Ft` catalogue contains several additions relative to the previously recorded V2/V3/V5 catalogues.

### 3.1 Click upgrades
| ID | Base cost | Cost multiplier | Click bonus | Unlock earned |
|---|---:|---:|---:|---:|
| `click_boost` | 85 | 1.92 | 1.3 | 0 |
| `click_broker_terminal` | 6,500 | 1.98 | 12 | 2,500 |
| `click_quant_algo` | 48,000 | 2.04 | 65 | 22,000 |
| `click_ai_execution` | 4,200,000 | 2.10 | 1,850 | 1,800,000 |
| `click_central_ops` | 115,000,000 | 2.14 | 36,000 | 42,000,000 |
| `click_imperial_desk` | 340,000,000,000 | 2.22 | 26,000,000 | 130,000,000,000 |

Newly visible compared with earlier extracted lists: `click_broker_terminal` and `click_ai_execution`. The catalogue excerpt does not show the purchase handler or how bonuses combine with combo/diamond/critical-click effects.

### 3.2 Special skills
| ID | Base cost | Multiplier | Max level | Stated effect | Unlock earned |
|---|---:|---:|---:|---|---:|
| `special_auto_clicker` | 5,500 | 6.2 | 5 | +0.45 automatic clicks/sec per level | 2,500 |
| `special_crit_clicks` | 24,000 | 6.2 | 5 | +5 percentage points golden-click chance per level, up to 25% | 11,000 |
| `special_hype_stabilizer` | 75,000 | 6.4 | 4 | 14% slower hype decay and +2 seconds peak per level | 35,000 |
| `special_tax_accountant` | 140,000 | 6.2 | 5 | 6% permanent tax discount per level, up to 30% | 60,000 |
| `special_fee_reducer` | 260,000 | 6.5 | 5 | 10% discount on trading fees per level, up to 50% | 120,000 |
| `special_passive_synergy` | 1,200,000 | 6.6 | 5 | +5% efficiency for all projects per level, up to 25% | 480,000 |
| `special_insider_radar` | 2,400,000 | 6.8 | 4 | +15% challenge rewards and +3 seconds crisis protection (catalogue label) | 950,000 |
| `special_crit_multiplier` | 4,500,000 | 7.0 | 4 | +0.5× golden-click strength per level, up to x5 (catalogue label) | 1,600,000 |

Newly visible skills: `special_tax_accountant`, `special_passive_synergy`, and `special_crit_multiplier`. The exact interaction of tax accountant with the V3 tax formula, and synergy with each project income calculation, is not present here. The stated effects are catalogue descriptions, not independently verified runtime calculations.

## 4. Passive projects catalogue
Visible project entries:
| ID | Base cost | Cost multiplier | Income/sec | Unlock earned |
|---|---:|---:|---:|---:|
| `cd_27` | 260 | 1.56 | 0.75 | 90 |
| `freelance_agency` | 2,200 | 1.58 | 2.6 | 750 |
| `dropshipping` | 16,500 | 1.59 | 11 | 5,500 |
| `logistics_fleet` | 135,000 | 1.61 | 58 | 45,000 |
| `real_estate_towers` | 780,000 | 1.62 | 260 | 220,000 |
| `global_hedge_fund` | 55,000,000 | 1.66 | 7,200 | 15,000,000 |
| `pharma_biotech` | 650,000,000 | 1.68 | 56,000 | 180,000,000 |
| `green_hydrogen` | 8,500,000,000 | 1.70 | 520,000 | 2,200,000,000 |
| `sovereign_wealth_fund` | 240,000,000,000 | 1.73 | 9,800,000 | 65,000,000,000 |
| `nile_mega_corridor` | 1,750,000,000,000 | 1.76 | 58,000,000 | 500,000,000,000 |
| `global_central_reserve` | 12,000,000,000,000 | 1.80 | 320,000,000 | 3,200,000,000,000 |

New project IDs relative to the earlier lists: `freelance_agency`, `logistics_fleet`, and `pharma_biotech`. The other entries broadly reconfirm earlier project definitions. The source uses hexadecimal literal `0xae9f7bcc000` for `global_central_reserve` base cost, which evaluates to 12,000,000,000,000.

These are base catalogue values. Actual next-purchase cost may depend on owned count, discounts, synergy or other modifiers not shown in this excerpt.

## 5. Generic market assets
The `Pt()` asset initializer confirms six generic assets:
| ID | Initial/base price | Min | Max | Volatility | Fee | Risk | Initial phase / ticks |
|---|---:|---:|---:|---:|---:|---|---|
| `GOLD24` | 4,250 | 3,600 | 7,800 | 0.011 | 1.2% | safe | accumulation / 32 |
| `USD` | 49.5 | 45 | 66 | 0.009 | 1.0% | safe | accumulation / 40 |
| `EUR` | 53.8 | 48 | 72 | 0.011 | 1.3% | safe | boom / 28 |
| `SAR` | 13.2 | 12.1 | 17.5 | 0.0065 | 0.8% | safe | accumulation / 45 |
| `APEX` | 260 | 115 | 880 | 0.044 | 2.0% | moderate | dip / 22 |
| `BTC` / BYTC | 43,500 | 1,900,000 | 12,500,000 | 0.06 | 2.8% | extreme | accumulation / 18 |

The BTC literals are `minPrice:19e5` (1,900,000), `maxPrice:125e5` (12,500,000), and base price `435e4` (43,500). This is consistent with earlier V1/V3 asset definitions.

All six entries initialize owned quantity and average buy price to zero. `Nt()` builds a 36-point randomized starting history around the base price and forces the final point to equal the base price. This is an initialization helper, not evidence of the live market update interval.

## 6. Player stocks
The `It` stock catalogue begins with Applex (`apple`, ticker `APLX`), sector 'تقنية وأجهزة ذكية', base price 14,000, min 5,200, max 31,000, volatility 0.056, fee 0.024, moderate risk, dividend 0.7 per share per second, unlock threshold 90,000 earned.

The supplied excerpt ends immediately after this first row begins. Do not infer that Applex is the only stock or that the remaining stock catalogue changed. Earlier stock rows from previous analyses remain separately documented until a full V9 `It` array is supplied.

## 7. Vault, DDA and other chunk topics — not yet decoded in Part 1
- `VaultOpeningModal-vkPR9OOL.js` is confirmed in the chunk inventory, but this Part 1 contains no new source from inside that chunk. Previously recorded V8.1 UI observations (seven taps, 80 ms debounce, rarity selector input and callback result shape) remain prior evidence and are not new V9 confirmation.
- The title mentions DDA, but no DDA calculation, helper body or call site is included in the supplied source excerpt. Earlier V8 steal-path notes mention a DDA modifier with unresolved helper scale; Part 1 does not resolve it.
- The default-state merge includes `behaviorState` via helper `Vn`, but that alone does not establish that this field is the DDA model or reveal its contents.

## 8. Confirmed additions and unresolved work
Confirmed additions/coverage in this Part 1:
- A 21-file lazy-chunk inventory, including dedicated vault, VIP, company, clan, chat and analytics chunks.
- Concrete save-conflict selection logic, including the higher-bankruptcy-count branch, 0.5% wealth comparison tolerance and selected tie-break signals.
- Two additional click upgrades and three additional special skills.
- Three additional passive projects.
- Reconfirmation of the six generic market-asset initializers and one partial public-stock row.

Still unresolved:
- Definitions and exact meanings of `fr`, `pr`, `mr`, `lr` and merge helper functions.
- The remainder of the default-state merge object and all omitted state fields.
- Full V9 stock catalogue and trading handlers.
- Actual synergy/tax-accountant/critical-click implementation and stacking order.
- Internal code for all 21 lazy chunks, especially vault opening, VIP store, companies and clans.
- DDA helper definition, state schema, inputs, outputs and authoritative/server-side validation.
- Any deployment/build metadata that can establish V9 chronology relative to V8.

## Evidence discipline
This is a targeted extraction, not a full source audit of the 1363.0 KB bundle or the 21 chunks. Values are recorded only where visible in the supplied excerpts. A chunk filename, UI label, catalogue description or callback name is not treated as proof of backend enforcement or complete feature behavior.

## Part 2 — complete stock catalogue, stock pricing and DDA/vault state

### 9. Asset-table recheck and correction
- Sections 4A and 4B repeat the same six generic assets from Part 1: GOLD24, USD, EUR, SAR, APEX and BTC/BYTC. They do not provide a second asset set or a new set of initial prices.
- The repeated initializer confirms the base price literal for BTC is `435e4`, which evaluates to **4,350,000**. Part 1's table accidentally rendered this as 43,500; the correct value is 4,350,000. The bounds remain 1,900,000 (`19e5`) to 12,500,000 (`125e5`).
- The repeated card-tier excerpt also reconfirms tiers 7–9, including Imperial Black at 15 trillion threshold, 22% cashback and 18,000g requirement; this is not a newly added tier in Part 2.
- `Nt()` still only establishes a 36-point randomized initialization history ending exactly at base price. It does not reveal live update cadence.

### 10. Full visible global-stock catalogue
The V9 `It` array contains 14 stock definitions. Values below are the literal catalogue values converted to ordinary numbers; dividend is per share per second.

| ID | Company / ticker | Base price | Min–max | Volatility | Fee | Risk | Dividend/sec | Unlock earned |
|---|---|---:|---:|---:|---:|---|---:|---:|
| `apple` | Applex / APLX | 14,000 | 5,200–31,000 | 0.056 | 2.4% | moderate | 0.7 | 90,000 |
| `microsoft` | Macrosoft / MCRS | 40,000 | 15,000–90,000 | 0.058 | 2.5% | moderate | 1.9 | 190,000 |
| `google` | Googol / GOGL | 135,000 | 46,000–315,000 | 0.068 | 2.6% | high | 5.5 | 450,000 |
| `amazon` | Amazoon / AMZNX | 450,000 | 140,000–1,100,000 | 0.074 | 2.8% | high | 17 | 1,200,000 |
| `meta` | Meto / METO | 1,750,000 | 500,000–4,200,000 | 0.088 | 3.0% | high | 58 | 3,500,000 |
| `tesla` | Teslo / TSLO | 6,800,000 | 1,650,000–18,000,000 | 0.108 | 3.2% | extreme | 200 | 13,000,000 |
| `nvidia` | Nvidio / NVDO | 30,000,000 | 7,800,000–80,000,000 | 0.102 | 3.2% | extreme | 760 | 50,000,000 |
| `tsmc` | TSMX / TSMX | 125,000,000 | 38,000,000–315,000,000 | 0.082 | 2.8% | high | 2,900 | 190,000,000 |
| `aramco` | Aramko / ARMK | 480,000,000 | 180,000,000–1,050,000,000 | 0.058 | 2.2% | moderate | 11,000 | 650,000,000 |
| `lvmh` | LVMX / LVX | 1,850,000,000 | 620,000,000–4,200,000,000 | 0.072 | 2.8% | high | 36,000 | 2,300,000,000 |
| `openai` | OpenIA / OIA | 6,200,000,000 | 1,650,000,000–15,500,000,000 | 0.114 | 3.6% | extreme | 115,000 | 8,000,000,000 |
| `spacex` | SpacoX / SPXO | 16,500,000,000 | 4,200,000,000–41,000,000,000 | 0.11 | 3.5% | extreme | 280,000 | 22,000,000,000 |
| `berkshire` | Berkshyre Global / BRKX | 36,000,000,000 | 13,500,000,000–80,000,000,000 | 0.064 | 2.6% | moderate | 590,000 | 48,000,000,000 |
| `blackrock` | BlackRokk / BLRK | 78,000,000,000 | 26,000,000,000–175,000,000,000 | 0.078 | 3.0% | high | 1,180,000 | 105,000,000,000 |

Notes:
- The earlier V2 excerpt had the first five rows and part of Tesla; Part 2 completes the visible catalogue through BlackRokk.
- `Lt()` creates live stock-state objects from this catalogue, setting current/base/previous price to base price, changePct to zero, ownedShares and avgBuyPrice to zero, and carrying volatility, bounds, fee, risk and dividend fields forward.
- Initial phase cycles through accumulation, boom, dip and correction by row index. Initial phaseTicksLeft is `12 + (index % 10) * 2`. Initial history is generated with `Nt(basePrice, volatility * 0.75)`. Headline starts as «تداولات نشطة في الجلسة العالمية».
- The excerpt does not include stock buy/sell handlers, fee application, dividend settlement, unlock enforcement or call sites for the price updater.

### 11. Wealth-dependent market-risk interpolation
`Jf(e)` selects a wealth bracket from `xt` by scanning from the highest threshold down, then uses three arrays already captured in earlier analysis:
- lossChance: `[0.16, 0.21, 0.28, 0.35, 0.43, 0.50, 0.56, 0.61, 0.65, 0.68]`
- volScale: `[1, 1.04, 1.10, 1.16, 1.22, 1.28, 1.35, 1.42, 1.48, 1.54]`
- bearBias: `[0, 0.0018, 0.0042, 0.0075, 0.011, 0.0145, 0.018, 0.021, 0.024, 0.027]`
- Within the current wealth bracket, it computes normalized progress toward the next `xt` threshold and interpolates each value by `progress * 0.7`, not the full progress.
- The `xt` threshold table is not included in this block, so exact wealth breakpoints remain unresolved. The helper's caller and whether it feeds only the stock updater or other systems are not shown.

### 12. Global-stock price update helper
`Xf(e,t,n)` provides a concrete one-step price update using current price, event type and risk parameters:
- Start from current `e.price` if finite and positive; otherwise use `e.basePrice`.
- Compute price/base ratio. `luxury_boom` applies +4.4%; `luxury_crash` applies -4.8%. Otherwise: ratio above 1.42 applies -2.8%; above 1.16 applies -1.0% minus half `bearBias`; below 0.72 applies +2.8%; below 0.86 applies +0.8%; otherwise applies negative 0.35 × `bearBias`.
- Add random shock `(Math.random() - 0.5) * 2 * volatility * volScale` to the return factor.
- Clamp to the asset's minPrice/maxPrice, round to an integer, and fall back to basePrice if the result is invalid/nonpositive.
- Set `prevPrice` to the prior price and calculate `changePct` to one decimal place.

Interpretation limits:
- This helper has no explicit phase/tick state transition in the supplied body; it uses price-relative bands, a risk multiplier and random shock. This differs from the earlier generic-asset phase engine `PE`.
- The section labels it as the global-stocks engine and its fields align with `It`/`Lt`, but the actual call site was not supplied. Treat the association as strongly suggested by the extraction context, not independently proven by a caller.
- The event argument recognizes luxury_boom/luxury_crash, but no event scheduler, event probability, duration or stock-wide event application is shown here.

### 13. DDA pity curves and behavior-state normalization
The excerpt exposes two integer-to-number helper curves:
- `Pn(e)`: after flooring and clamping input to nonnegative, returns 0 at 0, 0.05 at 1, 0.16 at 2, 0.26 at 3, and 0.32 at 4 or more.
- `Fn(e)`: returns 0 below 2, 0.06 at 2, 0.12 at 3, 0.18 at 4, and 0.26 at 5 or more.
- Their call sites and semantic meaning are absent. They may be DDA adjustment curves, but this excerpt does not establish whether values are probabilities, multipliers, reward boosts or something else. Do not label them as exact vault odds.

DDA state defaults and normalization:
- Default `dda`: `vipDealLosses`, `stealLosses`, `crisisLosses`, `quizLosses`, `vaultDryStreak`, `totalVaultsOpened` all start at zero.
- Normalization caps the four loss counters at 20, `vaultDryStreak` at 30, and `totalVaultsOpened` at 100,000; invalid/negative values become zero.
- `In(state,type,won)` updates only vipDeal/steal/crisis/quiz counters in the visible switch: if `won` is true the selected counter resets to zero; otherwise it increments but is capped at 10. The visible increment cap of 10 is lower than the normalization cap of 20; this difference is recorded, not assumed to be intentional.
- No visible update branch for `vaultDryStreak` or `totalVaultsOpened` appears in `In`; their mutation likely occurs elsewhere, but that code was not supplied.

### 14. Vault-state schema and integration
The `zn()` default vault state includes pendingVaults, vaultSlots, vaultClickProgress, vaultsEarnedCount, vaultBoostUntilMs, vaultBoostMultiplier, flashShopClaimed, selectedTitleId, selectedEmblemId, unlockedSpecialTitles, unlockedSpecialEmblems, DDA, clanDailyBonusClaimedDayKey and starterVaultGranted.

`Bn()` normalization shows:
- Pending vault list capped at 6; each accepted entry requires a nonempty string ID (max 64), validates baseRarity against common/rare/epic/legendary (fallback common), accepts optional guaranteedRarity from the same set, defaults sourceLabel to «خزنة حظ» and normalizes createdAtMs.
- Vault slots capped at 3; each requires an ID, accepts tier silver/gold/royal (fallback silver), normalizes slotIndex to 0–2, createdAtMs and unlockAtMs.
- vaultClickProgress is clamped 0–1,000; vaultsEarnedCount 0–1,000,000.
- vaultBoostUntilMs is bounded to no later than now + 30 minutes; vaultBoostMultiplier is clamped from 1 to 2.5.
- flashShopClaimed retains valid YYYY-MM-DD keys for the seven newest days, unique string IDs per day (max 10).
- selected title/emblem IDs are normalized strings; unlocked special titles/emblems are unique and capped at 20.
- DDA is normalized through `Nn`; clan daily bonus key is limited to 16 characters; starterVaultGranted is sticky via logical OR with the default state.
- `Vn(a,b)` begins a merge of two normalized vault states, visibly unioning flashShopClaimed IDs by day. The supplied excerpt cuts off before the complete merge policy.

Integration excerpt passes `behaviorState.dda.vaultDryStreak` into the vault-opening modal and passes `resolveVaultReward` as its resolution callback. This confirms the dry-streak value is wired to the modal, but does not show spawn conditions, vault earning thresholds, rarity selection, reward generation or persistence.

### 15. Flash-event and daily-wheel follow-up
- The six flash templates repeat the previously recorded V6 God Mode set: gold/BYTC boom (32s, click 1.15, passive 1.15); stock crash sale (30s, click 1.0, passive 1.2); click happy hour (26s, click 2.0, passive 1.15); luxury boom (34s, click 1.15, passive 1.15); luxury crash (32s, click 1.05, passive 1.05); income surge (28s, click 1.15, passive 1.6). No new scheduler or overlap logic is provided.
- Six wheel entries are visible in this excerpt: 1.5g gold (weight 16), 45-minute shield (14), fever x2.1 (12), 3g gold (9), hype +75% and cash (7), and cash jackpot +14% (4). These are six visible entries only; because the start of the array is clipped, do not assume they are the entire wheel or calculate definitive wheel probabilities from their partial weight sum.
- This provides more detail than the earlier partial wheel excerpt, but does not show the spin-selection algorithm, complete prize list, actual cash formula, or prize-credit handler.

## 16. Part 2 conclusions and remaining targets
Newly confirmed in Part 2:
- Full 14-row global-stock catalogue and the stock-state initializer.
- Wealth-dependent interpolation of lossChance/volScale/bearBias, using 70% of within-bracket progress.
- Stock-style one-step price movement with price-relative correction bands, event shocks, volatility, clamps and integer rounding.
- Two DDA numeric curves, four loss counters and their visible reset/increment behavior.
- Vault-state defaults, normalization limits, three-slot/pending-vault caps and the dry-streak integration into the vault modal.
- Six visible daily-wheel entries and reconfirmed flash-event templates.

Still unresolved:
- Exact `xt` wealth thresholds and callers of `Jf`/`Xf`.
- Stock trading, dividends, fees, unlock checks and event scheduler/application.
- Meaning and call sites of `Pn`/`Fn`; vault dry-streak increment/reset rules and totalVaultsOpened updates.
- Vault spawn/earning conditions, slot unlock times, rarity probabilities, guaranteed-rarity rules, reward catalogue and authoritative reward persistence.
- Full vault-state merge helper `Vn` and any server/cloud merge semantics beyond the visible fragment.
- Full daily-wheel array, spin selection, prize amounts and credit path.

## Evidence discipline — Part 2
This remains a targeted extraction. Repeated code is marked as confirmation rather than a new feature. Function labels and extraction headings are not treated as proof of call-site ownership. No client-side calculation is described as server-authoritative without the corresponding RPC/database implementation.

## Part 2 continuation — anti-cheat, leaderboard synchronization and fever UI

### 17. Composite player-state fingerprint (`Zd`)
The visible `Zd(e,t)` helper serializes a compact string from multiple player-state signals. The supplied expression includes:
- Quantized `netWorth` and `totalEarned` from the supplied metrics object, plus quantized local `balance`.
- Gems and `pr(e)` (the helper's meaning is not defined in this excerpt).
- Total player-company shares, floored per holding.
- Company-enhancement footprint: each company's HQ level (defaulting to 1), branch count and whether an active decision exists.
- Click count grouped into 100-click units (`floor(totalClicks / 100)`).
- Prestige count and bankruptcy count.
- Number of claimed compensation IDs, total claimed clan-chest entries, total claimed daily-mission entries, and number of royal-luxury IDs.

The result is a concatenated underscore-delimited fingerprint string. This supports change detection across several economy/progression fields. It is not shown to be a cryptographic hash or a server-verifiable anti-tamper signature. The quantizer `Xd` and `pr` definitions are absent, so their precision and semantic meaning remain unknown.

### 18. Leaderboard save path and client-side anti-cheat gates

#### 18.1 Save preparation and stale-cloud protection
The supplied save excerpt shows a cloud pre-check before overwriting progress. If the pre-check fails, the save is skipped to protect the account. It also blocks a stale local overwrite when:
- this is not the exceptional/forced path,
- the local bankruptcy count has not increased relative to the remembered value, and
- local `totalEarned` is below 95% of the cloud `totalEarned`.

This is a 5% tolerance guard against overwriting apparently newer/richer cloud progress with a stale local save. The exact cloud-fetch helper and all surrounding conditions are not fully included.

#### 18.2 Fingerprint-based change detection and RPC
Before sending progress, the code builds the `Zd` fingerprint. If it matches the last stored fingerprint, the ordinary save path can return early without a new write. It then evaluates `br(...)` with net worth, total earned, daily earned, prestige count, total clicks and `tamperedFlag: antiCheatFlagged`.

When `br(...).allowed` is true, a leaderboard-sync decision is made from visible changes such as name change, first sync, wealth/daily-earned deltas, and the sync cooldown. The client packages progress through `Ke(...)` and calls Supabase RPC `save_player_progress` with a 10-second timeout. A server response with `ok === false` is treated as rejection; returned gem balance and Whale Pass expiry can still be forwarded to the server-truth sync callback. Successful responses can also return server-side gem/Whale Pass values.

This proves the client invokes a server RPC and handles an explicit rejection shape. It does not reveal the SQL/RPC implementation, server validation rules, or whether every saved field is independently recomputed/validated on the server.

#### 18.3 Explicit score-sync path
A separate `syncMyScore`-style callback:
- Rejects absent or anonymous users, offline state, disallowed UI/force conditions and an additional guard `Z()`.
- Re-evaluates `br(...)` using the same key score fields and `antiCheatFlagged`.
- Requires `allowed` before proceeding.
- Applies visible delta/name/cooldown checks unless forced, then calls the same `save_player_progress` RPC with leaderboard synchronization enabled.
- Handles `ok === false` as a rejection and forwards server-returned gems/Whale Pass expiry when present.

The helper body for `br`, the extra guard `Z`, RPC SQL, database constraints and server-side anti-cheat enforcement are not supplied. Therefore the evidence supports a **client-side eligibility gate plus server-RPC submission**, not a conclusion that anti-cheat is secure or fully enforced by the backend.

### 19. Community/profile integration
The profile/community hook receives `antiCheatFlagged` as an input alongside player identity, game state, net worth, luxury portfolio, card tier, clan information and social callbacks. The supplied fragment does not show what the community layer does with that flag. Do not infer automatic bans, leaderboard exclusion, public warnings or interaction restrictions from prop wiring alone.

### 20. Fever/combo UI excerpt (partial)
The supplied JSX fragment displays a combo count when its visible threshold is met and presents fever/diamond-explosion copy describing a ×2.1 multiplier and a duration in seconds. It also displays a current multiplier and a percentage-style progress bar, with different visual states for combo/hype/fever.

This is presentation evidence only. The excerpt begins inside a JSX subtree and does not include the main click handler, combo increment/reset logic, fever activation conditions, timer state mutation or the calculation applying ×2.1 to income. It therefore does not independently establish the multiplier's actual economic scope or stacking order.

### 21. Part 2 continuation — confirmed vs unresolved
Confirmed from these additional excerpts:
- The composite `Zd` change-detection string covers wealth, gems, prestige, bankruptcy, shares, company enhancements, clicks and selected claim/entitlement counts.
- A stale-cloud overwrite guard compares local and cloud `totalEarned` using a 95% threshold, subject to bankruptcy-count and forced-path conditions.
- Leaderboard progress passes through client-side `br(...).allowed` gates and is submitted through `save_player_progress`; explicit server rejection is handled.
- The community/profile hook receives the anti-cheat flag.
- The fever/combo interface visibly advertises ×2.1, but the supplied JSX does not include its operational handler.

Still unresolved:
- Definitions of `Xd`, `pr`, `br`, `Z`, `Ke`, and the exact payload fields sent by `save_player_progress`.
- Server-side SQL/RPC implementation, authentication/authorization, field validation, anti-cheat detection and consequences.
- Whether the fingerprint is compared server-side or used only for local save-change detection.
- The complete click/fever/combo handler and the actual multiplier application.
- Taxes, wealth stages, company mechanics, clan wars and auction mechanics: despite appearing in the Part 2 title, no corresponding implementation bodies are present in the excerpts received in this message. Prior analyses remain the only evidence for those areas until their specific source blocks arrive.

## Evidence discipline — Part 2 continuation
Do not equate the `antiCheatFlagged` prop with a proven ban system, `br` with server validation, or the fingerprint string with cryptographic integrity. The visible RPC call is evidence of a client-to-server save path; its security properties require the server function and database policies.

## Part 2 continuation — anomaly screening, tax shield, stages and player-company handlers

### 22. Anomalous-player screening and admin analytics

The admin analytics aggregation exposes an anomalousPlayersCount metric alongside player activity and economy aggregates. The visible Nm() return object constructs todayLeaders from players satisfying !isAnomalous and either positive daily earnings or active-today status. This confirms that flagged anomalous records are excluded from this particular today-leaders list.

The admin modal describes old anomalous records with net worth above 50 trillion EGP and says they have already been excluded automatically from economy calculations. A two-step button changes to a confirmation label and then invokes an opaque action/refresh path. The actual deletion implementation is not present.

- The >50T threshold is directly stated by the admin UI, but the exact predicate that sets isAnomalous is absent.
- Exclusion from the visible today-leaders list is confirmed. Broader exclusion from every economy aggregate is asserted by the UI but cannot be independently verified from the clipped function body.
- The UI calls the action clean anomalous records, but no database DELETE/RPC body is shown. Permanent deletion is not established.

The same analytics model includes counts and derived health metrics for players, companies, clans, messages, referrals, VIP orders, anomalous players and economy aggregates. This is an admin reporting surface, not proof that all backend data is authoritative or complete.

### 23. Tax shield and idle-cash / operating-cost formula (Ct)

The supplied Ct function takes balance, netWorth, portfolioValue, goldValueEgp, grossPassivePerSec, policyId, hasTycoonVip and extraTaxDiscountPct. It provides a concrete client-side tax calculation.

#### 23.1 Investment ratio and investment shield
- Select the current wealth bracket from xt using netWorth; the next bracket is the following entry when present.
- p = max(1, netWorth), m = max(0, portfolioValue), and h = clamp(round(m / p * 100), 0, 100).
- Investment-shield discount g: ratio >=75% gives 38%; >=55% gives 28%; >=35% gives 18%; >=18% gives 8%; below 18% gives 0%.
- A separate activeInvestorBonusPct is 12% at >=70%, 8% at >=50%, 4% at >=30%, otherwise 0%. This is returned separately; the visible idle-tax calculation does not multiply it into the tax rate. UI copy describes an additional return benefit, but its actual income application is not shown.

#### 23.2 Gold-backed cash allowance
- Gold exemption bonus = round(max(0, goldValueEgp) * 0.45).
- Idle-cash allowance = current wealth bracket idleCashAllowance + gold exemption bonus.
- Taxable idle cash = max(0, balance - idleCashAllowance).

The visible formula credits 45% of the EGP value of owned gold toward the idle-cash exemption. It does not mean 45% of the gold itself is taxed.

#### 23.3 Effective idle-cash tax multiplier
- x = 1 - investmentShieldDiscountPct / 100.
- Tycoon VIP factor S = 0.85 when active, otherwise 1.
- Extra discount factor C = 1 - clamp(extraTaxDiscountPct, 0, 45) / 100.
- Combined multiplier w = max(0.28, x * policy.taxMult * S * C).
- Effective idle-cash rate per minute = bracket idleCashRatePerMin * w.
- Idle-cash tax per second = taxableIdleCash * effectiveIdleRatePerMin / 60.

The combined multiplier has a hard lower bound of 0.28. The extra discount input is clamped to a maximum of 45%; this is a cap on this input, not proof that every player receives a total effective discount of exactly 45%.

#### 23.4 Operating overhead and total drain
- Effective operating-overhead rate = min(0.58, bracket.operatingOverheadRate * w).
- Operating cost per second = max(0, grossPassivePerSec) * effectiveOverheadRate.
- Total drain per second = idle-cash tax per second + operating cost per second.

The function returns the current/next bracket, policy ID, allowance and gold bonus, taxable cash, effective rates, costs, investment ratio and discount values, policy click/passive/tax multipliers, and a contextual smart-tip string.

Important boundaries: actual xt wealth-bracket values, St policy definitions and server-side tax enforcement are absent. Returned policy click/passive multipliers and active-investor bonus do not prove how those bonuses are applied elsewhere. The stage-modal preview displays rounded idle tax per minute and operating cost, and shows a policy cooldown countdown, but adds no further calculation logic.

### 24. Stage and feature-unlock thresholds

The visible Et constants define these unlock targets:

| Feature key | Unlock condition shown |
|---|---:|
| BANK_CARD | 20 clicks; fallback earned 25 |
| HYPE | 45 clicks; fallback earned 60 |
| PROJECTS | 150 earned |
| MARQUEE | 2,500 earned |
| MARKET | 15,000 earned |
| QUIZ | 40,000 earned |
| BANK_LOANS | 85,000 earned |
| COMPANIES | 220,000 earned |
| WEALTH | 500,000 earned |
| COMMUNITY | 500,000 earned |
| CALLS | 750,000 earned |
| PLAYER_COMPANIES | 1,200,000 earned |
| VIP_DEALS | 1,600,000 earned |
| CLANS | 2,200,000 earned |
| CRISES | 3,500,000 earned |

The first two feature records visibly use click targets and earned-value fallbacks; later records shown use earned thresholds. The stage modal header references a 20-stage array (d.length), but this excerpt does not include all 20 stage definitions or their thresholds. These constants are feature-unlock gates and must not be mistaken for the complete wealth-stage table.

### 25. Player-company evidence: limits, dividends, buyback and sale

#### 25.1 What the excerpt actually exposes
The player-company hook returns values named maxOwnedCompanies, playerCompaniesDividendPerSec and playerCompaniesPortfolioValue, alongside company lists, cooldowns and handlers. Their definitions are outside the supplied window. The admin analytics excerpt separately counts rows in player_companies; this is a database row count, not a per-player ownership cap.

Despite the extraction labels mentioning caps and dividend cap, no numeric maximum-owned-company value, dividend-per-second ceiling or complete dividend calculation is visible in this message.

#### 25.2 Founder buyback handler
The visible buyback path:
- Requires a signed-in founder matching the company founderId, no busy operation and a company that is not bankrupt.
- Calls O_(company, ...) to obtain buyback eligibility, share count, cost and next price. If not eligible, it reports that the offered shares are insufficient or the company has reached the minimum 2,000 total shares.
- Requires enough balance, online connectivity and passage through an additional Z() guard.
- Debits the cost locally, then updates the company row through I_(companyId, {total_shares, available_shares, share_price, updated_at}, ..., 8s).
- New total shares are floored at 2,000; available shares are floored at zero. On success it increments local shareBuybacksCount, updates local company state and reports the next share price and price-lift percentage.
- On failure it attempts to refund the debit and reports that the amount was restored.

The excerpt does not include O_ or the database helper implementation, so exact buyback pricing/eligibility and atomicity are unresolved. The 2,000-share floor is directly visible.

#### 25.3 Founder sale handler
The visible sale path:
- Requires the authenticated user to match founderId, and checks online/maintenance guards.
- First calls Supabase RPC sell_player_company with p_company_id.
- If the RPC returns an explicit object, ok === true is treated as success; a returned message may be surfaced on failure.
- If the RPC is unavailable in the recognized way, the client falls back to deleting from player_companies with both company id and founder_id filters, requesting the deleted ID back.

This is evidence of an RPC-first sale flow and a conditional direct-delete fallback. The RPC body, database permissions/RLS, sale valuation/payout and fallback error semantics are absent. Do not infer sale price or server authorization from the client call alone.

### 26. Part 2 continuation — confirmed vs unresolved

Confirmed in this continuation:
- Admin analytics surfaces an anomalous-player count; the today-leaders derivation excludes records marked isAnomalous.
- The admin UI labels old anomalous records above 50T EGP and offers a confirmation-based cleanup action; actual deletion is unverified.
- Ct calculates investment-ratio discounts, a gold-backed idle-cash allowance, a VIP factor, a capped extra-discount input, idle-cash tax, operating overhead and total drain.
- Feature-unlock constants are visible from the first bank-card/hype gates through crises at 3.5m earned; the stage modal refers to 20 stages, but the full stage array is absent.
- Player-company founder buyback and RPC-first sale client paths are visible, including the 2,000-share floor and conditional direct-delete fallback.

Still unresolved:
- Exact anomalous-flag predicate, full aggregation exclusions, cleanup action implementation and whether it deletes records or only removes leaderboard/profile entries.
- Complete xt wealth-bracket table, St policy definitions, tax-rate values, cooldown mutation handler and server-side tax authority.
- All 20 stage records and the full wealth-stage progression table.
- Numeric maxOwnedCompanies, its calculation, dividend formula/cap, company-portfolio valuation and buyback helper O_.
- sell_player_company SQL/RPC, RLS/permissions, sale valuation and settlement; direct-delete fallback guarantees.
- Clan-war and auction mechanics: no corresponding implementation code was included in these excerpts.

## Evidence discipline — anomaly/tax/stage/company continuation
The section labels player companies caps, dividend cap, clan wars and auctions are extraction headings, not evidence that the corresponding formulas or handlers were actually present. The analysis records only the code shown. Client-side arithmetic and RPC invocation do not establish server-authoritative enforcement without the SQL/functions and database policies.

## V9 Full X-Ray — Part 2 continuation: anomaly caps, company trading, clans, auctions and royal luxury

### 27. Anomalous-player screening and the advertised 50T cap

The admin analytics excerpt builds a default analytics object with `anomalousPlayersCount`, and the derived analytics aggregation returns an anomalous count. The visible today-leaders derivation explicitly filters out players where `isAnomalous` is true before sorting by daily earned and net worth.

The separate admin modal displays a warning when the count is positive. Its text labels the affected records as old anomalous records above 50 trillion EGP and says they are automatically excluded from economy calculations. The cleanup button is two-step: first it sets a `clean_anomalous` confirmation state; on the confirmed click it clears that state and awaits an internal `I()` action.

Important boundary: the actual anomalous predicate, full aggregation loop and the implementation of `I()` are not included. Therefore:
- The 50T figure is confirmed as the admin UI's displayed criterion/description, not yet as the exact predicate applied to every record.
- Exclusion from the visible today-leaders list is directly visible; the full scope of exclusion from all economy aggregates is not fully established by the clipped aggregation excerpt.
- The button invokes an unseen action after confirmation. Permanent database deletion, leaderboard-only cleanup, or profile cleanup cannot be distinguished from this source.

### 28. Tax calculation and stage context — corroboration

The `Ct` formula and visible `Et` feature-unlock constants repeat and corroborate the tax/stage evidence already recorded in sections 23–24. No new tax bracket table, policy catalogue or complete 20-stage array is supplied here.

The stage modal receives `taxProfile`, displays the current bracket and rounds idle-cash tax per minute and operating cost for presentation. It calculates a cooldown display from `policyCooldownUntilMs - now`; the policy mutation/cooldown enforcement body is not included.

### 29. Player-company share purchase, buy limits and hostile trigger

The supplied purchase-handler tail shows a client-side buy settlement sequence:
- It derives a purchasable share count using `Math.min(a, s)`; the definitions of the available/desired limits are outside this window.
- It calculates a quote through `y_(o, p, d)`, adjusts a locally reserved amount if the quote differs, and refunds the reservation if no shares remain or the updated quote exceeds available cash.
- It computes remaining available shares, a capped treasury value, and the buyer's cumulative holding from the current local holding plus the purchased amount.
- A hostile-takeover candidate is computed only when the buyer is not the founder and the resulting holding meets both a helper-derived threshold and the currently recorded `hostileShares` threshold. The helper `u_(d)` is not defined in this excerpt; do not translate this into a precise 51% rule from this block alone.
- The handler first calls Supabase RPC `trade_player_company_shares` with `p_company_id`, `p_side: "buy"`, `p_shares`, `p_trader_name` (trimmed to 60 characters), and `p_next_holder_shares`.
- When the RPC returns an object, explicit `ok:false` causes a local refund; the `insufficient_server_wealth` error maps to a message asking the player to save progress to the cloud. Numeric `available_shares`, `share_price`, `treasury` and boolean `triggered_hostile` returned by the server replace the local estimates.
- If the RPC is unavailable in a recognized missing-function case, the client falls back to a direct company-row update of available shares, share price and treasury, with optional hostile-holder metadata.
- On success, local company state is synchronized and the UI reports either a hostile takeover or an ordinary share purchase.

This is strong evidence of an RPC-first client trading path and a fallback. It does not establish that the RPC validates the same limits, applies atomic debits, prevents races or enforces ownership securely. The actual server function, database policies and the quote/threshold helpers remain absent.

### 30. Clan-war discovery and local fallback

The clan hook queries the `clan_wars` table for the current `week_key`, selecting war identifiers, both clan identities/names/tags/points, start/end times, winner ID and update timestamp. The query is scoped to either side containing the current clan ID and limited to one row.

Observed refresh behavior:
- A non-forced fetch is throttled by a three-minute guard (`180,000 ms`).
- The effect triggers an initial fetch when the relevant state is ready.
- A periodic helper is scheduled with a 28-second interval parameter and a 5-second minimum parameter; visibility changes can trigger a refresh when the document becomes visible.
- When the table/query is unavailable through the recognized missing-schema path, the client can synthesize a local matchup against another loaded clan. The fallback uses a two-day window aligned to a two-day boundary and initializes the synthetic war with the two clans' current chest points.
- When the query succeeds with a row, the returned database fields are normalized into the active-war object. When no row exists, a similar local matchup may be synthesized from the currently loaded clans.

The clan creation insert also initializes `war_trophies: 0`, `chest_points: 0`, an empty `member_war_points` map and a current `chest_week_key`.

No scoring actions, attack/battle mechanics, winner calculation, reward payout, matchmaking fairness or server-side war settlement are present. The evidence covers war discovery/state presentation and a local fallback, not the full clan-war game mechanics.

### 31. Auction relic catalogue — visible entries only

The excerpt defines three tiers (`starter`, `middle`, `elite`) and shows the following relic entries:

| Tier | Relic | Minimum bid | Duration | Visible perks |
|---|---|---:|---:|---|
| Starter | Golden Happiness Kiosk Permit | 25,000 EGP | 3 days | +18% passive income, 10% tax discount, 8% market-fee discount |
| Starter | Premium Wholesale Trader Permit | 50,000 EGP | 3 days | +22% passive income, 8% tax discount, 12% market-fee discount |
| Starter | Silver Goldsmith Stamp | 75,000 EGP | 4 days | +20% passive income, 12% tax discount, 10% market-fee discount |
| Middle | Free Industrial Zone Concession | 1,500,000 EGP | 4 days | +28% passive income, 15% tax discount, 15% market-fee discount |
| Middle | Mediterranean Shipping Fleet Permit | 3,000,000 EGP | 4 days | +32% passive income, 14% tax discount, 18% market-fee discount |
| Middle | Diamond Real-Estate Development Key | 5,000,000 EGP | 5 days | +30% passive income, 18% tax discount, 16% market-fee discount |
| Elite | Sovereign Central-Bank Fee Permit | 50,000,000 EGP | 5 days | +35% passive income, 20% tax discount, 10% market-fee discount; single server owner |
| Elite | Royal Gold-Mine Monopoly Concession | 75,000,000 EGP | 4 days | +45% passive income, 12% tax discount, 25% market-fee discount; single server owner |
| Elite | Golden Suez Corridor Concession | 120,000,000 EGP | 7 days | +40% passive income, 22% tax discount and market-fee discount (the exact split is 22% tax / 18% fee in the visible fields); single server owner |
| Elite | Sovereign Exchange Key | 40,000,000 EGP | 3 days | +30% passive income, 18% tax discount, 30% market-fee discount |

The final elite record is clipped after its visible fields, and the catalogue may continue beyond the supplied excerpt. The list therefore records visible entries only, not a guaranteed complete catalogue.

The excerpt does not show auction creation, bid placement, bid increments, close timing, winner selection, payment settlement, refunds, uniqueness enforcement or buff activation. Minimum bids and perk descriptions are catalogue data, not proof that an auction can currently be won or that every perk is applied as advertised.

### 32. Royal-luxury levels and active auction-buff normalization

The save-normalization code reconstructs `royalLuxuryLevels` from IDs found in both legacy `royalLuxuryIds` arrays, both `royalLuxuryLevels` maps, and merges each level using the visible numeric normalizer with integer bounds 1–5. This confirms a per-item level representation and a level cap of 5 in this normalization path; it does not show purchase costs, upgrade prices or the effect curve per level.

The same normalization retains an active auction buff only when its expiry is still in the future, preferring the current incoming state and otherwise falling back to the prior state when still active. It normalizes:
- relic ID to 64 characters and title to 120 characters;
- passive boost to 0–60%;
- tax discount to 0–35%;
- market-fee discount to 0–40%;
- defense bonus to 0–25%;
- expiry to no later than eight days from the current time.

This is save-merge/normalization evidence, not the auction settlement or buff-application formula. The excerpt does not establish how the relic ID maps to an auction winner, how buffs stack, or which economic handlers consume each field.

### 33. Achievements and daily grand chest — exposed API only

The returned game-state API exposes values including achievement progress, unlocked/unclaimed achievement counts, and handlers named `claimDailyGrandChest`, `claimAchievement` and `claimAllAchievements`. It also exposes daily streak and lucky-wheel claim handlers.

The supplied source only shows the returned API wiring, not the bodies of these handlers or their reward tables. No new daily grand-chest eligibility rule, reward amount, achievement claim transaction or server-side duplicate protection can be inferred here.

### 34. Confirmed vs unresolved — this continuation

Confirmed from the supplied client excerpts:
- The admin UI describes anomalous records as older than 50T EGP, filters `isAnomalous` rows out of the visible today-leaders list, and requires a second confirmation before invoking an unseen cleanup action.
- The company-share buy path quotes and reserves funds locally, then attempts `trade_player_company_shares`; it consumes server-returned trade values when available and has a recognized missing-RPC fallback.
- The clan-war hook reads the current clan's weekly war row and can synthesize a local two-day matchup when the remote schema/query is unavailable.
- Ten relic catalogue records are visible across three tiers, with minimum bids, durations and advertised perk percentages.
- Royal-luxury levels are normalized to integer levels 1–5; active auction buffs have explicit field caps and an eight-day maximum expiry horizon.
- Achievement and daily-grand-chest claim functions are exposed through the game API, but their implementations are not present.

Still unresolved:
- Exact anomaly predicate, full aggregate exclusions, implementation of the cleanup action and whether it deletes database rows or only cleans public views.
- The share-count/price/hostile-threshold helper bodies, server RPC SQL, database constraints/RLS, atomicity and race protection.
- Full clan-war scoring, battle actions, winner settlement, rewards and backend authority.
- Complete auction catalogue and all bidding/settlement mechanics, uniqueness guarantees and actual perk activation.
- Royal-luxury purchase/upgrade prices and effect curves, plus buff stacking/consumption call sites.
- Achievement and daily grand-chest eligibility, rewards, claim handlers and authoritative duplicate protection.

Evidence discipline: extraction headings such as “cap”, “dividend cap”, “clan wars mechanics” and “auction buffs” do not prove the corresponding implementation is present. This addendum records only the code actually included in the supplied blocks. Continue analysis only; do not begin automation design or implementation until the user explicitly says «خلصت».


## V10 UI GPS Map — Part 1: navigation, vault tray, market/company routing and exposed handlers

### 35. Bottom navigation and feature-gated destinations

The supplied bottom-navigation JSX shows these conditional destinations and state transitions:
- The main click tab is rendered unconditionally in the visible fragment. Selecting it calls the tab setter with `click`; the menu-open sound is played only when switching from a different tab.
- The upgrades tab is rendered when `B.projects` is enabled. Selecting it sets the main tab to `upgrades` and the upgrades subview to `projects`. A pulsing amber dot is shown when `ga("projects")` is true and the upgrades tab is not currently selected.
- The markets tab is rendered when `B.market` is enabled. Selecting it sets the main tab to `market` and the market subview to `market`. Its label color can turn red when `ia` is true; a pulsing indicator is shown for `ia`, `ga("market")`, or `ga("bankLoans")`.
- The companies tab is rendered when `gr` is true. Selecting it sets the main tab to `companies`; when `B.companies` is false and `hr` is true, it first selects the `players` subview. It also calls `bn("companies")`. Its indicator can reflect `ga("companies")` or `ga("playerCompanies")`.
- The wealth/community destination is rendered when `B.wealth` is enabled. It selects main tab `community` and calls `bn("wealth")`.

These are navigation and feature-gating facts from JSX. The definitions of `B`, `gr`, `hr`, `ga`, `ia`, and `bn` are not included in this block; actual unlock criteria and notification semantics cannot be inferred from the labels alone. The fragment is truncated after the community button begins, so it is not a complete bottom-navigation inventory.

### 36. Markets sub-tabs: FX and bank/loans

The market panel displays a two-button sub-navigation when `B.bankLoans` is enabled:
- `fx` is labeled “الذهب والعملات” (gold and currencies).
- `bank` is labeled “البنك والقروض”.

Selecting either updates the market subview and calls `bn` with the corresponding feature key. The FX panel receives assets, balance, net worth, required gold grams, fee-discount factor, insider-radar level, selected asset, and callbacks for asset selection, buying/selling percentages and FX-to-gold conversion.

The bank panel receives balance, net worth, gems, current time, active loan, bank-freeze state/timestamp and active tax/black-swan notices. It is wired to handlers for taking and repaying a bank loan, rescuing a loan, opening the gems store, paying a tax notice and evading a tax notice.

If bank loans are not enabled, the FX panel is rendered directly without the two-button selector. This establishes component routing and its input/callback contract only; market pricing, trade execution, loan terms, tax-notice formulas and enforcement require the corresponding component/handler bodies.

### 37. Companies sub-tabs: player companies and global exchange

The companies panel shows a two-button selector only when `hr` is true:
- `players`: “شركات اللاعبين” (player companies), with an optional notification dot.
- `global`: “البورصة العالمية” (global stock exchange).

The player-company view is rendered only when `s === "players"` and `hr` is true. It requires a signed-in user; otherwise the supplied fragment does not show the alternate content. The lazy-loaded component receives user ID, balance, gems, current time, company lists, personal companies, holdings, company enhancements, `maxOwnedCompanies`, Tycoon VIP state, dividend/sec, portfolio value, risky cooldowns and loading/busy/feedback state. It is wired to refresh, found-company, hire, division-upgrade and risky-expansion callbacks; the fragment ends before the complete callback list.

The global exchange button changes the subview to `global` and calls `bn("companies")`. The actual global-exchange component body is outside the supplied window.

This confirms that the parent UI distinguishes player-founded companies from the global stock exchange and passes a calculated company limit/dividend value into the player-company component. It does not reveal the numeric company cap or dividend formula; these remain unresolved as recorded in earlier V9 sections.

### 38. Vault tray visibility and action wiring

The main-screen fragment derives vault-boost remaining time from `vaultBoostUntilMs - now`, rounded up to seconds, but only while `isVaultBoostActive` is true.

The vault tray component `$r` is rendered when at least one of these is true:
- marquee feature `B.marquee` is enabled;
- `pendingVaults.length > 0`;
- `vaultSlots.length > 0`.

It receives the micro-goal object, remaining Power Fantasy time, vault-boost remaining time and multiplier, pending vaults, vault slots, gem balance, and four callbacks:
- `onOpenNextPendingVault: Yi`
- `onStartVaultSlot: startVaultSlotCountdown`
- `onSkipVaultSlotWithGems: Zi`
- `onClaimReadyVaultSlot: Xi`

This establishes the tray's visibility condition and the actions exposed to its child component. It does not show how pending vaults are earned/spawned, the slot countdown duration, gem skip price, ready-state criteria, claim reward or whether callback handlers call a server RPC. The separate 3B extraction repeats the same parent JSX expression and contributes no additional implementation evidence.

### 39. Top-header shortcuts visible in the same main-screen fragment

The header includes conditional shortcuts:
- A profile/property-market button when `ya` is true, opening `overview`; it displays the profile image or initials and an unread-count badge.
- A gem-balance/store button when `va` is true, opening the gems store.
- A VIP-store button when `_a` is true, opening the VIP store.

These are conditional UI entry points. The excerpt does not include the definitions of the visibility flags, store contents, purchase handlers or profile/property-market implementation.

### 40. V10 Part 1 coverage boundary

Despite the extraction title mentioning Flash Shop, upgrades and tax policy, the supplied source windows do not include:
- the Flash Shop component/catalogue or purchase handler;
- the projects/upgrades component implementation or upgrade prices/effects;
- the financial-policy selector, policy definitions, policy mutation handler or cooldown enforcement;
- the actual vault tray component implementation and the four callback bodies;
- the full bottom-navigation list or the complete player-company component props/callback list.

The markets fragment does expose tax-notice pay/evade callbacks inside the bank component, but it does not expose the tax-policy system. Do not treat the presence of these props or extraction headings as proof of the missing mechanics.

### 41. Confirmed vs unresolved — V10 UI GPS Map Part 1

Confirmed from the supplied excerpts:
- Feature-gated bottom navigation routes to click, projects/upgrades, market, player companies/global exchange and community/wealth.
- Market routing separates FX from bank/loans when the bank-loan feature is enabled; otherwise FX is shown directly.
- Player-company routing passes max-owned-company and dividend/sec values into its child component, but not their formulas.
- The vault tray appears for marquee access or when pending vaults/slots exist and receives open/start/skip/claim callbacks plus gem and boost state.
- The main header has conditional profile/property-market, gems and VIP shortcuts.
- The bank panel is wired to loan, loan-rescue and tax-notice actions.

Unresolved:
- Feature unlock conditions and notification-dot logic for the navigation.
- Flash Shop catalogue, pricing, purchase flow and buff activation.
- Project upgrade catalogue, prices and effects.
- Tax policy definitions, selection and cooldown enforcement.
- Vault generation, slot duration, gem skip cost, reward resolution and backend authority.
- The full companies/wealth/community subviews and their actual data/action logic.

Continue source analysis only. Do not begin automation design or implementation until the user explicitly says «خلصت».


## V10 UI GPS Map — Part 1 continuation (new excerpts)

### 42. Daily flash offers and clan-solidarity vault: API exposure only
The supplied buyDailyFlashOffer window is a fragment of the returned game API object. It confirms that the hook exposes:
- buyDailyFlashOffer as a callable action;
- claimClanDailySolidarityVault as a callable action;
- neighboring vault actions (resolveVaultReward, startVaultSlotCountdown, claimReadyVaultSlot, skipVaultSlotWithGems) and external-boost synchronization methods.

This fragment does not include the function bodies, arguments, return contracts, offer catalogue, gem prices, purchase guards, daily limits, clan eligibility checks, reward values or server/RPC paths. The Wikipedia thumbnail helper that follows is a separate profile-image utility with in-memory promise/result caches and English-then-Arabic Wikipedia summary lookup; it is not evidence about the daily Flash Shop or clan-vault economy.

### 43. FX market controls and maintenance-status polling
The FX UI excerpt visibly includes:
- A sell-to-EGP button whose displayed amount is price × (1 - feeFactor) using the local variables in the component; the exact fee-factor source and trade handler are outside this window.
- A “convert to gold” button whose title describes converting all held USD, EUR and SAR directly into 24-karat gold. The button is visually enabled when the local variable g is at least 10. The excerpt does not define g, so its unit/meaning and whether this condition represents a minimum aggregate amount must remain unresolved.

The same supplied window includes an incidental maintenance-status component:
- Reads the maintenance_status row from globals.
- Uses local-storage cache key egp_empire_maintenance_cache_v1.
- Sets Pp = 900000 ms (15 minutes) as the non-forced refresh freshness interval and Fp = 15000 ms (15 seconds) for an admin forced-refresh throttle.
- Normalizes enabled/start/end/reason/update metadata; invalid or expired intervals resolve to disabled state.
- Polling is delayed on visibility/maintenance guards and network availability; a visibility-change listener can trigger refresh. The shown component marks active maintenance for non-admin clients.

This is client-side status display/cache behavior. It does not establish server maintenance enforcement or whether every financial RPC is blocked during maintenance.

### 44. Global-stock UI: visible 25% single-stock concentration ceiling
The global-stock card displays a “single-stock concentration limit” indicator as currentPercent / 25%, with a warning state when the local le flag is true. The displayed percentage is derived from the card's local holding-value calculation; the excerpt shows ownedShares × price as the selected holding value and a denominator based on the maximum of balance/portfolio-related local values. The exact definitions of all denominator inputs are not present, so the precise concentration denominator should not be generalized beyond the UI's stated single-stock concentration label.

When the concentration warning is active, both buy buttons are disabled:
- Buy 10% of the local available amount.
- Buy 25% of the local available amount.

The UI also disables these buttons when the local available amount is below 10. Sell-half and sell-all controls remain exposed when shares are owned; the sell-all label displays an estimated proceeds value after the visible fee factor. The selected stock card shows dividend per share per second and, when shares are owned, an estimated per-second income equal to ownedShares × dividendPerSharePerSec.

The list visibility logic allows a stock to appear when unlocked by the earned threshold or already owned; it also progressively previews a subsequent stock when a prior unlock threshold reaches the visible 45% preview condition. This is UI filtering only. The excerpt does not show the trade handlers, server enforcement of the 25% concentration ceiling, settlement cadence or whether displayed dividends are credited in real time.

### 45. Upgrades/projects panel: categories, visibility and affordability calculation
The upgrades component defines three sections:
- click: click-strength upgrades;
- project: passive-income projects;
- special: special strategic skills.

For each item, the visible UI computes the next cost through $f(baseCost, costMultiplier, currentLevel). It counts an item as affordable when the player's local balance is at least that computed cost, subject to the visible max-level/invalid-cost check.

Visibility is not simply “all items after unlock”: the fragment shows several progressive preview rules based on earned thresholds, the preceding item threshold and current owned level. Existing levels and prestige-like state can also affect visibility. The UI filters by the selected category and can calculate visible/affordable counts per category and overall.

When the panel is configured with both projects and companies, a second tab is offered for companies. If the local s permission/state is false, selecting it triggers a lock feedback instead of switching; otherwise it changes the selected subview. The source window does not include the upgrade purchase handler, exact $f formula, the underlying catalogue in this component, effect application, or server-side purchase validation.

### 46. Stages/tax modal: financial-policy selector integration
The separately supplied StagesAndTaxModal-CxPXVCK0.js excerpt confirms:
- The modal receives taxProfile, policyCooldownUntilMs, current time and an onSelectPolicy callback.
- It calculates and displays remaining cooldown as max(0, ceil((cooldownUntilMs - now)/1000)).
- It formats idle-cash tax per minute from idleCashTaxPerSec × 60, and displays operating cost per second.
- The policy-selection wrapper calls onSelectPolicy(policyId) and renders the returned {ok, message} as local feedback.
- The UI has separate “stages” and “tax” tabs and shows the current stage count/current bracket name.

This establishes the modal-to-parent callback contract and displayed cooldown, not the policy catalogue, policy multipliers, actual cooldown duration, mutation/persistence sequence or server authority. The Dt/Et imports are references to definitions in the main bundle; their import names alone do not supply those definitions here.

### 47. Confirmed vs unresolved — V10 continuation
Confirmed from the new excerpts:
- Daily Flash offer purchase and clan-solidarity vault claim are exposed through the game API, but their bodies are absent.
- FX UI offers sell-to-EGP and a bulk USD/EUR/SAR-to-24K-gold conversion control; the latter is visually gated by an unresolved local value g >= 10.
- The client maintenance component reads globals.maintenance_status, caches normalized status locally, and uses visible 15-minute freshness / 15-second admin forced-refresh intervals.
- Global-stock UI communicates a 25% single-stock concentration ceiling, disables buy controls in the warning state, and displays per-share/per-holding dividend estimates.
- Upgrades are grouped into click, passive project and special-skill categories, with next-cost/affordability and progressive unlock-preview calculations.
- The stages/tax modal displays cooldown and tax/cost metrics and forwards policy selection to a callback that returns an {ok, message} result.

Still unresolved:
- buyDailyFlashOffer and claimClanDailySolidarityVault implementations, offers, prices, eligibility and reward settlement.
- FX trade/conversion handler bodies, the meaning/unit of g, and authoritative fee/conversion calculations.
- Server-side maintenance enforcement and exact behavior of all RPCs while maintenance is active.
- Exact stock concentration denominator, buy/sell handlers, 25% enforcement authority and dividend crediting/settlement.
- $f next-upgrade cost formula, purchase handler, catalogue-to-effect wiring and server validation.
- Financial-policy definitions, policy multipliers, mutation handler, cooldown length and persistence/authority.

Continue source analysis only. Do not begin automation design or implementation until the user explicitly says «خلصت».


## V10 UI GPS Map — Part 2: player companies, daily rewards, clans, profile/luxury and auctions

### 48. Player-company panel: tabs, operating controls and founder-share display

The PlayerCompaniesPanel excerpt confirms company discovery/filtering: all companies, friends' companies and the user's companies; text search by company name, ticker or founder; sector filter; and sorting by market capitalization, dividend yield, share price and operating health.

Company creation fields include name, English ticker and sector. A label states that the founder owns 60% and the shares offered are available to other investors; this is the UI's displayed ownership model, not proof of database-enforced allocation.

Company detail tabs cover operations, management/contracts and headquarters/equity. The management tab label changes to a tender-related label when local flag K is true. Operations controls hire one or five employees and expose enhancement buttons. The visible enhancement level is treated as MAX at 50; costs are calculated by external helper ve(sectorId, currentLevel, macroState). Buttons use local busy, max-level and balance checks.

A founder-control recovery button displays cost et and is disabled by local busy/balance checks. Its handler body is not included. The fragment does not provide the complete enhancement catalogue, employee costs, founding fee, tender/contract settlement, ownership enforcement or server authorization. Callback props such as onHire, onUpgrade, onStartContract, onClaimContract, onBuybackHostile, onBuyShares and onSellShares are integration points, not implementations.

### 49. Company share-exchange UI and company discovery

The component receives maxOwnedCompanies, dividendPerSec, portfolioValue, company holdings/profiles, and callbacks including onBuyShares/onSellShares. It locally computes the owned-company count and whether another company slot is available (owned count < maxOwnedCompanies). It computes a sector macro-cycle index as floor(totalEarned / 900,000), then obtains sector macro state through an imported helper.

Search results are filtered by ownership/friends/sector and sorted with bankrupt companies last, then featured status and the selected metric. This is UI-level list behavior. The excerpt does not expose the numeric maxOwnedCompanies value, its derivation, share purchase/sale math, quote rules, dividend cap or server-side checks. Earlier V9 share-trade handler evidence remains separate and should not be conflated with this component's props.

### 50. Daily rewards and wheel: claim callbacks and animation behavior

The daily modal receives dailyReward, daily-claim and wheel-availability flags, streak-rescue state, gem balance, and callbacks for daily claim, streak rescue and wheel reward claim.

The initial tab is selected from current availability flags. When the modal opens, the effect resets result state and chooses the streak tab when a daily claim is available, otherwise the wheel tab when a free spin is available. The daily claim action calls parent callback D(); on an {ok} result it displays the returned summary and a day/streak celebration. The visible day calculation advances the streak day, wrapping after day 7.

The wheel spin is guarded locally by spinning state and canSpinWheelToday. A local selector y() chooses an entry from imported array u; after the animation, the selected entry ID is passed to onClaimWheelPrize (k(t.id)) and the returned summary is displayed.

The near-miss presentation changes the pointer's final animation offset when the already-selected entry is adjacent to the jackpot entry. In this excerpt, the near-miss adjustment affects the visual landing angle after selection; it does not demonstrate changing the selected reward. The wheel prize array, weights, selector implementation, reward handler, streak reward table and persistence are not supplied here. Earlier V9 wheel excerpts remain partial; do not infer a complete probability distribution.

### 51. Clan panel: solidarity vault, weekly war and reward labels

The clan component receives activeClanWar, clan state, role, treasury, claimed chest tiers, daily-claim key and callback onClaimClanDailyVault. It also receives callbacks for donations, member management, clan challenges, support, chest-tier claims, chat and other clan actions.

Visible labels advertise a weekly clan war with a 48-hour duration; a clan solidarity/cooperation activity and daily solidarity vault claim; a weekly clan profit chest; and a war-related reward statement of +10% clan treasury and a −10% tax shield for all members for seven days. Donation tiers shown are no minimum, 1M, 10M, 100M and 1B EGP; separate labels show 50K, 10% cash and 25% cash.

These are UI labels and callback contracts. The excerpt does not show war scoring, battle resolution, eligibility, donation-to-score conversion, chest contents, daily solidarity reward, reward distribution, tax-shield implementation or server-side authorization. The clan side drawer adds chat/member/mission tabs and pinned-message/role-management UI, but no additional war-resolution logic.

### 52. Player profile, luxury market and interaction controls

The profile modal exposes self-profile and target-profile modes, profile identity/name editing, wealth-card display, luxury-market categories (real estate, cars, lifestyle and empire), and target-player actions.

The self-profile receives luxury assets, portfolio value, defense percentage, click-bonus factor, shield expiry, gems, royal-luxury IDs/levels, name-frame/supporter data and callbacks for buying/selling ordinary luxury and buying/upgrading royal luxury.

The target-profile UI exposes friend-request/invite actions, economic espionage/scouting, risky steal and cash-gift callbacks. It displays scouting state and estimated steal chance/bounds through supplied props/helpers. The luxury-market UI advertises live prices and a 3% sale commission, and presents exclusive royal-luxury items purchased with gems and profile/wealth-card visual effects.

The supplied window does not include the full catalogue, buy/sell handler bodies, price update engine, exact 3% fee application, royal-luxury prices/effects, espionage fee formula, steal settlement or cash-gift transfer logic. Existing V8/V9 handler findings remain separate evidence where applicable; this UI alone does not add backend guarantees.

### 53. Auction house: tier selection and bid amount multipliers

The auction component receives the current eligible tier, per-tier rooms/auctions, minimum next bid, active auction buff and an onPlaceBid callback. On open it resets the selected tier to the supplied eligible tier and the bid mode to min.

The visible bid modes are minimum, middle and bold. The bid amount used by the local affordability check is minNextBid for minimum, ceil(minNextBid × 1.25) for middle, and ceil(minNextBid × 1.6) for bold. The local button eligibility check compares player balance against that computed amount. The UI detects whether the current user is already the highest bidder and whether an auction buff has a future expiry.

The supplied excerpt ends before the complete bid button handler and does not show arguments passed to onPlaceBid, server validation, outbid refunds, bid locking, auction close/settlement, winner selection or buff consumption. The multipliers are confirmed as client-side amount calculations only. Earlier V9 auction catalogue observations remain separate and do not fill in the missing lifecycle.

### 54. Confirmed vs unresolved — V10 UI GPS Map Part 2

Confirmed from the supplied excerpts:

- Player-company UI exposes company discovery/sorting, founder creation with a displayed 60% founder share, operations/management/equity tabs, employee hiring controls and enhancement levels capped visually at 50.

- The company list component receives a max-owned-company value and dividend/sec value, and uses a local 900,000-EGP earned-based sector-cycle index; the cap/dividend derivations remain unavailable.

- Daily rewards use parent callbacks for daily claim and wheel reward; the wheel locally selects an entry before animating and then submits its ID. Near-miss is an animation treatment applied to the already-selected result in the shown code.

- Clan UI advertises a 48-hour weekly war, solidarity vault, weekly profit chest and +10% treasury / −10% tax-shield reward for seven days; war scoring and reward mechanics are not present.

- Profile UI wires ordinary/royal luxury purchases, sales, scouting, stealing, gifts and social interactions through callbacks, and advertises a 3% luxury sale commission.

- Auction UI computes minimum/mid/bold bid amounts at 1.0×/1.25×/1.6× and performs a local balance check before the unseen bid callback.

Still unresolved:

- Company creation/ownership enforcement, exact employee/enhancement costs, contract/tender flows, max-owned-company calculation and dividend formula/cap.

- Complete daily reward and wheel catalogues, weights, selector logic, reward settlement and persistent streak rules.

- Clan-war scoring/resolution, donation scoring, eligibility, daily solidarity and weekly chest reward handlers, and tax-shield implementation.

- Full luxury catalogue/prices/effects, 3% fee settlement, royal-luxury handlers and target-interaction transaction paths.

- Auction bid callback arguments, server-side balance/eligibility checks, outbid refund, auction settlement and buff-consumption behavior.

Continue source analysis only. Do not begin automation design or implementation until the user explicitly says «خلصت».


## V11 — Dragon Final 4 Tables (received source excerpt)

### 55. Company sectors table (Qt) and deterministic sector-cycle function

The supplied V11 excerpt exposes five company sectors with their founding economics:

| Sector ID | Sector | Founding cost (EGP) | Initial share price | Total shares | Revenue per employee (base) | Payroll per employee/min | Risk label |
|---|---|---:|---:|---:|---:|---:|---|
| food_retail | Restaurant and food chains | 400,000 | 150 | 10,000 | 420 | 10,800 | Balanced start / stable margin |
| tech_ai | AI and software | 900,000 | 320 | 10,000 | 880 | 24,500 | Strong return / high payroll |
| real_estate | Real-estate development and resorts | 2,200,000 | 680 | 10,000 | 1,550 | 40,000 | Stable / strong dividends |
| fintech | Financial technology and banks | 4,800,000 | 1,350 | 10,000 | 3,100 | 82,000 | Elite / exceptional return |
| green_energy | Solar energy and industry | 10,000,000 | 2,600 | 10,000 | 6,200 | 165,000 | Giant / large investors |

The table describes base inputs only. It does not establish actual net revenue, payroll discounts, company valuation, or realized dividends; those depend on other mechanics and handlers.

The same excerpt defines the sector phase catalogue:
- boom / “طفرة طلب”: revenue multiplier 1.28 (+28%).
- growth / “نمو مستقر”: 1.10 (+10%).
- tight / “منافسة حادة”: 0.88 (−12%).
- recession / “ركود قطاعي”: 0.76 (−24%).

The cycle duration constant is `$t = 9e5` milliseconds = 900,000 ms = 15 minutes. Function `tn(sectorId, t=Date.now())` computes:
- `n = floor(t / 900000)`
- sector index `i = max(1, Qt.findIndex(...))`
- phase index `a = (n*3 + i*5 + ((n ^ (i*7)) & 3)) % 4`
- selects the corresponding phase from the four-entry catalogue.
It returns sectorId, phase, label, revenueMult, pctLabel, tone and seconds until the next 15-minute boundary.

**Correction to the earlier V10 interpretation:** the related UI's `floor(r/9e5)` index is a time-bucket index when `r` is the supplied current timestamp; the V11 function explicitly defaults its time argument to `Date.now()`. It is not evidence of a 900,000-EGP earnings threshold. Phase changes are deterministic from time bucket and sector index, not random in this function. The exact point at which company revenue consumes this multiplier is not shown in this excerpt.

### 56. Executives, contracts, headquarters, branches and temporary decisions

**Executive catalogue (`nn`):**

| Role | Hire cost multiplier | Payroll discount | Revenue bonus | Valuation bonus | Contract risk reduction | Contract payout bonus | Contract speed bonus |
|---|---:|---:|---:|---:|---:|---:|---:|
| CFO | 1.9 | 22% | 0% | 8% | 4% | 15% | 0% |
| CTO | 2.3 | 0% | 20% | 10% | 10% | 5% | 0% |
| CMO | 2.1 | 0% | 8% | 16% | 0% | 10% | 20% |

The source summaries describe CFO as lowering operating payroll and improving tender returns; CTO as increasing productivity and lowering contract failure risk; CMO as improving fair share valuation and tender execution speed. The table gives percentage inputs, but the exact order of stacking/rounding and the base cost to which each hire multiplier applies are not included.

**Tender/contract catalogue (`rn`):**

| Contract ID | Minimum employees | Minimum product level | Minimum health | Capital-share multiplier | Duration | Payout multiplier | Treasury share | Share-price bump | Base risk |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| local_supply | 3 | 1 | 55 | 65 | 120 sec | 1.22 | 25% | 3% | 16% |
| regional_project | 12 | 3 | 65 | 140 | 240 sec | 1.38 | 38% | 5% | 26% |
| sovereign_mega_tender | 28 | 5 | 75 | 260 | 360 sec | 1.58 | 50% | 8% | 36% |

The excerpt does not include the formula that converts capitalShareMult into a required amount, the contract success roll, failure consequences, or payout settlement. Executive bonuses may affect some of these fields, but the actual combination is not proven here.

**Headquarters catalogue (`an`):**

| Level | Name | Cost multiplier | Revenue bonus | Share valuation bonus |
|---|---|---:|---:|---:|
| 1 | Shared office | 0 | 0% | 0% |
| 2 | Modern administrative HQ | 2 | 18% | 10% |
| 3 | Smart glass tower | 6.2 | 42% | 24% |
| 4 | Integrated business complex | 18 | 78% | 44% |
| 5 | Imperial skyscraper | 52 | 125% | 72% |

**Regional branches catalogue (`on`):**

| Branch ID | City | Cost multiplier | Revenue bonus | Share-price bump |
|---|---|---:|---:|---:|
| new_cairo | New Cairo | 1.4 | 11% | 5% |
| alexandria | Alexandria | 2.8 | 14% | 6% |
| new_alamein | New Alamein | 5.8 | 18% | 8% |
| new_capital | New Administrative Capital | 12 | 24% | 10% |
| dubai | Dubai regional | 28 | 32% | 14% |
| riyadh | Riyadh financial | 60 | 42% | 18% |

A temporary decision catalogue begins in the excerpt with `rd_sprint` (“product R&D”), described as +24% company income for 3 minutes, +5% company health and +4% share price; costShareMult 120, duration 180 sec, cooldown 240 sec. The following fields and remaining decision entries are cut off, so this is a partial record only.

### 57. Regular luxury assets table — incomplete excerpt

The supplied section labelled “REGULAR LUXURY ASSETS TABLE” begins in the middle of a preceding project catalogue, then continues into the global-stocks catalogue. It does **not** expose a complete regular-luxury array or a reliable start/end boundary for that table.

Therefore no complete luxury item names, prices, categories, income/effects, or unlock requirements are added from this fragment. The visible `real_estate` token is not sufficient to identify a luxury asset row; nearby text clearly includes project and global-stock records. This table remains outstanding and must be resent with its actual declaration and full array.

### 58. Stage progression — visible stages 16–35, requirements and precision cautions

The excerpt contains the tail of the stage array, stages 16 through 35. It does not include rows 1–15, despite the heading calling this the “full 35 stages table”. The visible thresholds and extra requirements are:

| Stage | Threshold (EGP) | Label | Extra requirements visible |
|---:|---:|---|---|
| 16 | 4.5e11 (450 billion) | Nile Imperial Bank | None shown |
| 17 | 2e12 (2 trillion) | Global Financial Capital | None shown |
| 18 | 18e12 (18 trillion) | Trillionaire Emperor | None shown |
| 19 | 75e12 (75 trillion) | Lord of International Reserves | None shown |
| 20 | 0xe35fa931a000 = 2.5e14 (250 trillion) | Eternal Legend | 5 profitable trades; 2 luxury assets |
| 21 | 0x8e1bc9bf04000 = 2.5e15 (2.5 quadrillion) | Quadrillion Gate | 8 profitable trades; 3 luxury assets |
| 22 | 0x8e1bc9bf040000 = 4e16 (40 quadrillion) | Quadrillions Emperor | 10 profitable trades; 4 luxury assets |
| 23 | 0xb1a2bc2ec500000 = 8e17 (800 quadrillion) | Quintillion Lord | 12 profitable trades; 5 luxury assets |
| 24 | 0x1158e460913d00000 = 2e19 (20 quintillion) | Cosmic Vault Guardian | 15 profitable trades; 6 luxury assets |
| 25 | 1e21 (1 sextillion) | Sextillion Sovereign | 18 profitable trades; 6 luxury assets; minimum clan donation 1,000,000 |
| 26 | 5e23 | Septillion Ruler | 22 profitable trades; 7 luxury assets |
| 27 | 5e26 | Octillion Emperor | 25 profitable trades; 8 luxury assets |
| 28 | 1e30 | Nonillion Sultan | 30 profitable trades; 9 luxury assets |
| 29 | 1e34 | Decillion Caesar | 35 profitable trades; 10 luxury assets |
| 30 | 1e40 | Dodecillion Lord | 40 profitable trades; 10 luxury assets |
| 31 | 1e48 | Quindecillion King | 45 profitable trades; 11 luxury assets |
| 32 | 1e56 | Vigintillion Vanguard | 50 profitable trades; 12 luxury assets |
| 33 | 1e63 | Vigintillion Ceiling Breaker | 55 profitable trades; 12 luxury assets |
| 34 | 1e75 | Beyond-Vigintillion Emperor | 65 profitable trades; 14 luxury assets |
| 35 | 1e93 | Eternal Trigintillion Lord | 75 profitable trades; 15 luxury assets |

The stage rows also contain themeIndex, labels, emoji, theme names, palettes and perkSummary text. These are retained in the original user-provided excerpt; the table above focuses on progression gates.

The visible helper `kt(stage, stats)` checks `minProfitableTrades` against `profitableTradesCount` and `minLuxuryOwned` against `luxuryOwnedCount`, returning unmet-label strings. The excerpt ends partway through a further `minCompaniesOwned` condition, so additional requirement types and the remainder of the helper are unknown. Do not treat the two visible counters as the complete requirement schema.

**Numeric precision warning:** several stage thresholds are above JavaScript's safe-integer range (2^53−1). They are written as Number literals, including hexadecimal literals. Their runtime Number representation may be rounded; exact comparisons at these magnitudes require inspection of the actual comparison/storage path. This is a code-level precision risk, not proof that players can exploit or bypass progression.

**Stage-count reconciliation:** V9/V10 UI showed `d.length = 20` in an earlier bundle excerpt. V11 visibly contains stage entries 16–35, proving a later/different source snapshot has at least 35 stage rows. No build hash or deployment identity was supplied, so record this as a version/source discrepancy rather than asserting when the change went live.

### 59. V11 evidence boundary and remaining requests

Confirmed in this V11 excerpt:
- Five company sectors and their founding/base economic parameters.
- Four deterministic sector phases and the 15-minute time-bucket formula.
- Three executive roles with their listed modifiers.
- Three tender templates and their requirements/risk/payout parameters.
- Five HQ levels, six branch locations, and the first visible temporary-decision record.
- Stage rows 16–35 and the visible profitable-trade/luxury/clan-donation gates.

Still missing or incomplete:
- Full regular luxury array and royal-luxury array/upgrade values.
- Stages 1–15 and the full stage eligibility helper, including the cut-off `minCompaniesOwned` and any further conditions.
- Remaining temporary company decisions.
- Actual handlers applying sector, executive, HQ, branch and tender modifiers to company revenue, costs, health, valuation and settlement.
- Contract success/failure and treasury/share-price settlement implementation.

Continue analysis only. Do not design or implement automation until the user explicitly says «خلصت».


## V12 — Card ranks, cashback tiers and Power Fantasy X-Ray

### 60. Net-worth card-rank catalogue (Yt) and rank-progress helper (Xt)

The supplied V12 excerpt exposes 17 net-worth ranks. The thresholds below are literal JavaScript values converted to ordinary decimal notation:

| Rank ID | Display title | Minimum net worth (EGP) |
|---|---|---:|
| r1 | مستثمر مبتدئ | 0 |
| r2 | تاجر سوق طموح | 50,000 |
| r3 | رجل أعمال صاعد | 500,000 |
| r4 | مليونير عصامي | 5,000,000 |
| r5 | حوت البورصة المصرية | 50,000,000 |
| r6 | قطب الشركات الكبرى | 500,000,000 |
| r7 | ملياردير استراتيجي | 5,000,000,000 |
| r8 | إمبراطور الجنيه | 50,000,000,000 |
| r9 | زعيم الأسواق العالمية | 500,000,000,000 |
| r10 | سلطان التريليونات | 2,500,000,000,000 |
| r11 | أسطورة الثروة الخالدة | 15,000,000,000,000 |
| r12 | إمبراطور الكوادريليون | 1,000,000,000,000,000 |
| r13 | ملك الكوينتيليونات | 1,000,000,000,000,000,000 |
| r14 | سيد الأوكتيليون | 1e27 |
| r15 | قيصر الديسيليون | 1e33 |
| r16 | كاسر حاجز الفيجينتيليون | 1e63 |
| r17 | سيد التريجينتيليون الخالد | 1e93 |

Each row also carries a badge emoji and a Tailwind color-class string. Those are presentation metadata, not rank requirements.

The visible `Xt(netWorth)` helper scans the array from highest rank downward and chooses the last rank whose minimum is not above the supplied net worth. It returns:
- `current`: selected rank;
- `next`: next rank, or null at the top;
- `progressPct`: clamped linear progress between current and next thresholds, or 100 at the top.

This is a net-worth rank ladder, separate from the `Ot` stage progression and separate from the `Mt` bank-card tier catalogue. The same short helper name `Xt` should always be interpreted within its enclosing scope; do not conflate it with similarly named state/functions elsewhere in the bundle.

### 61. Bank-card tier catalogue (Mt): visible levels and cashback rates

The supplied `Mt` array visibly begins at level 0 and continues through a partial level 8 row:

| Level | Arabic name | English label | Net-worth threshold (EGP) | Cashback rate | Required gold |
|---:|---|---|---:|---:|---:|
| 0 | كلاسيك ميزة | Classic Meeza | 0 | 0% | 1 g |
| 1 | البرونزية | Bronze Plus | 85,000 | 1% | 3 g |
| 2 | الذهبية | Gold | 750,000 | 2.5% | 10 g |
| 3 | البلاتينية | Platinum | 18,000,000 | 4.5% | 30 g |
| 4 | تيتانيوم | Titanium | 450,000,000 | 7% | 120 g |
| 5 | وورلد إيليت | World Elite | 10,000,000,000 | 10% | 400 g |
| 6 | رويال ماسية | Royal Diamond | 110,000,000,000 | 13% | 1,200 g |
| 7 | السيادية الزمردية | Sovereign Emerald | 750,000,000,000 | 16% | 3,200 g |
| 8 | النيل الإمبراطورية | Nile Imperial | 3,200,000,000,000 | Not visible | Not visible |

The level 8 excerpt is cut off immediately after its threshold and cashback field begins. Its cashback value, gold requirement, styling fields and any later levels cannot be recovered from this window. Do not extrapolate a rate from the preceding tier increments.

Each complete visible tier also defines gradient, border, accent-text, sheen-opacity and dark-shell presentation properties. The catalogue establishes configured cashback rates and gold requirements; this excerpt does not show the gameplay purchase transaction, eligibility enforcement, cashback accrual base, exclusions, payout timing, cap or server-side credit path. Therefore the rates must not yet be described as a verified effective return on every transaction.

### 62. Stage progression helper recovered in V12 (kt, At and jt)

The V12 extraction includes more of the stage helper than the earlier V11 excerpt:

- `kt(stage, stats)` returns `{met:true, unmetLabels:[]}` when the stage has no `extraRequirements` or the stats argument is absent.
- The visible checks compare `profitableTradesCount` against `minProfitableTrades`, and `luxuryOwnedCount` against `minLuxuryOwned`. Missing counters default to zero in the displayed unmet labels.
- The supplied function is truncated immediately after the beginning of the `minCompaniesOwned` condition. The remainder of the requirements list and the complete return path are not present here.

The visible `At(wealth, stats)` resolver walks the `Ot` stage array in ascending order. It stops when wealth is below a stage threshold or when `kt(stage, stats).met` is false; the last stage passed becomes `current`, and the next array row becomes `next`. It returns a clamped progress percentage toward the next threshold and `nextUnmetRequirements` from the next stage's helper result. `jt(wealth, stats)` returns the current stage's `themeIndex`.

This confirms that stage progression is gated by both wealth and additional requirements, not by wealth alone. Because the helper body and source array are incomplete in the supplied window, the full list of requirement types and behavior at edge cases remain unresolved. This also gives a concrete implementation detail for the V11 rows 16–35 without filling in the missing stages 1–15.

### 63. Card-rank UI and Power Fantasy / vault-tray integration

The V12 UI excerpts show two distinct rank-display contexts:

- A bank-card header renders a next-stage/next-rank progress label and bar. When a separate stage object is available, the display uses its name/threshold; otherwise it falls back to the next net-worth rank from the rank helper. The card header also displays a theme name and a card-number-like static text string. This is UI composition only and does not establish card issuance, account identity or payment-network behavior.
- A separate “celebrities” profile/ranking panel renders the current and next entries from the net-worth rank helper, the current wealth display, a progress percentage/bar, and a copy-to-share action. It also shows list filters for all/next/passed entries. This is a presentation of rank state, not a second rank formula.

The Power Fantasy evidence is limited to state and UI integration:
- The game API exposes a `powerFantasy` state object and the vault tray receives `powerFantasyRemainingSec`.
- The parent passes remaining time only when `powerFantasy.active` is true; otherwise it passes zero.
- The vault-tray component displays the label “انطلاقة صاروخية ×1.5” while the remaining-time value is positive.
- The same tray receives vault-boost remaining time and multiplier separately. These are distinct UI inputs and should not be merged into one multiplier without the underlying calculation.
- The API object also exposes `vaultClicksTarget: 500`, plus vault reward/start/claim/skip callbacks. This establishes a visible target value and action surface, not the complete Power Fantasy activation condition or its reward.
- The card-crack SVG fragment varies its crack paths/markings based on a numeric level and a separate boolean. This is visual-state logic; it does not establish a gameplay damage or reward formula.

No Power Fantasy activation handler, duration formula, click accumulation logic, reward calculation, stacking order with vault boost, or persistence/server authority is included in this excerpt. Likewise, the cashback catalogue is not connected here to a visible transaction settlement handler.

### V12 confirmed findings and unresolved items

Confirmed:
- A 17-rank net-worth ladder from zero through 1e93 EGP, with a descending threshold lookup and linear progress display.
- A separate bank-card catalogue with complete visible levels 0–7 and a partial level 8; cashback rises from 0% to 16% across the complete visible tiers.
- Card tiers require both net-worth thresholds and stated gold quantities in the visible catalogue.
- Stage progression checks wealth and extra requirements; profitable-trade and luxury-owned checks are visible, and a company-ownership check begins in the truncated helper.
- The vault tray receives Power Fantasy remaining time, displays a ×1.5 label while active, and receives vault boost as a separate input.
- The game API exposes a 500-click vault target and the relevant vault action callbacks.

Unresolved:
- Cashback calculation base, eligible transaction types, caps, accrual/credit timing, tier acquisition/upgrade transaction and backend enforcement.
- The complete level 8 bank-card row and any levels after it.
- Complete stage requirements helper, including the full company condition and any later checks; stages 1–15 remain absent from the V11/V12 excerpts.
- Power Fantasy activation/expiry logic, exact click target relationship, duration, reward, stacking and persistence.
- Whether the ×1.5 Power Fantasy display affects clicks, passive income, vault rewards or another subsystem.
- Full vault reward resolution and authoritative server-side handling.

Continue source analysis only. Do not begin automation design or implementation until the user explicitly says «خلصت».
