# Game Analysis Workspace

This repository is the durable source of truth for reverse-engineering and documenting the web game supplied by the owner.

## Scope
- Analyze supplied game files in chronological order, oldest to newest.
- Compare every new file against the previous analyzed version.
- Record confirmed changes to values, formulas, mechanics, functions, limits, state, and UI behavior.
- Preserve historical findings; do not silently overwrite earlier conclusions.
- Prepare a reliable technical specification for a later browser-console automation using Eruda.

## Operating rules
1. Do analysis and documentation only until the owner explicitly says **"خلصت"**.
2. Never begin automation implementation before that signal.
3. Distinguish confirmed facts from hypotheses and unknowns.
4. For every upload, identify its version/order, file fingerprint or identifying details when available, and comparison baseline.
5. Do not treat minified/bundled code names as meaningful without tracing their actual behavior.
6. Record exact constants, expressions, function boundaries, dependencies, state keys, and relevant code excerpts/locations.
7. When a later file changes an earlier finding, preserve the old value in history and mark the new value as current.
8. Do not invent missing behavior. Mark it as needing evidence.
9. Each analysis update must be committed to this repository.

## Documentation map
- `docs/PROJECT_STATUS.md` — current stage, received files, and next action.
- `docs/MASTER_ANALYSIS.md` — consolidated current understanding of the game.
- `docs/CHANGELOG.md` — chronological file-by-file changes.
- `docs/ERUDA_AUTOMATION_REQUIREMENTS.md` — automation requirements and console constraints discovered during analysis.
- `analyses/` — detailed report for each supplied file/version.

## Current status
Analyses 001–015 are documented. Analysis 015 verifies the corrected live extraction: all 22 lazy-loaded dependencies are valid JavaScript with unique hashes. The main bundle is unchanged from Analysis 012; the newly recovered company, daily rewards, VIP store, auction, stages/tax, financial summary and vault chunks are now queued for deeper behavior tracing. See `analyses/015-verified-live-lazy-chunk-recovery.md`. Analysis only; wait for the owner's explicit **"خلصت"** before bot design or implementation.
