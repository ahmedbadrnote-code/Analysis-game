# Analysis 042 — complete upgrade catalogue and tax / operating-cost model

Date: 2026-12-04  
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, `Ft` catalogue and `Ct` tax helper.

## Complete upgrade catalogue snapshot

A source-aligned snapshot was added at `automation/project-catalogue.mjs`:
- 25 entries total.
- 6 click upgrades.
- 8 special upgrades.
- 11 passive-income projects.
- Every entry preserves its source ID, Arabic name/description, category, base cost, cost multiplier and unlock threshold; source-defined `clickBonus`, `incomePerSec`, `maxLevel`, and effect label are retained when present.

The count is 11 projects (not 10): the catalogue includes `cd_27`, `freelance_agency`, `dropshipping`, `logistics_fleet`, `real_estate_towers`, `global_hedge_fund`, `pharma_biotech`, `green_hydrogen`, `sovereign_wealth_fund`, `nile_mega_corridor`, and `global_central_reserve`.

## Verified tax bracket schedule

The source defines 10 net-worth brackets. Each has an idle-cash allowance, idle-cash rate per minute and operating-overhead rate:

| Index | Minimum net worth | Idle allowance | Idle rate/min | Overhead |
|---:|---:|---:|---:|---:|
| 0 | 0 | 350,000 | 0 | 0% |
| 1 | 350,000 | 650,000 | 0.0008 | 4% |
| 2 | 3,500,000 | 3,500,000 | 0.0014 | 7% |
| 3 | 50,000,000 | 30,000,000 | 0.0022 | 11% |
| 4 | 900,000,000 | 450,000,000 | 0.0032 | 15% |
| 5 | 25,000,000,000 | 8,000,000,000 | 0.0045 | 19% |
| 6 | 400,000,000,000 | 90,000,000,000 | 0.0058 | 22% |
| 7 | 1,000,000,000,000,000 | 220,000,000,000,000 | 0.0070 | 25% |
| 8 | 1e27 | 1.8e26 | 0.0082 | 27% |
| 9 | 1e63 | 1.5e62 | 0.0095 | 29% |

## Exact tax computation

- Select the highest bracket whose `minNetWorth` is <= net worth (the helper internally uses at least 1).
- Investment ratio is `round(portfolioValue / max(1, netWorth) * 100)`, clamped to 0–100.
- Investment shield discount: 8% at 18%, 18% at 35%, 28% at 55%, 38% at 75%.
- Active investor passive bonus: 4% at 30%, 8% at 50%, 12% at 70%.
- Gold raises the idle-cash allowance by `round(goldValueEgp * 0.45)`.
- Taxable idle cash is `max(0, balance - allowance)`.
- Tax multiplier is `max(0.28, (1 - shield/100) * policyTaxMult * tycoonVipFactor * (1 - extraDiscount/100))`.
- Financial policy tax multipliers: balanced 1.0, aggressive 1.32, tax shelter 0.8.
- Tycoon VIP factor is 0.85.
- Extra tax discount is clamped to 45%; the special tax-accountant upgrade contributes 6 percentage points per level, combined with luxury/clan tax discounts before that cap.
- Idle cash tax per second is `taxableIdleCash * idleRatePerMin * taxMultiplier / 60`.
- Operating overhead rate is `min(0.58, bracketOverheadRate * taxMultiplier)`.
- Operating cost per second is `max(0, grossPassivePerSec) * effectiveOverheadRate`.
- Total drain is idle-cash tax plus operating cost.

## Implementation and safety

- Added the exact source catalogue snapshot and tests for category counts and required fields.
- Added `calculateVerifiedTaxProfile`, a strict wrapper that refuses missing, malformed or unsupported inputs rather than allowing the permissive base calculator to silently coerce them to zero/defaults.
- Existing `calculateTaxProfile` remains available for compatibility; decision-making should use the strict wrapper when inputs originate from the observer.
- Tax profile still requires a complete, fresh snapshot. Net worth, portfolio, gold value, cash balance, passive pre-policy base, policy, VIP and all tax discounts must be sourced and timestamped.
- The source helper is client-side logic. It does not prove server-side settlement or make a purchase safe.
- No live action or RPC was executed.

## Next

Use the catalogue to model each upgrade's marginal effect separately (passive projects, click upgrades, and special upgrades). For passive projects, compare after-tax net passive gain and any bracket/allowance changes caused by spending. Click upgrades need an explicit estimate of active/manual click rate and session horizon; do not pretend their value is passive income. Special upgrades need source-specific effect models, not a generic ROI formula.
