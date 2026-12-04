# Analysis 059 — new company founding value and eligibility

Date: 2026-12-04
Branch: `automation-v1`
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, founding helper `h_` near offset 1,212,008 and founder callback near offset 1,226,971; initial company valuation helper `S_` / `k_` near offsets 1,214,824 and 1,217,227.
Related: [Analysis 053](./053-company-operating-and-hiring-marginal-value.md), [Analysis 055](./055-company-dividend-policy-cashflow.md).

## 1. Founding cost and eligibility

The source founding helper charges:
- Full sector founding cost without Tycoon VIP.
- 65% of sector founding cost with Tycoon VIP.

The ownership cap is 3 companies normally and 6 with Tycoon VIP. The callback refreshes the server-owned company list before founding when its ownership count is not yet verified.

## 2. Initial company state

The founder callback inserts:
- 5 employees.
- Product, marketing, efficiency and legal levels all at 1.
- Health 90.
- 10,000 total shares and 4,000 available shares.
- Treasury = 45% of the founding cost.
- Public dividend rate 25%.
- Initial company revenue from `S_`, which is a base operating calculation without the time-dependent macro.
- Initial share price from `k_`, using revenue, treasury, health and total shares.

The new model reproduces the `S_` initial revenue and `k_` initial valuation formulas. It also calculates current-phase operating profit using `x_`, which includes the current macro.

## 3. Founder cashflow and portfolio value

The default local company enhancement policy is balanced (56% founder payout). The initial database dividend rate is 25%. The model estimates founder cashflow using:
- Direct payout = current-phase company net profit × 56%.
- Share dividend = current-phase company net profit × 25% × capped founder share ratio.
- The default founder share input is 6,000 of 10,000 shares, consistent with 4,000 shares available to the public; the share ratio is capped at 40%.

Founder portfolio valuation in the source counts 60% of total shares. The helper returns this separately from cashflow. The founder-cashflow payback is current-macro-phase-only, not a guarantee or total-wealth ROI.

## 4. Implementation and persistence boundary

Added `calculateCompanyFoundingValue` to `automation/company-core.mjs`. It compares cost, reserve-safe affordability, ownership slot, initial revenue, initial share price, treasury, founder cashflow and portfolio value across the five sectors.

Unlike HQ/branch/executive updates, the founding callback awaits a database insert and refunds the local debit on insert failure. It is therefore a stronger persistence path. However, the calculator remains advisory and explicitly sets `automationEligible: false` until trusted identity, balance, ownership and fresh-state gates are supplied by the runtime.

No company was founded and no balance or server state was changed.

## 5. Verification

GitHub Actions run [#183](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47342914301) completed successfully:
- 90 tests passed, 0 failed.
- Source syntax checks passed.
- Browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.
