# EGP Empire Automation — new implementation

This is a new automation project, not a continuation or patch of `Dragon-bot`.

## Current build: 0.1.0-dev — observer + guarded modules

- Reads the local save, exact company cache and daily-mission store.
- Estimates net worth from cash, assets, global shares, luxuries and cached player-company holdings.
- Monitors clicks, daily mission progress, daily reward/wheel eligibility, free vaults, Whale Pass, achievements and company cache freshness.
- Includes tested economy helpers, a guarded action-selection core and a DOM-based crisis solver prototype.
- Includes source-aligned, advisory social-economy calculators for robbery expected value, received gifts, incoming blocked-robbery compensation and successful-robbery losses; sending gifts is modeled as an expense, never income.
- Includes a strict common growth-ranking layer that accepts only verified, confidence-scored expected net EGP/hour candidates and never executes them.
- The observer is read-only. No general purchase/trading/company action executor is enabled.
- The scheduler exposes an explicit `localOnlyMode` for verified local-only dry-run candidates; it can plan offline from a structurally valid local save without cloud-save acknowledgement. Online/social candidates are rejected in this mode. This is not an action executor.
- Crisis solution plans and a live DOM target dry-run are included, but both are advisory/read-only. Timing-zone geometry and charge pacing still need live verification; no crisis click is executed.
- Does not call RPCs directly or write localStorage. It reads a narrowly whitelisted React hook snapshot only after the current source guard verifies the exact hook layout; it does not call React private methods or mutate Fiber state.

## Get the browser-ready script

**Important file distinction:** `automation/dragon-engine.js` in the repository is an older standalone observer and does **not** contain the income-calibration export button. Do not paste that source file for current validation. Use only the generated single-file bundle downloaded from the successful Actions artifact below. The generated bundle is built from `automation/src/main.mjs` and includes the current observer controls, including `تقرير معايرة الدخل TXT`.

Latest verified bundle: [Actions run #886](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47838457464) — artifact [egp-empire-automation #16068337177](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47838457464/artifacts/16068337177). This run passed 303/303 tests, source syntax, browser bundle validation and artifact upload. The calibration now separates the compact header's estimated expense from modeled operating overhead; live confirmation is still pending.

The workflow builds a single-file bundle and uploads it as a GitHub Actions artifact.

1. Open [Actions run #886](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47838457464) and download artifact [16068337177](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47838457464/artifacts/16068337177).
2. Extract `dragon-engine.js` from the downloaded ZIP.
3. Extract `dragon-engine.js` from the ZIP.
4. Open the game in the Android browser, open Eruda Console, paste the complete script and press Enter.
5. The observer panel appears. Use Start / Stop / Refresh for monitoring.

The current bundle exposes:
- `window.__EGP_AUTOMATION_V1__.status()`
- `window.__EGP_AUTOMATION_V1__.collect()`
- `window.__EGP_AUTOMATION_V1__.plan(candidates, context)` — returns a candidate only; it does not execute it.
- `window.__EGP_AUTOMATION_V1__.economy` — pure, tested calculators.
- `window.__EGP_AUTOMATION_V1__.social` — pure, advisory calculators (`estimateStealOutcome`, `evaluateCashGift`, `summarizeIncomingSocialCash`); no social transaction is executed.
- `window.__EGP_AUTOMATION_V1__.growthRanking` — strict normalized candidate ranking (`rankGrowthCandidates`); requires expected net EGP/hour and confidence, and is not an executor.
- `window.__EGP_AUTOMATION_V1__.enableCrisisSolver()` and `disableCrisisSolver()` — experimental; leave disabled until live-modal verification is complete. `collect()` includes `crisisSolutionPreview` and `crisisUiDryRun`; these do not execute actions.


## Current-build source verification — Analysis 024

- The current game-source manifest pins 24 JavaScript resources: the main bundle, all 22 Vite-declared lazy chunks, and Workbox.
- All 24 hashes must match before current-build source parameters are trusted.
- The current parser covers the mapped income, passive, starter boost, cashback, tax, policy, project, royal and luxury sections.
- The effective passive model includes the 5.5 multiplier cap and the net-worth penalty function. It fails closed if either formula section is missing.
- The current adapter map covers all 11 adapters. External runtime and crisis compatibility also require the exact current React hook layout; company cashflow requires its current lazy panel chunk. The live page still needs a fresh scan.
- The live game has not yet been checked with this latest artifact; a fresh diagnostic TXT is still required. The report now includes current active-crisis state, advisory solution plan, and a unique-visible-button dry-run status when a crisis is open.
- No gameplay action is enabled. Loans remain excluded.

## Runtime limitation

The browser tab must remain open and active. Android may suspend background tabs; this is not a 24/7 background service.

## Safety gates before full automation

An action will not be enabled until its preconditions, exact cost, persistence behavior, server confirmation, timeout/retry handling and post-action verification are documented and tested. In particular, company contracts and several enhancement handlers have weak client-side persistence evidence in the inspected bundle.

## Architecture

- Observer and normalized snapshot
- Verified game adapter
- Economic model and marginal ROI
- Decision engine with reserves and priority scheduling
- Executor with one action at a time
- Server-state verifier / reconciliation
- Safety controller, dry-run, logs and recovery

Previous verified baseline: run `47318294963`.

Latest verified build: GitHub Actions run `47319691278` passed all 37 unit tests, source syntax checks, browser bundle build, bundled syntax and artifact upload. Daily reward/wheel eligibility is validated; reward settlement remains observe-only until persistence/server behavior is verified.


## Persistence trust note — Analysis 036

The observer reads only the local save and local caches. It cannot verify the current authenticated Supabase identity, cloud hydration status or server durability. The game's local owner UID marker is not an identity credential. The normal awaited cloud-save RPC has a response/error path; the page-hide keepalive request is fire-and-forget and must not be counted as a confirmed save. Daily streak gem credit uses a separate authenticated server RPC.

Accordingly, the current observer cannot satisfy the decision scheduler's identity or persistence trust gates. It remains read-only; no claim, purchase, trade or RPC execution is enabled. See [Analysis 036](../analyses/036-local-save-cloud-persistence-and-gem-settlement.md).


Latest verified build: GitHub Actions run `47320471009` passed all 37 tests, source syntax checks, browser bundle build, bundled syntax and artifact upload. The observer explicitly labels local-save presence separately from unverified identity/cloud persistence.


## Missing-save robustness — Analysis 037

Observer normalization now preserves missing optional save fields as unknown: absent assets mark valuation incomplete; missing daily reward data does not crash streak reading; missing vault arrays and Whale Pass expiry are not rendered as zero/expired. CI run `47320827754` passed all 37 tests and the source/bundle checks. A live browser fixture with incomplete save data remains unverified.


## Passive income model — Analysis 038

The source-aligned `calculateEffectivePassiveIncome` helper is available in `economy-core.mjs`. It keeps project-synergy base income, passive multipliers, separate auto-click income, operating overhead, idle-cash tax and loan drag visible as distinct components. It rejects missing base income and invalid factors. This helper is currently a tested calculation primitive only; do not use it to authorize live purchases until observer inputs and their freshness/provenance are verified. See [Analysis 038](../analyses/038-passive-income-engine-audit.md).


Latest passive-income model verification: GitHub Actions run `47321894769` passed 40/40 tests, source syntax checks, browser bundle build, bundled syntax and artifact upload. This does not establish live multiplier capture or authorize live purchases.


## Global multiplier and starter boost — Analysis 039

`calculateGlobalIncomeMultiplier` models card cashback, VIP factors, clan income cap, temporary boost cap and penalty. `calculateStarterBoost` models the strict first-180-second click/passive boost. These are pure calculation helpers, not connected to live action authorization. CI run `47322237504` passed 42/42 tests and all source/bundle checks. See [Analysis 039](../analyses/039-global-income-and-starter-boost-audit.md).


### Project purchase evaluation

`evaluateProjectPurchase` mirrors the visible client-side catalogue, first-purchase unlock, prestige/owned-level bypass, optional max-level, cost and balance checks. It is a pure read-only helper for dry-run evaluation only. It does not call `buyProject`, mutate game state, or prove server/cloud acceptance. Keep purchase execution disabled until identity, state freshness, persistence and server truth are verified.

- Verified in CI run #88: 44 tests passed; source syntax, browser bundle build, bundled syntax and artifact upload succeeded.

### Click-income calculation

`calculateEffectiveClickIncome` models effective click value and the separate auto-clicker stream. The latter excludes hype and the passive additive contribution; both are zero during bank freeze. It is calculation-only and not an input authorization for purchases.


- Verified in CI run #92: 46 tests passed; syntax checks, browser bundle build and artifact upload succeeded.

### Source upgrade catalogue and strict tax profile

`project-catalogue.mjs` contains the verified 25-entry source catalogue. `calculateVerifiedTaxProfile` validates every required tax input before calling the source-aligned tax calculator; missing observer values are not treated as zero. Use this strict wrapper for decision inputs.

### Passive project marginal ROI

`calculateProjectMarginalNetIncome` models one passive-project level's incremental after-tax net cashflow and payback, including project synergy and before/after tax/overhead effects. It requires explicit complete inputs and is dry-run only; it does not purchase anything.

- Verified in CI run #105: 50 tests passed; source syntax, browser bundle, bundled syntax and artifact upload all succeeded.

### Click upgrade active-session valuation

`calculateClickUpgradeMarginalValue` estimates one click upgrade's gross value from observed manual clicks/sec plus incremental auto-clicker income over an explicit session duration. It does not estimate idle-cash tax or guarantee that the session remains active.

- Verified in CI run #109: 52 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.

### Critical-click special upgrades

`calculateCriticalClickMarginalValue` models the expected manual-click value of one critical chance or multiplier upgrade level. It uses source formulas and requires accepted manual clicks/sec; it does not bypass native click-rate limits.

- Verified in CI run #115: 53 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Passive-synergy special upgrade

The next +5% passive-synergy level is now valued only against raw project income, excluding stock and external company dividends. The helper reuses the strict passive tax/overhead model and remains dry-run only until live inputs and persistence are trusted. See [Analysis 046](../analyses/046-passive-synergy-special-upgrade-value.md).

### Hype-stabilizer special upgrade

The source-level fever duration is 11 seconds + 2 seconds per owned level; periodic hype decay is multiplied by `max(0.42, 1 - level × 0.14)`. `calculateHypeStabilizerMarginalValue` conservatively values the exact +2-second extension using observed fever frequency and accepted click rate. Decay-related extra uptime is not assumed without matched-session measurements. See [Analysis 048](../analyses/048-hype-stabilizer-measured-marginal-value.md).

- Verified in CI run #128: 57/57 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.

### Fail-closed scheduler safety gates — Analysis 049

The decision scheduler now requires explicit safe values for every runtime safety signal; missing or unknown busy, visibility, network, persistence, state, identity or modal status blocks selection. The observer is not yet capable of proving identity/cloud persistence/live freshness, so this does not enable execution. See [Analysis 049](../analyses/049-fail-closed-scheduler-safety-signals.md).

- Verified in CI run #131: 58/58 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.

### Tax-accountant special upgrade

`calculateTaxAccountantMarginalValue` values the next +6 percentage-point discount against strict before/after tax profiles, including idle-cash tax, operating overhead, purchase-cost effects and the 45% combined cap. It is advisory only and requires trusted snapshot inputs. See [Analysis 050](../analyses/050-tax-accountant-marginal-value.md).

- Verified in CI run #134: 60/60 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.

### Fee-reducer special upgrade

`calculateFeeReducerMarginalValue` compares the source-level current and next per-trade fee multipliers, applies the separate luxury fee factor, and values only explicitly expected trading fees. Zero volume or the 30% floor produces no marginal benefit. See [Analysis 051](../analyses/051-fee-reducer-marginal-value.md).

- Verified in CI run #138: 62/62 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Browser runtime evidence boundaries — Analysis 052

The observer now reports page visibility, the browser's `navigator.onLine` hint and document readiness. These are diagnostic browser facts only; they do not prove backend reachability, completed cloud hydration or fresh game state. Busy/modal state, authenticated identity, cloud persistence and live game-state verification remain explicitly unknown. The scheduler remains fail-closed and no executor is enabled. See [Analysis 052](../analyses/052-browser-runtime-evidence-boundaries.md).

- Verified in CI run #145: source syntax, unit-test step, browser bundle, bundled syntax and artifact upload succeeded.


### Company operating and hiring economics — Analysis 053

The read-only `company` API exposes `calculateCompanyMacroPhase`, `calculateCompanyOperatingSnapshot` and `calculateCompanyHiringMarginalValue`. It models all five verified sectors, 15-minute macro phases, effective health decay, HQ/branch/executive/decision effects, gross revenue, payroll and the game's capped net-profit formula. Hiring cost uses the current employee count in its nonlinear scale and applies the Tycoon VIP factor. Payback is labelled current-macro-phase-only because the persisted revenue field uses a distinct source helper. These calculations are advisory only; no company action or RPC is called. See [Analysis 053](../analyses/053-company-operating-and-hiring-marginal-value.md).

- Verified in CI run #158: 72/72 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Company division and maintenance economics — Analysis 054

The read-only `company` API also exposes `calculateCompanyDivisionUpgradeMarginalValue` and `calculateCompanyMaintenanceMarginalValue`. Division cost follows the current-level exponent and VIP factor; legal adds 6 health while other divisions add 2. Maintenance cost follows the source formula and restores health to 100. Both compare before/after current-phase operating profit, preserve the cash reserve, and remain advisory only. See [Analysis 054](../analyses/054-company-division-and-maintenance-marginal-value.md).

- Verified in CI run #162: 77/77 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Company dividend policy cashflow — Analysis 055

`company.calculateCompanyFounderDividendPolicy` compares the three source policies (growth 42%/16%, balanced 56%/24%, generous 70%/32%) using explicit net profit and founder share inputs. It calculates founder direct payout plus the separately capped share-dividend component. This is cashflow-only: retained treasury, future valuation and long-term reinvestment are not modeled. The policy mutation remains disabled because the visible persistence path is best-effort. See [Analysis 055](../analyses/055-company-dividend-policy-cashflow.md).

- Verified in CI run #165: 80/80 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Company HQ, branch and executive investments — Analysis 056

`company.calculateCompanyEnhancementMarginalValue` compares the next HQ level, an unowned branch, or an unfilled executive role using verified costs, revenue/payroll effects and health gains. It applies the Tycoon VIP cost factor and reserve checks. Results are explicitly marked `automationEligible: false` because the inspected persistence paths are best-effort; payback is current-macro-phase-only. See [Analysis 056](../analyses/056-company-enhancement-investment-value.md).

- Verified in CI run #168: 82/82 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Company strategic decisions — Analysis 057

`company.calculateCompanyStrategicDecisionValue` models the three source decisions over their exact 120–240 second windows, including revenue/health effects, source cost, VIP discount, cooldown and cash reserve. It splits the projection at 15-minute macro boundaries and returns incremental cashflow after cost. Results are explicitly held from automation because the source persistence path is best-effort. See [Analysis 057](../analyses/057-company-strategic-decision-value.md).

- Verified in CI run #172: 84/84 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Corporate contract expected value — Analysis 058

`company.calculateCompanyContractExpectedValue` models the three verified corporate contracts, including eligibility, VIP capital factor, executive/legal/health/macro risk, success payout, 45% failure refund, treasury reward and founder-equity mark-to-market effect. Cash, treasury and equity results are reported separately. Contract start is local-only and claim settlement is client-random/best-effort, so the result is explicitly `automationEligible: false`. See [Analysis 058](../analyses/058-company-contract-expected-value.md).

- Verified in CI run #176: 87/87 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Company founding value — Analysis 059

`company.calculateCompanyFoundingValue` compares all five founding sectors using source costs, Tycoon VIP discount, 3/6 ownership caps, initial treasury, 5-person staffing, initial persisted revenue, share price and founder cashflow. It distinguishes base persisted revenue from current-macro operating profit. The actual founder callback awaits the server insert and refunds on failure, but this calculator remains advisory until trusted runtime identity, balance, ownership and freshness gates exist. See [Analysis 059](../analyses/059-company-founding-value.md).

- Verified in CI run #183: 90/90 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.


### Social economy — Analysis 060

New `automation/social-core.mjs` helpers model robbery expected value, cash gifts and incoming player-interaction settlement. Robbery success chance and loot/fine formulas are based on the extracted game source; the DDA loss adjustment remains an explicit input until its helper is isolated. Gift sending is an outflow with a 20-minute shield, not direct income. Incoming gifts and blocked-robbery compensation are positive cash receipts; successful robberies against the player are losses. See [Analysis 060](../analyses/060-social-economy-robbery-gifts-player-interactions.md).

Offline local-save continuity does not make social transactions offline-capable: the game requires internet for robbery, sending gifts and inbox reads. All new calculations are advisory and `automationEligible: false`. Loans remain excluded.


- Verified in CI run #194: 94/94 tests passed; source syntax, browser bundle, bundled syntax and artifact upload succeeded.

- Final social model verification: CI run #197 passed 95/95 tests, syntax, browser bundle, bundled syntax and artifact upload. Robbery DDA tiers are now reproduced from source: 0/1/2/3/4+ losses = 0/5/16/26/32 percentage points.


### Full-company acquisition ranking — Analysis 062

The `companyAcquisition` API exposes:
- `calculateFullAcquisitionPrice({ sharePrice, totalShares })` — source-aligned 120% market-cap quote with the EGP 2.5M floor and EGP 800B ceiling.
- `calculateAcquisitionCashflowDelta(input)` — estimates marginal buyer cashflow after takeover, including founder payout, share-dividend changes, hostile-bonus removal and the global dividend cap; requires verified raw fields.
- `rankCompanyAcquisitions(candidates, context)` — ranks verified targets by **absolute incremental acquisition cashflow/hour**, then payback and price. It rejects stale/unverified targets, bankrupt companies, the current user's own company, insufficient reserve-safe cash, full company slots and missing online/identity/server/ownership evidence.

The company slot cap is 3 normally / 6 with Tycoon VIP. The ranker marks results as `caller_supplied_candidate_sample_only` and explicitly does not assume market completeness; pass the currently visible 45-company slice to keep recommendations within that scope. The current observer cache is still partial and its normalized rows remain unverified, so it cannot yet feed live acquisition recommendations. This is a decision primitive only: the observer does not yet capture a complete market target list or verified founder cashflow for every target. It does not call `acquire_player_company`, click, debit cash or change ownership. See [Analysis 062](../analyses/062-company-acquisition-ranking.md).


### Market-cache provenance hardening

The observer now separates owned companies from cached non-owned company rows and labels the source `egp_empire_player_companies_v3` as partial coverage (the game keeps at most 80 non-owned rows in this cache). The local `ownerUid` is only a cache label, not proof of authenticated identity. This partial list is useful for candidate discovery, but it is not proof that the globally highest-yield company has been found. See Analysis 062.


Latest verified build after acquisition ranking and market-cache provenance: [GitHub Actions run 47351581225](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47351581225) passed 116/116 tests, source syntax, browser bundle, bundled syntax and artifact upload.


Latest acquisition cashflow model verification: [GitHub Actions run 47352128738](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352128738) passed 120/120 tests and all syntax, browser-bundle and artifact checks.


The observer also exposes local `playerCompanyHoldings` and `companyEnhancements` under `companyAcquisitionLocalInputs`. Cached market rows are forcibly marked unverified because the game's cache normalizer supplies fallback values for missing database fields. Latest CI: [47352302462](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352302462), 120/120 tests passed; artifact [15850678472](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352302462/artifacts/15850678472).


Latest ranking comparator verification: [GitHub Actions run 47352553715](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352553715) passed 120/120 tests and all build checks.


### Founding-sector ranking — repeat-sector plan

`company.rankCompanyFoundingSectors(context)` compares all five founding sectors by initial founder cashflow/second at one timestamp, then payback and cost. It recommends only the highest-yield sector; it may recommend a partial count if one or two units fit after reserve, and waits if even one is unaffordable. It never falls back to a lower-yield sector. This reflects the user's in-game confirmation that duplicate sectors are allowed when names and tickers are unique. The entire planned cost must fit balance after reserve. This helper is advisory only; it does not generate or submit names/tickers and does not create companies. Macro comparisons reflect the current 15-minute phase only.

The market acquisition strategy is intentionally bounded to the 45 companies currently visible in the game's market slice. Any result must be described as best within that visible sample, not best in the full game. Existing raw-field and founder-cashflow verification gates remain mandatory.

### Local-save structural validation hardening

The observer now marks a local save structurally valid only when hasStarted is exactly true and balance is explicitly present, finite and non-negative. Null, blank, boolean, malformed, negative and pre-start save states remain unverified. This is only a local structure check; it does not establish authenticated identity, cloud hydration, server persistence or authorization for actions. Regression tests cover the accepted and rejected cases.

### Unknown-versus-empty economic collections

The observer now preserves `projectsOwned`, `companiesOwned`, and `companyEnhancements` as `null` when the local save omits or malforms them, instead of silently replacing missing data with `{}`. Each collection also exposes an explicit validity flag and item count; a valid empty object is reported as count zero, while unknown remains null. This prevents future calculators from mistaking missing source state for a genuinely empty portfolio.

### Read-only upgrade eligibility preview

The observer now feeds the source-verified upgrade catalogue and explicit local-save inputs (`balance`, `totalEarned`, `prestigeCount`, and a valid `projectsOwned` record) into the existing purchase-eligibility calculator. It exposes per-upgrade cost/eligibility results and a small panel count only when every required input is present and valid. Missing or malformed inputs produce an unavailable preview, never a guessed zero/empty portfolio. This is a local client-side preview only: it does not verify server authorization, cloud persistence, or execute a purchase.

### Starter-boost observer input

The observer now derives the game's 180-second starter boost from `save.stats.startedAt` and the same timestamp used for the current snapshot. It reports the source-defined 1.5x click and 1.35x passive factors with remaining seconds, or marks the input unknown when the timestamp/save state is invalid. This is a read-only observation and does not trigger or extend the boost.

### Timed game-effect observer

The observer now reads the explicit local expiry timestamps for fever, penalty, bank freeze, quiz/VIP/call/wheel boosts, Whale Pass, vault boost and the active auction relic. Each effect is reported as active, expired or unknown with its source timestamp; malformed or missing fields remain unknown rather than being silently treated as inactive. Vault boost multiplier and auction relic passive/tax bonuses are included only when validated. This is read-only local observation, not server-authoritative proof or permission to trigger any action.

### Meeza card cashback observer

The observer derives the current Meeza tier and cashback factor from the local save's `totalEarned` using the ten exact thresholds in the verified game bundle (0% through 22%). This exposes one verified input to the global income formula only; the full multiplier is intentionally not calculated yet because VIP entitlements and clan income percentage come from separate runtime state and must not be defaulted to zero. The preview is read-only and advisory.

### Financial policy observer

The observer reads the current local-save policy (`balanced`, `aggressive`, or `tax_shelter`) and displays the exact source-defined click, passive-income and tax multipliers. It also reports the policy-change cooldown only when its timestamp is valid. Unknown or unrecognized policy IDs do not silently fall back to `balanced`; the snapshot is advisory and does not change policy.

### Partial global-income factor preview

The observer now multiplies only the verified local components of the game's global-income formula: Meeza cashback, active Whale Pass, the four local timed boosts (quiz/VIP/call/wheel), and the local penalty state. It labels this as a **known local subtotal**, never as the full global multiplier. The source shows that `vip_black_card`, `vip_starter_crown`, and `clanIncomePct` are supplied through separate authenticated/runtime state (`syncExternalBoosts`); the current read-only observer cannot access that private component state reliably, so these inputs remain explicitly missing and the overall factor remains incomplete.


## Runtime source export and diagnostics

The observer panel includes three explicit diagnostic exports:

- **Game source export** collects discoverable same-origin JavaScript and CSS resources, inline scripts, a manifest, and SHA-256 fingerprints where Web Crypto is available. Large exports are split into numbered TXT parts.
- **Full session log** records session start/stop, observer snapshots, relevant observer errors, and browser-level uncaught errors/unhandled promise rejections. Retention is bounded to the latest 3,000 events / approximately 2 MB; it does not monkey-patch or capture every arbitrary console message.
- **Diagnostic report** provides a compact summary and recent errors/events for faster triage.

Privacy and coverage boundaries:
- Exports never read or serialize localStorage save contents, cookies, credentials, or authenticated request headers.
- Resource URLs are restricted to same-origin and have query strings/fragments removed; common token/secret patterns and JWTs are redacted.
- Cross-origin resources, server-side code, protected resources, and assets not exposed to the page cannot be exported. A failed or skipped resource is listed in the manifest.
- Source export is an explicit user action and can create multiple TXT downloads. Browser download restrictions may require allowing downloads.
- Diagnostics are local to the current page session; no logs or source files are uploaded automatically.


## Live effective passive-income observer

The observer now reconstructs the source-defined passive-income chain from one captured local-save/runtime snapshot:

1. Project income, passive synergy, owned stock dividends and the live player-company dividend flow form the base.
2. The complete global multiplier uses Meeza cashback, observed VIP entitlements, Whale Pass, clan income, timed boosts and penalty state.
3. The current flash event is read from the inspected React hook layout (hook index 9, zero-based, on the matched game component). The external boost hook supplies clan tax discount, company dividends and company portfolio value.
4. Owned luxury assets, royal luxury levels and the active auction buff contribute click/passive factors and tax discounts.
5. The game's tax profile derives the investment ratio, active-investor bonus, tax bracket, idle-cash tax and operating overhead from live balance and portfolio values.
6. Policy, starter boost, vault boost and auto-clicker are applied in the same order as the inspected game formula.
7. Bank freeze blocks passive generation and operating overhead; idle-cash tax and any active-loan interest continue to be represented as cash drains.

The result is advisory only. It is emitted only when every required local and runtime input is structurally valid. Unknown VIP/runtime state, unsupported luxury identifiers, changed React hook shape, incomplete portfolio values, or malformed loan fields keep the effective result unavailable rather than guessing. The React hook adapter is tied to the inspected game component structure and must be revalidated after source changes. No gameplay action or financial transaction is executed.



## Guarded execution lifecycle — verified in CI

The browser API exposes `window.__EGP_AUTOMATION_V1__.execution.createExecutionController()`. This serialized, fail-closed lifecycle requires explicit low-risk local-only intent, verified source compatibility, fresh trusted local state, visible/idle UI, reserve-safe spend, and a positive post-action verifier. Ambiguous outcomes are quarantined rather than retried.

CI run [#47477514110](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47477514110) passed **192/192 tests** and all syntax, bundle, and artifact checks. Artifact: [egp-empire-automation #15913534560](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47477514110/artifacts/15913534560).

**Important:** this does not enable gameplay automation. No game-specific action adapter is installed; `actionExecutionEnabled` remains false, and no clicks, purchases, RPCs, or game-state mutations are performed. Each future adapter must independently prove its exact target, persistence behavior, and before/after state.


## Current source refresh — 2026-12-05 14:38 UTC

The current game main bundle is `/assets/index-BYe1eSQ7.js`; the 24-script raw-source manifest is pinned in `automation/current-game-source-baseline.mjs`. The source guard and parser now recognize the new bundle and the current company, tax, auction, VIP and clan resources. Do not use the prior `index-DJJ2hNZz.js` current-build identity for new sessions.

The current passive base includes project income, +5% per passive-synergy level, owned company-stock dividends passed through the diminishing-return `pp(r)` function (200k/sec linear start, 2.5m/sec cap), and nonnegative external company dividends. The current tax profile caps operating overhead at 55%, applies a 45% gold-value exemption, and caps idle-cash tax to protect passive income. The global factor includes cashback, observed VIP and clan additions, the four timed boosts capped at 1.65, and the 0.55 penalty factor.

The social advisory model now mirrors the current source: target luxury defense scales at 2.5% each to 24%; the steal loot ceiling resolves to 120m; gifts are capped at 500m; incoming successful theft is limited to 5% of current cash, with Royal Vault reducing the actual loss to 25% and extending protection to 45 minutes. Social actions remain online/authenticated and are not automation-eligible.

Static source hook positions remain crisis index 6 and Flash index 9. The latest browser artifact is from [Actions run #592](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47533825546), artifact [egp-empire-automation #15938133298](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47533825546/artifacts/15938133298). CI passed 227/227 tests and all source/bundle checks. Live page diagnostics are still required; no gameplay actions are enabled.


### Strict local planning inputs — Analysis 071

Both local-only and online scheduler paths now require explicit finite balance/reserve values, valid planning thresholds, explicit nonnegative candidate cost and expected net value, and explicit boolean declarations for internet/auth/server dependencies. The common growth ranker applies the same dependency-declaration rule. Missing or malformed inputs are rejected rather than coerced to zero. This is advisory planning only; it does not enable execution. See [Analysis 071](../analyses/071-strict-local-planning-input-validation.md).


### Economic decision pipeline boundaries — Analysis 072

The operational `plan()` scheduler prioritizes caller-supplied actions; it is not the ROI ranker. The common growth ranker accepts only precomputed confidence-scored net EGP/hour candidates. Founding, acquisition, company-enhancement, social-event and active-click metrics remain separate until their units and observation horizons can be normalized without assumptions. An observer-driven unified candidate generator is the next implementation stage; it is not yet claimed complete. See [Analysis 072](../analyses/072-economic-decision-pipeline-boundaries.md).


### Observer-driven passive-project candidate assembly — Analysis 073

The observer now exposes `passiveProjectCandidateAssembly` from one source-verified local snapshot. It values only currently eligible passive-project levels using incremental after-tax recurring cashflow, then sorts by net EGP/hour and payback. Missing inputs, locked/unaffordable projects, bank freeze and non-positive returns are rejected. Confidence is deliberately left null; local reserve is not inferred; execution remains disabled. Access it with `window.__EGP_AUTOMATION_V1__.collect().passiveProjectCandidateAssembly`. See [Analysis 073](../analyses/073-observer-driven-passive-project-candidate-assembly.md).

CI run [#666](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47561000755) passed **249/249 tests**, syntax checks, browser bundle and artifact upload. Artifact: [egp-empire-automation #15949732688](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47561000755/artifacts/15949732688).


Follow-up source-guard compatibility hardening was verified in CI run [#669](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47561108756): 249/249 tests passed, with syntax, bundle and artifact checks successful.

### Owned-company investment ranking

The read-only `planOwnedCompanyUpgrades({ hasTycoonVip, reserve, hiringBatchSize? })` API matches company records from the observer's company cache with their local enhancement records. It ranks source-modeled hiring, product/marketing/efficiency/legal levels, maintenance, HQ upgrades, branches, and executives by current-phase marginal operating profit per hour and payback. It reports affordability separately, marks the current macro phase as the valuation basis, and never executes purchases or upgrades. It does not assume cloud persistence or compare temporary contracts with recurring income.


### Company founding, sale and replacement — Analysis 079

The read-only `planFounding({ reserve, plannedCompanyCount? })` starts a fresh account with one affordable cheapest-sector company. Once at least one company exists, it ranks the highest-founder-payout sector for open slots and continues sequentially without substituting cheaper sectors.

The read-only `planCompanyReplacements({ reserve })` compares two paths whenever the player owns a company: (1) found the highest-yield company in a free slot, or (2) sell an existing lower-yield company and use the estimated proceeds to unlock a higher-yield replacement. If a free-slot purchase is already affordable, expansion is preferred because it preserves the old company's income. If the free-slot purchase is not yet affordable but estimated sale proceeds make the replacement affordable and profitable, an early replacement may be recommended even before capacity is full. When no slot remains, it evaluates replacements as usual. It uses fresh owner-matched company rows, local enhancement/dividend-policy records, recorded player-company holdings, and hostile-holder fields. If a company has no `playerCompanyHoldings` entry, its separately recorded share holding is treated as zero, matching the game's dividend calculation. New-company projections likewise do not invent unrecorded founder share holdings.

The sale amount is still only the client-side preview formula; the exported client does not expose the server's authoritative sale receipt or the database implementation of `sell_player_company`. Therefore every replacement plan has `serverSaleValueVerified: false` and `executionEnabled: false`. No sale, purchase, or company creation is triggered. The long-term target is the highest current modeled founder-cashflow sector, subject to source revalidation and the live macro phase. See [Analysis 079](../analyses/079-december-7-company-sale-and-replacement-strategy.md).


## Fresh-account independence and company-state isolation

- The tested account is a runtime fixture, not a source of hardcoded progress assumptions. Account-owned levels, balance, VIP entitlements, holdings and company records must be read from the currently loaded account snapshot.
- A verified empty `companiesOwned` map plus an empty `companyEnhancements` map is a valid new-account baseline for owned-company planning: it returns zero company-upgrade candidates rather than importing companies from the market cache.
- For non-empty ownership, company upgrades are generated only from fresh `companyMarketCache.ownedCompanies` rows, intersected by exact company ID with the local-save `companyEnhancements` map. Market listings and stale cache rows are not eligible.
- Tycoon VIP pricing is derived from the current React runtime VIP item list; callers cannot pass a fixed VIP assumption.
- Company founding capacity is parsed from the pinned `PlayerCompaniesPanel` lazy resource, then combined with the current runtime `vip_tycoon_license` entitlement. The captured current source rule is 3 standard / 6 Tycoon VIP; these values are parsed, not embedded as planner defaults. A single changed company-panel resource may be dynamically revalidated only when the capacity expression remains recognized and the rest of the source gate passes. If the signature changes or other resources drift, capacity is unknown and founding is blocked.
- Missing new-account collections remain unknown unless the game actually provides verified empty objects. The observer does not manufacture zero-valued state.
- All of these planners remain read-only. No game actions are executed.

- Account progress is read only from `egp_empire_save_uid_<ownerUid>`, using the game's `egp_empire_save_owner_uid_v1` marker. The observer deliberately ignores the shared `egp_empire_save_v1` and backup keys because the game itself merges those across local and account-scoped sources. If the owner marker or UID-scoped save is missing, the observer returns no account snapshot instead of falling back to potentially unrelated progress.
- For non-empty company ownership, the company cache's `ownerUid` must match the same account marker as well as passing freshness and owned-ID checks. The marker is still local game metadata, not independent authenticated identity proof; all execution remains disabled.

- Social calculators fail closed on missing target defense, luxury, Royal Vault, shield, cooldown, or cash inputs. Incoming interaction batches reject unknown types, duplicate IDs, malformed amounts and steals without explicit success flags. The captured game inbox currently normalizes interaction types to `gift` or `steal`; no separate direct player-to-player cash-transfer/trade event has been verified. Gifts sent are expenses, never income.

- `collect().incomingSocialCashPreview` reads only the UID-scoped `egp_empire_inbox_cache_v2_<uid>` cache and compares its interaction IDs with the same account save's `socialState.processedInteractionIds`. It is a pending-reconciliation preview only, requires a fresh inbox cache (18-minute source polling window), verified balance/shield/Royal Vault state, and never counts as realized income or a growth candidate.
- Growth ranking requires an explicit reserve and explicit cooldown timestamp, even when either is zero. The action scheduler likewise requires an explicit cooldown timestamp; missing cooldowns are not treated as expired.
- Passive project assembly requires a structurally valid `projectsOwned` collection and an exact count match with its observer validity metadata. An absent collection is not silently treated as a new-account empty collection.
- Clan support requests are fulfilled through the same `sendCashGift` interaction and therefore appear as ordinary incoming `gift` events when successful. The chat request's `receivedAmount` is not itself proof of recipient cash settlement. Royal-feast chat claims are excluded until their server-side cash settlement is verified.
- Both direct company-founding valuation helpers require explicit VIP state and reserve; the sector ranker also requires explicit `maxOwnedCompanies`. There is no direct-call 3/6 fallback. The observer adapter supplies the cap parsed from the current company-panel source plus current VIP runtime.
- The integrated fresh-account fixture tests passive projects, company founding and owned-company upgrades together from an empty account baseline. Empty verified collections are accepted; missing or inconsistent collections block planning. The test confirms the top-yield company plan waits for funds instead of switching to a cheaper sector.
- Unified growth ranking now requires every ranked candidate to declare the same `metricBasis`, `capturedAtMs` and `valuationHorizonHours`, with the horizon matching the ranking context. If the candidate set mixes gross/net bases, capture snapshots or horizons, the whole comparison is rejected instead of silently sorting incomparable values.

## Loading the browser-ready observer

The workflow publishes the built single-file script to `browser/dragon-engine.js` on `automation-v1` after source syntax, unit tests, bundle checks and artifact upload pass. This path is outside the workflow's source-trigger paths, so publishing the bundle does not start a build loop.

On the actual game page, load the script from the branch's raw GitHub URL using the browser console:

```js
(() => {
  if (window.__EGP_AUTOMATION_V1__) {
    console.log("[EGP Automation] already loaded", window.__EGP_AUTOMATION_V1__.status());
    return;
  }
  const script = document.createElement("script");
  script.src = "https://raw.githubusercontent.com/ahmedbadrnote-code/Analysis-game/automation-v1/browser/dragon-engine.js?v=" + Date.now();
  script.onload = () => console.log(
    "[EGP Automation] load result",
    window.__EGP_AUTOMATION_V1__?.status?.() ?? "global missing"
  );
  script.onerror = () => console.error("[EGP Automation] bundle load failed");
  document.head.appendChild(script);
})();
```

Then verify with:

```js
window.__EGP_AUTOMATION_V1__?.status()
window.__EGP_AUTOMATION_V1__?.collect()
```

This only installs the read-only observer and planning API. No game-action adapter is installed or enabled. If the site's Content Security Policy blocks the raw script, the loader reports an error and the observer remains unavailable.

For a safe live verification report without printing cash, net worth or player names:

```js
(() => {
  const api = window.__EGP_AUTOMATION_V1__;
  if (!api) return { observerAvailable: false };
  const s = api.collect();
  return {
    observerAvailable: true,
    localSaveVerified: s?.localSaveVerified ?? null,
    accountSaveScope: s?.accountSaveScope ?? null,
    sourceCompatibility: s?.sourceGuard?.compatibility ?? null,
    baselineVerified: s?.sourceGuard?.baselineVerified ?? null,
    projectsOwnedState: s?.projectsOwnedState ?? null,
    companiesOwnedState: s?.companiesOwnedState ?? null,
    companyCapacityState: s?.companyCapacityState ?? null,
    passiveProjects: {
      valid: s?.passiveProjectCandidateAssembly?.valid ?? false,
      reason: s?.passiveProjectCandidateAssembly?.reason ?? null,
      candidateCount: s?.passiveProjectCandidateAssembly?.candidateCount ?? null
    },
    socialInbox: {
      cacheValid: s?.socialInboxCacheState?.valid ?? false,
      cacheReason: s?.socialInboxCacheState?.reason ?? null,
      previewValid: s?.incomingSocialCashPreview?.valid ?? false,
      previewReason: s?.incomingSocialCashPreview?.reason ?? null,
      pendingInteractionCount: s?.incomingSocialCashPreview?.pendingInteractionCount ?? null
    }
  };
})();
```


## December 6, 2026 source-change audit — Analysis 076

The December 6 export was recorded separately as an untrusted observation. Its readable lazy chunks were audited by `source-audit-v2.mjs`; the inspector reports UI/data contracts only and always returns `trustedBaseline: false` and `executionEnabled: false`.

Important limitation: the export marks the new main bundle `index-CUwPDBZ6.js` as redacted. Therefore its core economic formula bodies are not available for semantic revalidation. The previous trusted baseline and all economic adapters remain unchanged and blocked from treating this export as trusted.

Readable lazy-chunk findings include:
- Company panel receives `maxOwnedCompanies` and `hasTycoonVip` as props; it does not define the capacity formula.
- Founder payout display uses company net profit multiplied by an imported founder payout rate; hostile-holder display applies a 0.7 factor.
- Auction UI uses minimum, 1.25× and 1.6× bid presets and receives relic/tier data from props.
- Tax UI displays investment shield, gold exemption, taxable idle cash and operating-overhead fields; the actual tax formula remains in the redacted main bundle.
- Loan drag remains excluded from automation decisions.

CI run #783 passed 279/279 tests, source syntax, browser bundle syntax, artifact upload and branch bundle publication. This verifies the new audit guard and existing test suite only; it does not validate the new game's core economic formulas or live runtime compatibility.


## Lossless game-source export — December 7, 2026

The observer button is now labelled **استخراج المصدر الكامل TXT**. It exports same-origin JavaScript and CSS source without applying diagnostic text redaction. This is important because the generic diagnostic redactor can mistake minified JavaScript identifiers or object fields such as `token` for secrets and corrupt the source.

- Raw source text is preserved and each fetched resource includes its SHA-256 when browser SubtleCrypto is available.
- The exporter starts with script tags and observed same-origin script/style resources, then adds Vite-declared lazy chunks found in the main bundle dependency map.
- Export limits are 120 resources and 30 million source characters; every part is downloaded separately to avoid one oversized text file.
- The export still uses `credentials: "omit"`, and never reads localStorage, cookies, authenticated headers, or account save data. Cross-origin and server-side code are not exported.
- The manifest reports included vs. missing resources. A complete-looking export is not a trusted game baseline until its origin, resource set, hashes, formulas and runtime compatibility are revalidated.
- Diagnostic logs and reports continue to redact sensitive-looking values; only static game source export is lossless.



## December 7 source baseline and capacity parser — Analysis 080

The complete December 7 export is now pinned as the current source identity: main bundle `index-inCxKwRe.js`, 24 executable scripts, and 27/27 total exported resources. The company-capacity parser reads the current main-hook expression `de=o?6:3` and requires the matching December 7 company panel resource before trusting the result.

This pins byte identity and improves company-capacity recognition; it does not approve unrelated economic parsers or hook-index readers. The December 7 React hook layout is now statically recognized (crisis hook 6, Flash hook 9), but economic-parameter sections remain unparsed and a new live observer capture is still required. See [Analysis 080](../analyses/080-december-7-source-guard-revalidation.md).


## December 6 core-bundle revalidation — Analysis 077

The complete main bundle uploaded at `incoming/game-source/egp-main-bundle-2026-12-06.txt` has an independently verified raw SHA-256 matching the recorded runtime asset. Its new passive, wealth-penalty, AutoClicker, tax, company-dividend-policy and auction-relic signatures are recorded in [Analysis 077](../analyses/077-december-6-core-formula-revalidation.md). Exact formula fragments are checked into the parser fixture.

The new parser is diagnostic-only. The previous minified-identifier parser is not assumed compatible with this build. Company capacity derivation and remaining runtime/source adapters still require revalidation. The December 6 source is **not** promoted to a trusted baseline, and no gameplay actions are enabled.


## December 7 income-calibration parser and formula parity — Analysis 081

The December 7 bundle now has a dedicated `vite-current-economy-v5-december7` parser. It recognizes the current `kt`/`Lt`/`xt`/`an`/`on` regions, the `_p` stock-dividend transform, the `vp` wealth penalty and the current `Wd` starter boost. Required sections are extracted independently and the parser fails closed when a required signature is absent.

The effective-income adapter now uses the source-defined 5.5 combined passive-factor cap and wealth penalty when constructing the tax base, before policy/investor/starter/vault/auto-clicker layers. The current tax model also uses the 30% idle-cash tax protection cap and 45% operating-overhead cap. The separate click-factor cap remains 8.5; it is not used as the auto-clicker factor cap.

CI run [#880](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47784556100) passed 303/303 tests and published artifact [16043748420](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47784556100/artifacts/16043748420). This is code-side verification only. A new live observer capture must still confirm exact manifest identity, all 11 adapters, external VIP/Clan/Flash inputs and agreement with visible income values before any operational decision is trusted.

## December 7 combined header-expense formula — Analysis 083

The December 7 source shows that the negative financial-header value is `estimatedExpensePerSec`, a combined estimate rather than `operatingCostPerSec` alone. The source-derived formula is idle-cash tax + `min(grossPassivePerSec * 0.45, operatingCostPerSec)` + loan drag. The income-calibration report now computes and compares this value only when all inputs are known; missing inputs remain unknown. The December 7, 14:15 live report currently yields a significant mismatch between the source-derived model estimate (~4.738M EGP/sec) and the visible header (~1.71M EGP/sec), so live component-level reconciliation is still required. See [Analysis 083](../analyses/083-december-7-header-expense-formula.md).