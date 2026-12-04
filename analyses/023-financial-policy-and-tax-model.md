# Analysis 023 — financial policy, tax brackets and investment shield

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source region: approximately 238,000–241,000 and policy handler around 911,000.

## 1. Financial policies

| Policy | Click multiplier | Passive multiplier | Tax multiplier |
|---|---:|---:|---:|
| Balanced | 1.00 | 1.00 | 1.00 |
| Aggressive | 1.15 | 1.12 | 1.32 |
| Tax shelter | 0.85 | 0.98 | 0.80 |

The policy handler rejects a duplicate policy and enforces a 60-second cooldown. Policy changes update the local game save. The policy itself is not a server RPC in this handler.

## 2. Tax brackets

The current net worth selects one of ten brackets. Each bracket defines idle-cash allowance, idle-cash rate per minute and operating overhead:

| Bracket | Net-worth threshold | Idle cash allowance | Idle rate/min | Overhead |
|---|---:|---:|---:|---:|
| Starter exemption | 0 | 350,000 | 0% | 0% |
| Rising trader | 350,000 | 650,000 | 0.08% | 4% |
| Investor | 3,500,000 | 3,500,000 | 0.14% | 7% |
| Market whale | 50,000,000 | 30,000,000 | 0.22% | 11% |
| Billionaire | 900,000,000 | 450,000,000 | 0.32% | 15% |
| Emperor | 25,000,000,000 | 8,000,000,000 | 0.45% | 19% |
| Trillionaire | 400,000,000,000 | 90,000,000,000 | 0.58% | 22% |
| Quadrillion sovereign | 0x38d7ea4c68000 | 0xc816bdd9c000 | 0.70% | 25% |
| Octillion galaxy | 1e27 | 18e25 | 0.82% | 27% |
| Vigintillion | 1e63 | 15e61 | 0.95% | 29% |

## 3. Exact tax and investment-shield calculation

Let:
- `investedRatioPct = round(portfolioValue / netWorth × 100)`, clamped to 0–100.
- Investment shield discount: 8% at 18%, 18% at 35%, 28% at 55%, 38% at 75%.
- Active investor bonus: 4% at 30%, 8% at 50%, 12% at 70%.
- Gold exemption bonus = round(goldValueEGP × 0.45).
- Effective idle allowance = bracket allowance + gold exemption bonus.
- Taxable idle cash = max(0, balance - effective allowance).
- Effective tax multiplier = max(0.28, (1 - shieldDiscount) × policy.taxMultiplier × (VIP?0.85:1) × (1 - min(45, extraTaxDiscountPct)/100)).
- Idle cash tax/sec = taxable idle cash × bracket idle rate per minute × effective tax multiplier / 60.
- Effective operating overhead = min(0.58, bracket overhead × effective tax multiplier).
- Operating cost/sec = gross passive income/sec × effective operating overhead.
- Total drain/sec = idle-cash tax/sec + operating cost/sec.

The active-investor bonus is separately added to passive income by the caller as `1 + activeInvestorBonusPct/100`. Therefore the correct passive model includes both policy passive multiplier and active-investor bonus before applying overhead.

## 4. Consequences for the automation

- Do not switch to aggressive merely because invested ratio is high. Its +15% click and +12% passive gains must exceed the additional 32% tax multiplier after the current shield and bracket effects.
- Tax shelter is not always better: it reduces tax multiplier by 20% but cuts click multiplier 15% and passive multiplier 2%. Its value increases in higher brackets and at high idle cash.
- Gold holdings provide a 45% value-based idle allowance, so gold affects tax exposure as well as investment value.
- Investment ratio has threshold jumps; moving across 18/35/55/75% can change tax shield materially, while crossing 30/50/70% adds active-investor bonus.
- Portfolio value used by the tax helper includes assets and company portfolio value; the automation must use the same definition and fresh prices.
- Policy cooldown is 60 seconds. Changes should be recalculated from the full current tax profile, not hardcoded thresholds from Dragon-bot.

## 5. Evidence limits

The helper is fully visible in the client bundle, but the server-side enforcement and save durability of the local policy field still depend on cloud-save reconciliation. No policy change or asset trade was performed.
