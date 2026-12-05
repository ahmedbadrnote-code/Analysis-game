# Automation Roadmap — EGP Empire

Last updated: 2026-12-05

## Objective

Build a browser-side automation assistant that can operate the owner's EGP Empire game session, make growth-oriented decisions, and perform eligible routine actions with minimal manual input.

The automation is not to be a blind click macro. It must inspect the current game state, calculate whether an action is worthwhile, check prerequisites and cooldowns, perform a bounded action, verify the result, and record what happened.

## User-defined scope

Growth is the primary objective.

Explicitly excluded from automation:
- Taking, repaying or rescuing loans.

Included in the growth model:
- Robbery/steal: evaluate source-aligned expected net value, chance, loot/fine bounds, shields, cooldowns and revenge-ticket shadow cost. Only positive, eligible opportunities may become dry-run candidates; live execution remains disabled until transaction identity, authorization, settlement and post-action verification are proven.
- Gifts: count received gifts as irregular incoming cash. Sending gifts is not income and is not a growth objective; consider it only as a separately valued defensive expense if protection value can be measured.
- Other-player financial interactions: reconcile incoming gifts, blocked-robbery compensation and successful-robbery losses exactly once by interaction ID. Never assume these are recurring or guaranteed cashflow.

Social interactions are online-only. Never queue or replay an uncertain transaction after reconnect; reconcile the interaction IDs and current server-backed state first.

## Work phases and gates

### Phase A — Focused reverse engineering (in progress; source extraction complete)
1. Trace the main income engine, click/passive income and progression multipliers.
2. Trace company actions from UI callback to handler, state update and server persistence.
3. Trace daily claim, wheel, streak and Whale Pass reward selection/settlement.
4. Trace stage/tax and upgrade prerequisites.
5. Trace auction relic effects and determine whether their cost/duration produce positive net growth.
6. Trace any remaining eligible routine game systems.
7. Record server/client boundaries and identify which actions cannot be safely verified from client code alone.

Deliverable: a complete action catalogue with prerequisites, costs, expected benefit, risk, cooldown, verification signal and confidence level.

### Phase B — Automation specification (in progress alongside implementation)
1. Define the decision policy: maximize sustainable growth, preserve liquidity, avoid negative-return actions.
2. Define action priorities, stop conditions, budgets and per-action limits.
3. Define state observation and result verification.
4. Define failure recovery, retry policy, duplicate-action prevention and audit logging.
5. Define the supported runtime and Android/browser limitations.

Deliverable: reviewed technical specification and test plan.

### Phase C — Implementation (authorized; active on `automation-v1`)
1. Work on the existing separate branch `automation-v1`; do not change or merge `main` without explicit approval.
2. Keep all execution disabled by default. Permit a separately gated local-first planning mode for actions proven to use the game's valid local save; this mode may work offline and does not require cloud-save acknowledgement. Online/social actions remain blocked until authenticated identity, server settlement and post-action reconciliation are verified.
3. Add one verified action family at a time behind feature flags, starting with safe/free candidates only after verification.
4. Maintain visible Start, Pause, Stop, status, heartbeat and logs.
5. Keep dry-run as the default for every new action family.
6. Persist bot settings only; never store passwords, session tokens or secrets.
7. Test each feature against known game states and confirm the server-side result before enabling unattended repetition.

## Intended architecture

- **Observer:** reads visible game state and permitted client state without mutating it.
- **State normalizer:** converts game values into a consistent snapshot with timestamps and freshness checks.
- **Decision engine:** evaluates growth opportunities, prerequisites, costs, cooldowns and risk.
- **Action scheduler:** runs only approved actions in priority order and prevents overlapping actions.
- **Executor:** uses supported in-game UI flows; no blind coordinate clicking as the primary method.
- **Verifier:** checks visible/server-confirmed state changes after every action.
- **Safety controller:** pause/stop, budget limits, maximum action rate, stale-state lockout and excluded-action denylist.
- **Logger:** records observations, decisions, action attempts, outcomes and errors without secrets.

## Initial action priority (provisional; subject to formula verification)

1. Core income and safe progression actions.
2. Free daily claims and eligible free rewards.
3. Company management actions with positive, verified return.
4. Company maintenance and contracts only when expected value is positive and failure risk is acceptable.
5. Whale Pass or gem-funded actions only after proving net benefit and accounting for gem opportunity cost.
6. Auction bids only after calculating expected value over the relic's effective duration.
7. Other eligible systems only after their effects are traced.

This is a research priority, not yet an execution policy. No action should be automated merely because its UI button exists.

## Runtime constraints to design for

- Initial target is the user's Android browser with Eruda Console.
- A page-console automation generally requires the game tab to remain open and active enough for JavaScript timers and UI events to run. Android may throttle or suspend background tabs; continuous play with the screen locked or the browser closed cannot be promised.
- The first prototype should expose clear Start/Pause/Stop controls and a visible heartbeat so the user can see whether it is running.
- Reconnection, stale state and server errors must stop online action execution until state and interaction IDs are reconciled. Local-only actions may continue from a structurally valid local save under the separate local-first gate; cloud acknowledgement is not a prerequisite for that mode.

## Evidence and acceptance rules

- Separate confirmed client behavior, observed server responses, assumptions and unknowns.
- Never infer server authority or success from a local optimistic UI update alone.
- Never retry a financial action blindly after a timeout; first reconcile the resulting balance/ownership/state.
- Every action family requires a dry-run test, a bounded live test and a rollback/recovery assessment.
- Keep an action denylist for excluded features.
- No account credentials, cookies, bearer tokens or private session secrets may be copied into project files or logs.

## Current baseline

- Analyses 001–015 are documented.
- Analysis 015 verified the main bundle plus all 22 real lazy-loaded JavaScript chunks.
- The main bundle is unchanged from the Analysis 012 baseline.
- Company UI callback wiring is visible in the main bundle; company business logic is the first focused tracing target.
- Implementation is active on branch `automation-v1`; the observer, pure economy helpers, guarded decision scheduler, crisis prototype and unit tests are present.
- The observer is read-only; there is no general action executor and no live game action has been run.
- The scheduler now has an explicit `localOnlyMode`: it accepts only verified local-only candidates when the local save is structurally valid, the page is visible, the game state is verified and no modal/busy state exists. It does not admit social/online actions. This is planning logic only; no executor is enabled.
- Current verified CI: run `47319691278`, 37 tests passed with browser bundle build and artifact upload.
- Daily streak and wheel callbacks are mapped but remain observe-only because server/persistence settlement is not fully verified.


## Analysis 038 update — passive income model

The verified source formula is now documented and a pure calculation helper is implemented. Project synergy multiplies project income only; stock and player-company dividends are added after synergy. Global/Whale Pass/luxury/policy/investor/stage/vault factors then apply to the passive base, while auto-click income is additive with its own click chain. Operating overhead, idle-cash tax and loan drag are kept separate.

Next: audit global multiplier and starter boost helpers, then make the observer capture every required input with explicit validity/freshness before connecting the calculation to decisions. No purchase or other game action is enabled by this work.


Analysis 038 calculation helper is CI-verified (run `47321894769`, 40/40 tests plus syntax/bundle/artifact checks). Live integration and observer capture of every required multiplier remain open gates; the helper must remain advisory until those gates pass.


## Analysis 039 update — global multiplier and starter boost

The global income multiplier and initial three-minute starter boost are now source-traced and modeled by pure helpers. CI run `47322237504` passed 42/42 tests and all build checks. They remain advisory until observer inputs are captured with verified identity, freshness and provenance.


## Analysis 040 update — project purchase gates

The source-level project purchase cost and eligibility rules are now documented and mirrored by a pure helper. This improves dry-run candidate evaluation only. Do not enable purchases: observer provenance/freshness, authenticated identity, cloud persistence acknowledgement and server-side validation remain unverified. Next: catalogue completeness, click-income chain, tax/overhead source formulas, then marginal ROI scoring.

## Analysis 041 update — click-income model

The click-value and auto-click streams are now source-aligned in a pure helper. Auto-click excludes hype and the passive-income additive term, an important distinction for ROI. The helper is not wired to live observer data and cannot authorize upgrades.


## Analysis 042 update — catalogue and tax model

The full 25-entry upgrade catalogue is now available as a versioned source snapshot. The complete tax/overhead formula is documented, with a strict input gate added. Next ROI models must distinguish passive projects, click upgrades (manual activity/session horizon), and special upgrades; do not rank them using one generic income delta.

## Analysis 043 update — passive project ROI

A passive-project-only marginal after-tax ROI helper now exists. Next validate its outputs against real read-only game snapshots; then model click upgrades using observed active click rate/session horizon and special upgrades individually. Do not mix these categories in one generic score.

## Analysis 044 update — click upgrade model

Click upgrades now have a separate active-session gross-value model requiring measured clicks/sec and a session horizon. Next: collect rolling click-rate samples, model special upgrades individually, and normalize all candidate values to a common horizon without assuming the player is continuously active.

## Analysis 045 update — special upgrades

Expected critical-click value can now be modeled. Remaining special upgrades require context-aware scoring: fever uptime, trading volume, and complete insider-radar event effects. Do not score them from their display labels alone. Respect native click throttling and count accepted interactions only.


## Analysis 061 update — common growth ranking

A strict common ranking layer now accepts only verified candidates normalized to expected net EGP/hour, with explicit confidence, cost, reserve affordability, payback horizon, cooldown and risk. Local-only mode rejects online/social dependencies; online mode requires explicit network, identity and settlement evidence. Social per-attempt value is not converted to hourly value without a measured event rate. The layer is advisory and cannot execute actions. Remaining gate: connect source-backed subsystem adapters and observer inputs with provenance/freshness.


## Analysis 062 — scarce-slot company acquisition policy

The full-acquisition decision policy now prioritizes the target with the highest verified absolute incremental acquisition cashflow per hour, not the highest market capitalization or cheapest price. Payback and acquisition price are secondary checks. The source price formula is 120% of market capitalization, bounded from EGP 2.5M to EGP 800B; the company cap is 3 normally / 6 with Tycoon VIP. If all slots are occupied, acquisition ranking stops; no sell-and-replace behavior is assumed.

The read-only `companyAcquisition` module is implemented and tested. It requires a fresh verified market snapshot, authenticated buyer identity, online state, server-confirmation availability, verified ownership count/cap, reserve-safe balance and verified target founder cashflow. The current observer does not yet supply a complete market listing or verified per-target founder cashflow, so no live target is selected and no acquisition is executed. See [Analysis 062](../analyses/062-company-acquisition-ranking.md).


### Market discovery follow-up

The user approved a bounded-market strategy: use only the game's currently visible 45-company market slice and rank opportunities within that sample. The local cache may retain up to 80 non-owned rows, but this does not expand the live UI sample or prove global market coverage. Never describe the top result as the best company in the whole game. Normalized cache defaults still do not prove raw-field completeness; a candidate must pass the existing strict field, freshness, ownership, identity and cashflow gates before it can be recommended. Complete pagination is no longer a prerequisite for the bounded-sample strategy. No acquisition is executed.


The acquisition ranker was hardened with a regression test where the highest incremental cashflow target is more expensive and has a longer payback than a cheaper target. Absolute incremental cashflow/hour is the primary ordering; payback is secondary. CI [#47352553715](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352553715) passed 120/120 tests and all bundle checks.


## Crisis adapter lifecycle correction — 2026-12-04

- Crisis solvers now report completion only after their full required action sequence; an early modal disappearance remains a failure.
- A completed solver may be accepted when the modal unmounts without a visible success toast, while an open modal still requires an explicit success marker.
- A newly emitted explicit crisis-failure toast overrides modal disappearance.
- Regression tests cover completed/partial solver progress, open-modal uncertainty, and explicit failure.
- CI [#47361954946](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47361954946) passed 120/120 tests, source syntax, esbuild bundle, bundled syntax and artifact upload.
- This change does not enable the crisis adapter automatically; it remains opt-in through `enableCrisisSolver()`.


## Company founding strategy — bounded repeat-sector plan

The user confirmed by live gameplay that the game permits three companies from the same sector when each has a unique name and ticker. `company.rankCompanyFoundingSectors(context)` now ranks all five source-defined sectors by initial founder cashflow per second, then payback and cost, at one shared timestamp. It proposes only the highest-yield sector. If the budget can fund one or two companies but not all three, it recommends only that affordable count in the top sector; if it cannot fund even one, it waits until the reserve-safe balance reaches that sector's unit cost. It never falls back to a cheaper sector, preserving scarce founding slots. The result remains advisory: names/tickers must be unique, macro results are current-phase-only, and no company is created.

## Final deferred phase — game-change detection and adaptation (NOT STARTED)

This is explicitly the final project phase. Do not implement it, prototype it, or spend current development time on it until every other planned capability is implemented, integrated, and operationally validated.

When this final phase is authorized to begin, it should:
1. Detect changes in the game's deployed build, relevant UI structure, exposed functions, state schemas and source-derived economic rules.
2. Compare newly observed evidence with the archived extraction and analysis baselines; distinguish harmless changes from behavior-breaking changes.
3. Identify the affected observers, adapters, calculators, decision rules and executor/verifier paths, with evidence and confidence for each finding.
4. Fail closed: suspend only the affected automation paths (or all execution when impact is uncertain), preserve read-only diagnostics, and never continue financial actions against an unverified game version.
5. Produce a change report and a bounded update/test plan; require source re-verification, regression tests and runtime checks before re-enabling affected actions.
6. Preserve prior baselines and a versioned change history; never collect, export or store account credentials, cookies or session tokens as part of detection.

Scheduling rule: this phase remains last, after feature implementation, live-state integration, execution safeguards, and end-to-end operational validation. Its presence in the roadmap is planning only and grants no implementation or execution authorization.


## Next operational gate — live income calibration

This is the current active milestone. It is not the deferred game-change adaptation phase.

1. [x] Build a privacy-minimal calibration payload from explicitly whitelisted income fields.
2. [x] Add a dedicated TXT export API and observer-panel control.
3. [x] Add regression tests for missing values, visible income-line filtering and excluded personal/save fields.
4. [x] Complete CI verification: run [#47478187690](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47478187690) passed 194/194 tests and all build checks.
5. [ ] Use the export in a real Android game session to compare the game's visible passive-income value with the observer model. This live-session comparison is an owner-side validation gate, not a code task and is not included in the implementation counter.

Current implementation substeps: **3/3 code changes complete; CI verified (194/194 tests, source syntax, browser bundle, bundled syntax and artifact upload; final hardened run [#47478187690](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47478187690)).** The next operational gate is a live-session capture. No live-session values are available to the bot until the user runs it in the game page and shares the calibration TXT.

The export does not include balance, net worth, gems, holdings, company names, player/account identifiers, local save contents, cookies, tokens or credentials. It remains read-only and cannot execute gameplay actions.


## Observer-backed company founding integration — 2026-12-05

- [x] Connect the existing repeat-sector company founding ranker to a fresh observer snapshot through a read-only adapter.
- [x] Fail closed unless source compatibility, local-save structure, owned-company count and balance are verified.
- [x] Require explicit Tycoon VIP status and cash reserve rather than guessing either value.
- [x] Expose `planFounding({ hasTycoonVip, reserve, plannedCompanyCount? })` in the browser API; it refreshes the snapshot and returns a recommendation only.
- [x] Test the normal three-company cap, all required data gates and missing context.
- CI [#47478853525](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47478853525) passed **198/198 tests** plus source syntax, browser bundling, bundled syntax and artifact upload.

Implementation substeps: **5/5 complete; 0 remaining** for this adapter integration. Live runtime verification and the required explicit VIP/reserve inputs are separate validation inputs, not counted as code tasks. No company is created or replaced. The deferred game-change adaptation phase remains untouched.


## 2026-12-05 implementation update — company source integration
The 22-file lazy export was reviewed and the company row contract is now normalized into observer snapshots. The company model cap is aligned to 1,500,000/sec. CI run #474 passed 200/200 tests and produced a valid browser bundle. Remaining gate is a fresh live-game observer snapshot; no gameplay execution is enabled. Source-change adaptive handling remains the final roadmap phase.


## Runtime packaging clarification — 2026-12-05
The checked-in `automation/dragon-engine.js` is a legacy standalone observer and is not the current modular bundle. The current calibration export control exists in `automation/src/observer.mjs` and is included in the generated Actions artifact. README now identifies the correct artifact and the legacy file displays a warning. The owner-side check remains open: run generated artifact [15918663090](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47487067976/artifacts/15918663090) from Actions run #475 and confirm the button is visible. CI passed 200/200 tests and all syntax/bundle/artifact steps. Do not count this as live calibration or company runtime validation.

## December 5 source-diagnostic follow-up

The live diagnostic confirms that the existing source guard/parser is not compatible with the current deployment. The new main bundle is `/assets/index-DJJ2hNZz.js`; the current page scan found only 7 discoverable resources while 22 known lazy resources were not observed in that session. Three new script paths were classified as unknown. The old parser's hook aliases no longer match the new minified aliases, even where equivalent formula expressions remain present.

Next engineering sequence:
1. Parse the current main bundle's same-origin lazy dependency map and fetch the referenced chunks without credentials.
2. Review and pin a new resource manifest with exact paths and hashes; do not accept arbitrary unknown scripts.
3. Rework formula extraction around semantic source properties and validate every extracted field against the captured December 5 bundle.
4. Split source verification by adapter-owning resource; no main-bundle pass may implicitly verify lazy company, auction or crisis logic.
5. Add mutation/failure tests and keep execution disabled until the necessary adapters independently pass.

The earlier 22-file lazy export is useful source evidence, but it is not proof that the 22 chunks were loaded in the live diagnostic session. No source-dependent adapter is currently verified. Source-change adaptation remains deferred to the final roadmap phase.

## Current-build source inspection — Analysis 021

The observer now traverses the Vite dependency map in a newly named main bundle, fetches declared same-origin lazy chunks without credentials, and reports exact dependency coverage. The TXT source export uses the same dependency discovery with hard file/size limits.

A new partial parser recognizes only the current global-income multiplier and passive-base expressions. It returns `partialValid` and deliberately leaves the complete parameter set invalid. No gameplay calculation consumes these partial values. The next source-analysis task is full parsing of cashback, policy, tax, luxury and project catalogues, followed by per-adapter resource verification. Source-change adaptation remains the final roadmap phase.

Final verification for the Vite-aware scanner/export completed in CI run [#486](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47488976855): 203 tests, syntax checks, browser bundle and artifact upload passed. Artifact [15919333699](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47488976855/artifacts/15919333699). The live page still needs to be checked with this build; no source adapter is thereby verified.

## Analysis 022 — current-build parser coverage

The current-build parser now extracts all 11 mapped sections from actual captured December 5 source fragments: income factors, passive base, auto-clicker and starter boost, cashback tiers, tax brackets/formula, financial policies, project catalogue, royal catalogue/scaling and luxury caps. Parser output deliberately remains diagnostic-only and does not authorize adapters.

CI run [#500](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47489743386) passed 205 tests plus syntax, bundle and artifact checks; artifact [15919074097](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47489743386/artifacts/15919074097). Next: review/pin exact current main and lazy resource hashes, then verify adapters individually against live runtime state.

## Analysis 023 — exact current-build source manifest

The source scanner now supports a reviewed December 5 manifest of 24 scripts: the current main bundle, all 22 Vite-declared lazy chunks and Workbox. All 24 hashes must match; missing/unknown/changed scripts keep the gate closed. JSON-LD data scripts are distinguished from executable inline scripts.

Current economic parser parameters are promoted to read-only trusted inputs only after exact manifest verification and successful parsing of all 11 mapped sections. The current adapter map can verify 7/11 adapters; four remain unmapped/blocked (effective passive income, external runtime, company cashflow, crisis solver). The old hook-index compatibility flag remains false.

CI run [#506](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47490470053) passed 208 tests and bundle checks; artifact [15920296774](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47490470053/artifacts/15920296774). Live page verification remains required before trusting the current manifest.

## Effective passive income formula — Analysis 024

The current-build passive model now includes the exact 5.5 combined-factor cap, the net-worth penalty `mp(netWorth)` (50B and 1T thresholds, 0.45/0.15 floors), and the 5.5 auto-clicker factor cap. Tax-profile gross income remains separately calculated before the effective passive cap, matching the source. Missing formula/cap/wealth evidence causes the effective model to fail closed.

The current adapter map can verify 8/11 adapters once the exact 24-script manifest and all parser sections match. Three remain blocked: external runtime state, company cashflow ranking and crisis solver. CI run [#538](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47491549013) passed 212 tests and bundle checks; artifact [15920578114](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47491549013/artifacts/15920578114). Live page validation remains required.


## Analysis 063–064 — current-build gate, runtime and crisis planning (2026-12-05)

This section supersedes the earlier December 5 notes above that still described the three current adapters as unmapped and the old revalidation path as active.

- [x] Correct current-build revalidation to use explicit current-build resource paths while preserving legacy mappings for the legacy profile.
- [x] Add current resource mappings for VIP/Clan/Flash runtime, company cashflow and crisis logic.
- [x] Require the current PlayerCompaniesPanel lazy chunk for company cashflow evidence.
- [x] Verify the current React hook layout against the actual December 5 source export: `activeCrisis` index 6 and `activeFlashEvent` index 9.
- [x] Add a fail-closed runtime reader for validated active crisis state.
- [x] Add read-only solution planning for all nine crisis modes; timing-zone and charge-drain remain pacing-dependent.
- [x] Derive source-backed dialog/button target descriptors and the required click/pointer event for each mode.
- [x] Add a read-only live DOM resolver that requires a unique visible, enabled, interactive target inside the correct alert dialog.
- [x] Test all nine runtime crisis shapes, action targets, ambiguous wire-order rejection, DOM ambiguity/visibility/pointer-event guards and per-action refresh requirements.
- [x] Expose the crisis plan in observer snapshots and diagnostic exports; execution remains disabled.
- [x] CI [#47527654003](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47527654003) passed **224/224 tests**, source syntax, browser bundling, bundled syntax and artifact upload.
- [x] Publish current browser artifact [egp-empire-automation](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47527654003).

Implementation and verification substeps completed in this update: **12/12 listed tasks**. The current adapter compatibility tests prove 11/11 when the exact current manifest, required resources, parsed sections and hook-layout gate all pass. The user's earlier live session report has not yet been regenerated with this build, so real-session adapter status is still pending.

### Remaining operational gates (not counted as completed code tasks)

1. Run the generated artifact in the actual game tab and export a fresh diagnostic/calibration TXT.
2. Confirm the live source guard reports all 11 adapters compatible and that the runtime reader sees actual VIP/Clan/Flash state.
3. Capture at least one active crisis and compare the read-only crisis snapshot with the visible puzzle.
4. Validate selectors and safe click targets in dry-run for all nine crisis modes; do not enable live solver actions until each mode is proven.
5. Refresh the bounded company-market snapshot and verify target cashflow, hostile-holder effects, acquisition price and reserve gates.
6. Integrate the verified income, company, robbery, gifts and player-interaction opportunities into one priority scheduler, then complete an end-to-end safe operational cycle.

No loans. No financial or gameplay action has been executed. No merge to `main` has been made. The final game-change detection/adaptation phase remains deferred until all other capabilities are operationally validated.
