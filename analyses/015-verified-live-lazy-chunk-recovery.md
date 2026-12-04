# Analysis 015 — Verified live lazy-chunk recovery and first-pass feature map

- Date: 2026-12-04
- Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`
- GitHub file blob SHA: `2d6d6b2381fcccd640c0d3031a699f19edfdb9a7`
- Extraction timestamp: `2026-12-04T08:19:03.563Z`
- Main URL: `https://egp-empire.pages.dev/assets/index-BklVzDTD.js`
- Expected dependencies: 22
- Extracted manifest entries: 23 (main bundle + 22 dependencies)
- Extraction text length: 1,854,834 characters

## 1. Validation result

The corrected extraction is valid.

- All 23 manifest entries report HTTP 200.
- All 23 entries report `valid: true`.
- All 23 content types are JavaScript (`text/javascript` for the main bundle and `application/javascript` for the dependency chunks).
- All 23 SHA-256 values are unique.
- The old failed-extraction fingerprint `d7277e0b037d23cefc8e9076762f9a3d1f29e517e6b8caba4c784e4a8f6cedf8` is absent.
- The 22 dependency URLs are sibling assets under `/assets/`; the duplicated `/assets/assets/` path is no longer present in the manifest.

This closes the failed-download issue from Analysis 014. The previous HTML fallback bodies must remain rejected and must not be used as source evidence.

## 2. Main-bundle comparison

The newly extracted main bundle is an exact text match for the stored `index-BklVzDTD.js` (1,395,736 source characters). The extraction manifest reports 1,485,881 bytes and SHA-256 `87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4`.

Therefore:
- The main game engine has not changed relative to the stored Analysis 012 baseline.
- This upload's new value is recovery of the 22 real lazy-loaded chunks, not a new main-bundle revision.
- The extraction's byte count and SHA-256 are recorded separately from the Git blob SHA; they are different fingerprint systems and must not be compared as if interchangeable.

## 3. Recovered dependency inventory

| Chunk | Bytes | First-pass role |
|---|---:|---|
| `AdminAnalyticsModal-CkNpUyVJ.js` | 59,802 | Admin analytics/moderation UI |
| `jsx-runtime-d5rYQebX.js` | 9,905 | Shared React/JSX runtime |
| `activity-DKE-QuVC.js` | 229 | Small shared activity icon/component |
| `award-C7K9Hdx3.js` | 269 | Small shared award icon/component |
| `ClanSideDrawer-bJbnqsGs.js` | 23,940 | Clan drawer UI |
| `ClanEmblem-BuhiUnY-.js` | 29,293 | Clan emblem/badge UI |
| `ClansPanel-CBySRFNG.js` | 49,082 | Clan panel UI |
| `circle-plus-DS-JiNzp.js` | 202 | Small shared icon/component |
| `DailyRewardsModal-DkXP8jdX.js` | 23,907 | Daily streak and wheel reward UI |
| `EmpireAuctionPanel-CES066ZY.js` | 18,899 | Auction/relic bidding UI |
| `FinancialSummaryModal-BKksFdaa.js` | 10,693 | Financial summary UI |
| `GlobalChatDrawer-CrU9ijyt.js` | 2,654 | Global chat UI |
| `PlayerCompaniesPanel-CHUmmaJG.js` | 52,139 | Company management and investment UI |
| `PlayerProfileModal-Cz-qjecW.js` | 43,064 | Player profile and social/luxury UI |
| `image-B5FD_qxz.js` | 264 | Small shared image icon/component |
| `PrivateChatModal-DYZyJ9cG.js` | 5,171 | Private chat UI |
| `ReferralInviteModal-Dz9RHdfd.js` | 9,052 | Referral/invite UI |
| `SupportAndShareModals-Cmw-WaJz.js` | 25,933 | Support and share/challenge UI |
| `phone-call-CBzGZADj.js` | 418 | Small shared phone icon/component |
| `StagesAndTaxModal-CxPXVCK0.js` | 17,457 | Stage progression and tax UI |
| `VaultOpeningModal-vkPR9OOL.js` | 13,013 | Vault-opening animation and reward presentation |
| `VipStoreModal-C1R8W5vV.js` | 66,064 | VIP/gem store, passes and related purchase UI |

The role labels above are confirmed by imports, exported component names and visible component props/labels where available. They are not claims that every server-side action or economic effect has been fully traced.

## 4. First-pass findings relevant to the user's growth objective

### 4.1 Player companies — highest priority for deeper analysis

The recovered `PlayerCompaniesPanel` component is wired to a broad company-management interface. Its visible callback surface includes:

- Founding companies, hiring and ordinary upgrades.
- Risky expansion, bailout and maintenance.
- Issuing additional shares and hostile-holder buyback/recovery.
- Headquarters upgrades and branch opening.
- Temporary company decisions.
- Dividend-policy changes and executive hiring.
- Starting and claiming contracts.
- Public-share buyback, buying/selling shares, selling a company and acquiring another company.
- Company promotion and healing.
- Searching the company marketplace.

The panel also receives company enhancements, holdings, sector data, macro state, portfolio value, dividend-per-second, VIP status and company limits. Its local display derives a sector-cycle bucket using `Math.floor(now / 900000)`, consistent with the 15-minute sector cycle already documented in earlier analyses.

Important limitation: this chunk is the UI component and callback contract. The actual economic handlers are primarily in the main bundle/hooks and must be traced there before any action can be considered safe or profitable. Do not treat the callback names as proof of their complete formulas.

### 4.2 Daily rewards — high priority

The daily-rewards component receives:
- The current daily reward and whether the daily claim is available.
- Whether the wheel can be spun today.
- Streak-rescue availability and the streak count at risk.
- Current gem balance.
- Separate callbacks for daily claim, streak rescue and wheel-prize claim.

A weighted prize-selection helper and a 16-entry wheel-related constant are visible in the chunk. The UI also presents reward types including cash, gems, gold, timed boosts and shields. The complete weights, authoritative award application, reset timing and server validation still need to be traced; the UI alone is not enough to calculate expected value.

### 4.3 VIP store and Whale Pass — high/medium priority

The VIP store exposes UI paths for:
- Whale Pass daily claim and gem purchase.
- Royal-luxury purchases/upgrades.
- Company promotion/healing.
- Orders, redeem codes and admin order/code handling.
- Referral navigation and other cosmetic/supporter features.

The component also receives the active-loan object and a loan-rescue callback. Those loan/rescue paths are outside the user's requested bot scope and must not become implementation targets. The presence of a callback in the store does not make it necessary for growth automation.

The store contains EGP/gem package presentation and a daily Whale Pass claim surface. Prices, eligibility, grant timing, server-side charge/refund and actual benefit formulas require separate tracing.

### 4.4 Auction relics — possible growth lever, not yet evaluated

The auction panel displays relic attributes including passive-income bonus, tax discount and market-fee discount, plus duration and minimum bid. This may be relevant to long-term growth, but the chunk is primarily the bidding UI. Auction schedule, relic catalogue, bid settlement, buff stacking/caps, duration and return-on-investment must be reconciled with the main bundle and backend evidence before ranking it as worthwhile.

### 4.5 Stages/tax and financial summary — useful decision-support surfaces

The stage/tax chunk exports `StagesAndTaxModal`; the financial chunk exports `FinancialSummaryModal`. These are useful for understanding progression gates, tax and displayed financial metrics. Their presence does not add new confirmed core formulas in this first pass; those calculations remain anchored to the main-bundle analyses until a specific new implementation is traced.

### 4.6 Vault opening — reward interface

The vault chunk confirms a separate interactive opening/reward presentation, with cash, boost multiplier/duration and rarity/near-miss display paths. The visible UI includes a near-miss legendary message that says the next vault has a stronger chance; this is presentation evidence only until the reward-selection helper and persistent state mutation are traced. Do not assume the animation's displayed near-miss logic changes the real server-side odds.

## 5. Scope filtering

The user explicitly does not want the future bot to:
- Take, repay or rescue loans.
- Execute or apply steal outcomes.
- Send/apply gifts.
- Process incoming financial interactions from other players.

Those features may be documented where they explain dependencies or exclusions, but they are not growth-bot objectives. Profile/social/chat/admin-only surfaces are also not priority targets unless a later finding shows a direct, necessary growth effect.

## 6. Next analysis order

1. Trace the company panel callbacks into their actual main-bundle/hooks implementations; prioritize safe recurring income, company upgrades, HQ/branches, executives, contracts and dividend policy.
2. Trace daily claim and wheel reward selection/application, including server sync and reset rules.
3. Trace Whale Pass daily reward and gem-based company benefits, separating real economic gains from cosmetics and excluded loan/social features.
4. Reconcile auction relic stats with buff application and calculate whether bidding can improve net growth after cost and duration.
5. Inspect stage/tax and financial-summary formulas for decision-support gaps.
6. Inspect vault reward selection and persistence only after the higher-value recurring-income systems.

## 7. Confirmed vs unresolved

**Confirmed:** valid recovery of all 22 chunks; 23 unique manifest hashes; exact main-bundle match to Analysis 012; component exports/import dependencies; company, daily-reward, VIP-store and auction UI callback surfaces described above.

**Not yet confirmed:** complete company handler formulas, actual server-side transaction authority, daily wheel probabilities and award settlement, Whale Pass net benefit, auction expected return, relic buff stacking, vault probability mutation, and whether any displayed reward is fully server-authoritative.

No game actions, RPCs, account mutations, purchases, bids, claims, or automation were executed. Continue analysis only; wait for the user's explicit **«خلصت»** before designing or implementing the bot.
