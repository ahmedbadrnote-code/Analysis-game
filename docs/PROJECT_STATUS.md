# Project Status

## Current phase
**Phase 1 — Receive and analyze source files**

## Workflow
- [x] Receive oldest supplied snapshot.
- [x] Identify source URL, reported size, format clues, evidence limits.
- [x] Analyze visible mechanics, economy, state keys, timers, UI entry points.
- [x] Record findings and unknowns for Analysis 001.
- [x] Receive V2 full-scan extraction.
- [x] Compare V2 against Analysis 001 and record additions, repeated findings, runtime-only observations, and unresolved items.
- [x] Update master analysis, changelog, and project status.
- [ ] Receive next source file(s), analyze and compare against Analysis 002.
- [ ] Continue updating documentation after every supplied file.
- [ ] Wait for explicit **"خلصت"** before automation design/implementation.

## Files received
1. Analysis 001 — EGP Empire Blueprint
   - Source: https://egp-empire.pages.dev/assets/index-C_fJqrUY.js
   - Reported size: 1,699.3 KB
   - Extracted excerpts/blueprint, not full raw bundle.
   - Report: analyses/001-egp-empire-blueprint.md
2. Analysis 002 — EGP Empire Blueprint V2 (Full Scan)
   - Reported size: 1,699.3 KB
   - Live visible-button inventory plus selected JS excerpts; broader scan, not full raw bundle.
   - No proof of a changed compiled game build compared with Analysis 001.
   - Report: analyses/002-egp-empire-blueprint-v2.md

## Confirmed findings
- React client with pointer listeners on press-to-earn.
- Six generic market assets, buy/sell and gold conversion paths, market risk/pricing logic.
- Quiz, VIP fixed offers and gamble outcomes, crisis formulas, calls boosts/fever/prank/developer outcomes.
- Player-company subsystem with cloud-auth gating, management callbacks, four division upgrades (UI cap 50), contracts including sovereign mega tender, HQ/branches, decisions, dividend policies, buyback fragment and hostile takeover UI.
- Card tier thresholds through level 8; high-tier projects; first five public stock definitions.
- Auction relics, local pending-bid/cache keys, Cairo timezone schedule logic.
- Local save keys identified, but persistence validation and cloud authority unresolved.

## Important evidence qualifications
- Both blueprints report 1,699.3 KB and same asset path; V2 is not proven to be a newer game build.
- Live quotes, company balances, displayed upgrade costs and disabled states are session-specific.
- Excerpts are incomplete. A missing search match does not prove a feature is absent.
- Full raw bundle has not been supplied.

## Open questions
- Full press/hold and fever/hype income calculation; passive/offline income.
- Global caps and missing constants; complete asset and stock catalogues.
- Company base revenue/cost formulas, executive definitions, contract risk/payout, dividends cadence, buyback math and server transaction behavior.
- Full call generation/outcomes/cooldowns.
- Remaining card tiers and requirements.
- Auction schedule/bidding/settlement validation; meanings of GA and VA.
- Save validation, anti-tamper, cloud sync authority, server/client trust boundary.
- Stable callable interfaces for eventual Eruda automation.

## Next action
Wait for the next source file. Continue analysis and update the repository after each submission. Do not begin automation until the user explicitly says **"خلصت"**.


## Analysis 003 received — V3
- [x] Receive V3 targeted endgame/arbitrage extraction.
- [x] Compare V3 against Analysis 002; distinguish static code from live snapshot.
- [x] Record market engines, tax shield, company financials, bank callbacks, crisis catalogue and click upgrades.
- [x] Create analyses/003-egp-empire-blueprint-v3.md.
- [x] Update master analysis, changelog and project status.
- [ ] Receive next source file and compare against Analysis 003.
- [ ] Continue analysis only; wait for explicit **"خلصت"** before any automation design or implementation.

### File 003
- Report: analyses/003-egp-empire-blueprint-v3.md
- Same reported asset size (1,699.3 KB); not proven to be a newer build.
- V3 is a targeted extraction plus runtime snapshot, not the complete bundle.
- New confirmed areas: PE/partial IE market engines, L1 tax formula, Gx/Pn company finance, executive table, bank callback surface, nine crisis types, click upgrade catalogue.
- Remaining critical unknowns: nl tax brackets, Fs cap, loan terms, IE call sites, final four crisis mechanics, contract resolution, main click/auto-click behavior and server authority.

### Important V3 evidence note
- Live account data is not a static game constant. In particular, live tender riskPct=5 must not replace static baseRiskPct=36; the modifier path is not yet proven.
