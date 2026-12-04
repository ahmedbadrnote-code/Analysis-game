# Analysis 018 — Dragon-bot reference audit (not an implementation baseline)

Date: 2026-12-04
Reviewed artifact: `Dragon-bot` on `main`
Purpose: extract reusable ideas and identify failure patterns before designing a replacement.

## 1. What the existing bot attempts

The script is a large, single-file browser-console automation with:
- A recurring decision loop (approximately one-second brain cadence) and a separate fast tapping timer.
- Local save decoding from `egp_empire_save_v1`.
- DOM text/button discovery and tab navigation.
- Direct React prop/Fiber inspection to call game handlers.
- Account-project upgrade selection using estimated payback.
- Company expansion/upgrade planning from a cached company list.
- Gold/FX and stock trading, luxury purchases, auction bidding, daily rewards, vault slots, clan actions and crisis/modal handling.
- A custom overlay, task logs, cooldown timestamps and a stop function.

This demonstrates that the user has already validated the practical possibility of browser-console automation for some game workflows. It does not establish that every strategy or action is economically correct or robust.

## 2. High-risk implementation patterns

### 2.1 React private internals as the main adapter
The script searches element properties beginning with `__reactProps$` and `__reactFiber$`, walks Fiber parents and invokes callback props such as `onBuyProject` directly. These names and object shapes are private implementation details and can change between React builds or game releases. The fallback to text-based DOM button matching is also sensitive to UI wording and layout.

**Replacement rule:** do not make React Fiber traversal the primary integration contract. Prefer stable, observable game state and explicitly versioned adapters. Where a callback cannot be reached through a stable public surface, fail closed rather than guessing a nearby button.

### 2.2 Fabricated pointer event fields
The tapping routine constructs a JavaScript object containing fields such as `isTrusted: true` and passes it to React pointer handlers. A script-created object does not become a browser-trusted physical event merely because it contains that property. React handlers may also depend on native event behavior not reproduced by the object.

**Replacement rule:** use documented DOM interactions only where they are equivalent to a real user action and verify their effects. Do not forge trust flags or assume a synthetic object is a genuine touch event.

### 2.3 Local cache discovery by scanning all storage
The company-cache reader scans arbitrary localStorage entries, parses JSON and selects the first object that happens to contain a nonempty `list` with a `companyId`. This can select stale or unrelated data as the app adds new caches.

**Replacement rule:** use exact, versioned storage keys; expose source age and owner identity; treat local cache as a hint, never as server truth.

### 2.4 Hardcoded company estimates diverge from live handlers
The planner assumes fixed/estimated values (including an 11m fast-track company setup and linear employee/product estimates). Analysis 017 shows that live costs depend on sector catalogue values, employee count, division level, VIP factor, share price, branch/role definitions and current company enhancement state.

**Replacement rule:** derive costs from verified game formulas/catalogues and calculate marginal net profit using the actual company state. Re-read server-backed rows before committing to an operation.

### 2.5 Strategy and execution are tightly coupled
A single large brain loop combines modal handling, daily rewards, companies, stocks, gold, auctions, clan actions and tapping. Several independent clocks/cooldowns and global flags influence each other.

**Replacement rule:** separate observers, state normalization, strategy modules, scheduler, executor, verifier, safety controller and logger. Enforce one mutating action at a time and give each action its own preconditions, timeout, reconciliation and cooldown.

### 2.6 Local success signals can be misleading
The script frequently reads local save state or UI feedback after invoking callbacks. Analysis 017 independently demonstrates that some company handlers can report local success despite best-effort persistence, and contract outcomes are randomized in the client code.

**Replacement rule:** success requires a fresh authoritative read of the relevant server-backed state. If a transaction times out or the result is ambiguous, reconcile before retrying; never blindly repeat a spend.

## 3. Features worth retaining as concepts

- Start / pause / stop controls and visible task status.
- Structured event log and counters for verified outcomes.
- Cooldown awareness and task serialization.
- A priority scheduler rather than a fixed sequence of clicks.
- A payback/ROI comparison for investments.
- Modal awareness and safe recovery when an unexpected overlay appears.

These concepts will be reimplemented cleanly; no code is treated as authoritative merely because it is in Dragon-bot.

## 4. Features not copied into the new default policy

- Automatic hostile takeovers, raids and defensive buybacks.
- Blind stock/gold/FX speculation based on fixed thresholds.
- Fixed company cost estimates and automatic contract gambling.
- Premium-currency spending without a proven marginal return.
- Any loan, loan rescue, steal, gift or incoming player-to-player financial interaction, per the owner's exclusions.

## 5. Replacement architecture

The new implementation is divided into:
1. Observer — read game save, explicit caches and server-backed snapshots.
2. State normalizer — normalize numbers, timestamps, ownership, freshness and missing values.
3. Economic model — calculate marginal income, recurring costs, payback and liquidity reserve.
4. Decision engine — rank only eligible positive-value actions.
5. Scheduler — serialize actions and enforce per-module cooldowns.
6. Executor — call a versioned adapter for one action at a time.
7. Verifier — refresh authoritative state and reconcile expected vs actual effects.
8. Safety controller — denylist, cash reserve, maximum spend, dry-run and stop.
9. Logger — append decision, evidence, action and verification records.

## 6. Current status

The replacement has started on branch `automation-v1`. Version 0.1.0-dev is an observer-only bootstrap. No Dragon-bot code has been copied into the new runtime, and no game mutation has been performed during this audit.
