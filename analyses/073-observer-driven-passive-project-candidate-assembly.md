# Analysis 073 — Observer-driven passive project candidate assembly

## Objective

Close the first part of the gap identified in Analysis 072: translate one verified observer snapshot into a comparable list of recurring passive-project opportunities. This stage remains read-only and does not execute or authorize purchases.

## Implementation

New module: `automation/candidate-assembly-core.mjs`.

The assembler accepts only a snapshot that has:
- structurally valid local save;
- source compatibility marked `verified`;
- manifest-trusted economic parameters;
- valid purchase preview and source-backed project catalogue;
- valid base passive and effective passive snapshots;
- valid React external income state, financial policy and timed-effect state;
- explicit gold valuation, balance and passive-synergy level.

For each project upgrade currently marked eligible by the local purchase preview, it calls the existing `calculateProjectMarginalNetIncome` model. That model values the incremental project income after synergy, current multiplier chain, operating overhead and idle-cash tax changes. The assembler converts positive marginal net EGP/second into recurring net EGP/hour and calculates payback hours.

Candidates are sorted by absolute incremental net recurring EGP/hour, then payback and cost. This is deliberately a distinct ranking basis from the confidence-adjusted common growth ranker.

The observer exposes the result at:

```js
window.__EGP_AUTOMATION_V1__.collect().passiveProjectCandidateAssembly
```

## Explicit boundaries

- This is a same-snapshot local advisory valuation, not server-authoritative state.
- Local affordability is checked by the existing purchase preview; no cash reserve is inferred or claimed.
- Confidence remains `null`; the assembler does not fabricate confidence scores.
- `automationEligible` is always false and `executionEnabled` is always false.
- Bank freeze produces no positive passive-project opportunity.
- Locked, maxed, unaffordable, malformed or non-positive candidates are rejected with reasons.
- Click upgrades, founding, company acquisition, social events, gifts and robbery are not mixed into this recurring-project/hour metric.
- Loans remain out of scope.
- No clicks, purchases, RPCs, transfers or game-state mutations are performed.

## Verification

GitHub Actions run [#666](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47561000755) for commit `771ea67e794f2a57789535a474cf5d887e3e1da9` completed successfully:
- 249/249 unit tests passed;
- source syntax checks passed;
- browser bundle and bundled syntax checks passed;
- browser artifact uploaded: [egp-empire-automation #15949732688](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47561000755/artifacts/15949732688).

## Remaining work

This completes only the passive-project candidate assembly slice. It does not complete the unified economic candidate generator. The next work is to add independent, properly normalized opportunity feeds for recurring company cashflow and other verified streams, while preserving separate horizons and event-frequency requirements. Runtime testing on the live page is still required before trusting the assembled candidates operationally.


Follow-up hardening: source compatibility also accepts the guarded `verified_dynamic` state only when semantic revalidation is explicitly valid and economic parameters remain manifest-trusted. CI run [#669](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47561108756) passed 249/249 tests and all build checks.