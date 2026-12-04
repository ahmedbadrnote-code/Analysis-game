# EGP Empire Automation — new implementation

This is a new automation project, not a continuation or patch of `Dragon-bot`.

## Current milestone: 0.1.0-dev — observer only

- Reads the local game save and the locally cached company list.
- Displays a small status panel.
- Supports start, stop and manual refresh.
- Performs **no game actions**, clicks, RPC calls, purchases, claims, or state writes.
- Uses no React Fiber or private React props.

## Install / run

1. Open the game in the Android browser.
2. Open Eruda Console.
3. Paste the complete contents of `dragon-engine.js`.
4. Press Enter. The observer panel appears.
5. Use Start / Stop / Refresh.

The observer depends on the game being loaded and the browser tab remaining alive. Android may suspend background tabs; this is not a 24/7 background service.

## Safety gates before action automation

An action will not be enabled until its preconditions, exact cost, persistence behavior, server confirmation, timeout/retry handling and post-action verification have been documented and tested. In particular, company contracts and enhancement actions have weak client-side persistence evidence in the inspected bundle.

## Planned modules

- Observer and normalized snapshot
- Verified game adapter
- Economic model and marginal ROI
- Decision engine with reserves and priority scheduling
- Executor with one action at a time
- Server-state verifier / reconciliation
- Safety controller, logs and recovery


## Source modules added (not yet enabled by the observer)

- `crisis-core.mjs`: deterministic parsers for visible crisis puzzles; tested.
- `crisis-adapter.mjs`: DOM-based solver prototype for the nine crisis modes. It uses visible UI text/geometry and standard DOM events, never React Fiber/private props or spoofed `isTrusted`. It is **not yet connected to the read-only bootstrap** because timing geometry and event behavior still need live-modal verification.
- `decision-core.mjs`: pure action-selection gate. It requires verified persistence, online/visible page, no active modal, explicit risk allowance, reserve, authentication and server-confirmation flags. It chooses candidates only; it never executes them.

Latest CI run: `47305513680` — syntax checks and 26 unit tests passed.
