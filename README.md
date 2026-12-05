# Game Analysis Workspace

This repository is the durable source of truth for reverse-engineering and documenting the web game supplied by the owner.

## Scope
- Analyze supplied game files in chronological order, oldest to newest.
- Compare every new file against the previous analyzed version.
- Record confirmed changes to values, formulas, mechanics, functions, limits, state, and UI behavior.
- Preserve historical findings; do not silently overwrite earlier conclusions.
- Prepare a reliable technical specification for a later browser-console automation using Eruda.

## Operating rules
1. Continue analysis, design and implementation after the owner's explicit authorization.
2. Keep every action gated by verified preconditions, persistence and post-action reconciliation.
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
Analysis reports through 063 are documented in `analyses/`. Analysis 015 verified the main bundle plus all 22 real lazy-loaded dependencies. The owner has authorized autonomous continuation. Work is isolated on `automation-v1`; `automation/dragon-engine.js` is the legacy standalone observer; use the generated Actions artifact for current testing. The current-build source manifest now pins 24 scripts for `index-BYe1eSQ7.js`; the current adapter map covers all 11 adapters with exact resource and React-hook checks. Live page verification is still pending. See `docs/PROJECT_STATUS.md` and `automation/README.md`.


## Latest browser artifact

The latest CI-verified browser bundle is from [Automation run #672](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47561180834), artifact [egp-empire-automation](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47561180834/artifacts/15949523389). It passed 249/249 tests, source syntax, browser bundle validation and artifact upload. The artifact contains `automation/dist/dragon-engine.js`, a self-contained browser script. On the game page, open Eruda Console, paste the complete extracted JavaScript file and run it; then verify `window.__EGP_AUTOMATION_V1__?.status?.()`. The observer is not injected merely by opening the game or the repository. Do not use the legacy standalone `automation/dragon-engine.js` for current source-backed candidate assembly.
