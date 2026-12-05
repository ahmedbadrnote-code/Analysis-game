# Guarded execution lifecycle — 2026-12-05

## Purpose

Add a reusable execution boundary without enabling any game action. The previous build had economic observers and candidate ranking, but no serialized lifecycle for a future game-specific action adapter.

## Implemented

- `automation/execution-core.mjs` exports `validateExecutionIntent` and `createExecutionController`.
- An intent is rejected unless it is explicitly verified, preconditions are met, low-risk, local-only, and explicitly declares `requiresInternet: false`, `requiresAuth: false`, and `requiresServerConfirm: false`.
- Runtime preflight requires explicit execution enablement, verified source compatibility, visible page, idle state, no modal, verified game state, structurally verified local save, fresh snapshot, and reserve-safe spend.
- Only one action can be active at a time.
- The adapter must provide both `perform` and `verify`; a dispatch is not considered successful until post-action state is positively verified.
- Completed intent IDs cannot execute twice in the same controller session.
- Ambiguous outcomes (exception after possible dispatch or missing post-action confirmation) are quarantined and cannot be retried automatically in the same session.
- A definite `dispatched: false` result is classified separately as `not_dispatched`.

## Explicit non-goals / current boundary

- No game-specific action adapter is installed.
- No DOM selector, click, localStorage write, RPC, purchase, trade, company founding/acquisition, or social transaction was added.
- `executionEnabled` is a required explicit gate, but the current observer does not turn it on.
- This framework does not prove that any particular game action is local-only or safely persisted. Each future adapter still needs source evidence, exact UI targeting, before/after state verification, and regression tests.

## Verification

- New focused local test suite: 8/8 passed.
- GitHub Actions run [#47477514110](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47477514110) completed successfully: **192/192 tests passed**, source syntax, browser bundle, bundled syntax, and artifact upload.
- Browser artifact: [egp-empire-automation #15913534560](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47477514110/artifacts/15913534560).

## Active implementation counter

- [x] Add the serialized fail-closed execution lifecycle, expose it as a library API without enabling it, and add regression tests / CI syntax coverage.

**Implementation milestone: 1/1 complete; CI verified.**
