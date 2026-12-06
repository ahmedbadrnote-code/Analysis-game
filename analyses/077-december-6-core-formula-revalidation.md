# December 6, 2026 — raw main-bundle formula revalidation

## Source identity

- Repository source: `incoming/game-source/egp-main-bundle-2026-12-06.txt`
- Runtime bundle: `/assets/index-CUwPDBZ6.js`
- Captured: `2026-12-06T22:21:37.383Z`
- Raw bundle SHA-256: `7b88d50965e6160007a85532ad16bfe31d7c95a6441352cc28658122d46d85af`
- Independent verification: the uploaded file was fetched from GitHub, UTF-8 encoded, and SHA-256 recomputed; it exactly matches the recorded raw bundle hash.
- The full main bundle is now readable. The previous two-part export had applied diagnostic redaction to minified source, so its exported-text hash must not be used as a source identity.

## Confirmed core formulas

### Passive base streams

The recurring passive base is assembled as:

1. Sum all owned passive-project income.
2. Multiply that project subtotal by `1 + 0.05 × special_passive_synergy levels`.
3. Add public-stock dividends after the stock-dividend transform.
4. Add non-negative external player-company dividends.

The stock-dividend transform is linear up to EGP 200,000, then uses diminishing returns:

`200,000 + sqrt((raw - 200,000) × 200,000)`, capped at EGP 2,500,000.

### Global and effective passive multipliers

The global income multiplier uses the additive cashback/bonus/clan-income component, then four temporary boost factors (1.18, 1.28, 1.18, 1.24) whose product is capped at 1.65. A separate conditional penalty factor of 0.55 is applied when its source flag is active.

The passive multiplier stack then includes the additional passive factor, financial-policy passive multiplier, active-investor bonus, starter passive multiplier, and vault multiplier. The combined factor is capped at 5.5 before applying the wealth penalty. The AutoClicker stream is added separately.

The main bundle declares `mp = 5.5` and `hp = 8.5`; these are separate source constants. The AutoClicker formula uses the 5.5 cap. The 8.5 constant belongs to a separate click calculation path and must not be substituted into the passive formula.

### Wealth penalty

The wealth penalty is now:

- At or below EGP 50 billion: 1.0
- From EGP 50 billion through EGP 1 trillion: `max(0.45, 1 / (1 + log10(netWorth / 50bn) × 0.45))`
- Above EGP 1 trillion: `max(0.15, 0.45 / (1 + log10(netWorth / 1tn) × 0.7))`

This is a material source change from the previous build's parser assumptions.

### AutoClicker

The AutoClicker contribution is a separate stream:

`autoClickerLevel × 0.45 × max(1, clickUpgradeFactor × min(5.5, global × clickLuxury × VIPClick × policyClick × starterClick × vault))`

The exact minified source uses `We` for the AutoClicker level and `Nt` for the owned click-upgrade factor. No manual-click frequency estimate is inserted into this formula.

### Tax profile

The new source contains 10 net-worth brackets and three financial policies.

- Gold adds a tax-free allowance equal to 45% of the current gold value.
- Taxable idle cash is `max(0, balance - (bracket allowance + gold allowance))`.
- The investment ratio is the rounded percentage of portfolio value relative to net worth.
- Investment shield discounts are 8%, 18%, 28%, and 38% at portfolio ratios of 18%, 35%, 55%, and 75%.
- Active-investor bonuses are 4%, 8%, and 12% at 30%, 50%, and 70%.
- The effective tax multiplier has a floor of 0.28 and combines investment shield, policy tax multiplier, Tycoon VIP shield (0.85), and extra tax discounts.
- Extra tax discounts are capped at 45%; the special tax-accountant upgrade contributes 6 percentage points per level before the cap.
- Operating overhead is capped at 45% of gross passive income.
- Idle-cash tax is limited by the calculated idle-cash rate, 30% of gross passive income, and the remaining allowance under a 70%-of-gross combined drain ceiling.

The three financial policies expose these source multipliers:

| Policy | Click | Passive | Tax |
|---|---:|---:|---:|
| Balanced | 1.00 | 1.00 | 1.00 |
| Aggressive | 1.15 | 1.12 | 1.32 |
| Tax shelter | 0.85 | 0.98 | 0.80 |

### Company dividend distribution

The main bundle contains three dividend policies:

| Policy | Founder payout | Public dividend |
|---|---:|---:|
| Growth | 42% | 16% |
| Balanced | 56% | 24% |
| Generous | 70% | 32% |

The company panel's displayed founder payout is based on company net profit and the selected founder payout rate. The main bundle also passes a dynamic `maxOwnedCompanies` value into the panel; its exact capacity derivation still requires a dedicated trace before the founding planner can be revalidated.

### Auction relic catalogue

The main bundle contains 10 relics across starter, middle, and elite tiers. Their source data includes minimum bids, passive bonuses, tax discounts, market-fee discounts, and durations. The auction UI alone is not treated as proof of settlement behavior.

## Automation implications

- The previous economic parser is tied to the prior minified identifier layout and must not be treated as compatible with this bundle.
- The new `inspectDecember6CoreSource` parser checks the December 6 formula signatures and numeric structures against exact fragments.
- Formula parsing is diagnostic only. It does not promote the new bundle to a trusted runtime baseline.
- Company-capacity derivation, the exact identities of several minified multiplier flags, complete project-catalogue extraction, and server-side auction settlement still need dedicated verification.
- Loans remain excluded from the strategy.
- No gameplay transactions are executed; all work remains read-only or simulation-only.
- No adapter or gameplay action is enabled by this audit.

## Validation status

- Raw main-bundle SHA-256: verified.
- Exact formula fragments: recorded in `automation/tests/fixtures/december-6-core-source-fragments.txt`.
- Parser: `automation/source-audit-v2.mjs`.
- Unit tests and browser build: see the Actions run linked from the current `automation-v1` branch commit. A successful CI run verifies code/tests/build only; it does not prove game-runtime compatibility or server persistence.
- Trusted baseline: **not promoted**.
