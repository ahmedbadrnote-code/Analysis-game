# Analysis 017 — Company economics and action-settlement audit

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source region: main bundle offsets approximately 1,209,000–1,260,000.
Related integration report: [Analysis 016](./016-company-automation-handler-trace-part-1.md)

## 1. Confirmed company model

The main bundle defines the following helpers:

- `d_(company, now)`: effective health. For non-bankrupt companies, subtracts 4 health points per completed 6-hour interval since `lastMaintainedAtMs || updatedAtMs`; floor is 20. Bankrupt companies return 0.
- `f_(company)`: maintenance price = max(25,000, round((revenuePerSec × 12 + sharePrice × 18) × max(5, 100-effectiveHealth)/100)).
- `x_(company, enhancement, now)`: operating model. Gross revenue uses employees^0.78, sector base revenue per employee, product/marketing levels, health (minimum 0.2), enhancement revenue multiplier and the current sector macro multiplier. Payroll uses employee count, sector payroll per minute / 60, efficiency reduction and enhancement payroll discount. Net profit is clamped to max(12% of gross revenue, gross minus payroll), then capped at 25,000,000 EGP/sec.
- Macro sector multipliers are 1.28 boom, 1.10 growth, 0.88 tight and 0.76 recession; phase is driven by a 15-minute time bucket.
- Product and marketing each add 14% and 11% per level above 1 to the base revenue expression.
- Efficiency reduces payroll by 7% per level above 1, with a floor multiplier of 0.42.
- `S_(company)` is a separate base-profit helper used when calculating updates; it does not include all active enhancement/macro inputs in the same way as `x_`. It applies a 12% gross-revenue floor and caps at 25m/sec.
- Division upgrade cost: `round(sector.foundingCost × 0.28 × 1.66^(level-1) × vipFactor)`; the handler allows levels below 50. Product, marketing, efficiency and legal are the accepted division keys. The handler increases health by 6 for legal, otherwise 2, and recalculates revenue and share price.
- Hiring cost: `round(payrollPerEmpPerMin × requestedCount × 1.55 × (1 + count×0.18 + min(count,2500)^1.38×0.045) × vipFactor)`. Handler caps total employees at 10,000 and updates employee count, revenue and share price.
- HQ upgrade cost: `max(80,000, round(sharePrice × 95))`.
- Branch cost: `round(sector.foundingCost × branch.costMultiplier × vipFactor)`. Opening a branch adds 5 health, applies enhancement revenue multiplier, and increases share price subject to a configured bump and global price cap.
- Executive cost: `round(sector.foundingCost × role.costMultiplier × vipFactor)`. Hiring an executive adds 5 health and recalculates enhancement revenue multiplier, valuation and share price.
- Strategic decision capital cost: `max(35,000, round(sharePrice × decision.costShareMult × vipFactor))`. Handler checks decision cooldown, applies health delta, recalculates revenue/share price, and stores an expiry plus next cooldown.
- Contract calculator `D_`: capital required = max(75,000, round(sharePrice × contract.capitalShareMult × (VIP?0.85:1))). Expected payout includes contract payout multiplier, executive bonus and macro adjustment (boom ×1.12, recession ×0.92). Duration is shortened by executive speed bonus (max 35%). Risk is clamped 5–60%, adjusted by executive risk reduction, legal level, health deficit and macro phase. Eligibility checks minimum employees, product level and health.
- Contract start blocks an already active contract and enforces a 45,000 ms interval since the last contract start.

## 2. Critical settlement and persistence findings

These findings materially change the automation safety policy:

1. **Contract outcome is client-randomized in the inspected bundle.** Claim handler calculates `Math.random() * 100 < riskPct` locally. On failure it reduces health by 8 and pays back only 45% of invested capital; on success it pays expected payout, adds treasury reward, increases share price and completed-contract count. The inspected client code then attempts a direct database update, but catches/logs update errors and continues with local enhancement/balance updates. This is not evidence of server-authoritative settlement. Do not automate contract starts/claims until backend rules or observed authoritative reconciliation are established.
2. **Branch, executive and strategic-decision persistence is best-effort in this code path.** The handlers attempt direct `player_companies` updates, but catch database errors and continue updating local enhancement state and reporting success. A toast is therefore not proof that the server accepted the change.
3. **Dividend-policy persistence is asynchronous and best-effort.** The handler updates local enhancement state and the local company dividend rate, then launches a database update in a detached async function. Its success feedback does not prove remote persistence.
4. **Maintenance and division upgrades have stronger error handling.** Maintenance uses the shared update helper and refunds on error. Hiring and division upgrades throw on update errors and refund. They still require post-action server refresh before retrying.
5. **Company read cache is local.** `egp_empire_player_companies_v3` stores normalized company data and owner UID. It is a cache, not an authoritative source; automation should refresh server rows before high-impact decisions.

## 3. Automation classification after this trace

| Action | Classification | Reason |
|---|---|---|
| Read/refresh company rows | Allowed observer operation | Read-only; freshness must be displayed |
| Hire employees | Candidate after ROI model | Handler is server-update/error checked; payroll and diminishing employee productivity matter |
| Upgrade divisions | Candidate after ROI model | Server update/error checked; level 50 cap; costs rise exponentially |
| Maintenance | Candidate when net benefit is positive | Restores health to 100; cost is based on revenue and share price |
| HQ / branch / executive | Hold from unattended execution | Enhancement persistence is best-effort in inspected client code |
| Strategic decisions | Hold | Best-effort persistence and temporary/cooldown effects |
| Contracts | Hold | Client-side random outcome and best-effort DB update; backend authority unresolved |
| Dividend policy | Hold | Detached best-effort persistence; needs server refresh verification |
| Risky expansion / bailout / share issuance / buyback / market trading | Excluded from default unattended policy | Material loss, dilution, bankruptcy or market risk |
| Gem healing/promotion | Disabled by default | Premium-currency spend not justified by verified marginal return |

## 4. Corrected implications for Dragon-bot

Dragon-bot's fixed company upgrade planner is not a reliable source of action costs or ROI. In particular, the live handlers use the formulas above, not its generic estimates such as a flat 11m founding cost or linear employee/department estimates. Its contract logic must not be copied without accounting for the client-side random settlement and weak persistence evidence.

## 5. Remaining company work

- Recover the literal sector, branch, HQ, executive, strategic-decision, dividend-policy and contract catalogues in full.
- Trace the enhancement multiplier helper `ln` and sector phase helper `tn` with all inputs.
- Trace `onUpdateCompanyEnhancement` persistence and its local-storage/save semantics.
- Determine whether database triggers, RPCs, policies or realtime updates override/reconcile the client-side company mutations.
- Build the per-company incremental cash-flow model using the *actual current enhancement state* and compare against refreshed server rows.
- Design safe action adapters only for actions whose persistence and result can be independently verified.

## 6. Scope and evidence limits

This report is static source analysis of the identified main bundle. It does not claim database SQL, RLS policies, triggers, or live backend settlement were inspected. No game actions or RPCs were executed.
