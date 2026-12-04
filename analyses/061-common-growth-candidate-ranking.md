# Analysis 061 — common growth-candidate ranking and evidence gates

Date: 2026-12-04
Branch: `automation-v1`

## Objective

Create one ranking contract for passive projects, click/special upgrades, company investments and online social opportunities without mixing incompatible units or inventing event frequency.

## Ranking contract

Every upstream model must provide:
- A positive `expectedNetValuePerHour` in EGP/hour, already net of the relevant modeled costs.
- Explicit `cost`, `confidence` from 0 to 1, source verification, precondition status and risk.
- Cooldown and execution-dependency flags where applicable.

The ranker applies the confidence haircut, checks affordability after reserve, enforces payback within the requested horizon, and sorts by confidence-adjusted expected net EGP/hour. It rejects missing, malformed, stale-cooldown, excluded or unverified candidates.

## Cross-system normalization rules

- Passive project and company cashflow models may be converted from modeled net EGP/second to EGP/hour (× 3,600), but current-macro-phase-only company estimates must not be presented as long-term guarantees.
- Click upgrades require measured accepted clicks/second and a stated active-session horizon. Do not convert lifetime click counts into a click rate.
- Fee reduction requires measured eligible trading fees/hour.
- Robbery expected net cash is per attempt. It may enter the hourly rank only when a measured, timestamped eligible-attempt rate is supplied upstream. The ranker never assumes attempts recur.
- Received gifts and blocked-robbery compensation are irregular receipts, not forecast income. Successful robbery losses are costs. Sending gifts are expenses; no gift-send candidate is treated as income.
- Loans remain excluded.

## Safety

- Local-only mode admits only explicitly local-only candidates and rejects internet, authentication and server-confirmation dependencies.
- Online mode requires the corresponding online, identity and settlement evidence.
- This is a ranking/calculation layer only. It does not click, call RPCs, write storage, spend currency or enable execution.

## Implementation

Added `automation/growth-ranking-core.mjs` with strict candidate normalization and `rankGrowthCandidates`. Exported it through the browser API as `growthRanking`. Added tests for ranking, confidence, reserve, payback horizon, cooldown, risk, online identity/settlement and social-frequency rejection.

## Remaining integration gate

Existing subsystem calculators do not yet all produce this common normalized contract, and the observer does not capture every required input with provenance/freshness. Do not feed estimates into live action execution. Next work is source-backed observer capture and per-subsystem adapters, starting with passive projects and company current-phase cashflow.

## Verification

GitHub Actions run [#47350264518](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47350264518) passed 105/105 unit tests, source syntax checks, browser bundle build, bundled syntax check and artifact upload. The test suite includes explicit fail-closed checks for omitted local-only dependency declarations.
