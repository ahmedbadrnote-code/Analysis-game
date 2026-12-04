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
Analyses 001–017 are documented. Analysis 015 verified the main bundle plus all 22 real lazy-loaded dependencies. The owner has authorized autonomous continuation. Work is isolated on `automation-v1`; `automation/dragon-engine.js` v0.1.0-dev is an observer-only bootstrap while the verified economic model and action adapters are being completed. See `docs/PROJECT_STATUS.md` and `automation/README.md`.
