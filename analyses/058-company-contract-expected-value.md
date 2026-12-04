# Analysis 058 — corporate contract expected value and settlement risk

Date: 2026-12-04
Branch: `automation-v1`
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, contract catalogue near offset 325,600; eligibility/value helper `D_` near offset 1,215,717; start/claim callbacks near offsets 1,256,939 and 1,258,195.
Related: [Analysis 017](./017-company-economics-and-settlement-audit.md), [Analysis 053](./053-company-operating-and-hiring-marginal-value.md).

## 1. Verified contracts

| Contract | Minimum employees | Product level | Health | Capital × share price | Duration | Payout multiplier | Treasury reward | Share bump | Base risk |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Local supply | 3 | 1 | 55 | 65× (min 75,000) | 120 sec | 1.22× | 25% of capital | 3% | 16% |
| Regional project | 12 | 3 | 65 | 140× (min 75,000) | 240 sec | 1.38× | 38% | 5% | 26% |
| Sovereign mega tender | 28 | 5 | 75 | 260× (min 75,000) | 360 sec | 1.58× | 50% | 8% | 36% |

Capital receives a 0.85 factor with Tycoon VIP. Executive bonuses affect payout, risk and duration. Legal level reduces risk by 2.5 percentage points per level above 1. Low health adds a risk penalty; boom reduces risk by 5 points and recession adds 8. Final risk is clamped to 5–60%.

## 2. Settlement mechanics

The claim callback chooses failure with client-side `Math.random() < riskPct`.

On success:
- The player receives the contract payout.
- Company treasury receives the treasury reward, capped by the game's treasury ceiling.
- Company health increases by 4.
- Share price increases by the contract percentage, subject to the game's cap.

On failure:
- The player receives only 45% of invested capital back.
- Company health decreases by 8, with a floor of 20.
- Company treasury does not receive the reward.
- Share price falls by 4%.

Expected cash net is therefore:

`(successProbability × expectedPayout) + (failureProbability × 0.45 × capitalRequired) - capitalRequired`

The model separately reports expected treasury change and expected founder-equity market-value change. These are not liquid cash and are not added to the cash result.

## 3. Implementation

Added `calculateCompanyContractExpectedValue` to `automation/company-core.mjs`. It reproduces:
- Eligibility requirements.
- Capital, VIP, payout, treasury and duration calculations.
- Executive payout/risk/speed bonuses.
- Legal, health and macro risk adjustments.
- Expected cash settlement, treasury change and founder-equity mark-to-market change.
- Cash reserve and cooldown/active-contract guards.

## 4. Why contracts are not automated

The start callback debits capital and stores `activeContract` in local company-enhancement state; it does not establish a server-confirmed active contract. The claim callback uses client-side randomness, then attempts a best-effort database update while also changing local state and balance. This is not a server-authoritative settlement boundary. An automated client must not treat its calculated probability as a guaranteed payout or rely on a local success message.

The result is marked `settlementModel: "client_side_random_best_effort"` and `automationEligible: false`. No contract was started or claimed, and no RPC or company state was mutated.

## 5. Verification

GitHub Actions run [#176](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47342223654) completed successfully:
- 87 tests passed, 0 failed.
- Source syntax checks passed.
- Browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.
