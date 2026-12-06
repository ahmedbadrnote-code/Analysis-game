# Analysis 074 — Fresh-account independence and company-state isolation

Date: 2026-12-06  
Branch: `automation-v1`  
Scope: read-only observer and company planning. No gameplay action was executed.

## Requirement

The automation must operate from the currently loaded account, including a newly created account with no inherited progress from the account used for development and testing. The test account is evidence for source behavior only; its balances, company IDs, upgrades, VIP status, holdings and unlocks must never become baked-in defaults.

## Verified observer behavior

- The observer reads only the account-scoped `egp_empire_save_uid_<ownerUid>` local save selected by `egp_empire_save_owner_uid_v1`, plus the game's `egp_empire_player_companies_v3` cache. It does not use the shared save or backup as a fallback.
- The company cache contains owned companies plus a capped sample of non-owned market companies. It must not be treated as an all-owned list.
- The cache's `ownerUid` is a local cache label, not authenticated identity proof.
- The current observer exposes the complete normalized cache list as `companies`; it now also exposes `ownedCompanies`, derived from the cache's own `founderId === ownerUid` partition.
- Owned-company upgrade planning now intersects exact IDs from this owned-only partition with the local save's `companyEnhancements` map. For non-empty ownership it requires a fresh cache, a present owner label, and exact count/ID agreement. Market-only companies cannot be ranked as owned upgrades.
- A verified empty `companiesOwned` collection plus empty `companyEnhancements` collection is accepted as a zero-company new-account baseline. It returns no upgrade candidates and does not import market companies.
- Missing or malformed collections remain unknown. The observer does not silently convert missing state to an empty collection.
- Tycoon VIP status for company cost models is derived from the current runtime's `vipItems`; caller-supplied VIP assumptions were removed from the company planning adapters.

## Company-capacity correction

The earlier founding ranker inferred capacity as 3 without Tycoon VIP and 6 with Tycoon VIP. Those values are confirmed in the captured current game source, but they must not be embedded as permanent planner defaults because the developer may change them.

- The ranker now requires an explicit `maxOwnedCompanies` input and has no 3/6 fallback.
- The source parser reads the capacity expression from the pinned `PlayerCompaniesPanel` lazy resource and returns its standard and Tycoon VIP values.
- The observer combines those source-derived values with the current runtime `vip_tycoon_license` entitlement. The current captured source resolves to 3 standard / 6 Tycoon VIP.
- If exactly the company-panel resource changes, dynamic revalidation may accept the new cap only when the source expression still matches the recognized signature, the origin matches, no unknown scripts or inline scripts appear, no resource changes mid-scan, and the main-source structure/economic/auction checks pass. If the formula shape changes or any other resource also drifts, capacity remains unknown and founding is blocked.
- The current account's cap is therefore computed from current source plus current VIP state, not a caller override or the development account's progress.

## New-account boundary

The current structural save validator requires `hasStarted === true` and an explicit finite non-negative balance. This supports an account after the game has initialized its local save. A pre-initialization state, missing save, or missing account collections remains unknown and must be handled as a bootstrap/observation state rather than fabricated progress.

The game source shows three local save layers: shared `egp_empire_save_v1`, shared backup `egp_empire_save_backup_safe_v1`, and account-scoped `egp_empire_save_uid_<ownerUid>`, selected by `egp_empire_save_owner_uid_v1`. The game merges these layers internally. To avoid carrying test-account progress into a different account, the automation observer now reads only the UID-scoped save and deliberately ignores the shared save and backup. If the marker or account-scoped save is missing, it produces no account snapshot instead of falling back to shared data. For non-empty company ownership, the company cache owner UID must also match the same marker.

This is stronger local account isolation, but the marker remains local game metadata rather than independent authenticated identity proof. `authenticatedIdentityVerified` remains unknown, and execution stays disabled. A live clean-account test is still required.

The current code does not yet prove a fully independent end-to-end run on a second clean account. Unit fixtures establish the zero-company planning path, not live onboarding, server identity, cloud hydration or persistence.

## Tests added/updated

- Empty owned-company collections produce a valid zero-candidate baseline.
- Market rows that are not in the owned-only cache are rejected.
- Stale owned-company cache is rejected for non-empty ownership.
- Company capacity is required and supplied explicitly in ranker tests.
- Live VIP and dynamic capacity requirements are enforced at the planning boundary.

## Remaining work

1. Trace the current game source/runtime to find the authoritative dynamic company capacity field and its update/unlock path.
2. Capture a clean-account observer snapshot after the game initializes; confirm empty collections and account-specific runtime fields without reusing the development account's local storage.
3. Audit other candidate builders for hidden assumptions about account age, nonzero balances, owned projects, VIPs, companies, daily state and unlocked features.
4. Add a clean-account fixture matrix: brand-new, partially initialized, no VIP, VIP, zero assets, zero companies, and newly unlocked features.
5. Keep all action execution disabled until account identity, server confirmation, persistence and post-action reconciliation are independently proven.

## Status

- Owned-vs-market company isolation: hardened in planner; live fresh-cache behavior still needs a new-account observation.
- Empty owned-company planning baseline: unit-tested.
- VIP status: derived from current runtime when available.
- Dynamic company capacity: parsed from the pinned lazy panel and combined with live VIP state; single-panel numeric changes have a guarded semantic revalidation path.
- Clean-account end-to-end runtime test: pending.
- Gameplay execution: disabled.

## CI verification addendum

- GitHub Actions run [47591945215](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47591945215) completed successfully on the code changes.
- Source syntax checks passed.
- Unit tests: 255 passed, 0 failed.
- Single-file browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.
- This validates code/tests/build only; it does not replace the pending clean-account live runtime test or prove dynamic company capacity.

## Dynamic capacity parser verification addendum

- Current source file: `PlayerCompaniesPanel-B_EqbQza.js`; the captured expression is `le=o?6:3`, where the panel receives `hasTycoonVip` as `o`.
- Added a separate parser for the lazy company panel rather than coupling company capacity to the main economy parser.
- Added tests proving the parser returns 3/6 for the captured source, follows a changed 4/8 expression, and rejects an unrecognized formula shape.
- Added a tested snapshot resolver that combines trusted source values with the live VIP item list.
- The observer now displays and exports the resolved capacity state. Unknown source/VIP values remain blocked.
- CI run [47592438154](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47592438154) completed successfully after the capacity-parser changes: 259/259 tests passed, source syntax passed, browser bundle built, bundled syntax passed, and artifact upload passed.

- Follow-up CI run [47592512900](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47592512900) also completed successfully after test cleanup: 259/259 tests passed and all source syntax, browser bundle, bundled syntax and artifact upload steps passed.

## Account-save isolation verification addendum

- The current game source defines `egp_empire_save_owner_uid_v1` and the per-user key pattern `egp_empire_save_uid_<uid>`; the game loader merges shared, backup and per-user saves.
- The observer now selects only the per-user key for the owner marker and never falls back to shared global/backup saves. Missing marker or missing per-user save blocks the snapshot.
- The company cache owner UID must match the same marker for non-empty owned-company planning.
- Added tests for missing owner marker, missing UID-scoped save, successful account-scoped selection, and rejection of a company cache associated with another account.
- The local marker is not treated as authenticated identity proof; online execution remains disabled.

- CI run [47592770346](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47592770346) passed after UID-scoped save isolation: 262/262 tests passed; source syntax, browser bundle, bundled syntax and artifact upload all succeeded.

## Social-economy hardening addendum

- The source-backed incoming inbox query selects `type`, `interaction_id`, `amount`, and `success`; the current source maps received interaction types to `gift` or `steal`.
- Social valuation helpers now require explicit target luxury, Royal Vault, scouting, clan-defense, shield and cooldown values. Missing values no longer silently become zero/false.
- Incoming batches reject unknown interaction types, duplicate interaction IDs, non-positive/malformed amounts, and steal events without an explicit boolean success flag. A successful incoming steal also requires a current balance to compute the game's balance-capped loss.
- Outgoing cash gifts have negative direct cash delta and zero direct income; they are expenses, not income.
- The captured source exposes cash gifts and robberies as player interaction mechanisms. A distinct direct player-to-player financial transfer/trade event has not been found in the current captured source; do not add one to the income model until its event type and cashflow formula are verified.
- Social helper CI run [47670734417](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47670734417) passed 264/264 tests, source syntax, browser bundle, bundled syntax and artifact upload.
