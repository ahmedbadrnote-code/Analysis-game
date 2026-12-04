# Analysis 038 — Passive income engine and source-aligned net yield

- Date: 2026-12-04
- Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, main bundle around offsets 831000–834900 and 841800–842600.
- Scope: compare existing pure economy helpers with the actual game passive-income computation. Static source audit and unit tests only; no live account actions.

## 1. Verified base passive income

The game computes project income by summing each owned project level multiplied by its catalogue `incomePerSec`. It then applies the special passive synergy factor:

`projectIncome × (1 + special_passive_synergy × 0.05)`

Only after that does it add:
- owned player-stock dividends: `ownedShares × dividendPerSharePerSec`
- external player-company dividends: nonnegative `companyDividendPerSec`

This confirms the intended behavior of `computeBasePassiveIncome`: synergy multiplies project income, not stock/company dividends. The helper's existing order is correct.

## 2. Verified multiplier chain

The game applies the following to the base passive amount:
1. Global income multiplier (cashback, VIPs, clan income, temporary quiz/VIP/call/wheel boosts, and penalty factor; combined and capped by the source).
2. Whale Pass passive multiplier.
3. Luxury/auction passive factor.
4. Financial-policy passive multiplier.
5. Active-investor bonus: `1 + activeInvestorBonusPct / 100`.
6. Progression/stage passive multiplier.
7. Active vault boost multiplier.

Bank freeze forces passive and auto-click income to zero.

Auto-clicker income is a separate additive stream. The source computes it as auto-clicker level × 0.45 × its own effective click value, using click/global/luxury/policy/stage/vault factors. It must not be treated as part of the passive base before passive multipliers.

## 3. Operating overhead and other drains

The game derives the operating-overhead tax input from the passive base after global/Whale Pass/luxury factors but before policy, active-investor, stage and vault multipliers. It then subtracts operating cost from the combined passive + auto-click gross stream to produce effective passive income.

Idle-cash tax is deducted separately by the simulation. Loan interest is also processed separately. The new helper therefore returns:
- gross passive plus auto-click income;
- operating cost;
- effective passive income after operating cost;
- separately supplied idle-cash tax and loan drag;
- estimated cash net per second after all supplied drains.

The separate loan-drag input is for accounting only; loan automation remains explicitly excluded.

## 4. Implementation

Added `calculateEffectivePassiveIncome` to `automation/economy-core.mjs`. It:
- rejects missing/invalid base income and negative/invalid factors or drains;
- keeps auto-click income separate from the passive multiplier chain;
- models bank freeze as zero passive/auto-click income and zero income drains while frozen;
- exposes each intermediate value so decisions can be audited;
- does not access browser state, call game handlers or perform actions.

Added tests for multiplier order, additive auto-click, all-in drain accounting, missing inputs, invalid values and bank freeze.

## 5. Safety and limits

This is a source-aligned calculation primitive, not yet connected to the live observer or investment selector. The observer does not currently capture every multiplier input with sufficient freshness and provenance. Until those inputs are available and verified, the decision engine must not use an estimated passive delta to authorize purchases.

Tax-bracket calculation, progression multiplier `Od`, complete global-income multiplier `Tt`, click multiplier details and actual server-side settlement still require separate audits. No game action or RPC was executed.


## Verification addendum

GitHub Actions run [47321894769](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47321894769) completed successfully:
- 40 tests passed, 0 failed.
- Source syntax checks passed.
- Browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.

This verifies source and unit behavior, not live in-game multiplier values or a browser integration session.
