# Analysis 053 — company operating economics and hiring marginal value

Date: 2026-12-04
Branch: `automation-v1`
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, company catalogue near offset 323,520; sector macro helper near 325,125; enhancement helper near 329,590; company operating helper `x_` near 1,213,337; hiring cost helper `C_` near 1,215,209; hiring callback near 1,230,094.

## 1. Verified sector catalogue

Five sectors are present:

| Sector | Founding cost | Base revenue / employee | Payroll / employee / minute |
|---|---:|---:|---:|
| Food retail | 400,000 | 420 | 10,800 |
| AI / software | 900,000 | 880 | 24,500 |
| Real estate | 2,200,000 | 1,550 | 40,000 |
| Fintech | 4,800,000 | 3,100 | 82,000 |
| Green energy | 10,000,000 | 6,200 | 165,000 |

All five use 10,000 initial shares. The values above are catalogue inputs, not a claim that a sector is always the best investment; macro phase, staff, product/marketing, efficiency, health and enhancements change the result.

## 2. Time-dependent sector macro

The game changes the sector macro every 900,000 ms (15 minutes). The visible revenue multipliers are:

- Boom: 1.28
- Growth: 1.10
- Tight: 0.88
- Recession: 0.76

Phase selection is deterministic from the 15-minute bucket and sector index. It is not a random roll. A one-phase screenshot is therefore not a reliable long-horizon earnings estimate.

## 3. Company operating formula

The source helper `x_` computes:

- Employee productivity factor: `max(1, employees) ^ 0.78`.
- Product/marketing factor: `1 + max(0, productLv-1)*0.14 + max(0, marketingLv-1)*0.11`.
- Effective health factor: `max(0.2, effectiveHealth/100)`.
- Revenue: rounded employee productivity × sector base revenue × product/marketing × health × enhancement revenue multiplier × current sector macro multiplier.
- Payroll: rounded employees × sector payroll/minute ÷ 60 × `max(0.42, 1 - max(0, efficiencyLv-1)*0.07)` × `max(0.55, 1 - executivePayrollDiscountPct/100)`.
- Net profit: `min(25,000,000, max(round(grossRevenue*0.12), grossRevenue-payroll))`.

Effective health loses four points per completed six-hour interval after the maintenance timestamp, with a 20-point floor for a non-bankrupt company. Bankrupt companies have zero operating profit.

Enhancement inputs were traced:
- HQ revenue bonus by level 1–5: 0%, 18%, 42%, 78%, 125%.
- Branch revenue bonuses: New Cairo 11%, Alexandria 14%, New Alamein 18%, New Capital 24%, Dubai 32%, Riyadh 42%.
- Executives: CFO payroll discount 22%; CTO revenue bonus 20%; CMO revenue bonus 8%.
- Active decisions contribute their source bonus only before their expiry. The three visible bonuses are 24%, 38% and 30%.
- Total executive payroll discount is capped at 40%.

## 4. Hiring cost correction and marginal model

The exact hiring-cost helper is:

`round(sectorPayrollPerEmployeePerMinute × requestedCount × 1.55 × scale × vipFactor)`

where:

- `scale = 1 + max(1, currentEmployees)*0.18 + min(max(1,currentEmployees),2500)^1.38*0.045`
- `vipFactor = 0.65` with Tycoon VIP, otherwise `1`.

Important correction: the nonlinear scale depends on the company's **current employee count**, while requested headcount is a separate multiplicative input. It does not scale from the requested batch size. The model now follows this exact argument order.

Added:
- `calculateCompanyMacroPhase`
- `calculateCompanyOperatingSnapshot`
- `calculateCompanyHiringMarginalValue`

The hiring helper compares the source-aligned current operating estimate before and after a requested batch, checks the 10,000 employee cap, affordability and cash reserve, and returns marginal net profit/second and payback. It is advisory only.

## 5. Important model boundary

The live display helper `x_` includes the current macro and full enhancement chain. The hiring callback's persisted `revenue_per_sec` update uses the separate helper `S_` and then applies the enhancement multiplier; that persisted field is not identical to the live `x_` output. The new helper therefore labels payback as `current_macro_phase_only` and must not be interpreted as a server-confirmed profit stream or a long-horizon guarantee.

Hiring callback checks founder ownership, bankruptcy, balance, network and game guard state; it debits locally and has an error/refund path around the database update. That is stronger than the best-effort branch/executive/decision paths documented in Analysis 017, but still requires a fresh server refresh and trusted identity/persistence before any automated action.

## 6. Implementation and verification

- Added `automation/company-core.mjs` and exposed it as `window.__EGP_AUTOMATION_V1__.company`.
- Added company sector, macro, operating-profit, health-decay, enhancement and hiring tests.
- Added the company module to CI source syntax checks.
- No company was founded, hired, upgraded, maintained or otherwise changed. No RPC or executor was enabled.
- The helper is not connected to the live observer because the current cache does not prove account ownership or trusted live-state freshness.

## 7. Remaining work

1. Trace the full division-upgrade callback and calculate per-level marginal value using the exact next-level cost argument.
2. Add a time-weighted or multi-phase sensitivity analysis before using company hiring payback as a long-term ranking input.
3. Complete company catalogue/ownership/enhancement freshness capture from a trusted server-refreshed snapshot.
4. Keep HQ, branches, executives, strategic decisions, dividend changes and contracts outside unattended execution until their persistence/outcome paths are independently reconciled.
5. Keep all user-excluded loan and player-to-player interaction systems out of the growth planner.

## CI verification

- GitHub Actions run [#158](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47340256215) passed all 72/72 unit tests, source syntax, browser bundle, bundled syntax and artifact upload.
