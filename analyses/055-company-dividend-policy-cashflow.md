# Analysis 055 — company dividend policy and founder cashflow

Date: 2026-12-04
Branch: `automation-v1`
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, policy catalogue near offset 329,250; company dividend aggregation near offset 1,221,736; policy callback near offset 1,251,206.
Related: [Analysis 017](./017-company-economics-and-settlement-audit.md), [Analysis 053](./053-company-operating-and-hiring-marginal-value.md).

## 1. Verified policy catalogue

| Policy | Founder payout rate | Public dividend rate |
|---|---:|---:|
| Growth / reinvestment | 42% | 16% |
| Balanced | 56% | 24% |
| Generous | 70% | 32% |

The two rates affect different components of the founder's visible cashflow.

## 2. Founder cashflow formula

The company dividend aggregation uses the operating helper's net profit per second. For a founder:
- Direct founder payout = company net profit × founder payout rate.
- If hostile control is active, the direct founder payout component is reduced to 70%.
- The founder's public-share dividend component is calculated separately as company net profit × public dividend rate × share ratio.
- Share ratio is capped at 40% and uses `min(0.4, floor(ownedShares)/max(100,totalShares))` in the visible aggregator.

For a non-founder shareholder, the source uses a different displayed company-profit basis. This new helper deliberately covers founder cashflow only.

## 3. Implementation

Added `COMPANY_DIVIDEND_POLICIES` and `calculateCompanyFounderDividendPolicy` to `automation/company-core.mjs`.

It compares all three policies from explicit company net profit, founder shares, total shares, current policy and hostile-control state. It returns direct founder payout, founder share dividend and total founder cashflow per second, plus each policy's delta against the current policy.

## 4. Growth-policy limitation

This is a **cashflow-only** comparison, not a total-wealth or company-growth ranking:
- Growth policy's lower direct payout may leave more profit inside the company, but this helper does not model treasury accumulation, future reinvestment, valuation changes or server-side retained-profit settlement.
- Generous policy may produce more immediate founder cashflow without being the best long-term growth choice.
- The policy callback updates local enhancement state and the public `dividend_rate` field, then sends a detached best-effort database update. Its success toast is not proof of server persistence.

Therefore no policy is automatically selected or changed. Before any policy action, the planner needs a measured retained-treasury/valuation model and a fresh server read after the change.

## 5. Verification and safety

- Added tests for all three policy cashflow scenarios, the 40% share-ratio cap, hostile-control payout reduction and invalid inputs.
- No dividend policy was changed, no RPC was called and no company state was mutated.
- GitHub Actions run [#165](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47341054226) passed 80/80 tests, source syntax, browser bundle, bundled syntax and artifact upload.
