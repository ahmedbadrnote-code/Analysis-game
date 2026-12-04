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
| `BTC` / BYTC | 43,500 | 1,900,000? | 12,500,000 | 0.06 | 2.8% | extreme | accumulation / 18 |

Correction to the table above: the BTC literal is `minPrice:19e5`, i.e. **1,900,000**, not 1,900,000?; the question mark is not part of the value. `maxPrice:125e5` is 12,500,000. Base price `435e4` is 43,500. This is consistent with earlier V1/V3 asset definitions.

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