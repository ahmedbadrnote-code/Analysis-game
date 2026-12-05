# Analysis 072 — Economic decision pipeline boundaries

## Current implementation map

The repository contains several correct but intentionally separate decision primitives:

1. `growth-ranking-core.mjs` ranks already-normalized opportunities by confidence-adjusted expected net EGP/hour, then payback and cost. It does not generate or calculate the underlying opportunity.
2. `decision-core.mjs` selects an action by explicit priority, then expected net value and spend. It is an operational scheduler, not the financial ROI ranker.
3. `rankCompanyFoundingSectors` compares the five founding sectors by initial founder cashflow/second, then payback and cost. When several slots are available, it repeats the highest-yield sector and waits rather than filling slots with cheaper lower-yield sectors.
4. `rankCompanyAcquisitions` compares the supplied market sample by incremental acquisition cashflow/hour, then payback and acquisition price. It explicitly does not claim that the supplied sample is the complete market.
5. Company enhancement helpers use the current macro phase and remain advisory.
6. Social calculators estimate event-level values. They cannot be compared with recurring EGP/hour until an observed event frequency is supplied.
7. Click-upgrade helpers estimate gross active-session value and require measured accepted clicks/second and session duration. Their outputs are not net passive-income estimates.

## Important comparison rule

These metrics are not interchangeable. A raw founder cashflow/second, gross click value during an active session, per-event robbery value, and after-tax passive net/second must not be sorted together as if they were the same unit.

The common growth ranker should receive only source-backed expected **net EGP/hour** candidates. Conversion to hourly values is valid only when the underlying metric is recurring and the observation horizon is explicit. Per-event social opportunities need measured event frequency; active-click opportunities need a declared session horizon and remain separately labelled until tax/future-uptime effects are modeled.

## Integration gap

There is not yet a single observer-driven candidate generator that converts every verified module result into one comparable candidate list. The public `plan(candidates, context)` method is a caller-supplied priority scheduler, while `growthRanking.rankGrowthCandidates(candidates, context)` expects normalized values. Neither should be described as a fully autonomous economic decision engine yet.

The next implementation stage is a read-only candidate assembly layer that:
- derives only opportunities whose required source, state and valuation inputs are complete;
- preserves each candidate's metric basis, observation horizon, confidence and evidence timestamp;
- refuses to compare gross, per-event, per-session and net recurring values without an explicit conversion model;
- keeps founding and acquisition strategies as distinct scarce-slot decisions;
- applies reserve, risk, cooldown, current-state and confidence gates;
- returns ranked candidates plus explicit rejection reasons, never actions.

## User strategy constraints

- Bank loans are excluded.
- The user's existing three player companies are not to be replaced or duplicated merely to fill a recommendation; the existing founding strategy's available-slot check remains authoritative.
- For any future founding slot, preserve the highest-founder-cashflow sector strategy rather than selecting the cheapest sector.
- Social income opportunities may be modeled, but gifts sent are expenses and event frequency must be measured, not invented.

## Safety

This analysis is a code-structure audit, not evidence that all candidate classes are live-calibrated. No game action, trade, purchase, claim, social transaction, or main-branch merge was performed.
