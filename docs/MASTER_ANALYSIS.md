

## V4 additions — wealth tiers, social interactions and company share formulas

Detailed report: [Analysis 004](../analyses/004-egp-empire-blueprint-v4.md).

- V4 reports 1,725.8 KB, +26.5 KB over V1–V3 (1,699.3 KB). No hash/build ID proves deployment identity.
- Regex scans still do not find global caps xi/Gd or company profit cap Fs; values remain unknown.
- Wealth stages 12–25 are visible, with partial stage 26. Stages 20–25 add requirements for profitable trades, luxury ownership and (stage 25) 1m clan donations.
- Social hook exposes steal chance/bounds, scouting, espionage, execute-steal and gift functions, but the actual steal formulas/outcome body are not present. Gift success text promises a 20-minute shield; same-player support is blocked for 10 minutes.
- Fine helper Fh deducts up to 35% of positive balance first, then up to 15m additional, with unresolved outer bounds Jd/gi and unknown caller.
- Company formulas: hostile tranche is 40% of shares, threshold is 51% of that tranche (~20.4% total); hostile buyback estimate includes 15% premium; share issuance adds 25% of supply (bounded 2k–50k) and 4% fee; acquisition cost is 1.2x share market cap (bounded 2.5m–800b); buy/sell public share helpers implement exponential slippage and 2.5% fees.
- Company sale valuation and health decay helpers are also visible. Exact server validation remains unknown.
- Royal luxury levels normalize 1–5; auction buff fields have explicit caps (passive 60%, tax 35%, market fee 40%, defense 25%; expiry <=8 days).
- Loan/luxury implementations, gift transfer details, steal limits/chance, global caps, and server authority remain unresolved.


## V5 additions — steal/gift formulas, sovereign loans and endgame stages

Detailed report: [Analysis 005](../analyses/005-egp-empire-blueprint-v5.md).

- V5 remains reported at 1,725.8 KB, same as V4; no hash/build ID proves a separate deployed build.
- Steal chance now visible: base 38%, attacker luxury bonus up to 14%, scouting +6 points, target luxury defense up to 24%, Royal Vault VIP -16 points, clan defense up to 14 points; clamp 12–62%. Revenge adds 25 points, capped at 88%.
- Loot formula uses target visible cash (15% cap), attacker net worth (18% cap), another unresolved bound involving $m, and min loot at 35% of candidate maximum. Failure fine is capped at 10% of attacker cash and tied to min loot. $m, cooldown CE, and post-steal shield Hx remain unknown.
- Economic espionage fee is the lesser of 1.5% target net worth (10k floor) and 4% attacker cash (10k floor); scout lasts 10 minutes and gives +6 percentage points to steal chance.
- Gift minimum is 1,000 EGP; same-target repeat window is 10 minutes; success message promises recipient a 20-minute shield. Actual authoritative debit/credit/shield mutation is not in the excerpt.
- Three loan catalogues: starter 5%/min, 3% issue fee, 180s; expansion 8%/min, 4%, 210s; sovereign 12%/min, 5%, 240s. Loan implementation, interest convention, default and rescue details remain missing.
- Wealth stages 26–35 are now fully visible; stage 35 threshold is 1e93 and requires 75 profitable trades + 15 luxury items. Stage progression checks sequentially and stops at first unmet gate.
- Card tier 9 Imperial Black: 15T threshold, 22% cashback, 18,000g required.
- Explicit client-side numeric cap gi=1e300; owner key and FNV-like hash/Base64 helpers surfaced. These do not establish cryptographic security or universal server/database numeric support.
- Royal luxury catalogue/multiplier formulas remain absent. Previous V4 unresolved xi/Gd/Fs definitions remain unresolved.



## V6 additions — loan, steal, gift and transfer hook inventory

Detailed report: [Analysis 006](../analyses/006-egp-empire-blueprint-v6.md).

- V6 reports 1,725.8 KB, matching V4/V5; no hash/build ID proves a distinct deployed build.
- The hook-return excerpt explicitly exposes `takeBankLoan`, `repayBankLoan`, `rescueActiveLoanWithGems`, `applyStealOutcome`, `applyGiftSent`, and `applyIncomingInteractions`.
- The supplied source does not contain the function bodies. Loan ID occurrence positions are reported, but the corresponding loan object literals are not supplied.
- V6 adds no independently verifiable loan terms, transfer amounts, interest rules, repayment/default behavior, rescue gem cost, shield mutation, or backend validation.
- Analysis 005 remains the source for the three static loan catalogue values and the previously captured steal/gift client-side rules. Actual authoritative transaction semantics remain unresolved.
- Treat V6 as a navigation/hook inventory, not a deeper implementation scan.


## V6 source-block addendum — achievements, ranks and company macro cycle

- Follow-up source excerpts add a 21-entry achievement catalogue, 17 wealth ranks, five company-sector founding/economy definitions, and a deterministic sector macro phase helper that changes every 15 minutes.
- Sector revenue multipliers: boom 1.28, growth 1.10, tight 0.88, recession 0.76. Phase selection is deterministic from the global 15-minute bucket and sector index in `Od`; not shown as random.
- Referral, daily chest, policy cooldown and official-compensation local handlers are partially visible; follow-up gem sync calls exist, but the sync implementation/server authority is not included.
- Loan catalogue, executive bonuses and contract definitions repeat prior findings. No loan/steal/gift transaction handler body is newly exposed; server-authoritative money movement remains unresolved.
- Wire-cutting puzzle rules are visible but their enclosing crisis mapping/outcome is incomplete.


## Analysis 007 — V6 God Mode additions

Detailed report: [Analysis 007 — V6 God Mode](../analyses/007-egp-empire-blueprint-v6-god-mode.md).

- Reported bundle size: 1,735.5 KB, +9.7 KB versus Analysis 006 (1,725.8 KB). No hash/build ID or full raw bundle proves a distinct deployed release.
- Fever UI displays diamond-explosion ×2.1 and combo count; activation threshold, combo timing/reset, multiplier scope and stacking remain unknown.
- Anti-cheat/leaderboard excerpt exposes lossy numeric quantization and a composite state fingerprint string, plus antiCheatFlagged and server-truth-sync inputs. Enforcement, server verification and cryptographic integrity are not established.
- Nine crisis IDs are explicitly enumerated. The generator links the Y1 wire-rule selection to vault_wire_defuse; quick-math and virus-firewall branches remain truncated.
- Six flash-event templates expose durations and click/passive multipliers. Scheduler, overlap rules and actual market-price mutations remain unknown.
- Black Swan warning UI describes falling company stocks/BYTC and rising gold; trigger and price mutations are not shown.
- Partial weighted wheel prizes, achievement/daily-wheel hook names, profile-modal luxury/social wiring and a 10% auction-buff defense field are captured.
- Loan/steal/gift transaction bodies, royal-luxury catalogue/formulas, complete wheel odds and backend authority remain unresolved.
- Continue analysis only; wait for explicit «خلصت» before automation design or implementation.


## Analysis 008 — V7 actual-function extraction validation

Detailed report: [Analysis 008 — V7 Actual Function Definitions](../analyses/008-egp-empire-blueprint-v7-actual-functions.md).

- V7 reports 1,725.8 KB, matching Analysis 006 and Analysis 005; no hash/build ID proves a distinct deployed build.
- Six target names have three reported candidate positions each, but only one source block is supplied.
- The displayed block is React synthetic-event/runtime infrastructure. Its short identifiers (`Cc`, `Ua`, `Lr`, `kn`, `Sc`, `Rc`) are React internals in this excerpt, not verified game handlers.
- The second and third candidate regions are not shown; do not conclude that no game-handler bodies exist elsewhere in the bundle.
- V7 adds no verified loan lifecycle, money-transfer, steal reconciliation, gift credit, rescue cost or server-authority details. Analysis 005 remains the source for static loan terms and previously captured client-side social rules.
- Next extraction must show separate context windows and complete bodies for all candidate positions, then validate enclosing scopes and call sites.
- Continue analysis only; wait for explicit «خلصت» before automation design or implementation.


## Analysis 008 — V7 Block 2 correction (actual game callbacks)

Detailed report: [Analysis 008 — V7 Actual Function Definitions](../analyses/008-egp-empire-blueprint-v7-actual-functions.md), Block 2 addendum.

- The first supplied source window was React event/runtime infrastructure and remains a valid false-positive classification for that window only. The newly supplied second window places Cc, Ua, Lr, kn, Sc and Rc inside the game hook and returned API; the six game callbacks are now verified.
- Loan creation computes principal from net worth and tier multiplier, deducts the origination fee from proceeds, but initializes amountOwed to the full principal. It stores interestRatePerMin and dueAt; this callback does not accrue interest.
- Repayment requires full payoff (ceil amountOwed), clears the active loan and starts a five-minute cooldown before another loan.
- Gem rescue spends Na.LOAN_RESCUE, sets interestFrozen and extends dueAt by four minutes beyond max(now, old dueAt). Literal gem cost and the separate interest-accrual/default paths remain unknown.
- applyGiftSent debits the sender locally and grants a 20-minute sender shield. Incoming gifts credit cash; incoming successful steals are locally capped at 5% of the running balance, with vip_royal_vault reducing that calculated loss by 75%. The incoming shield duration uses Hx (undefined here); UI copy says 30/45 minutes.
- The block also exposes wheel reward effects (45s ×1.65 wheel boost, 16s ×3.2 fever, 45-minute shield, 3g gold and a bounded cash/hype branch), royal-luxury buy/upgrade flow (max level 5), local chest/mission deduplication, whale-pass/referral rewards and compensation application.
- These are client-side state handlers. They do not prove authoritative backend settlement or validation for loans, gifts, steals, gems, rewards or compensation.
- This addendum supersedes the earlier report's blanket conclusion that V7 supplied no game-handler bodies; that conclusion applied only to the first React-runtime block.
- Artifact identity remains unproven: no new size/hash/build ID accompanied Block 2. Continue analysis only until explicit «خلصت».


## Analysis 008 — V7 Block 3 integration findings
- Block 3 is a top-level React component/call-site excerpt, not the six handler definitions. It demonstrates minified-name reuse across lexical scopes: Cc is an auction-buff callback, Ua an iE hook result, Lr a companies boolean, kn a financial-metrics useMemo, Sc total tax/loan drain, and Rc a profile-opening callback. This does not undo the separate Block 2 game-hook handler identification.
- The social/community hook BE receives t.applyStealOutcome, t.applyGiftSent and t.applyIncomingInteractions through named props, connecting the Block 2 state handlers to the social layer.
- Loan summary metrics compute loanDragPerSec = amountOwed × interestRatePerMin / 60 when an active loan is not interestFrozen; Sc adds this to idle-cash and operating-income tax per second. This is a displayed/derived metric, not proof of debt accrual.
- Active-loan UI displays amountOwed and dueAt countdown, turns red at 30 seconds remaining, offers rescue while interest is not frozen, and calls full repayment when balance appears sufficient. UI compares balance >= amountOwed while the Block 2 handler requires balance >= ceil(amountOwed), a possible fractional-boundary mismatch.
- Actual interest accrual into amountOwed, default/liquidation, and authoritative backend settlement remain unresolved. Continue analysis only until explicit «خلصت».


## Analysis 009 — V7 hostile takeover, acquisition and player exchange
Detailed report: [Analysis 009](../analyses/009-egp-empire-blueprint-v7-hostile-takeover-acquisition-exchange.md).

- Company rows include persistent hostile-holder ID/name/share fields, with a legacy-schema fallback when those columns are missing.
- Share purchases can set hostile-holder metadata after the buyer's accumulated holding reaches s0; selling below that threshold clears the hostile fields. The exact s0 body is not present in this extraction; Analysis 004 previously captured a 51%-of-40%-tranche threshold (~20.4% of total shares).
- While hostile control is active, founder payout component is reduced to 70% (30% reduction). Qualifying hostile holder also gets an extra nt × 0.35 × CT term; CT and final settlement are unresolved.
- Founder recovery price is max(150k, round(hostileShares × sharePrice × 1.15)); successful recovery adds 10 health points (cap 100), clears hostile metadata and updates maintenance time.
- Full acquisition costs approximately 1.2× market cap, bounded 2.5m–800b EGP; client uses acquire_player_company RPC and falls back to direct row update only for missing-function errors. The advertised 24-hour protection is not visible in the fallback.
- Public-share buyback snippet changes supply and price but contains no explicit hostile-immunity check; do not claim immunity.
- Player Exchange tab and listing count are confirmed; complete exchange trading handlers are not included.
- s0, CT, Gs, kT, tk, server/RLS enforcement, 24-hour protection and full exchange settlement remain open. Continue analysis only until explicit «خلصت».

- The purchase condition also permits the client to write a new hostile-holder record when a different buyer reaches s0 and holds at least the currently recorded hostileShares; no empty-holder requirement appears in the excerpt. Database enforcement is unknown, and this changes metadata rather than transferring the previous holder's shares.


## Analysis 010 — V8 RPCs, promo codes and gem rewards
- Added the extracted client-visible inventory of 16 Supabase RPC names and 21 Supabase table names; schemas, grants and RLS remain unknown.
- Traced public promo redemption (minimum 4 characters, authenticated non-anonymous session, online/quota checks, 10-second RPC call) and store/compensation redemption (minimum 6 characters, 10-second RPC call, server-returned reward parsing).
- Recorded VIP entitlement local-storage keys, UID-matched cache behavior, selected bundle/gem/Whale Pass normalization, and a hardcoded hash-like entitlement mapping without assigning it an unsupported security meaning.
- Added the gem-service catalogue: loan rescue 15, company promotion 25, company heal 10, ticker broadcast 25, royal clan feast 45, instant clan creation 35, iron shield 15, revenge-ticket x2 15, animated name frame 30, Whale Pass 30 days 100.
- Traced wrappers for company promotion/healing, instant clan creation and royal clan feast; added Whale Pass daily reward wrapper and an observed 3-minute x1.5 click / x1.35 passive timed-boost helper whose promo call site is unconfirmed.
- Recorded VIP admin reads/approval path for orders, VIP codes and compensation codes; full entitlement update and server authorization remain unresolved.
- V8 uses a different asset filename and reports 1363.0 KB, materially smaller than prior 1725–1735 KB scans; without hash/build metadata this does not establish chronology or feature deletion.
- Detailed report: analyses/010-egp-empire-blueprint-v8-gem-codes-promos-rpcs.md.

- Follow-up V8 extraction adds concrete VIP-code and compensation-code admin inserts, partial VIP-order approval/rejection and supporter-wall update flows, and a distinct authenticated public gift-code redemption path that synchronizes returned server gem balance. It also records eight hardcoded one-time compensation entries (including a 15T EGP developer grant), achievement threshold constants, and a deterministic 15-minute sector revenue cycle (1.28/1.10/0.88/0.76). Server authorization, RLS, RPC bodies and atomicity remain unverified. See `analyses/010-egp-empire-blueprint-v8-gem-codes-promos-rpcs.md`.

- V8 follow-up: recorded exact client wrappers for `spend_gems`, `claim_free_game_gems`, and `redeem_public_promo_code`, including argument normalization, authenticated-session requirements and error mapping. Added referral rewards (+5 welcome, +10 per newly counted referral, +20 at 3, +100 at 10) and the `whale_daily` reward source. These are client-side calculations/call sites; SQL enforcement, referral qualification, atomicity and rollback remain unverified. See `analyses/010-egp-empire-blueprint-v8-gem-codes-promos-rpcs.md`.
- V8 follow-up callback details: documented founder-only hostile-takeover recovery (helper-priced cost, +10 health, clear hostile-holder fields, local refund on remote failure), contract settlement (45% invested-capital refund on failure; expected payout + treasury reward + share-bump display on success), and a steal-attempt path adding a DDA modifier to the base chance, with revenge +25 percentage points and a 0.88 cap. Server-side enforcement and the DDA helper's exact scale remain unknown. See `analyses/010-egp-empire-blueprint-v8-gem-codes-promos-rpcs.md`.

- **V8.1 UI sub-chunks:** documented the referral modal's advertised +5 welcome / +10 inviter rewards and +20/+100 milestones, plus the vault's seven-tap reveal, 80 ms debounce, rarity-selector input and reward callback contract. VIP store UI wiring for Whale Pass, Royal Luxury, company services, broadcasts, one-time codes and manual Vodafone Cash orders is recorded. Backend referral validation, vault odds/reward generation and payment fulfillment remain unverified. See `analyses/010-egp-empire-blueprint-v8-gem-codes-promos-rpcs.md`.

- **V9 Full X-Ray — Part 1:** distinct 1363.0 KB bundle with 21 discovered lazy chunks; records save-conflict merge policy (including bankruptcy-count priority and 0.5% wealth tie tolerance), new click/special upgrades and passive projects, six generic market assets, and the partial Applex stock row. Vault chunk and DDA are identified but their implementation is not supplied in Part 1. Chronology versus V8 remains unproven without build metadata. Detailed report: `analyses/011-egp-empire-full-xray-v9-part-1.md`.


- **V9 Full X-Ray — Part 2:** completes the visible 14-stock catalogue and stock initializer; records wealth-bracket risk interpolation and a price-relative stock updater with random volatility/clamps. Adds DDA helper curves and loss-counter behavior, vault-state normalization (up to 6 pending vaults/3 slots), dry-streak modal wiring, and six visible wheel entries. Corrects the Part 1 BTC base-price conversion to 4,350,000 (`435e4`). DDA helper meanings, vault spawn/reward logic, stock trading handlers and server authority remain unresolved. Detailed report: `analyses/011-egp-empire-full-xray-v9-part-1.md`.

## V9 Full X-Ray — Part 2 continuation: anti-cheat and leaderboard sync
Detailed report: [Analysis 011 — V9 Full X-Ray](../analyses/011-egp-empire-full-xray-v9-part-1.md), Part 2 continuation.

- Recorded the `Zd` composite change-detection fingerprint inputs: quantized wealth/balance, gems, prestige helper output, company shares/enhancements, 100-click buckets, bankruptcy, compensation claims, clan chests, daily missions and royal-luxury count.
- Documented stale-cloud overwrite protection: local `totalEarned` below 95% of cloud value is blocked under the visible non-forced/no-new-bankruptcy conditions.
- Traced client-side `br(...).allowed` checks, leaderboard sync decision logic and the `save_player_progress` RPC call with explicit `ok:false` rejection handling and server-returned gems/Whale Pass synchronization.
- Confirmed `antiCheatFlagged` is passed into the community/profile hook; downstream enforcement is not shown.
- Fever JSX displays combo/fever UI and ×2.1 copy, but no click handler or economic multiplier application is included.
- Critical unknowns: definitions of `Xd`, `pr`, `br`, `Z`, `Ke`; RPC SQL/RLS and backend enforcement; full fever logic. Taxes, stages, company, clan-war and auction implementation bodies were not included in this message despite the section title.
- Do not describe the fingerprint as cryptographic or the client gate as proof of secure anti-cheat. Continue analysis only until explicit «خلصت».

## V9 Full X-Ray — Part 2 continuation: anomaly screening, tax shield, stages and player companies
Detailed report: [Analysis 011 — V9 Full X-Ray](../analyses/011-egp-empire-full-xray-v9-part-1.md), sections 22–26.

- Recorded admin anomalous-player count and exclusion of isAnomalous rows from the visible today-leaders list; UI labels old records above 50T EGP and offers a confirmation cleanup action, but actual deletion is not shown.
- Documented Ct tax formula: investment-ratio shield tiers (8/18/28/38%), gold-backed idle-cash allowance at 45% of gold value, Tycoon VIP factor 0.85, extra-discount input capped at 45%, combined multiplier floor 0.28, and operating-overhead cap 0.58.
- Added visible feature-unlock earned/click thresholds from bank card and hype through clans and crises. The stage modal references 20 stages, but the complete stage array is still missing.
- Traced founder buyback and RPC-first company-sale client paths; the visible buyback preserves at least 2,000 shares and attempts a local refund on failure.
- No numeric max-owned-company cap, dividend cap/formula, company sale valuation, clan-war implementation or auction implementation was present in these excerpts. Backend tax/company enforcement and cleanup semantics remain unresolved.
- Continue analysis only; wait for explicit «خلصت» before automation design or implementation.

## V9 Full X-Ray — Part 2 continuation: anomaly screening, company trading, clan wars, auctions and royal luxury
Detailed report: [Analysis 011 — V9 Full X-Ray](../analyses/011-egp-empire-full-xray-v9-part-1.md), sections 27–34.

- Admin UI describes old anomalous records above 50T EGP, excludes `isAnomalous` records from visible today-leaders, and requires confirmation before calling an unseen cleanup action. The actual predicate and deletion semantics remain unknown.
- Player-company share purchase uses a local quote/reservation/refund sequence and calls `trade_player_company_shares` with company, side, share count, trader name and next-holder share count. Server-returned available shares, share price, treasury and hostile-trigger state are applied; a recognized missing-RPC fallback updates the row directly. RPC SQL/RLS, helper thresholds, atomicity and race protection remain unverified.
- Clan-war integration reads the current clan's weekly war record and supports a local two-day synthetic matchup when the remote schema/query is unavailable. Scoring, battle actions, winner settlement and rewards are not shown.
- Ten auction relic entries are visible across starter/middle/elite tiers, with minimum bids, durations and advertised passive/tax/fee perks. Bidding, settlement, uniqueness and actual perk application are not included.
- Royal-luxury levels merge/normalize to integer 1–5. Active auction-buff fields are clamped (passive 0–60%, tax 0–35%, market fee 0–40%, defense 0–25%) and expiry is capped at eight days from normalization time. Purchase/upgrade prices and buff-consumption formulas remain unknown.
- Achievement and daily-grand-chest claim functions are exposed in the returned game API, but handler bodies and reward tables are absent.
- Detailed addendum: `analyses/011-egp-empire-full-xray-v9-part-1.md`. Continue analysis only until explicit «خلصت».


## V10 UI GPS Map — Part 1: main navigation, vault tray, markets and upgrades
Detailed report: [Analysis 011 — V9/V10 cumulative X-Ray](../analyses/011-egp-empire-full-xray-v9-part-1.md), sections 35–41.

- Mapped visible bottom navigation for click, projects/upgrades, market, player companies and community/wealth, including feature-gated rendering and notification indicators.
- Markets route to FX or bank/loans. The FX child receives asset/trading inputs and callbacks; the bank child receives loan, freeze and tax-notice state and loan/tax action callbacks.
- Companies route to player companies or global exchange. The player-company child receives holdings, enhancements, max-owned-company and dividend/sec values; their formulas are not included.
- The vault tray appears for marquee access or when pending vaults/slots exist, and receives pending/slot state, gem balance, boost state and open/start/skip/claim callbacks.
- The header exposes conditional profile/property-market, gems and VIP shortcuts.
- Flash Shop internals, project-upgrade mechanics, tax-policy definitions/cooldown enforcement and vault callback implementations were not supplied. This is UI-routing evidence only; continue analysis until explicit «خلصت».


## V10 UI GPS Map — Part 1 continuation: flash/clan actions, market controls, stock concentration, upgrades and tax selector
Detailed report: [Analysis 011 — cumulative X-Ray](../analyses/011-egp-empire-full-xray-v9-part-1.md), sections 42–47.

- Recorded buyDailyFlashOffer and claimClanDailySolidarityVault as exposed game-hook actions only; their implementation bodies, pricing and reward paths are not present.
- FX UI exposes sell-to-EGP and bulk USD/EUR/SAR-to-24K-gold controls. The conversion button's local g >= 10 display gate is visible, but g is undefined in this excerpt.
- Documented the incidental client maintenance-status reader/cache: globals.maintenance_status, local cache key, 15-minute freshness interval and 15-second admin forced-refresh throttle. Server enforcement remains unknown.
- Global-stock UI displays a 25% single-stock concentration ceiling, disables buy controls in the warning state, and estimates per-second dividends from owned shares and per-share rate. Trade enforcement and dividend settlement remain unverified.
- Upgrades UI groups click, passive-project and special-skill items and computes visible affordability using $f(baseCost, costMultiplier, level); the helper and purchase/effect handlers are absent.
- Stages/tax modal displays cooldown and tax/cost metrics and calls the parent onSelectPolicy callback; policy definitions and persistence remain unresolved.
- Analysis-only until explicit «خلصت».


### V10 UI GPS Map — Part 2: companies, daily/wheel, clans, profile/luxury and auctions
- Mapped player-company discovery/sorting, creation and founder 60% share label, operations/management/equity tabs, employee hiring controls and visually capped level-50 enhancements.
- Recorded company list integration with max-owned-company and dividend/sec props, plus its local sector-cycle index based on 900,000 EGP earned; derivations remain unknown.
- Traced daily claim and wheel callback sequence. The wheel selects an entry before its animation; the adjacent-jackpot near-miss treatment changes the visual landing offset, not the already-selected ID in the supplied code.
- Recorded clan UI labels for a 48-hour weekly war, solidarity vault, weekly profit chest and advertised +10% treasury / −10% tax shield for seven days; scoring and settlement are absent.
- Mapped profile/luxury UI callbacks for ordinary/royal luxury, scouting, steals, gifts and social actions; the UI advertises a 3% luxury sale commission.
- Recorded auction minimum/mid/bold bid calculations at 1.0×/1.25×/1.6× and local balance eligibility check; bid submission and settlement remain unresolved.
- Detailed report: analyses/011-egp-empire-full-xray-v9-part-1.md, sections 48–54. Analysis-only until explicit «خلصت».



### V11 Dragon Final tables — sectors, company expansion and stages
- Added all five company-sector base rows: founding cost, initial share price, 10,000 total shares, base revenue/employee and payroll/employee/minute.
- Captured four sector phases (1.28 / 1.10 / 0.88 / 0.76) and the deterministic 900,000-ms time-bucket formula. Corrected the earlier interpretation: this is a 15-minute time index, not an earned-EGP threshold.
- Added CFO/CTO/CMO modifier table, three tender templates, five HQ levels, six branch locations and the first partial R&D decision record.
- Recorded visible stage rows 16–35, including profitable-trade and luxury-ownership gates and the stage-25 minimum clan donation.
- Important limits: stages 1–15 absent; stage helper is truncated; luxury array is not actually present in the supplied fragment; several high stage thresholds exceed JavaScript safe-integer precision.
- Detailed report: analyses/011-egp-empire-full-xray-v9-part-1.md, sections 55–59. Analysis-only until explicit «خلصت».


## V12 — Card ranks, cashback and Power Fantasy
Detailed report: [Analysis 011 — cumulative EGP Empire X-Ray](../analyses/011-egp-empire-full-xray-v9-part-1.md), sections 60–63.

- Added the 17-entry net-worth rank ladder (r1–r17), from zero to 1e93 EGP, and the descending threshold/progress helper.
- Recorded bank-card levels 0–7 with cashback rates 0%, 1%, 2.5%, 4.5%, 7%, 10%, 13% and 16%, plus their wealth thresholds and required gold. Level 8 is only partial (threshold 3.2T EGP); its rate/requirements and any later tiers are unknown.
- Recovered partial stage gating: the stage resolver checks both wealth and extra requirements; profitable-trade and luxury-owned checks are visible, and a company-owned check begins in the truncated helper.
- Mapped rank UI and Power Fantasy/vault-tray integration: active remaining-time display, advertised ×1.5 label, separate vault-boost inputs and exposed 500-click vault target.
- Cashback settlement mechanics and Power Fantasy activation/reward/stacking are not present. Do not infer actual credited cashback or which gameplay subsystem receives ×1.5.
- Keep net-worth ranks, stage progression and bank-card tiers as three distinct systems.
- Analysis-only until explicit «خلصت».


## Main bundle X-Ray — `index-BklVzDTD.js` (Analysis 012)
Detailed report: [Analysis 012 — Main Entry Bundle X-Ray](../analyses/012-main-bundle-core-engine.md).

- Inspected the 1,395,736-character Vite/React main entry bundle (blob SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`). It contains real core economy and state logic, but references 22 separately loaded feature chunks and does not include backend RPC implementations.
- Recovered all 35 stage definitions and the full extra-requirement evaluator: profitable trades, luxury ownership, company ownership and clan contributions.
- Recovered the complete 10-level bank-card table. Corrected card tier progression: thresholds are evaluated against `totalEarned`, not net worth.
- Resolved cashback: `1 + cashbackRate` is part of a shared game-income multiplier affecting click and passive/auto-click income; no purchase rebate ledger is visible.
- Resolved Power Fantasy: first 3 minutes after `stats.startedAt`, click ×1.5 and passive ×1.35.
- Recovered main click formula, hype/fever, critical-hit chance, 250 ms passive/auto-click loop, and rolling rapid-click/regular-interval guard.
- Confirmed local save keys/cadence and cloud save RPC path; server-side validation and online feature handlers remain unknown.
- Feasibility is materially improved for a limited growth assistant, but a full autonomous bot is not yet verified. Continue analysis only until explicit «خلصت».


## Main bundle lazy-chunk inventory — Analysis 013
Detailed report: [Analysis 013 — Main Bundle Lazy-Chunk Inventory](../analyses/013-main-bundle-lazy-chunk-inventory.md).

- Parsed the Vite `__vite__mapDeps` literal in stored `index-BklVzDTD.js` (blob SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`; 1,395,736 characters).
- Confirmed 22 declared `assets/*.js` dependencies: admin analytics, shared runtime/activity/award/icon/image/phone dependencies, clan drawer/emblem/panel, daily rewards, auction, financial summary, global/private chat, player companies/profile, referrals, support/share, stages/tax, vault opening and VIP store.
- Exact filenames and initial filename-based classifications are in Analysis 013. These classifications are leads, not verified behavior.
- Important: this is a repository-artifact inventory, not confirmation of the current live deployment. The active script URL and current dependency hashes still need browser-side verification.
- No game actions, local-storage writes, RPCs or automation were executed. Continue analysis only until explicit «خلصت».


## Live extraction audit — Analysis 014
Detailed report: [Analysis 014 — Live Extraction Audit and URL Fix](../analyses/014-live-extraction-audit-and-url-fix.md).

- The uploaded extraction's main bundle is an exact 1,395,736-character match for the already stored `index-BklVzDTD.js`; it is not a new main-bundle version.
- The 22 supposed chunk bodies are invalid: each is the same 6,880-byte HTML page with the same SHA-256, returned by the site's SPA fallback.
- Root cause: the extraction script prepended `assets/` to a main URL already inside `/assets/`, generating `/assets/assets/<chunk>`.
- Correct URL construction: `new URL(name, mainUrl)`.
- Earlier core-engine findings remain valid; only this failed chunk-download attempt is rejected. Actual chunk implementations remain uninspected.



## Verified live lazy chunks — Analysis 015
Detailed report: [Analysis 015 — Verified Live Lazy-Chunk Recovery](../analyses/015-verified-live-lazy-chunk-recovery.md).

- The new extraction (2026-12-04T08:19:03.563Z; Git blob SHA `2d6d6b2381fcccd640c0d3031a699f19edfdb9a7`) contains 23 valid JavaScript entries: the main bundle plus all 22 declared lazy dependencies.
- Every entry reports HTTP 200, JavaScript content type and `valid: true`; all 23 SHA-256 hashes are unique. The repeated 6,880-byte HTML fallback fingerprint from Analysis 014 is absent.
- The extracted main bundle exactly matches the stored 1,395,736-character Analysis 012 main source. This upload recovers missing chunks; it does not establish a new main-engine version.
- First-pass component inspection confirms a broad company-management callback surface (founding, hiring/upgrades, maintenance, expansion, HQ/branches, executives, contracts, dividends, share trading and acquisitions). These callbacks still need tracing to their actual handlers before profitability or safety can be concluded.
- Daily rewards expose daily-claim, wheel and streak-rescue callbacks; complete odds, reset rules and authoritative award settlement remain open.
- VIP store exposes Whale Pass daily claim/purchase and company benefit paths alongside cosmetic/admin and excluded loan-rescue surfaces. Separate real economic value from presentation and excluded actions.
- Auction relic UI displays passive-income, tax and market-fee bonuses with duration/minimum bid; auction ROI and buff application remain unverified.
- Stage/tax, financial-summary and vault-opening chunks are now available for targeted inspection.
- User exclusions remain: do not build bot flows for taking/repaying/rescuing loans, steal outcomes, gifts or incoming financial interactions.
- Next priority: trace company callbacks and recurring-income effects, then daily rewards and Whale Pass, then auction relic return. Analysis only until explicit «خلصت».


## Company automation integration — Analysis 016 (part 1)
Detailed report: [Analysis 016 — Company Automation Handler Trace](../analyses/016-company-automation-handler-trace-part-1.md).

- The live company panel requires the authenticated Google-linked user path; automation must detect this state and must not bypass authentication.
- Mapped the lazy UI callbacks to the main-bundle company hook action functions, including hiring, division upgrades, maintenance, HQ/branches, executives, contracts, dividend policy, share operations and company lifecycle actions.
- Confirmed company operations depend on backend reads/updates and RPCs. A local toast or optimistic balance change is not proof of a completed transaction; future automation must reconcile server-backed state before retrying.
- Recorded initial economic leads: four sector-cycle revenue multipliers (1.28, 1.10, 0.88, 0.76), six-hour health decay intervals, maintenance-cost helper and valuation/profitability inputs.
- Full action costs/effects and server settlement are still being traced. No company strategy or action has been approved for unattended execution yet.
- Continue focused analysis; implementation remains gated on explicit «خلصت».


## Analysis 017 — company economics and settlement audit

Detailed report: [Analysis 017](../analyses/017-company-economics-and-settlement-audit.md).

- Confirmed company profit model, health decay, maintenance cost, division/hiring cost formulas, HQ/branch/executive costs, strategic-decision capital and contract expected-value/risk calculation.
- Company sector macro multipliers are 1.28 / 1.10 / 0.88 / 0.76 in 15-minute phases.
- Critical: contract claim outcome uses client-side `Math.random()`; failure returns only 45% of invested capital and applies health/share changes locally, while DB persistence is best-effort in this client path. Do not automate contracts until authoritative server behavior is established.
- Branch, executive, strategic-decision and dividend-policy persistence is best-effort in the inspected client path. Toasts/local state are not proof of remote persistence.
- Maintenance, hiring and division upgrades have stronger error/refund handling, but every operation still requires fresh server-state reconciliation before retry.
- Dragon-bot's hardcoded company estimates are superseded by the exact formulas captured in Analysis 017; do not copy its planner.
- No live game actions or RPCs were executed.

## Automation implementation baseline

The owner has authorized autonomous continuation after completing file submission. Work proceeds on isolated branch `automation-v1`. Initial runtime `automation/dragon-engine.js` v0.1.0-dev is observer-only: local save/company-cache read, status panel, start/stop/refresh. It intentionally performs no game mutations. Full action automation remains gated per action by verified preconditions, server persistence and post-action reconciliation.


## Analysis 018 — Dragon-bot reference audit

Detailed report: [Analysis 018](../analyses/018-dragon-bot-reference-audit.md).

- Dragon-bot proves that browser-console automation is practical for some workflows, but its React Fiber/private-prop adapter, fabricated pointer-event fields, broad localStorage cache scanning, fixed company cost estimates and tightly coupled one-second brain loop are fragile.
- Retain concepts only: controls, logs, cooldown awareness, task serialization, priority scheduling and ROI comparison. Reimplement them in separate modules.
- Do not copy the old bot's fixed market thresholds, company planner or risky financial automation.
- The replacement remains observer-only at v0.1.0-dev; no game actions were executed.


## Analysis 019 — daily streak and lucky wheel

Detailed report: [Analysis 019](../analyses/019-daily-streak-and-wheel-audit.md).

- Daily streak is a 7-day cycle, with day-7 reward including 10 gems, 6g gold, timed boosts/shield and a guaranteed legendary vault. Cash is based on balance percentage with a day-specific floor and a global cap.
- Lucky wheel has eight weighted prizes (weights total 100); the UI selects randomly client-side and the main callback applies the selected reward locally.
- Daily streak gem rewards call a gem synchronization helper; the inspected wheel callback has no separate server reward RPC. Both require cloud-save/server reconciliation before being treated as durable.
- Free daily claim and wheel are priority automation candidates after normal UI interaction and persistence checks. Gem-based streak rescue remains disabled by default.


## Analysis 020 — core income and project economics

Detailed report: [Analysis 020](../analyses/020-core-income-and-project-economics.md).

- Project cost is exactly `floor(baseCost × costMultiplier^currentLevel)`; purchase handler checks unlock, max level and cash, then mutates local game state.
- Base click power is 1 plus owned click-project bonuses. Passive project income is multiplied by 1 + 5% per passive-synergy level, then company-share dividends are added.
- Auto-clicker adds 0.45 automatic clicks/sec per level, scaled by effective click value and applicable modifiers.
- Net passive income subtracts operating costs and can be zeroed by bank freeze. Card cashback and gold-reserve requirements change click ROI.
- The new decision engine must calculate marginal net income and time-weight temporary boosts; raw catalogue income is not sufficient.
- Project purchase durability depends on cloud-save/server-truth reconciliation, still under trace.


## Analysis 021 — cloud save and reconciliation

Detailed report: [Analysis 021](../analyses/021-cloud-save-and-reconciliation-audit.md).

- Authenticated cloud persistence uses `save_player_progress` RPC; regular save awaits response and handles server `ok:false`, while page-hide keepalive is fire-and-forget and cannot confirm persistence.
- Startup hydration compares cloud/local candidates, tracks owner UID, and blocks stale overwrite when local total-earned is materially behind cloud state.
- The bot must pause spending while cloud status is offline/syncing/error/unknown and reconcile ambiguous outcomes before retrying.
- Never write localStorage or call the save RPC directly; rely on the game's own save path and verify with returned success or fresh hydration.
- SQL/RLS implementation remains uninspected; no RPC was executed.


## Analysis 022 — Whale Pass economics

Detailed report: [Analysis 022](../analyses/022-whale-pass-economics.md).

- Whale Pass costs 100 gems, extends expiry by 30 days and the UI advertises +25% income plus 2 gems every third daily claim. The directly visible core formula applies +20% from the active pass; the remaining 5% is unresolved, so the optimizer must use +20% until proven.
- Daily cash = round(max(250k, min(5b, max(netPassivePerSec × 450, netWorth × 3%)))). Thirty daily claims yield at least 7.5m EGP cash and 20 gems, before the 25% income uplift.
- If already active, daily claim is a priority free action. Purchase/renewal is not automatic until gem opportunity-cost analysis proves positive net value.
- Gem spend has a server-backed spend helper; ambiguous purchase outcomes require reconciliation against gem balance and pass expiry before retry.


## Analysis 023 — financial policy and tax model

Detailed report: [Analysis 023](../analyses/023-financial-policy-and-tax-model.md).

- Balanced = 1.00/1.00/1.00; aggressive = 1.15 click / 1.12 passive / 1.32 tax; tax shelter = 0.85 click / 0.98 passive / 0.80 tax.
- Ten net-worth brackets define idle cash allowance, idle rate/minute and operating overhead. Investment ratio produces tax shield thresholds at 18/35/55/75% and active investor bonus at 30/50/70%.
- Gold adds an idle-cash exemption equal to 45% of its value. Effective tax multiplier is floored at 0.28 and includes policy, VIP and extra discount factors.
- Added a pure, unit-tested tax calculator to `automation/economy-core.mjs`; policy decisions must compare total marginal net income, not use Dragon-bot's 75% invested-ratio shortcut.


## Analysis 024 — market simulation and dividends

Detailed report: [Analysis 024](../analyses/024-markets-and-dividend-economics.md).

- Main game loop runs every 250 ms; market prices update every sixth loop (~1.5 sec) using phase drift, volatility noise and random surge/crash events.
- Global stocks pay fixed per-share passive dividends every second. At base prices, gross fee-adjusted payback ranges roughly 5.7–18.4 hours, before overhead/tax/market movement.
- One stock ticker is capped at 25% of net worth; each buy call is capped at 25% of cash. Buy/sell fees are applied, and only realized positive profit adds to totalEarned.
- Added pure helpers for fee-adjusted dividend payback and round-trip fee break-even, with unit tests.
- Dividend holdings are a priority candidate; short-term speculation and BTC/APEX are disabled by default until risk-adjusted results are demonstrated.


## Analysis 025 — free vault economics

Detailed report: [Analysis 025](../analyses/025-free-vault-economics.md).

- Eligible clicks generate a free vault every 500 progress clicks; a starter rare vault is granted once. Pending queue max is six; three timed slots can hold additional vaults.
- Vault reward base value uses click value, passive income and net worth. Common/rare/epic/legendary multipliers range from 0.9–1.25× to 6.5–8×; higher tiers also grant gems, gold and temporary income boosts.
- Free pending vaults and completed free slots are priority rewards. Gem-paid instant skips and flash-shop offers are disabled by default.
- The minigame uses random rarity upgrades and a dry-streak helper; exact dry-streak mapping remains unresolved. Open through normal UI, never call resolver with a chosen rarity.
- Main click handler rejects taps after 14 events in its rolling one-second window; automation must use conservative genuine UI interactions, not fabricated trusted events.


## Analysis 026 — daily missions and achievements

Detailed report: [Analysis 026](../analyses/026-daily-missions-and-achievements.md).

- Five daily missions (device-local calendar day; distinct from Cairo-day daily streak/wheel) pay 0.75× / 0.90× / 1.05× / 1.10× / 1.25× a base `E=max(700,min(800m,round(netWorth×1.8%)))`.
- Daily grand chest pays max(2,500, round(E×2.4)), 3 gems and x1.65 for 45 seconds.
- Inspect-only rival action may satisfy the rival mission; gifts are excluded. Company development is preferred over clan donation for community action, but only when ROI-positive.
- Claim all eligible achievements in bulk; rewards are free and duplicate guarded.
- Added unit-tested mission/grand-chest reward calculators.


## Analysis 027 — daily auction and relic ROI

Detailed report: [Analysis 027](../analyses/027-daily-auction-and-relic-roi.md).

- Daily auction runs 21:00–22:00 Cairo; starter/middle/elite eligibility is based on net worth (<5m, 5m–500m, 500m+).
- Ten relics offer +18–45% passive, 8–22% tax discount, 8–30% market-fee discount for 3–7 days; min bids range 25k–120m.
- Bidding uses server RPC `place_empire_auction_bid`; local cash is deducted then refunded on failure/overbid. Timeout is reconciled against server highest bidder and bid amount.
- Added a pure auction valuation helper that compares passive net gain, tax savings and expected fee savings over duration against the bid.
- No fixed-time blind bids; auction execution remains gated until live model integration and bounded test.


## Analysis 028 — crisis mechanics and solver design

Detailed report: [Analysis 028](../analyses/028-crisis-mechanics-and-solver.md).

- Nine crisis modes have 13–20 sec deadlines. Success grants min(globalCap×2%, max(2,500, balance×2.5%)); failure removes 4–18% of balance (with a separate low-balance/bankruptcy path).
- Most puzzle data is visible in the modal; code target is displayed, sequence labels numbered, wire rule explicit, arithmetic equations visible, audit prompts/choices known, and virus nodes visually labeled.
- Added deterministic parser/solver helpers for sequence, wires, fake invoices, audit answers, arithmetic and virus selection; no eval or private React access.
- Crisis UI adapter still needs live DOM geometry and event-type verification before it can execute automatically.


## Automation source modules — crisis and decision scheduler

- `automation/crisis-core.mjs` contains tested, deterministic parsers for sequence, wire order, fake invoices, audit answers, arithmetic and virus labels.
- `automation/crisis-adapter.mjs` is a DOM-only solver prototype. It detects the visible modal, uses visible text/geometry and dispatches only the UI event type used by each control. It fails closed if timing geometry does not move or a step cannot be verified. It is not yet connected to the observer because live-modal geometry and event behavior have not been verified.
- `automation/decision-core.mjs` chooses among verified candidates only; it blocks while persistence is unverified, page hidden/offline, busy, modal active, risk disallowed, cash reserve insufficient, auth missing or server confirmation unavailable.
- Latest CI run `47305513680`: browser bootstrap, crisis adapter and decision core syntax checks passed; 26 unit tests passed, 0 failed.


## Crisis adapter verification rule (Analysis 029)
A crisis solver's return value or modal disappearance is not sufficient proof of success. The adapter must observe an explicit recognized success marker while the modal remains connected. If the modal disappears without that signal, classify the result as unverified and stop the crisis loop. This is deliberately fail-closed until browser-level integration tests confirm the live modal lifecycle.


## Analysis 035 — daily rewards and wheel

Detailed report: [Analysis 035](../analyses/035-daily-reward-and-wheel-settlement-audit.md).

- Daily streak claim checks the game-local day key, computes a reward from the streak table, mutates local state and invokes the game's persistence callback; gem rewards also invoke a separate sync helper whose full server contract is not yet verified.
- Lucky-wheel settlement in the traced callback is local state mutation plus the persistence callback; no explicit server settlement is visible in that callback.
- Missing/malformed daily reward keys now produce unknown eligibility in the observer, not a false available state.
- Daily claim and wheel remain observe-only; streak rescue spends 3 gems and is not a free automation candidate.


## Analysis 036 — local save, cloud persistence and gem settlement

Detailed report: [Analysis 036](../analyses/036-local-save-cloud-persistence-and-gem-settlement.md).

- Local game state is serialized into `egp_empire_save_v1`; backup and per-user local keys also exist. An 8-second visible-page change detector and page lifecycle callbacks write locally.
- Cloud hydration uses the authenticated Supabase session and `load_my_cloud_save`, with a `user_saves` fallback. The local `egp_empire_save_owner_uid_v1` marker is only a hint for replacement behavior, not trusted identity evidence.
- The awaited `save_player_progress` path checks RPC errors and explicit `ok:false`; the separate page-hide keepalive request is fire-and-forget and ignores its response.
- Daily streak gems are synchronized through the authenticated `claim_free_game_gems` RPC; local gem balance is replaced only when the response supplies a finite server gem balance.
- Backend SQL/RPC bodies, RLS, atomicity, duplicate protection and durability guarantees remain unknown. The automation stays read-only until a fresh server-backed state and authenticated identity can be established.


## Analysis 037 — observer missing-save-field hardening

Detailed report: [Analysis 037](../analyses/037-observer-missing-save-fields-hardening.md).

- Missing/malformed asset collections now remain unknown/incomplete instead of crashing normalization.
- Missing daily reward data no longer crashes streak-day reading.
- Missing vault arrays and Whale Pass expiry remain unknown instead of being displayed as zero/expired.
- CI run `47320827754` passed source syntax, 37 unit tests, browser bundle build, bundled syntax and artifact upload. A live incomplete-save fixture is still pending.


## Analysis 038 — passive income engine

Detailed report: [Analysis 038](../analyses/038-passive-income-engine-audit.md).

- Project income is multiplied by passive synergy; stock dividends and external player-company dividends are added afterward and are not multiplied by project synergy.
- Base passive income then receives global, Whale Pass, luxury/auction, financial-policy, active-investor, stage and vault factors. Bank freeze suppresses passive and auto-click income.
- Auto-clicker income is added separately and follows a distinct click multiplier chain.
- Operating overhead is calculated from the pre-policy passive base; idle-cash tax and loan interest are separate drains.
- Added pure `calculateEffectivePassiveIncome` and unit tests. It is not yet connected to live decision authorization because the observer does not yet provide every multiplier with verified freshness/provenance.


## Analysis 039 — global multiplier and starter boost

Detailed report: [Analysis 039](../analyses/039-global-income-and-starter-boost-audit.md).

- Global multiplier is the product of card cashback, VIP factor (Black Card +30%, Starter Crown +15%, active Whale Pass +20%), clan factor capped at +20%, temporary boost product capped at ×1.85, and active penalty factor ×0.55.
- Flash-event passive multiplier and luxury/auction passive factor are separate multipliers.
- New-player starter boost lasts strictly less than 180 seconds: click ×1.5 and passive ×1.35, then ×1.
- Helpers `calculateGlobalIncomeMultiplier` and `calculateStarterBoost` added; passive helper uses `starterPassiveMultiplier`, not a stage multiplier.
- CI run `47322237504` passed 42 tests and all source/bundle/artifact checks.


## Analysis 040 — project catalogue and purchase eligibility

Detailed report: [Analysis 040](../analyses/040-project-catalogue-and-purchase-eligibility.md).

- Catalogue `Ft` separates project, click and special upgrades; project entries carry base cost, cost multiplier, passive income and earned-total unlock threshold.
- Purchase cost is `floor(baseCost * costMultiplier ** currentLevel)` via `$f`; invalid/overflowing results become Infinity.
- `buyProject` checks first-purchase earned-total unlock (bypassed after prestige or when already owned), optional truthy `maxLevel`, and available balance.
- The local callback mutates local state and invokes the app persistence callback; server-authoritative validation/acknowledgement is not proven.
- Added a pure read-only eligibility helper. It is not an executor and does not authorize purchases.

## Analysis 041 — effective click and auto-click income

Detailed report: [Analysis 041](../analyses/041-effective-click-and-auto-click-income.md).

- Base click power is 1 plus owned click-upgrade bonuses. Click value adds `basePassivePerSec * 0.0012`, then applies global, hype, luxury, flash, policy, starter and vault factors, with a floor of 1.
- Auto-click income is level × 0.45 × max(1, base click power × global/luxury/flash/policy/starter/vault factors). It excludes hype and the passive additive term.
- Bank freeze suppresses click and auto-click streams. A pure helper and tests were added; no live automation is enabled.


## Analysis 042 — complete upgrade catalogue and tax model

Detailed report: [Analysis 042](../analyses/042-upgrade-catalogue-and-tax-model.md).

- Captured all 25 `Ft` upgrades (6 click, 8 special, 11 passive projects) in `automation/project-catalogue.mjs`.
- Verified all 10 tax brackets and the full `Ct` formula: portfolio-ratio shields, active-investor bonus, gold allowance, policy and Tycoon VIP factors, tax discount cap/floor, idle-cash tax and operating overhead.
- Added strict `calculateVerifiedTaxProfile` so missing or malformed observer data remains unknown rather than silently becoming zero/default.
- No executor or live action; next work is category-specific marginal ROI, with active-click rate and session horizon required for click upgrades.

## Analysis 043 — passive project marginal ROI

Detailed report: [Analysis 043](../analyses/043-passive-project-marginal-roi.md).

`calculateProjectMarginalNetIncome` estimates one passive-project level's incremental after-tax cashflow, including synergy, global/Whale Pass/luxury/policy/investor/starter/vault factors, operating overhead and idle-cash tax before/after spending. It requires a complete snapshot and fails closed. It is dry-run only; click and special upgrades need separate models.

## Analysis 044 — active-session click upgrade value

Detailed report: [Analysis 044](../analyses/044-active-click-upgrade-value.md).

`calculateClickUpgradeMarginalValue` estimates one click-upgrade level using measured manual clicks/sec plus the incremental auto-clicker stream. It preserves the different manual/hype and auto-click multiplier chains and requires a session horizon. It is gross, activity-dependent and not yet normalized against passive after-tax ROI.

## Analysis 045 — special-upgrade effects

Detailed report: [Analysis 045](../analyses/045-special-upgrade-effects.md).

Special upgrade audit found source/display differences: critical chance is 4.5 percentage points per level (27% at level 5), critical multiplier adds `floor(level*0.75)` to a random 5–10 multiplier (first level has no effect), and hype stabilizer extends fever duration by 2 seconds per level in the traced click handler. Fee reducer reaches 50% alone or 70% with crisis-radar VIP plus a separate market-fee factor. Added expected critical-click marginal value helper. Native click-handler rate limits must be respected; use accepted click rate only.


## Analysis 046 — passive-synergy special-upgrade value

Detailed report: [Analysis 046](../analyses/046-passive-synergy-special-upgrade-value.md).

- The special passive-synergy upgrade adds 5% per level to project income only; stock and external company dividends are excluded.
- Added a pure marginal-value helper that prices only the next 5% project-income increment and reuses the strict passive-project tax/overhead model.
- Missing inputs and invalid levels fail closed; level 5 is non-upgradeable.
- The helper is advisory only. Live observer provenance, identity, cloud persistence and server purchase confirmation remain unresolved.

## Analysis 047 — insider-radar reward and crisis timing

Detailed report: [Analysis 047](../analyses/047-insider-radar-reward-and-crisis-time-audit.md).

- Each insider-radar level multiplies the pre-cap quiz reward basis by 1.15; reward remains bounded by a 2,500 EGP floor and 35m cap.
- Each level adds 3 seconds to crisis deadlines. VIP crisis radar separately adds 5 seconds.
- Quiz penalty percentage and quiz duration do not use insider-radar level.
- The reward benefit is probabilistic/cap-sensitive; the time benefit is defensive and is not treated as direct cash income. No purchase or live event was performed.

## Analysis 048 — hype-stabilizer measured marginal value

Detailed report: [Analysis 048](../analyses/048-hype-stabilizer-measured-marginal-value.md).

- Source sets fever duration to 11 seconds plus 2 seconds per level.
- The periodic hype decay multiplier is `max(0.42, 1 - level × 0.14)`; at catalogue max level 4 it is 0.44.
- Added a gross active-click marginal calculator using observed fever frequency and accepted click rate. The exact +2 seconds is valued; decay-related uptime is counted only when explicitly measured from comparable sessions.
- No live click, fever activation, purchase or game mutation is performed.

- CI verification: run [#128](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47336319864) passed all 57 tests and the source/bundle/artifact checks.

## Analysis 049 — fail-closed scheduler safety signals

Detailed report: [Analysis 049](../analyses/049-fail-closed-scheduler-safety-signals.md).

- The scheduler now requires explicit `busy:false`, `pageVisible:true`, `online:true`, `persistenceReady:true`, `stateVerified:true`, `identityVerified:true`, and `activeModal:false`.
- Unknown or missing safety signals block candidate selection rather than being treated as safe.
- The live observer still cannot verify account identity, cloud persistence or trusted live-state freshness; no executor is enabled.
- CI run [#131](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47336539028) passed 58/58 tests and all source/bundle/artifact checks.

## Analysis 050 — tax-accountant marginal value

Detailed report: [Analysis 050](../analyses/050-tax-accountant-marginal-value.md).

- Each level adds 6 percentage points to the combined extra tax discount, capped at 45%.
- Added a strict before/after tax-profile helper that measures the combined idle-cash-tax and operating-overhead reduction, while accounting for purchase cost reducing balance/net worth.
- Max level, cap, affordability and incomplete inputs fail closed. This is advisory only; no purchase or RPC is enabled.
- CI run [#134](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47336886071) passed 60/60 tests and all source/bundle/artifact checks.

## Analysis 051 — fee-reducer marginal value

Detailed report: [Analysis 051](../analyses/051-fee-reducer-marginal-value.md).

- Fee multiplier is `max(0.3, 1 - level × 0.1 - (crisisRadarVip ? 0.2 : 0))`; the luxury market-fee factor remains a separate layer.
- Added a marginal calculator based only on explicitly expected trading fees per hour. It handles the fee floor, zero volume, max level and affordability.
- No market trades, purchases or RPCs are executed.
- CI run [#138](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47337276066) passed 62/62 tests and all source/bundle/artifact checks.


## Analysis 052 — browser runtime evidence boundaries

Detailed report: [Analysis 052](../analyses/052-browser-runtime-evidence-boundaries.md).

- The observer now records browser visibility, the browser's online hint and document readiness.
- These are diagnostics only: online does not prove backend reachability, and document readiness does not prove cloud hydration or fresh game state.
- Busy/modal, authenticated identity, cloud persistence and live game-state verification remain unknown.
- Tests cover known and unknown browser signals. No private React internals, token extraction, RPCs, clicks, purchases or state mutation were added.
- The scheduler remains fail-closed and no executor is enabled.
- CI run [#145](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47338998245) passed source syntax, unit-test step, browser bundle, bundled syntax and artifact upload.


## Analysis 053 — company operating economics and hiring marginal value

Detailed report: [Analysis 053](../analyses/053-company-operating-and-hiring-marginal-value.md).

- Added all five company sector inputs, deterministic 15-minute macro calculation, health decay and the source-level enhancement chain.
- Added a pure company operating model for gross revenue, payroll and capped net profit.
- Added employee-hiring marginal value using the exact nonlinear hiring-cost formula. The cost scale depends on current employee count, not the requested batch size.
- Hiring payback is explicitly current-macro-phase-only; the persisted company revenue field uses a distinct helper, so this is not a long-horizon or server-confirmed result.
- No company actions or RPCs are executed. Trusted ownership, fresh server state and persistence reconciliation remain required before any action.
- - GitHub Actions run [#158](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47340256215) passed all 72/72 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 054 — company division upgrades and maintenance marginal value

Detailed report: [Analysis 054](../analyses/054-company-division-and-maintenance-marginal-value.md).

- Division cost uses the current level: `round(foundingCost × 0.28 × 1.66^(currentLevel-1) × VIP factor)`; the handler caps levels at 50.
- Product/marketing/efficiency add 2 health; legal adds 6. Added a before/after marginal profit helper.
- Maintenance restores health to 100 and costs `max(25,000, round((revenuePerSec×12 + sharePrice×18)×max(5,100-effectiveHealth)/100))`. Added a reserve-aware maintenance ROI helper.
- Both models are advisory, current-macro-phase-only, and do not execute company actions or RPCs.
- - GitHub Actions run [#162](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47340715649) passed all 77/77 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 055 — company dividend policy cashflow

Detailed report: [Analysis 055](../analyses/055-company-dividend-policy-cashflow.md).

- Growth policy: 42% founder payout / 16% public dividend; balanced: 56% / 24%; generous: 70% / 32%.
- Founder cashflow combines direct founder payout and a separate share-dividend component; the founder share ratio is capped at 40%.
- Added a read-only policy comparator. It does not model retained treasury, valuation growth or total long-term wealth, so it cannot decide the best growth policy.
- Policy mutation remains disabled because the visible callback's database write is detached and best-effort.
- - GitHub Actions run [#165](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47341054226) passed all 80/80 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 056 — company HQ, branch and executive investment value

Detailed report: [Analysis 056](../analyses/056-company-enhancement-investment-value.md).

- Added source cost/effect catalogues for HQ upgrades, six branches and CFO/CTO/CMO executives.
- Added a shared current-phase marginal-profit calculator with VIP cost discount and reserve checks.
- HQ/branch/executive actions remain `best_effort_hold`: their inspected database writes are detached/best-effort, so no unattended action is allowed.
- Share-price valuation bonuses are not counted as recurring cash income.
- - GitHub Actions run [#168](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47341395655) passed all 82/82 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 057 — time-weighted company strategic decisions

Detailed report: [Analysis 057](../analyses/057-company-strategic-decision-value.md).

- Added source-aligned R&D, viral marketing and regional expansion decision models.
- Integrates marginal profit across the exact active window and splits at 15-minute macro boundaries.
- Applies source cost, Tycoon VIP discount, health effect, reserve and cooldown/active-decision guards.
- Results remain `best_effort_hold`; no decision launch or RPC is enabled.
- - GitHub Actions run [#172](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47341747271) passed all 84/84 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 058 — corporate contract expected value

Detailed report: [Analysis 058](../analyses/058-company-contract-expected-value.md).

- Added expected-value calculations for local supply, regional project and sovereign mega tender.
- Includes exact capital/payout/treasury/duration/risk formulas, executive and legal modifiers, macro effects, failure refund and separate treasury/equity estimates.
- The start state is local-only and claim settlement uses client-side randomness plus best-effort persistence. Contract automation is explicitly disabled.
- - GitHub Actions run [#176](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47342223654) passed all 87/87 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 059 — company founding value

Detailed report: [Analysis 059](../analyses/059-company-founding-value.md).

- Added five-sector founding calculator with exact VIP cost factor, ownership caps, initial treasury, revenue, share price, shares and founder cashflow.
- Initial persisted revenue uses `S_`; current-phase operating profit uses `x_`. The two are not interchangeable.
- The founder callback uses an awaited database insert with refund on failure, a stronger persistence path than best-effort company enhancement actions.
- The model remains advisory and does not create a company or mutate game state.
- - GitHub Actions run [#183](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47342914301) passed all 90/90 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 060 — social economy: robbery, gifts and player interactions

Detailed report: [Analysis 060](../analyses/060-social-economy-robbery-gifts-player-interactions.md).

- Robbery model covers source success modifiers, loot bounds, failure fine, revenge ticket cost, target shield and per-target cooldown.
- Gift sending is a cash outflow that grants a 20-minute shield; it is not a profit action. Incoming gifts are credited as actual one-time receipts.
- Incoming social settlement distinguishes gifts, compensation from blocked robberies and losses from successful robberies. Processed interaction IDs are deduplicated in a 60-ID rolling window.
- Offline local-save support is distinct from social APIs: robbery, cash gifts and inbox synchronization explicitly require internet.
- Loan mechanics remain out of scope. Social calculations are advisory and do not execute player interactions.


- - GitHub Actions run [#194](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47345567139) passed all 94/94 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.

- Robbery DDA helper verified: 0 losses = 0%, 1 = 5%, 2 = 16%, 3 = 26%, 4+ = 32% extra success chance.

- GitHub Actions run [#197](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47345777177) passed all 95/95 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.

- Local-save behavior verified in source: localStorage save, safe backup and per-user save keys; changed visible state is checked every 8 seconds, with a pagehide flush. Social actions remain separately online-only.

- Cloud reconnect behavior verified: the sync hook listens for the browser `online` event, hydrates/checks cloud state, and calls `save_player_progress` with stale-overwrite protection. This confirms local-first saving followed by reconnection sync.


## Analysis 017 — Post-update source drift and income model changes

Detailed report: [Analysis 017](../analyses/017-post-update-source-drift-and-income-calibration.md).

The latest owner capture identifies a new live main bundle, `index-DJJ2hNZz.js` (raw SHA-256 `b20d35343318afa7dc769197b42526578bb88f478317c60e065717df1b938938`), replacing the previously verified `index-BklVzDTD.js` baseline. The old bundle file still present at the root of the upload branch is historical baseline material, not the new live source.

Confirmed differences in the main bundle:
- The four timed global boost factors changed from 1.20 / 1.35 / 1.22 / 1.30 to 1.18 / 1.28 / 1.18 / 1.24; their combined cap changed from 1.85 to 1.65. The penalty factor remains 0.55.
- The tax-bracket table was substantially restructured. Current net-worth thresholds range from 0 to 250 billion EGP; idle-cash allowances/rates and several tier names changed.
- The tax calculation now caps idle-cash tax to the minimum of raw idle-cash tax, 35% of the passive-income input, and passive income remaining after operating overhead. The operating-overhead cap changed from 58% to 55%.
- Cashback-card wealth thresholds, cashback percentages and required gold grams changed across the upper tiers.
- The visible founder/public dividend policy table retains Growth 42%/16%, Balanced 56%/24%, and Generous 70%/32%. This does not validate the missing lazy company handlers.
- The inspected passive-base expression still uses project income with +5% per synergy level, owned company-stock dividends and nonnegative external company dividends; this is only a narrow main-bundle finding.

The calibration report is not usable as a complete baseline: saved passive income is null, base/global/effective income are invalid, visible income lines are empty, and only an external company dividend/sec value of 15,575 was observed. The diagnostic reports source compatibility `needs_revalidation`, 16 changed formula probes, 0/11 adapters verified, 22 lazy chunks not observed and 3 added-unknown scripts. The current capture therefore does not establish complete source or formula coverage.

All source-dependent gameplay actions remain disabled pending lazy-chunk recovery, adapter revalidation and a fresh complete income calibration. See Analysis 017 for exact before/after tables and the next evidence request.


## Analysis 018 — Lazy company and financial source

The 2026-12-05 05:05 lazy export contains 22/22 files with no download failures. It confirms the player-company row schema, companyEnhancements map normalization, operating-profit formula and 1.5m/sec net-profit cap. The existing company helper currently uses a 25m/sec cap, and the observer omits several company row fields; the enhancements map is already present in the snapshot. These are tracked as concrete implementation tasks; no gameplay execution is enabled. See analyses/018-lazy-company-financial-tax-source.md.


## Analysis 046 — Complete lazy-source capture and company schema (2026-12-05)

The new lazy export reports 22 expected / 22 downloaded / 0 failed and contains 22 unique resource sections. The chunks import the current `index-DJJ2hNZz.js` bundle. The company panel identifies four enhancement keys: `productLv`, `marketingLv`, `efficiencyLv`, and `legalLv`. Enhancement state is read from `companyEnhancements[companyId]`, separately from management state containing HQ level, branches, executives, decisions, contracts and dividend policy.

The financial summary and stages/tax modals consume normalized financial/tax fields; they do not define the calculations that produce them. Exact enhancement formulas, costs, caps and mutation handlers still require tracing in the new main bundle and persistence layer. The lazy capture resolves the missing-chunk gap for these 22 listed resources, not necessarily every resource in the app. No adapter is re-enabled and gameplay execution remains disabled. See `analyses/046-complete-lazy-source-and-company-schema.md`.


## Analysis 063 — current source capture (2026-12-05 14:38 UTC)

Detailed report: [Analysis 063](../analyses/063-current-game-source-2026-12-05-1438.md).

The latest two-part owner export identifies `/assets/index-BYe1eSQ7.js` (raw SHA-256 `e983c6d1c4110ac26fd9f3f45faba2a3e5f9d12d7abf59f0e2b9d7ec2b087142`) and 24 script resources (main + 22 Vite lazy dependencies + Workbox). The previous `index-DJJ2hNZz.js` current-build baseline is superseded. The new 24-script raw SHA-256 manifest is pinned in `automation/current-game-source-baseline.mjs`; the company panel now requires `PlayerCompaniesPanel-B_EqbQza.js`.

Confirmed current formula changes include the 18% top Meeza cashback tier, 2.5m/sec owned-company-stock dividend cap with diminishing returns after 200k/sec, current 5.5 passive cap and wealth penalty, 55% tax-overhead cap, and the 45% gold-value idle-cash exemption. The current company sector values and dividend policy rates are documented in Analysis 063. The current social source also required corrections: target luxury defense is 2.5% each capped at 24%, the source loot ceiling resolves to 120m, outgoing gifts cap at 500m, and incoming theft losses are capped at 5% of current cash with Royal Vault reducing the actual loss to 25% and extending the shield to 45 minutes.

The root component's static hook layout remains active crisis index 6 and Flash event index 9. Current source parser, manifest, adapter map, hook fixture, social model and tests were updated. CI run [#592](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47533825546) passed **227/227 tests** and all syntax, browser-bundle and artifact checks; artifact [15938133298](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47533825546/artifacts/15938133298).

This is static source and CI verification only. Live owner-side diagnostic validation is still required before confirming 11/11 adapters or enabling any game action. No gameplay actions or financial transactions were executed; no changes were merged to `main`.
