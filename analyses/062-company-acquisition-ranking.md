# Analysis 062 — Full-company acquisition ranking and scarce company slots

Date: 2026-12-04
Branch: `automation-v1`
Sources:
- `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, full-acquisition helper/callback windows documented in Analysis 009.
- `analyses/009-egp-empire-blueprint-v7-hostile-takeover-acquisition-exchange.md`.
- `analyses/053-company-operating-and-hiring-marginal-value.md`.
- `analyses/059-company-founding-value.md`.

## 1. User objective

The company count is limited. The acquisition policy must therefore preserve scarce slots and prefer the single target that produces the greatest actual founder cashflow, not simply the largest market capitalization, highest revenue label, or cheapest asking price.

The primary ranking metric is **absolute founder cashflow per hour**. Payback time and acquisition price are secondary tie-breakers/viability checks. A large company is not automatically the best target if its founder payout is weak, its operating state is stale, or its asking price consumes the available reserve.

## 2. Source-confirmed full acquisition price

Analysis 009 records the source helper:

`marketCap = max(100,000, sharePrice × totalShares)`

`price = max(2,500,000, min(800,000,000,000, round(marketCap × 1.20)))`

The acquisition callback checks that the buyer is logged in and non-anonymous, is not already the founder, the company is not bankrupt, the buyer is below the ownership cap, has sufficient cash, is online, and is not busy. It then calls `acquire_player_company(p_company_id, p_buyer_name)`; success requires an `ok === true` result and returned `founder_id` matching the buyer. The client has a direct-update fallback for missing-RPC errors, but database authorization/RLS and server-side transaction behavior are not proven by the client extraction.

The ownership cap is 3 companies normally and 6 with Tycoon VIP (Analysis 059).

## 3. Cashflow metric and what is not assumed

The company operating model in Analysis 053 computes current-phase net operating profit from sector, employees, product/marketing/efficiency levels, effective health, HQ/branches/executives and macro phase. Analysis 009 separately describes the founder payout component and shareholder dividend component in the player's company dividend aggregation.

However, the available extracted windows do not prove a complete, authoritative per-target acquisition cashflow pipeline, including every target's current enhancements, dividend policy, founder-share position, payout aggregation/caps and server settlement. The ranking module therefore requires an explicit `founderCashflowPerSec` that has already been produced by a verified upstream model, together with `cashflowVerified: true`. It will not substitute gross revenue, reported `revenuePerSec`, or operating profit for founder cashflow.

## 4. Scarce-slot policy

- Require a verified current company count and cap.
- If all slots are occupied, do not suggest an acquisition. Selling/replacing an existing company is a separate feature and is not inferred.
- Reject the buyer's own company, bankrupt targets, missing founder identity, stale target data, unverified cashflow and unaffordable prices.
- Preserve the configured cash reserve.
- Rank the remaining candidates by highest absolute founder cashflow/hour, then shorter payback, then lower acquisition price.

## 5. Evidence gates

A ranking request is blocked unless it has a verified, fresh market snapshot, online state, authenticated buyer identity, server-confirmation availability, verified owned-company count/cap and valid balance/reserve. Candidate cashflow must be verified and captured within the same market snapshot age window.

The current observer does **not** expose a verified complete market listing of all acquisition targets or the required per-target founder cashflow. The local player-company cache must not be misrepresented as a complete market feed. This module is consequently a tested decision primitive, not a live acquisition bot.

## 6. Implementation

Added `automation/company-acquisition-core.mjs`:
- `calculateFullAcquisitionPrice`
- `rankCompanyAcquisitions`

The helper is read-only, fails closed, preserves the company slot cap and ranks by absolute founder cashflow rather than valuation alone. It never calls the acquisition RPC, updates local state, clicks a control or spends currency.

## 7. Verification

GitHub Actions run [#47351139948](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47351139948) passed 114/114 unit tests, source syntax, browser bundle, bundled syntax and artifact upload. No acquisition was attempted and no game state was changed.
