# Analysis 071 — Strict local planning input validation

## Finding

The local-only branch of `selectNextAction` previously coerced absent or malformed numeric inputs to zero:

- Missing `balance` or `reserve` could be treated as zero.
- Missing candidate `spendAmount` could be treated as a free action.
- Missing or malformed candidate expected value was silently normalized to zero.
- Online dependency flags were only rejected when explicitly true, so an omitted declaration could pass the local-only filter.

This did not execute an action, but it could produce an incorrect advisory candidate from incomplete evidence.

## Change

The local-only planner now fails closed unless:

- Balance and reserve are finite, nonnegative, explicitly available, and reserve does not exceed balance.
- The planning clock and minimum-return threshold are valid.
- Candidate cost, expected net value and priority are finite and nonnegative.
- Candidate explicitly declares `requiresInternet: false`, `requiresAuth: false`, and `requiresServerConfirm: false`.
- Cooldown is valid and expired.

The existing busy, visible-page, verified-game-state, modal and local-save gates remain required. The online planning branch was not relaxed or enabled.

## Regression tests

Added tests for missing/invalid balance and reserve, missing/negative cost, missing/invalid expected return, and omitted/true online dependency flags. The existing local-save gate test now supplies valid financial context so it tests only the intended condition.

## Safety boundary

This is a planning-only hardening. It does not enable an executor, perform transactions, or establish cloud persistence. Loans remain excluded. No merge to `main`.


## Follow-up hardening — shared and online planning

The same review found that the general scheduler and common growth ranker also accepted omitted online-dependency declarations, and the general scheduler could coerce missing spend/balance values to zero. The hardening was extended consistently:

- Both local-only and online scheduler paths now require explicit, finite balance and reserve, valid planning thresholds, and explicit nonnegative spend/expected-return values.
- All scheduler candidates must explicitly declare internet, authentication and server-confirmation dependencies as booleans. The relevant runtime proof is still required whenever a dependency is true.
- The common growth ranker applies the same explicit dependency-declaration rule before admitting a candidate.

These changes only affect advisory selection/ranking. The executor remains separately gated and disabled.
