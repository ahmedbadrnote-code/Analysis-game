# Analysis 018 — Lazy source bundle: company economics, enhancements, tax and financial UI

Date: 2026-12-05
Input: `incoming/game-source/egp-lazy-source-2026-12-05T05-05-51-117Z.txt`
Source capture: 2026-12-05T05:05:51.098Z
Repository source branch: `main` (incoming evidence only)
Analysis/implementation branch: `automation-v1`

## 1. Intake verification

- The export declares 22 expected files, 22 downloaded, and 0 failed.
- The combined text is approximately 434,500 characters.
- All 22 file sections were present and parsed.
- This closes the specific missing-lazy-chunk gap for this capture. It does not prove that every lazy route or every server-side implementation was captured.
- The new main bundle remains the separately captured `index-DJJ2hNZz.js`; this lazy export imports it and therefore belongs to that build family. The capture itself does not provide a raw main-bundle binary/hash.

## 2. Newly verified company schema

The lazy `PlayerCompaniesPanel-DOcoykhS.js` confirms that the UI receives:

- `companies`: company rows.
- `companyEnhancements`: a map keyed by `companyId`.
- Per-company operating fields used by the panel/calculator:
  - `sectorId`
  - `employees`
  - `productLv`
  - `marketingLv`
  - `efficiencyLv`
  - `legalLv`
  - `healthScore`
  - `lastMaintainedAtMs` (also `updatedAtMs` is used as fallback)
  - `revenuePerSec`, `sharePrice`, `totalShares`, `dividendRate`, `isBankrupt`
- The database row is normalized from snake_case fields such as `product_lv`, `marketing_lv`, `efficiency_lv`, `legal_lv`, `health_score`, `last_maintained_at`, and `updated_at`.

The four upgrade keys are exactly `productLv`, `marketingLv`, `efficiencyLv`, and `legalLv`. The UI describes their effects as +14% revenue per product level, +11% gross revenue per marketing level, -7% payroll per efficiency level, and +6 health on legal upgrades (legal level also participates in contract/rating logic).

## 3. Company-enhancement object shape

The main bundle's `Jn` normalizer confirms `save.companyEnhancements` is keyed by company ID. Each normalized entry includes:

- `hqLevel` (1–5)
- `branches` (unique string IDs, max 12)
- `executives` (valid roles: `cfo`, `cto`, `cmo`)
- `activeDecision` (valid type: `rd_sprint`, `viral_marketing`, or `expansion_deal`, with start/expiry timestamps)
- `decisionCooldownUntilMs`
- `dividendPolicy` (`growth`, `balanced`, `generous`)
- `lastClaimedDividendAtMs`
- `activeContract`
- `completedContractsCount`
- `lastContractAtMs`
- `shareBuybacksCount`

The default entry is HQ level 1, no branches/executives/active decision, and balanced dividend policy. The panel uses `companyEnhancements[companyId] ?? default`.

The source's enhancement calculation confirms HQ revenue bonuses of 0/18/42/78/125%; branch revenue bonuses of 11/14/18/24/32/42%; executive revenue bonuses of CFO 0%, CTO 20%, CMO 8%; executive payroll discounts of CFO 22%, CTO 0%, CMO 0%; and strategic-decision revenue boosts of 24/38/30% while active. Aggregate payroll discount is capped at 40%.

## 4. Verified company operating formula

The main bundle's company calculator `V_` and supporting helpers confirm:

- Macro phase rotates every 900,000 ms (15 minutes), deterministically by time bucket and sector index.
- Macro revenue multipliers: boom 1.28, growth 1.10, tight 0.88, recession 0.76.
- Effective health decays by 4 points per completed 6-hour interval since `lastMaintainedAtMs || updatedAtMs || now`, with the same floor behavior present in the source helper.
- Gross revenue/sec:
  `round(max(1, employees)^0.78 * baseRevenuePerEmp * (1 + max(0, productLv-1)*0.14 + max(0, marketingLv-1)*0.11) * max(0.2, effectiveHealth/100) * enhancementRevenueMultiplier * macroRevenueMultiplier)`
- Payroll/sec:
  `round(employees * (payrollPerEmpPerMin/60) * max(0.42, 1-max(0, efficiencyLv-1)*0.07) * max(0.55, 1-payrollDiscountPct/100))`
- Net profit/sec:
  `min(1,500,000, max(round(grossRevenuePerSec*0.12), grossRevenuePerSec-payrollPerSec))`
- The sector catalogue and base revenue/payroll constants in the existing `company-core.mjs` match the newly observed main bundle.
- The growth/balanced/generous founder payout rates remain 42/56/70%, and public dividend rates remain 16/24/32%.

## 5. Critical implementation mismatch discovered

Existing `automation/company-core.mjs` currently sets `MAX_NET_PROFIT_PER_SEC = 25_000_000`. The newly verified game source caps company net profit at `1_500_000` per second (`x_ = 15e5`).

This is a material 16.67x overstatement risk in the bot's company-profit model above the cap. The helper must be corrected and covered by a regression test before any company profitability or marginal-upgrade recommendation is treated as source-aligned.

## 6. Observer integration gap

Existing `automation/src/observer.mjs` already reads `save.companyEnhancements` through `readRecordCollection` and exposes the resulting map as `snapshot.companyEnhancements`, with a separate validity/count state. That part of the connection is present.

The remaining observer gap is the company-row projection: it currently emits `health` instead of the source-aligned `healthScore`, and omits `productLv`, `marketingLv`, `efficiencyLv`, `legalLv`, and `lastMaintainedAtMs`. The row projection therefore still prevents `company-core.mjs` from receiving a complete source-aligned company record. This is a data-contract gap, not evidence that the game lacks the fields.

## 7. Financial/tax UI cross-check

- `FinancialSummaryModal` consumes `grossPassivePerSec`, `netPassivePerSec`, `autoProjectsPerSec`, `companiesDividendsPerSec`, `incomeTaxPerSec`, `idleCashTaxPerSec`, `loanDragPerSec`, and a `taxProfile`.
- `StagesAndTaxModal` displays `idleCashAllowance`, `taxableIdleCash`, `idleCashTaxPerSec`, `operatingCostPerSec`, `effectiveOverheadRate`, and `investedRatioPct`. It explicitly describes the idle-cash tax as capped at 35% of passive income.
- These are UI consumption contracts, not independent proof of the underlying server calculation. The earlier main-bundle analysis remains the authority for the client-side tax formula; server settlement is not established by these UI components.
- `EmpireAuctionPanel` confirms the auction UI selects a room/tier, computes a suggested bid from the minimum next bid (1.00x, 1.25x, or 1.60x), and checks the displayed balance. This alone does not establish positive expected return or settlement authority.

## 8. Safety and next steps

1. Keep all game execution disabled.
2. Correct the company net-profit cap from 25,000,000 to 1,500,000 and add regression coverage.
3. Extend observer company normalization with the source-backed row fields; the `companyEnhancements` map is already present in the snapshot. Preserve strict validation and do not expose names/IDs in exported diagnostics.
4. Add tests for missing/invalid company fields, enhancement defaults, active/expired decisions, and source formula parity.
5. Re-run CI and inspect the generated snapshot/plan output.
6. Only after observer integration and runtime evidence, use this model for advisory company hiring/upgrade planning.
7. Loans remain excluded. Adaptive source-change handling remains the final roadmap phase and is not being implemented here.

## Evidence boundaries

The 22 lazy chunks establish UI contracts and several exact client-side formulas. They do not reveal server-side RPC implementation, guarantee persistence/settlement, or replace a live calibration snapshot. The uploaded calibration remains incomplete; no gameplay action is authorized by this analysis.


## 9. Implementation follow-up on automation-v1

Implemented after this analysis:

- `automation/company-core.mjs`: corrected `MAX_NET_PROFIT_PER_SEC` to 1,500,000.
- `automation/observer-core.mjs`: added `normalizeCompanyRecord`, retaining absent/invalid numeric values as null.
- `automation/src/observer.mjs`: company rows now pass through the normalizer and expose product/marketing/efficiency/legal levels, healthScore, maintenance timestamp, and other source-backed operating fields. The existing `companyEnhancements` map remains sourced from the local save and is already included in the snapshot.
- Added regression tests for the 1.5m/sec cap and source-aligned company-row normalization.

GitHub Actions run #474 (run ID 47482922345) completed successfully:
- 200/200 unit tests passed.
- Syntax checks passed.
- Browser bundle built and passed syntax validation.
- Artifact ID: 15916792773.

Non-blocking existing build warnings remain in `automation/diagnostics.mjs` for duplicate object keys `sourceDriftStatus` and `changedProbeCount`; these warnings were not introduced by this change and are not treated as a test failure.

Remaining validation: run the updated observer in the live game session and inspect a fresh snapshot for one owned company. This runtime check has not been performed; no gameplay execution is enabled.
