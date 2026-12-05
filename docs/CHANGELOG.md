

## Analysis 004 — EGP Empire Blueprint V4 (Whales, Steal, Gifts & Caps)
- Date: 2026-12-04.
- Reported size: 1,725.8 KB, +26.5 KB versus V1–V3 (1,699.3 KB); no hash/build ID proves a deployed version change.
- Global caps xi/Gd and company profit cap Fs regex searches still NOT FOUND; values unresolved.
- Wealth progression stages 12–25 captured, partial stage 26; extra requirements at stages 20–25 include profitable trades, luxury ownership and stage-25 clan donation >=1m.
- Social hook exposes steal bounds/chance, scouting, espionage, steal and gift handlers; actual steal formulas/outcome body not supplied. Gift success message says 20-minute recipient shield; same-player support blocked for 10 minutes.
- Fh staged fine formula: first portion up to 35% positive balance, then up to 15m extra; Jd/gi and caller unknown.
- Company formulas: hostile threshold 51% of a 40% share tranche; 15% buyback premium; additional share issue ~25% supply (2k–50k) and 4% fee; acquisition price 1.2x market cap bounded 2.5m–800b; buy/sell public share exponential slippage and 2.5% fee factors; company sale valuation and health decay helpers.
- Royal luxury level normalization 1–5 and auction buff caps/expiry bounds.
- Bank loan/luxury internals, server authorization, gift transfer details, and steal limits/outcomes remain unknown.
- Detailed report: analyses/004-egp-empire-blueprint-v4.md
- Next baseline: Analysis 004; preserve prior reports.

## Cross-version caution
- V4's larger reported size is a meaningful artifact difference, but without a hash, version identifier, or full raw bundle it is not sufficient to prove a new deployed build.


## Analysis 005 — EGP Empire Blueprint V5 (Steal, Gifts, Loans, Royal & Stages 26–35)
- Date: 2026-12-04.
- Reported size: 1,725.8 KB, same as V4; no hash/build ID proves a separate deployment.
- Added steal chance formula, loot bounds/failure fine, steal gates and interaction side effects; unresolved $m, CE, Hx and server enforcement.
- Added economic espionage fee/scout timing (+6 percentage points for 10 minutes) and gift validation (1,000 EGP minimum, 10-minute repeat block, 20-minute shield success message); authoritative transfer remains unverified.
- Captured three static loan products and terms: starter 5%/min, expansion 8%/min, sovereign 12%/min; actual loan lifecycle and rescue implementation still missing.
- Completed wealth stages 26–35 and ordered gate algorithm; stage 35 threshold 1e93, 75 profitable trades and 15 luxury items.
- Added card tier 9 Imperial Black (15T, 22% cashback, 18,000g).
- Captured gi=1e300, save-owner key and FNV-like/Base64 helpers; not cryptographic proof.
- Detailed report: analyses/005-egp-empire-blueprint-v5.md.
- Next baseline: Analysis 005; analysis-only until explicit «خلصت».


## Analysis 006 — EGP Empire Blueprint V6 (Loans, Steal, Gifts & Money Transfers)
- Extraction timestamp: 2026-12-02 20:40:07 UTC; reported size 1,725.8 KB, same as V4/V5.
- Explicitly confirmed hook-return names: takeBankLoan, repayBankLoan, rescueActiveLoanWithGems, applyStealOutcome, applyGiftSent, applyIncomingInteractions.
- Search positions for loan IDs are reported, but the corresponding object literals and function bodies are not included.
- No new loan terms, interest/repayment/default/rescue behavior, transfer mutation, incoming reconciliation, or server authority is established.
- Detailed report: analyses/006-egp-empire-blueprint-v6.md.
- Next baseline: Analysis 006; analysis-only until explicit «خلصت».


## Analysis 006 — V6 source-block addendum
- Added achievement reward catalogue (21 entries), 17 wealth-rank thresholds, five company sectors and their founding/revenue/payroll parameters.
- Added deterministic 15-minute sector macro cycle with phase multipliers +28%, +10%, -12%, and -24%.
- Recorded partial local handlers for referral gem rewards, daily grand chest, financial-policy cooldown and official compensation; server sync internals remain unavailable.
- Loan, executive and contract catalogues repeat earlier analyses; financial transaction handler bodies remain unprovided.
- Wire-cutting puzzle rules are captured without assigning an unproven crisis type.


## Analysis 007 — EGP Empire V6 God Mode
- Date: 2026-12-04.
- Reported size: 1,735.5 KB, +9.7 KB versus Analysis 006; no hash/build ID proves a distinct deployed release.
- Added diamond-fever ×2.1 and combo UI evidence; exact activation/stacking logic remains unknown.
- Added tx quantizer and Gu state-fingerprint composition, plus anti-cheat/leaderboard component inputs; no secure or server-authoritative anti-cheat enforcement is proven.
- Confirmed nine crisis IDs and generator linkage for vault_wire_defuse; quick-math, virus-firewall and audit details remain incomplete.
- Added six flash-event templates and configured durations/click/passive multipliers; scheduler and price mutation logic remain unknown.
- Added Black Swan warning UI, partial weighted wheel prizes, achievement/daily-wheel hook names, luxury/social modal wiring and 10% auction-buff defense mapping.
- Loan/steal/gift handler bodies, royal-luxury catalogue/formulas, full wheel odds and server authority remain unresolved.
- Detailed report: analyses/007-egp-empire-blueprint-v6-god-mode.md.
- Next baseline: Analysis 007; analysis-only until explicit «خلصت».


## Analysis 008 — EGP Empire Blueprint V7 (Actual Function Definitions)
- Extraction timestamp: 2026-12-02 20:41:31.619Z; reported size 1,725.8 KB, matching Analysis 006 and Analysis 005.
- Six target symbols each have three candidate positions, but only one source block was provided.
- The displayed source is React event/runtime infrastructure; matching minified identifiers are false positives in this excerpt, not verified game handlers.
- Candidate regions around 1.10–1.14 MB and 1.67–1.71 MB were not separately shown, so actual game definitions may still exist there.
- No new loan, repayment, rescue, steal, gift or incoming-interaction implementation was verified.
- Detailed report: analyses/008-egp-empire-blueprint-v7-actual-functions.md.
- Next baseline: Analysis 008; analysis-only until explicit «خلصت».


## Analysis 008 — V7 Block 2 addendum
- Received a second source window for the same V7 extraction; no new bundle size/hash/build ID was supplied.
- Corrected the first-block-only false-positive finding: the React runtime block remains a false positive, but Block 2 contains the actual game-hook callback assignments for applyStealOutcome, applyGiftSent, applyIncomingInteractions, takeBankLoan, repayBankLoan and rescueActiveLoanWithGems.
- Loan creation: principal is net-worth-based and tier-bounded; origination fee is withheld from cash proceeds while amountOwed starts at full principal. Repayment is full-only and starts a five-minute reborrow cooldown.
- Gem rescue spends Na.LOAN_RESCUE, freezes interest via interestFrozen and extends dueAt by four minutes; actual gem cost and interest/default implementation remain unresolved.
- Sender gift application grants a 20-minute shield. Incoming gift/steal reconciliation, including 5%-of-running-cash steal loss cap and 75% Royal Vault reduction, is now visible client-side; server authority remains unproven.
- Added wheel prize effects, royal-luxury buy/upgrade flow (level cap 5), chest/mission local dedupe, whale-pass/referral rewards and official-compensation local application.
- Detailed addendum: analyses/008-egp-empire-blueprint-v7-actual-functions.md. Continue analysis only until explicit «خلصت».


## Analysis 008 — V7 Block 3
- Added top-level integration/call-site evidence and confirmed short minified identifiers are reused across lexical scopes; Block 3's Cc/Ua/Lr/kn/Sc/Rc are not the same meanings as the Block 2 hook handlers.
- Confirmed social/community hook wiring for the three steal/gift/incoming-interaction state callbacks.
- Recorded loanDragPerSec = amountOwed × interestRatePerMin / 60 when interest is not frozen, plus active-loan countdown/rescue/repayment UI.
- Flagged possible UI-vs-handler rounding mismatch: UI checks balance >= amountOwed; repayment handler requires balance >= ceil(amountOwed).
- Interest accrual, default/liquidation and server-authoritative transaction paths remain open. Detailed addendum is in analyses/008-egp-empire-blueprint-v7-actual-functions.md.


## Analysis 009 — V7 hostile takeover and acquisition
- Added persistent hostile-holder DB fields and legacy-schema fallback behavior.
- Recorded takeover metadata writes on qualifying share purchases and metadata clearing when the hostile holder sells below the threshold.
- Confirmed 30% reduction of the founder payout component while hostile control is active, plus a separate hostile-holder term nt × 0.35 × CT whose conversion/settlement remains unresolved.
- Recovery formula: 15% premium over hostile block value, minimum EGP 150,000; recovery clears hostile state and raises health by 10 (cap 100).
- Full acquisition: 1.2× market cap, bounded EGP 2.5m–800b; RPC-first ownership transfer with a missing-function direct-update fallback.
- Reviewed public-share buyback snippet: no explicit hostile-immunity logic is present in that block.
- Player Exchange tab/count confirmed; full trading handlers and server-side authority remain unresolved.
- Detailed report: analyses/009-egp-empire-blueprint-v7-hostile-takeover-acquisition-exchange.md.

- Noted a potential hostile-holder metadata replacement path: a different qualifying buyer can overwrite the recorded holder when its holding is at least the existing hostileShares; backend enforcement is unknown.


## Analysis 010 — V8 RPCs, promo codes and gem rewards
- Added client-visible inventory of 16 Supabase RPC names and 21 table names.
- Documented public promo and store/compensation code redemption preconditions and RPC response handling.
- Recorded VIP entitlement cache keys, UID check, selected bundle/gem/Whale Pass normalization, and a hash-like entitlement mapping with security meaning unresolved.
- Added 10 gem-service prices and traced company promotion/healing, instant clan creation and royal clan feast wrappers.
- Recorded Whale Pass daily reward wrapper, a nearby 3-minute x1.5 click / x1.35 passive boost helper, and partial VIP admin order/code/compensation flows.
- Server SQL, RLS, promo validation/expiry, gem charge/refund behavior, full admin authorization and truncated catalogue sections remain open.
- Detailed report: analyses/010-egp-empire-blueprint-v8-gem-codes-promos-rpcs.md.

### V8 follow-up extraction
- Added VIP/compensation-code admin creation, VIP order approval/rejection and supporter-wall partial-delivery paths.
- Added public gift-code normalization/authentication and `Cd` redemption call path, including server-gem synchronization and already-claimed/expired responses.
- Recorded eight hardcoded one-time compensation entries, achievement threshold constants and deterministic 15-minute sector revenue phases.
- Backend authorization/RLS, promo RPC implementation, grant authority and atomicity remain open.


### V8 follow-up — gem RPC wrappers and referral rewards
- Added exact client argument shapes and guards for `spend_gems`, `claim_free_game_gems`, and `redeem_public_promo_code`.
- Recorded referral welcome (+5 gems), per-referral (+10), milestone (+20 at 3; +100 at 10) calculations and `whale_daily` reward source.
- Clarified that local reward mutation precedes RPC synchronization; server validation, rollback, anti-abuse controls and SQL behavior remain unverified.

### V8 follow-up — company/social callback implementation details
- Added founder-only hostile-takeover recovery sequence: local cost deduction, +10 health, hostile-holder field clearing, remote update and local refund on failure.
- Added contract settlement outcomes: 45% invested-capital recovery on failure; expected payout, treasury reward and share-bump reporting on success.
- Added DDA-based steal-chance adjustment, revenge +0.25, 0.88 cap, target shield/cooldown checks and interaction insert fields.
- Helper formulas and server-side enforcement remain unresolved.

### V8.1 UI sub-chunks — VIP store, vault opening and referrals
- Recorded referral UI rewards (+5 welcome, +10 inviter per referral, +20 at 3 and +100 at 10) and Google sign-in/link-sharing flow; backend qualification and payout are unverified.
- Recorded vault seven-tap reveal, 80 ms debounce, four rarity presentation tiers, `guaranteedRarity` selector input and reward callback fields; odds, dry-streak rules and credit persistence remain unknown.
- Added VIP store action map for Whale Pass, Royal Luxury, company services, broadcasts, code redemption and admin/payment-order UI. Product economics and authoritative fulfillment remain unresolved.


### V9 Full X-Ray — Part 1
- Added the 21-file lazy-chunk inventory and documented save-merge conflict selection, including the higher-bankruptcy-count branch and 0.5% wealth comparison tolerance.
- Added two click upgrades, three special skills and three passive projects newly visible in the V9 catalogue; reconfirmed six generic market asset initializers and captured the first partial public-stock row.
- Recorded vault/DDA as open extraction targets; no V9 vault implementation or DDA formula was present in this part.
- Bundle is 1363.0 KB versus prior V8 1725.8 KB, but chronology and feature-removal conclusions remain unproven without build metadata.


### V9 Full X-Ray — Part 2
- Completed the visible 14-entry global-stock catalogue and documented the stock-state initializer.
- Recorded wealth-dependent interpolation for lossChance/volScale/bearBias and the price-relative stock updater, including event shocks, random volatility, bounds and rounding.
- Added DDA curves and loss-counter update behavior while leaving their semantics/call sites unresolved.
- Documented vault-state defaults/normalization, pending-vault and slot limits, 30-minute boost cap, DDA normalization and dry-streak modal wiring.
- Added six visible daily-wheel entries and reconfirmed the six flash templates; full wheel contents and selection logic remain unknown.
- Corrected the Part 1 BTC base-price conversion: `435e4` is 4,350,000, not 43,500.

### V9 Full X-Ray — Part 2 continuation: anti-cheat and leaderboard
- Added the `Zd` composite player-state fingerprint inputs and identified the missing quantizer/helper definitions.
- Recorded the 95% local-vs-cloud `totalEarned` stale-overwrite guard, conditional on the visible bankruptcy/forced-path logic.
- Traced client-side `br(...).allowed` checks into the `save_player_progress` RPC path and its explicit rejection/server-truth response handling.
- Confirmed the community/profile hook receives `antiCheatFlagged`, without inferring an enforcement consequence.
- Recorded partial fever/combo JSX showing ×2.1 copy; operational click/fever behavior remains unprovided.
- Taxes, stages, companies, clan wars and auctions were not covered by the actual excerpts received in this continuation. Backend anti-cheat, RPC SQL/RLS and helper definitions remain open.

### V9 Full X-Ray — Part 2 continuation: anomaly screening, tax and companies
- Added anomalous-player analytics evidence: flagged rows are excluded from the visible today-leaders list; admin UI identifies old records above 50T EGP and presents a confirmation cleanup action. Permanent deletion is not proven.
- Documented the Ct idle-cash tax and operating-overhead equations, including investment shield thresholds, gold exemption bonus, VIP multiplier, extra-discount clamp and rate caps.
- Recorded feature-unlock click/earned thresholds; full 20-stage definitions remain unavailable.
- Traced founder company buyback and RPC-first sale paths, including the 2,000-share minimum and conditional direct-delete fallback.
- Explicitly marked max-owned-company cap, dividend cap/formula, company sale valuation, clan wars, auctions, tax brackets/policies and backend authority as unresolved.

### V9 Full X-Ray — Part 2 continuation: anomaly cap, company trading, clans, auctions and royal luxury
- Added the admin >50T EGP anomaly warning and `isAnomalous` exclusion from visible today-leaders; the cleanup action implementation and actual deletion semantics remain unknown.
- Traced the player-company share-buy client flow, including quote/reservation/refund, `trade_player_company_shares` arguments, server-returned state fields and missing-RPC fallback.
- Added clan-war weekly-row lookup, three-minute fetch throttle, periodic/visibility refresh and local two-day synthetic matchup fallback; battle scoring and rewards remain unprovided.
- Catalogued ten visible relic auction entries with their tiers, minimum bids, durations and advertised passive/tax/market-fee perks; auction lifecycle and settlement remain unknown.
- Recorded royal-luxury level normalization (1–5), active auction-buff caps (passive 60%, tax 35%, fee 40%, defense 25%) and eight-day expiry horizon.
- Recorded achievement/daily-grand-chest claim API names only; handler bodies and reward tables are absent.
- Detailed report: `analyses/011-egp-empire-full-xray-v9-part-1.md`, sections 27–34. Analysis-only until explicit «خلصت».


### V10 UI GPS Map — Part 1: navigation, vault tray, markets and upgrades
- Mapped bottom navigation and feature-gated routes for click, projects/upgrades, markets, companies and community/wealth.
- Documented FX vs bank/loans sub-tab routing and the child component's exposed data/action props.
- Documented player-company vs global-exchange routing and the values passed to the player-company component, without inferring missing cap/dividend formulas.
- Recorded vault-tray visibility conditions and pending-vault/slot, boost, gem and open/start/skip/claim callback wiring.
- Recorded conditional profile/property-market, gems and VIP header shortcuts.
- Marked Flash Shop, upgrade catalogue/effects, tax-policy definitions/cooldown and vault callback/reward logic as absent from the supplied windows.
- Detailed report: analyses/011-egp-empire-full-xray-v9-part-1.md, sections 35–41. Analysis-only until explicit «خلصت».


### V10 UI GPS Map — Part 1 continuation: markets, stock concentration, upgrades and tax policy
- Recorded API exposure for daily Flash offer purchase and clan-solidarity vault claim, without inferring unseen handler behavior.
- Added FX sell-to-EGP and bulk USD/EUR/SAR-to-gold UI controls; the conversion gate's local variable remains undefined.
- Captured client maintenance-status polling/cache behavior and its 15-minute freshness / 15-second admin forced-refresh intervals; backend enforcement remains unknown.
- Documented the global-stock UI's stated 25% single-stock concentration ceiling, buy-button disable state and displayed per-second dividend estimates.
- Mapped upgrade categories and progressive visibility/affordability calculations; $f formula, purchase handler and effect application remain absent.
- Recorded tax-modal cooldown display and onSelectPolicy callback result contract; policy definitions and persistence remain unresolved.
- Detailed report: analyses/011-egp-empire-full-xray-v9-part-1.md, sections 42–47. Analysis-only until explicit «خلصت».


### V10 UI GPS Map — Part 2: companies, daily rewards, clans, profile and auctions
- Added the player-company panel's discovery/sorting, founder-share label, tabs, employee controls and enhancement-level display cap.
- Recorded company exchange props and 900,000-EGP sector-cycle index without inferring the company cap or dividend formula.
- Traced daily claim and wheel callback flow; documented that the jackpot near-miss adjustment is applied to the animation after local prize selection.
- Added clan UI's weekly 48-hour war, solidarity vault, weekly chest and advertised seven-day treasury/tax-shield reward, with mechanics explicitly unresolved.
- Mapped profile/luxury and target-player action callbacks, including the UI's 3% luxury sale-commission label.
- Recorded auction bid-mode calculations (1.0×, 1.25×, 1.6×) and local affordability check; server bid lifecycle remains unknown.
- Detailed report: analyses/011-egp-empire-full-xray-v9-part-1.md, sections 48–54.



### V11 Dragon Final tables — sectors, company expansion and stages
- Documented five company sectors and their base founding/economic values.
- Captured deterministic four-phase sector rotation using a 15-minute timestamp bucket; corrected prior 900,000-EGP interpretation.
- Added executive modifiers, contract/tender requirements and multipliers, HQ levels and branch bonuses.
- Recorded visible stage gates 16–35, including profitable-trade/luxury counts and stage-25 clan donation requirement.
- Flagged missing stages 1–15, truncated stage helper/temporary-decision list, and absent full luxury array.
- Flagged JavaScript Number precision risk for stage thresholds above 2^53−1.
- Detailed report: analyses/011-egp-empire-full-xray-v9-part-1.md, sections 55–59.


### V12 — Card ranks, cashback and Power Fantasy X-Ray
- Added the 17-rank net-worth ladder and its threshold lookup/progress calculation.
- Recorded visible bank-card tiers 0–7, their cashback percentages and required gold; marked tier 8 as truncated and did not extrapolate its cashback.
- Recovered the visible stage resolver's wealth-plus-extra-requirements gating, including profitable-trade/luxury checks and the beginning of a company requirement.
- Mapped Power Fantasy state into the vault tray, including the active ×1.5 display, separate vault-boost inputs and exposed 500-click target.
- Cashback settlement, card acquisition, Power Fantasy activation/reward/stacking and full stage requirement logic remain unresolved.
- Detailed report: `analyses/011-egp-empire-full-xray-v9-part-1.md`, sections 60–63. Analysis-only until explicit «خلصت».


### Analysis 012 — Main entry bundle core-engine X-Ray
- Inspected `index-BklVzDTD.js` (blob SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`), a large minified Vite/React entry bundle with substantial core game logic and 22 lazy-loaded feature chunks.
- Recovered stages 1–35 and all four possible stage requirement checks.
- Recovered all ten bank-card levels and corrected the metric: card tier thresholds use `totalEarned`, not net worth.
- Confirmed cashback is applied as a shared earnings multiplier, not a visible purchase refund.
- Resolved Power Fantasy: 3-minute start window, click ×1.5, passive ×1.35.
- Recovered click formula, hype/fever, criticals, auto-clicker and passive income loop.
- Found a rolling click-rate and regular-interval guard, which constrains naive automation.
- Confirmed local saves and cloud RPC names; server-side rules and lazy-loaded feature logic remain to inspect.
- Detailed report: `analyses/012-main-bundle-core-engine.md`. Analysis only until explicit «خلصت».



## Analysis 013 — Main bundle lazy-chunk inventory
- Re-read the repository state and Analysis 012 before continuing; no prior findings were discarded.
- Parsed the stored `index-BklVzDTD.js` dependency map and extracted 22 literal lazy-loaded JavaScript asset filenames.
- Added an initial filename-based classification for the 22 assets, while marking their actual implementation behavior as unverified.
- Recorded the key evidence limitation: repository bundle filenames do not prove the active live deployment uses the same bundle or chunk hashes.
- Created detailed report: `analyses/013-main-bundle-lazy-chunk-inventory.md`.
- Next: verify the live main bundle and fetch/hash its actual dependencies through the game's browser context. Analysis-only until explicit «خلصت».


### Analysis 014 — Audit of uploaded live extraction
- Read the 1.5 MB extraction directly from GitHub.
- Confirmed the main bundle exactly matches the existing stored main bundle (1,395,736 characters).
- Rejected all 22 supposed dependency bodies: each is the same 6,880-byte HTML shell, caused by a duplicated `/assets/assets/` URL.
- Documented the corrected sibling URL construction `new URL(name, mainUrl)` and response checks.
- Detailed report: `analyses/014-live-extraction-audit-and-url-fix.md`. Re-fetch real chunks before analysis; analysis-only until explicit «خلصت».



## Analysis 015 — Verified live lazy-chunk recovery
- Date: 2026-12-04; extraction timestamp 08:19:03.563Z.
- Read the new 1,854,834-character extraction from GitHub (blob SHA `2d6d6b2381fcccd640c0d3031a699f19edfdb9a7`).
- Verified 23 manifest entries (main + 22 dependencies): all HTTP 200, JavaScript content type, valid=true, and unique SHA-256 hashes.
- Confirmed the main bundle is an exact match for the stored Analysis 012 main source; no new main-engine revision is established.
- Recovered and mapped the real lazy-loaded feature chunks. Highest growth-analysis priority: PlayerCompaniesPanel; next: DailyRewardsModal and VipStoreModal/Whale Pass; then auction relic ROI and stage/tax/financial/vault surfaces.
- Recorded callback/UI findings separately from unverified handler and server behavior.
- Rejected prior HTML fallback downloads from Analysis 014; the new extraction contains real JavaScript.
- Detailed report: `analyses/015-verified-live-lazy-chunk-recovery.md`.
- Continue analysis only until explicit «خلصت»; do not implement bot actions yet.


## Analysis 016 — Company automation integration trace (part 1)
- Mapped the PlayerCompaniesPanel callback surface to the main-bundle company hook actions.
- Confirmed live company management is gated on the authenticated Google-linked user.
- Confirmed company operations use backend reads/updates and RPCs with local reserve/refund handling; future automation must reconcile server state and never blindly retry financial actions after timeouts.
- Recorded initial model leads: sector-cycle revenue multipliers, six-hour health decay intervals, maintenance-cost helper and valuation/profitability inputs.
- Detailed report: `analyses/016-company-automation-handler-trace-part-1.md`.
- Next: recover exact action costs/effects, payroll, maintenance, HQ/branch/executive modifiers, dividends and contract settlement. Analysis only until explicit «خلصت».


## Analysis 017 — Company economics and action-settlement audit
- Date: 2026-12-04.
- Traced main-bundle company formulas and handlers for operating profit, health decay, maintenance, employee hiring, division upgrades, HQ, branches, executives, strategic decisions and contracts.
- Confirmed the contract claim path uses client-side random outcome and best-effort database updates; do not automate without backend confirmation.
- Confirmed branch, executive, strategic-decision and dividend-policy handlers can report local success despite best-effort persistence failures.
- Classified company actions by unattended-execution safety and documented why local toast/cache is not proof of server completion.
- Detailed report: `analyses/017-company-economics-and-settlement-audit.md`.

## Automation bootstrap — branch automation-v1
- Owner authorized autonomous analysis/design/implementation after final file submission.
- Created isolated branch `automation-v1`.
- Added `automation/dragon-engine.js` v0.1.0-dev: read-only save/cache observer with panel, start/stop and refresh.
- Added `automation/README.md` with Android/Eruda installation steps and safety gates.
- This milestone does not execute game actions; action adapters are deferred until their exact persistence and verification behavior is proven.


## Analysis 018 — Dragon-bot reference audit
- Audited the existing `Dragon-bot` script as a reference only, not a code baseline.
- Documented fragile React Fiber/private-prop access, fabricated pointer-event fields, broad localStorage cache scanning, fixed company estimates and tightly coupled scheduler/executor design.
- Retained useful concepts (controls, logs, cooldowns, serialization, priorities and ROI) for clean reimplementation.
- Detailed report: `analyses/018-dragon-bot-reference-audit.md`.


## Analysis 019 — Daily streak and lucky wheel
- Traced the seven-day streak catalogue, cash formula, gem sync path, streak rescue cost and day-7 guaranteed legendary vault.
- Traced all eight wheel prize weights and client-side reward application.
- Classified free daily claim and wheel as priority candidates pending cloud/server persistence verification; gem rescue remains disabled by default.
- Detailed report: `analyses/019-daily-streak-and-wheel-audit.md`.


## Analysis 020 — Core income and project economics
- Captured exact project purchase cost: floor(baseCost × costMultiplier^currentLevel), unlock and max-level checks.
- Traced base click power, passive project income, passive synergy, company dividends, auto-clicker contribution, net passive income and card cashback/gold requirements.
- Documented the need to use marginal net income and time-weighted temporary boosts in the new optimizer.
- Detailed report: `analyses/020-core-income-and-project-economics.md`.


## Analysis 021 — Cloud save and reconciliation
- Traced authenticated `save_player_progress` RPC packaging, cloud hydration, stale-overwrite guards and sync-status handling.
- Distinguished awaited regular saves from fire-and-forget page-hide keepalive attempts; only the former's successful response or a fresh hydration can confirm durability.
- Added scheduler rules to pause spending while cloud state is uncertain and reconcile before retries.
- Detailed report: `analyses/021-cloud-save-and-reconciliation-audit.md`.


## Automation core and CI
- Added pure, browser-independent economy helpers for exact project cost, base click/passive income, auto-clicker gross contribution, payback and reserve-aware candidate ranking.
- Added seven Node.js unit tests and a GitHub Actions workflow that checks browser bootstrap syntax and runs the tests.
- First CI run exposed an incorrect expected value in one test; corrected the test and reran successfully. Latest run: `47301649407` (success).


## Analysis 022 — Whale Pass
- Traced 100-gem purchase, 30-day expiry extension, 25% income benefit and daily claim cash formula.
- Confirmed 2 gems are earned every third daily claim; 30 claims produce at least 7.5m EGP cash plus 20 gems, before income uplift.
- Classified active-pass daily claims as priority free reward; purchase/renewal requires gem opportunity-cost analysis.
- Detailed report: `analyses/022-whale-pass-economics.md`.


## Analysis 023 — Financial policy and tax model
- Captured exact policy multipliers, ten tax brackets, portfolio investment-shield thresholds, active-investor bonuses and 45% gold idle-cash exemption.
- Added `calculateTaxProfile` to the pure economy core and unit tests for tax/overhead/policy effects.
- Documented why aggressive policy must be selected by net incremental profit, not a fixed invested-ratio threshold.
- Detailed report: `analyses/023-financial-policy-and-tax-model.md`.


## Analysis 024 — Markets and dividends
- Traced 250 ms economy loop and ~1.5 sec market price updates with stochastic phase/volatility/surge/crash behavior.
- Captured global stock dividend catalogue, unlocks, per-ticker 25% net-worth cap, 25% per-call cash cap and transaction fee handling.
- Added dividend payback and round-trip fee friction helpers with unit tests.
- Classified recurring dividend holdings as a priority candidate; short-term speculation and high-risk assets remain disabled by default.
- Detailed report: `analyses/024-markets-and-dividend-economics.md`.


## Whale Pass formula correction
- The store tooltip advertises +25% income, but the directly visible core income loop applies +20% from active `whalePassExpiresAtMs`. The extra 5% is unresolved; the automation will use only the verified +20% until traced.


## Analysis 025 — Free vaults
- Traced free vault generation every 500 eligible clicks, pending/slot capacity, rarity upgrade and reward formulas.
- Classified free vaults and completed free slots as priority rewards; gem-paid skips and flash-shop purchases remain disabled by default.
- Documented 14-tap rolling-window limit and prohibited fabricated trusted events/React private callback calls.
- Detailed report: `analyses/025-free-vault-economics.md`.


## Analysis 026 — Daily missions and achievements
- Traced all five daily missions, net-worth-scaled rewards, 3-gem grand chest and 45-second x1.65 boost.
- Confirmed inspect-only rival and company-development alternatives can avoid gifts/donations in principle; inspect-only counter still requires runtime verification.
- Traced single/bulk achievement claims and added pure mission reward helpers with unit tests.
- Detailed report: `analyses/026-daily-missions-and-achievements.md`.


## Analysis 027 — Daily relic auction
- Traced Cairo 21:00–22:00 schedule, wealth eligibility tiers, relic catalogue and passive/tax/fee perks.
- Verified server RPC bid path, local debit/refund behavior, overbid refund and timeout reconciliation.
- Added a conservative relic valuation helper and unit tests; automatic bidding remains gated pending live economic model and bounded verification.
- Detailed report: `analyses/027-daily-auction-and-relic-roi.md`.


## Expanded growth analysis and test milestone
- Added Analysis 024–027 covering stock dividends/market volatility, free vaults, daily missions/achievements and relic auctions.
- Added pure calculators for fee-adjusted dividend payback, round-trip trading friction, mission rewards, grand chest rewards and auction relic net value.
- GitHub Actions run `47303437953` passed browser bootstrap syntax validation and all 14 unit tests (0 failures).


## Analysis 028 — Emergency crises
- Traced all nine crisis modes, success rewards, failure penalties and short deadlines.
- Added deterministic crisis-core helpers for numbered sequences, wire order, fake invoice labels, audit answers, safe arithmetic parsing and virus selection.
- Added crisis parser/solver unit tests; live DOM geometry and event adapter remain pending.
- Detailed report: `analyses/028-crisis-mechanics-and-solver.md`.


## Crisis solver core and observer expansion
- Added deterministic crisis parsing/solving helpers for all visible puzzle types; first CI run found a wire-rule parsing edge case (rules omit the repeated noun after "then"), fixed it and reran successfully.
- Crisis core test run `47304281785`: 21/21 tests passed.
- Expanded observer with estimated net worth, assets/global shares/luxury/player-company holdings, total clicks, mission progress, daily reward/wheel state, pending/ready vaults, Whale Pass and achievement counts.
- Daily reward availability uses Africa/Cairo day key; mission progress uses the game's local-device day key.
- Observer syntax check passed in run `47304610175`.


## Daily mission date-key correction
- Corrected Analysis 026: daily missions use the device's local calendar date; daily streak/wheel use the Cairo game-day key. The observer intentionally reads these with separate date functions.


## Crisis adapter and decision scheduler
- Added DOM-only crisis adapter prototype for all nine challenge modes; it uses visible state and standard UI events, and fails closed on unknown mode or unverified timing geometry. Not yet wired into observer pending live-modal verification.
- Added decision-core scheduler that requires verified persistence, visible/online page, no active modal, explicit risk budget, reserve and auth/server gates before returning an action candidate.
- Added scheduler unit tests and syntax checks. Latest run `47305513680`: 26/26 tests passed.


## Modular browser bundle
- Refactored observer into `automation/src/observer.mjs` and added `automation/src/main.mjs` entrypoint.
- Runtime API now exposes observer controls, tested economy helpers, candidate-only planning and an optional disabled crisis adapter.
- GitHub Actions bundles a single-file browser script with esbuild, syntax-checks it, and uploads `egp-empire-automation` artifact.
- Latest build `47305977033`: all source/bundle checks passed, 26 unit tests passed, artifact upload succeeded.


## 2026-12-04 — Analysis 029
- Added explicit crisis success verification. Modal disappearance alone no longer counts as success.
- Added regression coverage for explicit success markers versus generic/empty text.
- CI run 47308683747 is pending verification.


## 2026-12-04 — Analysis 030
- Corrected observer daily mission state validation to match the game's actual local-calendar day key.
- Added pure validation helper and regression tests. CI run 47318088180 passed all 29 unit tests and browser bundle checks.


## 2026-12-04 — Analysis 031
- Observer now marks net-worth estimate as partial and surfaces whether the company cache is within the game's 18-minute normal refresh interval. Added tested freshness boundaries. CI run 47318294963 passed (30 tests and browser bundle checks).


## 2026-12-04 — Analysis 032
- Strict observer number parsing now distinguishes a true zero from missing/blank/invalid values; missing balance no longer produces a fabricated net-worth estimate. Added regression tests and explicit observer-core syntax checking. GitHub Actions runs 53 and 54 passed.


## 2026-12-04 — Analysis 033
- Decision scheduler now requires verified persistence, game state and account identity. Regression suite confirms missing trust evidence blocks candidate selection. Final CI run 47318891919 passed 32 tests and browser bundle checks.


## 2026-12-04 — Analysis 034
- Portfolio valuation now reports missing/invalid asset records instead of silently treating them as zero; absent collections and arithmetic overflow are marked incomplete. Added lower-bound display coverage. GitHub Actions run 47319437155 passed all 36 tests and bundle checks.


## 2026-12-04 — Analysis 035
- Traced daily streak and lucky-wheel callbacks. Both mutate local state through the game's persistence callback; daily streak may separately sync gems through an incompletely traced helper. Observer now reports unknown eligibility for missing/malformed reward state. Both remain observe-only pending persistence/server verification. CI run 47319691278 passed 37 tests.


## 2026-12-04 — Analysis 036
- Traced local save keys/writer, authenticated cloud hydration, awaited cloud save and fire-and-forget page-hide keepalive.
- Traced free-gem RPC wrapper and daily streak server-balance reconciliation.
- Documented that local save/owner marker and keepalive dispatch are not proof of cloud persistence or identity.
- Added [Analysis 036](../analyses/036-local-save-cloud-persistence-and-gem-settlement.md). Observer remains read-only; no RPC/live action was executed.


## Analysis 036 implementation and CI
- Observer now displays local-save presence separately from unverified account identity and cloud persistence.
- Local owner marker presence is shown as diagnostic metadata only, never as authenticated identity.
- GitHub Actions run 47320471009 passed all 37 tests, source syntax checks, browser bundle build, bundled syntax check and artifact upload.


## 2026-12-04 — Analysis 037
- Hardened observer normalization for absent/malformed assets and missing daily reward data.
- Changed missing vault arrays and Whale Pass expiry from false zero/expired values to unknown.
- CI run 47320827754 passed source syntax, all 37 unit tests, browser bundle build, bundled syntax and artifact upload.
- Live browser testing with deliberately incomplete save data remains pending.


## 2026-12-04 — Analysis 038
- Audited the actual passive-income multiplier chain against the verified main bundle.
- Confirmed project synergy affects project income only; company/stock dividends are added afterward.
- Added `calculateEffectivePassiveIncome` with separate auto-click, operating-cost, idle-tax and loan-drag components.
- Added unit coverage for multiplier order, missing inputs and bank freeze. Live decision integration remains gated.


### Analysis 038 CI verification
- GitHub Actions run 47321894769 passed all 40 tests and source/bundle checks; browser-ready artifact uploaded.
- Live game integration remains untested and no live actions were run.


## 2026-12-04 — Analysis 039
- Added exact global income multiplier helper with cashback, VIP, clan cap, temporary boost cap and penalty.
- Added the exact three-minute starter boost helper and corrected passive helper terminology.
- CI run 47322237504 passed 42/42 tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 040 — project catalogue and purchase eligibility
- Verified `Ft` catalogue fields and the actual `buyProject` callback.
- Confirmed exact exponent/floor cost rule, first-purchase unlock gate, prestige/owned-level bypass, max-level check and balance check.
- Added `evaluateProjectPurchase` read-only helper and tests for eligibility and malformed inputs.
- No live purchase, RPC or cloud-settlement claim. Server authority remains unresolved.
- Report: `analyses/040-project-catalogue-and-purchase-eligibility.md`.

- CI run #88 (`47325047910`) passed all 44 tests, source syntax checks, browser bundle build, bundled syntax check and artifact upload.

## Analysis 041 — effective click and auto-click income
- Verified and documented the exact click-value and auto-clicker formulas, including their different multiplier chains and bank-freeze suppression.
- Added `calculateEffectiveClickIncome` with tests for chain separation, floor and freeze behavior.
- Report: `analyses/041-effective-click-and-auto-click-income.md`.


- CI run #92 (`47325387642`) passed 46/46 tests, source syntax checks, browser bundle build, bundled syntax and artifact upload.

## Analysis 042 — catalogue and tax model
- Added source-aligned 25-entry upgrade catalogue snapshot (6 click, 8 special, 11 passive projects).
- Documented all 10 tax brackets and source-level tax/overhead calculation.
- Added strict verified tax-profile wrapper and tests; no live actions.
- Report: `analyses/042-upgrade-catalogue-and-tax-model.md`.

## Analysis 043 — passive project marginal ROI
- Added a source-aligned passive-project marginal net-income and payback helper.
- Includes tax and overhead deltas, synergy, multipliers and reduced balance/net worth after spending.
- Added fail-closed tests for incomplete state, unaffordability and bank freeze.
- Report: `analyses/043-passive-project-marginal-roi.md`.

- CI run #105 (`47327209855`) passed all 50 tests, source syntax, browser bundle build, bundled syntax and artifact upload.

## Analysis 044 — click upgrade active value
- Added a measured-activity click upgrade valuation helper, including incremental auto-clicker gains and session horizon.
- Kept manual and auto-clicker multiplier chains separate; added freeze and invalid-input tests.
- Report: `analyses/044-active-click-upgrade-value.md`.

- CI run #109 (`47327441202`) passed 52/52 tests, source syntax, browser bundle, bundled syntax and artifact upload.

## Analysis 045 — special upgrade audit
- Verified source formulas for auto-clicker, synergy, tax accountant, fee reducer, hype stabilizer and critical upgrades.
- Documented critical-chance and multiplier catalogue mismatches; added expected-value helper and tests.
- Documented native click rate limits; no bypass or live action.
- Report: `analyses/045-special-upgrade-effects.md`.

- CI run #115 (`47327885226`) passed 53/53 tests, source syntax, browser bundle, bundled syntax and artifact upload.


## Analysis 017 — Post-update source drift and income calibration (2026-12-05)

- Located the uploaded source parts, calibration report, diagnostic and session log on branch `New-data`.
- Identified the new live main bundle `index-DJJ2hNZz.js` and confirmed it differs from the previous `index-BklVzDTD.js` baseline.
- Recorded changed global timed-boost factors/cap, tax brackets, tax-drain cap logic and cashback card thresholds/rates/gold requirements.
- Confirmed the visible company dividend policy rates remain unchanged, without treating that as proof that company action handlers are unchanged.
- Calibration remains incomplete; 22 lazy-loaded feature chunks were not observed and all 11 source-dependent adapters require revalidation.
- Report: `analyses/017-post-update-source-drift-and-income-calibration.md`.


## 2026-12-05 — Analysis 018
- Added verified review of all 22 lazy game-source files.
- Documented company row/enhancement schemas, source-aligned operating formulas, tax/financial UI contracts and auction UI behavior.
- Flagged the company net-profit cap mismatch (25m in automation vs 1.5m in game) and observer company-row field omissions (the enhancements map is already exposed) for correction before company planning is trusted.


## Analysis 046 — Complete lazy-source capture and company schema

- Verified the uploaded lazy-source export contains all 22 listed resources (22 downloaded, 0 failed).
- Identified the four company enhancement keys and confirmed enhancement state is separate from company-management state.
- Documented financial-summary and tax-modal data contracts without treating UI consumers as proof of underlying formulas.
- Exact enhancement calculations and mutation handlers remain pending main-bundle tracing; gameplay execution remains disabled.
- Report: `analyses/046-complete-lazy-source-and-company-schema.md`.


## 2026-12-05 — Company model source alignment
- Corrected company net-profit cap to 1,500,000 per second.
- Added source-aligned company-row normalization and observer integration.
- Added cap and observer-schema regression tests.
- CI run #474 passed 200/200 tests and built the browser bundle.
- Live in-game observer validation remains pending; execution remains disabled.


## 2026-12-05 — Calibration export entrypoint clarification
- Confirmed the repository's standalone `automation/dragon-engine.js` is an older observer without the calibration export button.
- Confirmed the modular observer source includes the button and handler; the current generated bundle is the correct runtime file.
- Updated installation documentation with Actions run #474 / artifact 15916792773.
- Added a warning banner to the legacy standalone script.
- CI run [#475](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47487067976) passed 200/200 tests, source syntax, browser bundle and artifact checks; artifact [15918663090](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47487067976/artifacts/15918663090).
- No gameplay behavior or execution permissions changed.

## 2026-12-05 — Analysis 020: live source diagnostic

- Inspected the diagnostic from session `session-2026-12-05T06-09-32-633Z`.
- Confirmed the current main bundle path is `/assets/index-DJJ2hNZz.js`; the old source guard still requires `index-BklVzDTD.js`.
- Confirmed 16 old formula probes and 36 parameter extractions fail because the parser relies on old minified aliases/signatures; equivalent current formula expressions are visible under new aliases.
- Recorded that the live scan saw 7 resources, while 22 lazy resources were not observed; the separately captured lazy export contains all 22.
- Auction catalogue extraction succeeded with 10 relics; all 11 source adapters remain unverified.
- Added `analyses/020-diagnostic-root-cause-december-5.md` and updated project status/roadmap.
- No gameplay action or financial operation was executed or enabled.

## 2026-12-05 — Analysis 021 implementation

- Added Vite dependency-map parsing and recursive same-origin lazy-chunk fetching to source scanning.
- Added lazy-resource coverage details to the observer and diagnostic report.
- Extended source TXT export to include Vite-declared lazy JavaScript chunks.
- Added a partial current-build parser for global income multipliers and passive-base synergy/dividend structure.
- Added regression tests; CI run #485 passed 203/203 tests, syntax checks and browser bundle validation. Run #486 verifies the final source-export traversal addition.
- Partial parser values remain diagnostic-only; no adapters or gameplay actions were authorized.

- Final CI run [#486](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47488976855) passed 203/203 tests, source syntax, browser bundle and artifact upload; artifact [15919333699](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47488976855/artifacts/15919333699).

## 2026-12-05 — Analysis 022 current-build parser

- Added actual December 5 source fragments as a parser regression fixture.
- Expanded the parser to cover all 11 mapped income/tax/catalogue sections, including the 3-minute starter boost.
- Confirmed all mapped sections parse from the captured source fixture; overall parser remains `valid:false` pending trusted manifest and adapter-specific verification.
- CI run [#500](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47489743386) passed 205/205 tests and built the browser artifact [15919074097](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47489743386/artifacts/15919074097).
- No gameplay actions enabled.

## 2026-12-05 — Analysis 023 current source manifest

- Added exact SHA-256 manifest for current main bundle, all 22 Vite lazy chunks and Workbox.
- Required all 24 scripts to match before current-build source compatibility is verified.
- Promoted parsed current economic parameters only after exact manifest match.
- Added per-adapter current-build resource and parser-section gates; 7/11 can pass, four remain blocked.
- CI run [#506](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47490470053) passed 208/208 tests and built artifact [15920296774](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47490470053/artifacts/15920296774).
- No gameplay execution enabled; live validation remains pending.

## 2026-12-05 — Analysis 024 effective passive model

- Added source-defined 5.5 combined passive multiplier cap and 5.5 auto-clicker factor cap.
- Added the net-worth wealth penalty with 50B/1T thresholds and logarithmic bands.
- Updated effective passive income calculation and preserved the separate pre-policy tax gross input.
- Added fail-closed checks and regression coverage; current adapter mapping reaches 8/11 verified when exact manifest and source sections match.
- CI run [#538](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47491549013) passed 212/212 tests and built artifact [15920578114](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47491549013/artifacts/15920578114).
- No gameplay execution enabled; live source verification remains pending.


## 2026-12-05 — Analysis 063: new current source and social formula refresh

- Received both owner-provided source export parts captured at 14:38 UTC.
- Replaced the current source baseline with `index-BYe1eSQ7.js` and exact raw hashes for 24 JavaScript resources.
- Updated the company panel and related financial, auction, VIP and clan lazy-resource mappings.
- Corrected current-build passive and tax parser signatures, including the 55% overhead cap and external company dividend identifier.
- Verified the static crisis/Flash React hook positions (6 and 9) from the current root component.
- Updated the social advisory model for current luxury-defense scaling, the 120m loot ceiling, 500m gift maximum, and incoming theft cash-loss cap/Royal Vault protection.
- CI run [#592](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47533825546) passed 227/227 tests and all source/bundle checks; artifact [15938133298](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47533825546/artifacts/15938133298).
- Live page diagnostics remain pending. No gameplay actions or financial transactions were executed; no merge to `main`.
