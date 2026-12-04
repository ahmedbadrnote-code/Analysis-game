# EGP Empire Automation — new implementation

This is a new automation project, not a continuation or patch of `Dragon-bot`.

## Current build: 0.1.0-dev — observer + guarded modules

- Reads the local save, exact company cache and daily-mission store.
- Estimates net worth from cash, assets, global shares, luxuries and cached player-company holdings.
- Monitors clicks, daily mission progress, daily reward/wheel eligibility, free vaults, Whale Pass, achievements and company cache freshness.
- Includes tested economy helpers, a guarded action-selection core and a DOM-based crisis solver prototype.
- The observer is read-only. No general purchase/trading/company action executor is enabled.
- Crisis solver is included but disabled by default; live timing geometry/event behavior still needs verification before enabling it.
- Does not call RPCs directly, write localStorage, or use React Fiber/private props.

## Get the browser-ready script

The workflow builds a single-file bundle and uploads it as a GitHub Actions artifact.

1. Open the [latest successful Automation code checks run](https://github.com/ahmedbadrnote-code/Analysis-game/actions/workflows/automation-check.yml?query=branch%3Aautomation-v1).
2. Open the successful run and download the artifact named `egp-empire-automation`.
3. Extract `dragon-engine.js` from the ZIP.
4. Open the game in the Android browser, open Eruda Console, paste the complete script and press Enter.
5. The observer panel appears. Use Start / Stop / Refresh for monitoring.

The current bundle exposes:
- `window.__EGP_AUTOMATION_V1__.status()`
- `window.__EGP_AUTOMATION_V1__.collect()`
- `window.__EGP_AUTOMATION_V1__.plan(candidates, context)` — returns a candidate only; it does not execute it.
- `window.__EGP_AUTOMATION_V1__.economy` — pure, tested calculators.
- `window.__EGP_AUTOMATION_V1__.enableCrisisSolver()` and `disableCrisisSolver()` — experimental; leave disabled until live-modal verification is complete.

## Runtime limitation

The browser tab must remain open and active. Android may suspend background tabs; this is not a 24/7 background service.

## Safety gates before full automation

An action will not be enabled until its preconditions, exact cost, persistence behavior, server confirmation, timeout/retry handling and post-action verification are documented and tested. In particular, company contracts and several enhancement handlers have weak client-side persistence evidence in the inspected bundle.

## Architecture

- Observer and normalized snapshot
- Verified game adapter
- Economic model and marginal ROI
- Decision engine with reserves and priority scheduling
- Executor with one action at a time
- Server-state verifier / reconciliation
- Safety controller, dry-run, logs and recovery

Latest verified build/test run: `47318294963` (syntax checks, bundle build, 30 unit tests, artifact upload succeeded).


Latest verified run: GitHub Actions run 47318657473 completed successfully. It includes strict observer number parsing, 31 unit tests, source syntax checks, browser bundle build, bundled syntax and artifact upload.


Latest verified run: GitHub Actions run 47318891919 completed successfully with 32 unit tests, source syntax checks, browser bundle build, bundled syntax and artifact upload. The planner requires explicit persistence, game-state and account-identity verification; the observer-only build does not yet satisfy these mutation gates.
