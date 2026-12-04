# Analysis 041 — effective click value and auto-click income

Date: 2026-12-04  
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, main bundle around offsets 828,500–835,500 and 840,200–843,100.

## Confirmed formulas

- Base click power starts at 1 and adds each owned `click` catalogue level multiplied by that item's `clickBonus`.
- Base passive income is used as a small additive contribution to click value: `baseClickPower + basePassivePerSec * 0.0012`.
- Hype multiplier is `2.1` during diamond fever; otherwise `round-to-2-decimals(1 + hype/100 * 0.45)`.
- Luxury click factor is `1 + min(120, summed click bonus pct)/100`.
- The click-value multiplier chain is: global income multiplier × hype multiplier × luxury click factor × active flash-event click multiplier × financial-policy click multiplier × starter click multiplier × active vault multiplier.
- Effective click value has a floor of 1.
- Auto-click gross income is `autoClickerLevel * 0.45 * max(1, baseClickPower * global * luxury * flash * policy * starter * vault)`.
- Auto-click does not include the hype multiplier or the `basePassivePerSec * 0.0012` additive term.
- Bank freeze sets effective click value and auto-click income to zero.

## Implementation

- Added `calculateEffectiveClickIncome` as a pure calculation helper.
- Added tests proving the different click and auto-click multiplier chains, minimum floor, bank-freeze behavior and malformed-input rejection.
- No observer wiring or execution was added; this remains a formula helper for future dry-run analysis.

## Limits and follow-up

- The source calculation is client-side. It does not establish server-authoritative click settlement or prove that page timers remain active in background.
- Observer still needs trusted, timestamped inputs for hype/fever, luxury click bonuses, active flash event, policy, starter boost, vault boost, auto-clicker level, base click power and base passive income.
- The next step is to trace the exact catalogue of project entries and complete tax/operating-cost source formula checks before building ROI scoring.
- No live action or RPC was executed.
