# Analysis 074 — Fresh-account independence and company-state isolation

Date: 2026-12-06  
Branch: `automation-v1`  
Scope: read-only observer and company planning. No gameplay action was executed.

## Requirement

The automation must operate from the currently loaded account, including a newly created account with no inherited progress from the account used for development and testing. The test account is evidence for source behavior only; its balances, company IDs, upgrades, VIP status, holdings and unlocks must never become baked-in defaults.

## Verified observer behavior

- The observer reads the current browser's `egp_empire_save_v1` local save and the game's `egp_empire_player_companies_v3` cache.
- The company cache contains owned companies plus a capped sample of non-owned market companies. It must not be treated as an all-owned list.
- The cache's `ownerUid` is a local cache label, not authenticated identity proof.
- The current observer exposes the complete normalized cache list as `companies`; it now also exposes `ownedCompanies`, derived from the cache's own `founderId === ownerUid` partition.
- Owned-company upgrade planning now intersects exact IDs from this owned-only partition with the local save's `companyEnhancements` map. For non-empty ownership it requires a fresh cache, a present owner label, and exact count/ID agreement. Market-only companies cannot be ranked as owned upgrades.
- A verified empty `companiesOwned` collection plus empty `companyEnhancements` collection is accepted as a zero-company new-account baseline. It returns no upgrade candidates and does not import market companies.
- Missing or malformed collections remain unknown. The observer does not silently convert missing state to an empty collection.
- Tycoon VIP status for company cost models is derived from the current runtime's `vipItems`; caller-supplied VIP assumptions were removed from the company planning adapters.

## Company-capacity correction

The earlier founding ranker inferred capacity as 3 without Tycoon VIP and 6 with Tycoon VIP. That is not acceptable for the requested design because the game developer may change capacity independently of the automation version.

- The ranker now requires an explicit `maxOwnedCompanies` input and has no 3/6 fallback.
- The founding planner requires a `companyCapacityState` marked valid in the current snapshot.
- The observer currently reports capacity as unknown with reason `live_company_capacity_not_yet_source_verified`.
- Therefore live founding recommendations intentionally remain blocked until the exact dynamic capacity source is identified and read from the current game runtime/source. No hardcoded cap or manually supplied override is accepted as live proof.

## New-account boundary

The current structural save validator requires `hasStarted === true` and an explicit finite non-negative balance. This supports an account after the game has initialized its local save. A pre-initialization state, missing save, or missing account collections remains unknown and must be handled as a bootstrap/observation state rather than fabricated progress.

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
- Dynamic company capacity: not yet source-verified; founding planner fails closed.
- Clean-account end-to-end runtime test: pending.
- Gameplay execution: disabled.

## CI verification addendum

- GitHub Actions run [47591945215](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47591945215) completed successfully on the code changes.
- Source syntax checks passed.
- Unit tests: 255 passed, 0 failed.
- Single-file browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.
- This validates code/tests/build only; it does not replace the pending clean-account live runtime test or prove dynamic company capacity.
