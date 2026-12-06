# Analysis 075 — Social cashflow and account-planning hardening

Date: 2026-12-06  
Branch: `automation-v1`  
Scope: read-only models and observer snapshots. No social, financial, or gameplay action was executed.

## 1. Verified source behavior

The captured game source exposes player interactions through the `player_interactions` table. The inbox query selects `interaction_id`, `type`, `amount`, `success`, sender/recipient fields and timestamps, filters by the current authenticated recipient UID, and caches the latest 25 events under:

- `egp_empire_inbox_cache_v2_<uid>`

The current source normalizes inbox event types to `gift` or `steal`. The game applies incoming events in reverse inbox order and deduplicates them using `socialState.processedInteractionIds` (last 60 IDs).

Observed incoming cash rules:
- Gift: increases balance and total earned by the gift amount.
- Successful steal against the account: reduces balance by the lesser of the reported amount and 5% of the current balance; Royal Vault reduces that loss to 25% of the capped loss.
- Failed steal: a positive fine/compensation amount is credited to balance and total earned; a zero-fine failed attempt is still processed but credits nothing.
- Successful incoming steal activates a 30-minute shield, or 45 minutes with Royal Vault.

Outgoing cash gifts reduce the sender's balance, add no direct income, and grant a 20-minute shield. They are expenses, not income.

The captured source shows a direct cash-gift mechanism and robberies. Clan support requests are chat records; fulfilling one updates the request and then routes the actual cash transfer through the same `sendCashGift` mechanism. Therefore a successful support payment should appear as a normal incoming `gift` interaction, not a new transaction type. The sender-side fallback may debit the sender if the gift call fails, so the request's `receivedAmount` alone is not proof the recipient was paid.

The source also exposes a `royal_feast` clan chat message and a claim-list update. The captured claim handler does not show a direct local balance adjustment or a verifiable recipient cash settlement in the same code path, so feast rewards are excluded from income until their server-side settlement is independently established.

No separate player-to-player transfer/trade event with a distinct cashflow formula has been verified. Do not invent such a category or rank it until source evidence appears.

## 2. Social model hardening

- Removed silent zero/false defaults for target luxury, Royal Vault, scouting, clan defense, shields and cooldowns from robbery estimates.
- Cash-gift evaluation requires explicit shield and target cooldown timestamps.
- Incoming interaction summarization rejects unknown event types, duplicate IDs, malformed amounts and steals without an explicit success flag.
- It accepts a zero-amount failed steal because the source can process a failed attempt with no compensation.
- Successful incoming steals require a valid current balance to calculate the source's balance-capped loss.
- All social calculations remain advisory and non-executable.

## 3. UID-scoped incoming inbox preview

The observer reads `egp_empire_inbox_cache_v2_<ownerUid>` only for the UID selected by the account owner marker. It compares inbox interaction IDs with the account save's `processedInteractionIds`.

The new `collect().incomingSocialCashPreview`:
- accepts only inbox caches no older than the source's 18-minute polling interval;
- requires verified account social state, current balance, shield and Royal Vault runtime status;
- reports only unprocessed/pending events;
- labels the cash delta as pending local-save reconciliation;
- explicitly marks `realizedIncome=false`, `growthCandidateEligible=false`, and `executionEnabled=false`.

This avoids adding a just-fetched inbox event to realized income or growth ranking before the account save confirms processing. The preview is not a recurring hourly return; no event frequency is inferred.

## 4. Fresh-account planning boundaries

- Passive-project assembly now requires `projectsOwnedState.valid === true` and an exact match between its count and the keys in `projectsOwned`. Missing or inconsistent ownership data blocks valuation.
- Growth ranking requires explicit reserve and cooldown values. The action scheduler also requires an explicit cooldown timestamp. Missing cooldown is not interpreted as expired.
- Social interaction data and inbox cache are UID-scoped. The observer continues to ignore shared global/backup saves and does not treat the local owner marker as authenticated identity proof.
- No separate direct player-to-player financial transfer model is included because the captured source has not established one.

## 5. Verification

- CI run [47671718823](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47671718823): 270/270 tests passed.
- Source syntax, browser bundle build, bundled syntax check and browser artifact upload all passed.
- The same passing run includes the strict project-collection, explicit reserve/cooldown, social-event deduplication and pending inbox preview checks.
- This verifies code and fixtures only. A live clean-account inbox/cache test, cloud identity confirmation and end-to-end persistence test remain pending.

## Status

- Social formulas: source-aligned read-only calculators, with strict input validation.
- Incoming social inbox: UID-scoped pending preview available through `collect()`.
- Gifts sent: classified as expenses, never income.
- Other player-to-player financial transfers: not source-verified; excluded.
- Social event frequency and hourly expected value: not inferred.
- Fresh-account live runtime: still pending.
- Gameplay execution: disabled.

## Company founding helper fallback removal

A follow-up audit found that the lower-level exported `rankCompanyFoundingSectors` helper still contained an old 3/6 fallback when called directly, even though the observer adapter supplied source-derived capacity. That fallback is now removed. Both founding valuation helpers require explicit live VIP status and reserve, and the ranker additionally requires explicit `maxOwnedCompanies`. Missing inputs return `null`; no direct helper call can silently assume a standard/VIP cap.

CI run [47672190872](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47672190872) passed 272/272 tests, source syntax, browser bundle, bundled syntax and artifact upload.

## Integrated clean-account baseline

Added a combined zero-progress account fixture that feeds the same empty-state snapshot through passive-project assembly, company founding planning and owned-company upgrade planning. It verifies:
- no inherited projects or owned companies are invented;
- zero cash leaves the highest-yield founding plan waiting, rather than substituting a cheaper sector;
- all three available slots are derived from the verified capacity input;
- an empty owned-company set is a valid baseline and produces no upgrade candidates;
- missing project or company-enhancement collections are rejected rather than silently converted to empty maps.

CI run [47672348465](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47672348465) passed 274/274 tests; source syntax, browser bundle, bundled syntax and artifact upload all passed.

## Comparable growth-ranking boundary

The generic growth ranker now requires each candidate to carry an explicit metric basis, capture timestamp and valuation horizon. The horizon must match the ranking context. Before filtering individual candidates, it inspects declared metadata and rejects a set that mixes metric bases, snapshots or horizons. This prevents, for example, sorting after-tax project cashflow alongside gross operating profit or mixing a per-event value with a recurring hourly value.

Company-upgrade outputs currently use their own current-macro-phase marginal operating-profit metric and do not yet provide the same confidence and normalized net-cashflow basis as passive-project candidates. They are therefore not forced into one combined ranking. Social robbery remains per-event and has no measured event frequency, so it is also excluded from hourly ranking.

CI run [47672659919](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47672659919) passed 276/276 tests, source syntax, browser bundle, bundled syntax and artifact upload.

## Browser bundle delivery correction

The earlier browser probe returned `observerAvailable=false`. Inspection of the workflow showed that the browser bundle was only uploaded as a GitHub Actions artifact; no script was injected into the live game page. The workflow now also publishes the checked single-file bundle at `browser/dragon-engine.js` on `automation-v1`. It safely checks for concurrent source changes before publishing, and the publish path is outside the workflow trigger paths to avoid a build loop.

The committed bundle was inspected and contains the latest incoming-social preview, mixed-growth-basis rejection and source-driven company-capacity code. The README now includes a console loader that inserts this script into the actual game page and verifies `window.__EGP_AUTOMATION_V1__`.

CI run [47673006184](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47673006184) passed 276/276 tests, source syntax, browser bundle build, bundled syntax, artifact upload and browser-bundle publication step. This proves the bundle is available in the branch; the user-side page injection and live observer snapshot still need to be confirmed.
