# Analysis 049 — fail-closed scheduler safety signals

Date: 2026-12-04
Branch: `automation-v1`

## Audit finding

The scheduler already required explicit positive proof for persistence, game-state verification and account identity. However, it previously blocked page visibility and network status only when they were explicitly false, and blocked busy/modal state only when truthy. Missing values therefore passed those checks. That is unsafe for a future mutating executor: an unknown page state, connectivity state, busy flag or modal state must not be treated as safe.

The current observer still reports local-save data only, marks authenticated identity and cloud persistence as unverified, and does not establish live page/network/modal/executor state. It cannot satisfy the scheduler's complete trust gate. This is intentional: planning/execution must remain blocked until a trusted runtime coordinator supplies those signals.

## Change

Hardened `selectNextAction` so all runtime safety signals require explicit safe values:

- `busy === false`
- `pageVisible === true`
- `online === true`
- `persistenceReady === true`
- `stateVerified === true`
- `identityVerified === true`
- `activeModal === false`

Unknown, absent, malformed or unsafe values block candidate selection. Existing candidate-level verification, preconditions, cooldown, risk, affordability, authentication and server-confirmation gates remain in place.

## Tests

- Updated scheduler tests to use a complete trusted context.
- Added a regression test proving an empty context is blocked by all seven gates.
- Preserved tests for busy/hidden/offline/modal states, identity and state verification, reserve, risk and authentication, and ambiguous-result retry.

## Safety status

This is a stricter pure selection gate, not an executor. No click, purchase, RPC or game-state mutation is enabled. Because the live observer cannot yet establish identity, cloud persistence and trusted live-state freshness, the automation remains read-only and the planner remains blocked unless an explicitly trusted context is supplied.

## CI verification

GitHub Actions run [#131](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47336539028) passed all 58 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.
