# Analysis 045 — special-upgrade effect audit and critical-click expected value

Date: 2026-12-04  
Source: verified bundle catalogue `Ft`, click handler around offsets 852,800–855,800, passive/tax calculation around 833,700–835,500 and 840,200–843,100.

## Verified special-upgrade effects

- `special_auto_clicker`: adds 0.45 automatic clicks/sec per level; catalogue max level 5. Its cash value scales with base click power and the auto-click multiplier chain, not hype.
- `special_passive_synergy`: adds 5% per level to project income only, max level 5. It does not multiply stock dividends or external company dividends.
- `special_tax_accountant`: adds 6 percentage points per level to extra tax discount, max level 5; it is combined with luxury/clan discounts and then capped at 45% by the tax helper.
- `special_fee_reducer`: per-trade fee multiplier is `max(0.3, 1 - level*0.1 - (crisisRadarVip ? 0.2 : 0))`. Without crisis-radar VIP, level 5 reaches 0.5 (50% reduction); with that VIP it reaches the 0.3 floor (70% reduction) before the separate luxury market-fee factor. Its value depends on actual eligible trading volume.
- `special_hype_stabilizer`: the click handler sets fever duration to `11,000 + level*2,000` ms. The inspected callback does not support the catalogue wording that it reduces hype decay; that claim remains unverified.
- `special_crit_clicks`: critical chance is `min(0.35, 0.045 + level*0.045)`. At the catalogue max level 5 this is 27%, not the displayed “up to 25%”.
- `special_crit_multiplier`: critical multiplier is a uniform integer from 5 through 10, plus `floor(level*0.75)`. The first purchased level adds zero to this term; later levels change it at the floor boundaries. This differs from a simple +0.5× per level.
- `special_insider_radar`: the level is read by crisis/quiz event logic, but its complete benefit and reward formulas were not fully traced here; do not assign it a cash ROI yet.

## Critical-click expected value model

Added `calculateCriticalClickMarginalValue` for one level of `special_crit_clicks` or `special_crit_multiplier`. It computes the source-level expected multiplier from the chance and uniform critical multiplier, then estimates incremental manual-click gross value using an explicitly measured accepted click rate. It rejects maxed levels and missing inputs.

## Click-handler rate limits

The native click handler rejects rapid attempts above its internal rate limit and has a cadence-based cooldown for unusually regular fast input. The click-upgrade model must use observed accepted clicks, not raw attempted events. Automation must respect the game's native interaction rules; no bypass is implemented or recommended.

## Limitations

- Expected critical value applies to manual clicks, not auto-clicker ticks.
- Hype stabilizer value depends on active clicking and fever uptime; a complete stochastic/session model is not yet built.
- Fee-reducer value depends on trading volume and the actual fee-factor stack.
- Insider-radar value remains unmodeled until its complete event outcomes are traced.
- No live purchase, click injection, or RPC was executed.
