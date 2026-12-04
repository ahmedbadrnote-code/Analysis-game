# Analysis 016 — Company automation integration trace (part 1)

Date: 2026-12-04  
Baseline: `index-BklVzDTD.js` (Analysis 012; exact main-bundle match confirmed by Analysis 015)  
Related chunk: `PlayerCompaniesPanel-CHUmmaJG.js`

## 1. Purpose

Start tracing the company system specifically for the future growth automation. This report records the verified integration boundary between the main game and the lazy-loaded company UI. It does not claim that every company action's full economics or server rules have been solved.

## 2. Authentication and feature availability

The main bundle renders the live player-company panel only when the `playerCompanies` view is selected, the feature gate `hr` is true, and `H.user` exists. If there is no authenticated user, the main bundle displays a message that live company founding and trading require linking a Google account so ownership can be saved in the cloud.

**Automation implication:** company automation must detect authentication and feature availability before attempting company actions. It must not attempt to manufacture or bypass a login state.

## 3. Main bundle to UI callback wiring

The main bundle passes these props into the lazy-loaded `PlayerCompaniesPanel` component:

| UI callback | Main-bundle handler/source |
|---|---|
| refresh | `lr.fetchCompanies(true)` |
| found company | `mi` |
| hire employees | `lr.hireEmployees` |
| upgrade division | `lr.upgradeDivision` |
| risky expansion | `lr.runRiskyExpansion` |
| bailout | `lr.injectBailout` |
| maintenance | `lr.maintainCompany` |
| issue additional shares | `lr.issueAdditionalShares` |
| hostile buyback | `lr.buybackHostileShares` |
| HQ upgrade | `vi` |
| open branch | `yi` |
| strategic decision | `bi` |
| dividend policy | `xi` |
| hire executive | `Si` |
| start contract | `Ci` |
| claim contract | `wi` |
| public-share buyback | `Ti` |
| promotion | `Li` |
| gem healing | `Ri` |
| buy shares | `gi` |
| sell shares | `_i` |
| sell company | `Ei` |
| acquire company | `Di` |
| search companies | `lr.searchCompaniesInDb` |

The hook's returned action map was also located in the main bundle:

- `hireEmployees: fe`
- `upgradeDivision: pe`
- `runRiskyExpansion: me`
- `injectBailout: he`
- `maintainCompany: we`
- `issueAdditionalShares: Te`
- `buybackHostileShares: Ee`
- `upgradeCompanyHq: be`
- `openCompanyBranch: xe`
- `launchStrategicDecision: Se`
- `changeDividendPolicy: Ce`
- `hireExecutive: F`
- `startCorporateContract: De`
- `claimCorporateContract: Oe`
- `buybackPublicShares: ke`
- `promoteCompany24h: ve`
- `healCompanyWithGems: ye`
- `buyPublicShares: ge`
- `sellPublicShares: _e`

This confirms that the lazy UI is a control surface over a larger main-bundle hook; the UI chunk alone is not the complete company implementation.

## 4. Evidence of backend dependence and transaction reconciliation

The main-bundle company code contains calls through the game's Supabase client wrapper, including:
- Reads from `player_companies`.
- Updates to company rows such as available shares, share price, treasury and timestamps.
- RPC calls such as `trade_player_company_shares` and `sell_player_company`.
- Local balance changes paired with server operations and refund/error paths.

One visible share-buy path reserves/deducts the purchase amount locally, invokes `trade_player_company_shares`, and on a failed server result attempts to refund the reserved amount. On success it updates the displayed company/holding state. The sell-company path calls `sell_player_company` and includes fallback handling when the RPC is unavailable.

**Critical automation implication:** a click, optimistic balance change, or local toast is not sufficient proof of a completed transaction. The future executor must reconcile the server-backed company/holding state and the player's balance before deciding whether to retry. A timeout must never trigger a blind second purchase or other financial action.

## 5. Company economic model leads already visible in the main bundle

The same source contains the following company model constants and calculations, which are leads for the next detailed pass:

- Sector founding costs and per-employee revenue/payroll inputs.
- A four-phase sector cycle with revenue multipliers 1.28, 1.10, 0.88 and 0.76.
- Health decay: after each six-hour interval since maintenance, the visible helper subtracts four health points, with a lower bound of 20 for a non-bankrupt company.
- A maintenance-cost helper based on company revenue per second and share price, scaled by remaining health deficit, with a 25,000 minimum.
- Company profitability and valuation helpers use revenue, payroll, health, HQ level, executives, completed contracts and product/efficiency/legal upgrade levels.
- Company-related limits include a visible 500,000 issued-share cap and other caps/constants that require tracing to their exact actions before being used in a policy.

These formulas are not yet assembled into a full investment/operating simulator. They must be traced action-by-action and checked against current state and server outcomes.

## 6. Initial automation classification

| Action family | Current classification | Why |
|---|---|---|
| Refresh/read company state | Observe-only candidate | Needed to build a fresh snapshot |
| Hire employees / upgrade divisions | Needs ROI model | Recurring payroll and revenue impact |
| Maintenance | Candidate when justified | Prevents health decline; costs cash |
| HQ / branches / executives | Needs full cost-benefit trace | Potential multipliers, recurring cost and caps |
| Strategic decisions | Needs risk/cooldown trace | Temporary modifier and cooldown |
| Contracts | Needs expected-value and failure-risk model | Capital locked, success/failure settlement |
| Dividend policy | Needs founder payout vs reinvestment comparison | Changes cash flow |
| Additional/public shares | High-risk financial action | Dilution, fees and price effects |
| Public share trading/acquisition | Separate investment module | Market price, server execution, liquidity and hostile-control side effects |
| Gem healing/promotion | Exclude from automatic execution until gem ROI is proven | Premium currency opportunity cost |
| Bailout | Do not automate by default | Capital injection into distressed company; rescue economics unclear |
| Hostile buyback | Excluded from default growth policy | High-cost control/defense action |

This is a provisional classification, not final permission to execute.

## 7. Next tracing tasks

1. Extract complete implementations of `hireEmployees`, `upgradeDivision`, `maintainCompany`, `upgradeCompanyHq`, `openCompanyBranch`, `hireExecutive` and `changeDividendPolicy`.
2. Recover all sector data, employee caps, upgrade costs/effects, branch/HQ/executive modifiers and their persistence behavior.
3. Trace temporary strategic decisions, cooldowns and effects.
4. Trace contracts from eligibility and capital reservation through success/failure settlement.
5. Build a per-company hourly net-profit model and compare each upgrade's payback period.
6. Only then define which company actions can safely run unattended.

## 8. Safety and scope

- Loans, loan rescue, steal outcomes, gifts and incoming player-to-player financial interactions remain excluded by user instruction.
- No company was founded, upgraded, traded, maintained or otherwise modified during this analysis.
- No RPC was executed; the source was inspected statically.
- Continue analysis only. Implementation remains gated on the owner's explicit **«خلصت»** signal.
