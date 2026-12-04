# Analysis 056 — company HQ, branch and executive investment value

Date: 2026-12-04
Branch: `automation-v1`
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, HQ/branch/executive catalogues near offset 325,125; enhancement helper near 329,590; action callbacks around offsets 1,246,129–1,255,000.
Related: [Analysis 017](./017-company-economics-and-settlement-audit.md), [Analysis 053](./053-company-operating-and-hiring-marginal-value.md).

## 1. Verified cost catalogues

HQ upgrade cost multipliers by next level:
- Level 2: 2× sector founding cost
- Level 3: 6.2×
- Level 4: 18×
- Level 5: 52×

Branch costs are sector founding cost × branch multiplier:
- New Cairo 1.4×; Alexandria 2.8×; New Alamein 5.8×
- New Capital 12×; Dubai 28×; Riyadh 60×

Executive costs are sector founding cost × role multiplier:
- CFO 1.9×
- CTO 2.3×
- CMO 2.1×

These costs receive the visible 0.65 factor with Tycoon VIP. The action handlers add 8 health for an HQ upgrade and 5 health for a branch or executive hire.

## 2. Verified operating effects

The enhancement helper combines:
- HQ level revenue bonus: 0%, 18%, 42%, 78%, 125% for levels 1–5.
- Branch revenue bonuses: 11%, 14%, 18%, 24%, 32%, 42% in the catalogue order above.
- Executive revenue bonuses: CFO 0%, CTO 20%, CMO 8%.
- Executive payroll discounts: CFO 22%, CTO 0%, CMO 0%; combined discount is capped at 40%.
- Active strategic-decision revenue bonus while its expiry remains in the future.

Valuation/share-price bonuses are not counted as recurring cash income by the new model.

## 3. Implementation

Added `calculateCompanyEnhancementMarginalValue` to `automation/company-core.mjs`. It supports:
- Next HQ level.
- One not-yet-owned branch.
- One not-yet-hired executive role.

For each option it compares the source-aligned current operating profit before and after the revenue/payroll/health effects, applies exact cost and VIP factor, checks affordability after reserve, and returns current-phase marginal net profit and payback.

The result explicitly includes:
- `automationEligible: false`
- `persistenceClass: "best_effort_hold"`
- `paybackBasis: "current_macro_phase_only"`

## 4. Why these actions remain held

The inspected HQ, branch and executive callbacks report success and update local enhancement state while attempting database writes in detached/best-effort paths. A success toast or local state change is not a server persistence acknowledgement. These helpers are for comparison and planning only; they do not authorize an unattended action.

## 5. Verification

GitHub Actions run [#168](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47341395655) completed successfully:
- 82 tests passed, 0 failed.
- Source syntax checks passed.
- Browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.
