# Analysis 037 — Observer handling of missing optional save fields

- Date: 2026-12-04
- Scope: defensive review of the read-only observer after Analysis 036. No game state was changed.

## Findings

The observer had safe eligibility validation for missing daily reward data, but later dereferenced `dailyReward.streakDay` without optional access. A missing or malformed `dailyReward` object could therefore make snapshot normalization throw even though the eligibility helper correctly returned an unknown state.

The observer also assumed `save.assets` existed before reading `GOLD24`. An absent or malformed asset collection could interrupt collection rather than be represented as incomplete valuation. Finally, absent vault arrays and Whale Pass expiry were previously rendered as zero/expired, which could turn unknown data into misleading facts.

## Changes

- Treat missing/non-object/array `assets` as unavailable; pass it through valuation as unknown/incomplete.
- Read streak day safely when `dailyReward` is absent.
- Preserve unknown pending-vault and vault-slot counts as null rather than zero.
- Preserve unknown Whale Pass expiry as null rather than labeling the pass inactive.
- Update the panel to display “غير متاح” for those unknown values.
- Keep the observer read-only; no RPC, UI action or game-state mutation was introduced.

## Verification

Source syntax and the full browser bundle/test workflow are checked by GitHub Actions for this branch. The workflow run for the current change must be inspected before marking this analysis complete.

## Automation consequence

A partial or older save must not crash observation or be silently normalized into “zero vaults” / “inactive pass.” Unknown optional fields remain unknown. This does not improve cloud persistence or account identity trust; those remain unverified as documented in Analysis 036.
