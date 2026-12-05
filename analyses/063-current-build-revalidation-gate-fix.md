# Analysis 063 — current-build source revalidation gate correction

Date: 2026-12-05
Branch: `automation-v1`
Scope: correct the resource revalidation false positive found in the live diagnostic session `session-2026-12-05T08-53-17-980Z`.

## Finding

The current game source manifest uses `/assets/index-DJJ2hNZz.js`, while legacy adapter definitions still retain `/assets/index-BklVzDTD.js` in `requiredResources`.

The compatibility builder already uses `currentBuildRequiredResources` for the current source profile. The resource revalidation report did not: it always read legacy `requiredResources`. This caused the current main bundle to be checked against an obsolete path and incorrectly marked adapters as having an unobserved required resource.

## Correction

- Added an explicit `currentBuild` option to `buildSourceRevalidationReport`.
- Current-build reports now use only `currentBuildRequiredResources`.
- Legacy reports continue using `requiredResources`.
- A current-build adapter with no explicit current-build mapping is reported as `current_build_resource_mapping_missing`; it is not silently treated as verified and the global report remains `review_required`.
- Added `missingCurrentBuildMappings` and its count to the report.
- Passed the selected source profile from `diagnostics.mjs` into the report builder.
- Added regression tests for mapped current-build resources, missing current-build mappings, and legacy behavior.

## Verification

GitHub Actions workflow `Automation code checks` passed on commit `23d3eb8dad7839d0dd530068dda85decdc5a8331`:
- source syntax checks
- complete unit test suite
- browser bundle generation
- bundled script syntax check
- artifact upload

Relevant commits:
- `778f364fbfe50a170bfd45e383ddef19b6bf227c` — revalidation implementation
- `aae13ca3b8d93e4d7a960c75d3a0116370a86f03` — regression tests
- `23d3eb8dad7839d0dd530068dda85decdc5a8331` — diagnostics profile wiring

## Remaining blockers

The correction deliberately does not fabricate current-build mappings for:
- `external_income_runtime` — VIP/clan/company runtime state and active Flash event capture.
- `company_cashflow_ranking` — current company payout and ranking source evidence.
- `crisis_solver` — current crisis-generation and resolution source evidence.

The December 5 source export confirms that runtime VIP/clan/company fields exist in the current main bundle and that company UI logic is also present in `PlayerCompaniesPanel-DOcoykhS.js`. Presence alone is not sufficient to certify the adapters. The Flash hook layout is not yet validated, and the crisis adapter remains disabled pending live modal evidence.

No game action was executed. No financial transaction was attempted. No merge to `main` was made.
