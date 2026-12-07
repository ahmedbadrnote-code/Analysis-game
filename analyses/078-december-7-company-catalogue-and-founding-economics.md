# 078 — December 7 company catalogue and founding economics

## Evidence

- Source export: `incoming/game-source/egp-game-source-2026-12-07T07-10-03-906Z-part-01.txt` and `...part-02.txt`.
- Capture: 2026-12-07 07:10:03 UTC.
- Main bundle: `/assets/index-inCxKwRe.js`.
- Main bundle SHA-256 from export manifest: `4ece4b2127aab8bc37d8a1d4486122d65355080ad1240ab52deb3824c3bf8c6c`.
- Export manifest reports 27/27 resources, complete=true, no missing resources.
- Diagnostic explicitly reports source guard baseline_unverified, compatibility needs_revalidation, company capacity signature unrecognized, and all 11 old adapters needs_revalidation. This report therefore records source observations only; it does not promote a trusted automation baseline.

## Sector catalogue

The current main bundle defines five sectors in `Qt`:

| ID | Sector | Founding cost | Initial share price | Total shares | Base revenue / employee / sec | Payroll / employee / min |
|---|---|---:|---:|---:|---:|---:|
| food_retail | Restaurants and food | 400,000 | 150 | 10,000 | 420 | 10,800 |
| tech_ai | AI and software | 900,000 | 320 | 10,000 | 880 | 24,500 |
| real_estate | Real estate and resorts | 2,200,000 | 680 | 10,000 | 1,550 | 40,000 |
| fintech | Financial technology and banks | 4,800,000 | 1,350 | 10,000 | 3,100 | 82,000 |
| green_energy | Solar energy and industry | 10,000,000 | 2,600 | 10,000 | 6,200 | 165,000 |

## Founding cost and company capacity

- `H_(sectorId, hasTycoonVip)` returns the sector's full founding cost without Tycoon VIP, or 65% of that cost when Tycoon VIP is active.
- The company hook receives `hasTycoonVip`; its local capacity is `de = hasTycoonVip ? 6 : 3`.
- The founding callback checks the current owned-company count against `de` before charging cash. The acquisition callback applies the same cap.
- This proves the client-side limit used by the current UI/hook. It does not independently prove a database/server-side constraint or RPC enforcement for every route.
- The founding callback charges the selected cost, then initializes the new company with 5 employees, product/marketing/efficiency/legal level 1, health 90, 10,000 total shares, 4,000 available shares, 6,000 retained by the founder, treasury equal to 45% of the charged founding cost, and initial dividend rate 25%.
- No company was created during this analysis. All actions remain disabled in automation.

## Initial operating-income comparison

The initial stored revenue is calculated by `Y_` using 5 employees, product level 1, marketing level 1, efficiency level 1, and health 90:

`gross = 5^0.78 * baseRevenuePerEmp * 0.90`

`payroll = 5 * payrollPerEmpPerMin / 60`

`net = min(1,500,000, round(max(gross * 0.12, gross - payroll)))`

| Sector | Initial gross / sec (approx.) | Payroll / sec (approx.) | Initial net / sec |
|---|---:|---:|---:|
| Restaurants and food | 1,326 | 900 | 426 |
| AI and software | 2,779 | 2,042 | 738 |
| Real estate and resorts | 4,895 | 3,333 | 1,562 |
| Financial technology and banks | 9,790 | 6,833 | 2,957 |
| Solar energy and industry | 19,581 | 13,750 | 5,831 |

These are deterministic initial stored-income calculations from `Y_`, before the time-varying sector macro factor, health decay, headquarters/branch/executive effects, product/marketing upgrades, or other runtime effects. The live company calculation `J_` applies the sector macro multiplier and enhancement inputs, so observed live income can differ.

## Strategy implication

On the new source's starting configuration, green_energy is the highest-cost sector and also has the highest calculated initial net operating income. The next sector, fintech, is materially lower on this same initial configuration. This supports keeping the strategy rule to wait for the full green_energy founding cost (or its 65% VIP price) rather than founding a cheaper sector as a temporary substitute.

The company model is more complex than the former simple passive-company model: it includes sector macro cycles, health decay, payroll, product/marketing levels, headquarters, branches, executives, contracts, dividends, public shares, hostile-holder effects, and company cashflow caps. Do not extrapolate mature-company ROI from initial figures alone.

## Remaining verification

1. Trace the live source path that supplies the current Tycoon VIP boolean and verify how it is derived from owned licence state.
2. Confirm whether server/database-side company capacity independently enforces the same 3/6 limit.
3. Revalidate the complete company cashflow and dividend runtime adapter against the new bundle.
4. Audit sector macro timing and phase mapping for all five sectors.
5. Add parser fixtures/tests for the new catalogue, cost discount, capacity, and founding defaults. Keep the parser untrusted and execution disabled until full semantic revalidation is complete.

## Safety status

Read-only source analysis only. No account state, balances, company records, or private player identifiers were inspected. No purchases, loans, company creation, trading, gifts, or other game actions were performed. No merge to main.
