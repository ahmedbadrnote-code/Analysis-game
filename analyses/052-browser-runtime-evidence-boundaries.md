# Analysis 052 — browser runtime evidence without false trust

Date: 2026-12-04
Branch: `automation-v1`

## Objective

Improve the observer's runtime diagnostics while preserving the fail-closed boundary from Analysis 049. The observer must distinguish browser facts from game/account/server facts it cannot currently prove.

## Findings

The observer can directly read three browser-level signals without touching game state:

- `document.visibilityState`: whether the page is visible or hidden.
- `navigator.onLine`: the browser's online hint (not proof that Supabase or the game backend is reachable).
- `document.readyState`: whether the document is still loading or has reached interactive/complete.

These facts are useful diagnostics but are insufficient to authorize a game action. In particular:

- A visible page does not prove the game state is current.
- `navigator.onLine === true` does not prove backend connectivity.
- A ready document does not prove cloud hydration completed.
- DOM-level busy/modal detection is not implemented because no stable, verified game-wide selectors were established.
- The observer still cannot access a trusted current authenticated identity or a server-confirmed persistence state from its current public runtime surface.

## Changes

- Added `collectBrowserRuntimeSignals` in `automation/observer-core.mjs`.
- Added browser visibility, online hint and document readiness to each observer snapshot.
- Explicitly preserve busy, modal, identity, persistence and game-state verification as `null` (unknown).
- Updated the observer panel to show these distinctions.
- Added tests for directly observable values and unknown/missing values.
- No React Fiber inspection, private game props, auth-token extraction, localStorage writes, RPC calls, clicks, purchases or game mutations were added.

## Safety consequence

The scheduler remains fail-closed. The three browser facts may later populate their corresponding visibility/network/document diagnostics, but they do not satisfy identity, persistence, state freshness, busy or modal gates. No action executor is enabled.

## Verification status

GitHub Actions run [#145](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47338998245) completed successfully. Source syntax, unit-test step, browser bundle, bundled syntax and artifact upload all completed successfully. The run summary inspected here does not expose the exact test count, so no count is asserted.
