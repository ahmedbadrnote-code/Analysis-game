# Analysis 020 — core click, passive-income and project-upgrade model

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Main source offsets: project catalogue around 259,800; economy derivation around 830,000–850,000; project purchase handler around 855,000.

## 1. Project catalogue and purchase cost

The game exposes a project catalogue `Ft` with three categories:
- `click`: adds a fixed amount to base click power.
- `project`: adds a fixed passive EGP/sec amount per owned level.
- `special`: provides a non-linear or utility effect with a maximum level.

The exact cost helper is `$f(baseCost, costMultiplier, currentLevel)`:

`floor(baseCost × costMultiplier ^ currentLevel)`

It returns infinity if the result is non-finite or reaches 1e300. The purchase handler `On(id)` rejects unknown IDs, checks first-level unlock against `totalEarned` (unless prestige logic permits it), enforces `maxLevel`, checks current balance, deducts cost and increments `projectsOwned[id]`. The mutation is local save-state logic; the inspected handler does not itself invoke a separate purchase RPC.

Important catalogue entries include:
- Click: `click_boost` (+1.3 click, base 85, ×1.92); `click_broker_terminal` (+12, base 6,500, ×1.98); `click_quant_algo` (+65, base 48,000, ×2.04); `click_ai_execution` (+1,850, base 4.2m, ×2.10); `click_central_ops` (+36,000, base 115m, ×2.14); `click_imperial_desk` (+26m, base 34b, ×2.22).
- Passive projects: `cd_27` (+0.75/sec, base 260, ×1.56); `freelance_agency` (+2.6/sec, base 2,200, ×1.58); `dropshipping` (+11/sec, base 16,500, ×1.59); `logistics_fleet` (+58/sec, base 135,000, ×1.61); `real_estate_towers` (+260/sec, base 780,000, ×1.62); `global_hedge_fund` (+7,200/sec, base 55m, ×1.66); `pharma_biotech` (+56,000/sec, base 650m, ×1.68); `green_hydrogen` (+520,000/sec, base 8.5b, ×1.70); `sovereign_wealth_fund` (+9.8m/sec, base 24b, ×1.73); `nile_mega_corridor` (+58m/sec, base 175b, ×1.76); `global_central_reserve` (+320m/sec, base 0xae9f7bcc000, ×1.80).
- Special: `special_auto_clicker` (+0.45 automatic clicks/sec per level, max 5); `special_crit_clicks` (+5 percentage points critical chance per level, max 5); `special_tax_accountant` (-6% tax per level, max 5); `special_fee_reducer` (-10% market fees per level, max 5); `special_passive_synergy` (+5% passive project efficiency per level, max 5); `special_crit_multiplier` (+0.5x critical click multiplier per level, max 4); plus hype stabilizer and crisis-radar utilities.

The project catalogue's unlock thresholds and all entries are in the main bundle; this report lists the major growth levers, not every descriptive field.

## 2. Derived click and passive-income equations

The main component derives these values from live state:

- Base click power `Ot = 1 + Σ(owned click-project levels × clickBonus)`.
- Base passive project income `P = Σ(owned passive-project levels × incomePerSec)`.
- Passive synergy `S = 1 + 0.05 × owned(special_passive_synergy)`.
- Base passive portfolio `Nt = P × S + Σ(company-stock shares × dividendPerSharePerSec) + player-company dividend income`.
- Critical chance `0.05 × special_crit_clicks level`; critical multiplier `3 + 0.5 × special_crit_multiplier level`.
- Effective click value includes base click power, a small passive-income contribution (`Nt × 0.0012)), card/boost/event/policy modifiers and vault boost. It is clamped to at least 1.
- Auto-clicker contribution is `special_auto_clicker level × 0.45 × effective base click` per second, subject to bank freeze and the same relevant click modifiers.
- Gross passive income combines passive portfolio, card/boost/event factors, policy passive multiplier, active investor bonus, vault boost and auto-clicker contribution.
- Net passive income is `max(0, gross passive income - operatingCostPerSec)`; a bank freeze sets it to zero.

This means passive upgrades cannot be evaluated from `incomePerSec` alone: the synergy level, card tier, active boosts, tax/policy and operating costs materially change net return. Click upgrades also depend on the automation's actual sustainable tap rate and event/hype/critical multipliers.

## 3. Card progression interaction

The card catalogue applies cashback rates and requires increasing gold reserves. The first tiers include:
- Classic: 0% cashback, 1g requirement.
- Bronze Plus: 1%, 3g, unlock at 85,000 total earned.
- Gold: 2.5%, 10g, unlock at 750,000.
- Platinum: 4.5%, 30g, unlock at 18m.
- Titanium: 7%, 120g, unlock at 450m.
- World Elite: 10%, 400g, unlock at 10b.
- Royal Diamond: 13%, 1,200g, unlock at 110b.
- Sovereign Emerald: 16%, 3,200g, unlock at 750b.
- Nile Imperial: 19%, 7,500g, unlock at 3.2t.
- Imperial Black: 22%, 18,000g, unlock at 15t.

Card progression is not solely a spend-to-unlock threshold: the required gold grams must also be held. Cashback contributes to click value and therefore changes the ROI of click projects and automated tapping.

## 4. Automation design consequences

1. The new planner can calculate exact next project costs without copying Dragon-bot's cost estimates.
2. Project candidate ROI must be computed using *marginal net income*, not the catalogue's raw passive amount.
3. Click-upgrade ROI needs the bot's own measured tap cadence and should be recomputed when card tier, hype, fever, policy, boosts or gold cashback change.
4. Auto-clicker levels should be evaluated as an incremental income stream, not assumed to be a generic 0.45 clicks/sec independent of click value.
5. Passive synergy has a portfolio-wide multiplicative effect; its value is the incremental gain across every owned passive project.
6. Special tax accountant must be evaluated against actual current tax liability and passive/operating income; fee reducer only pays back when the strategy actually trades.
7. Daily and temporary boosts should be reflected in a time-weighted horizon, not treated as permanent income.

## 5. Persistence and evidence limits

The inspected project purchase handler mutates the game state through the game's local state/save path. It does not show an individual project-purchase server RPC. The game also has cloud-save synchronization and server-truth reconciliation elsewhere; their exact guarantees and conflict resolution still need to be traced before the automation marks purchases durable.

No project was purchased and no live game action was executed during this analysis.
