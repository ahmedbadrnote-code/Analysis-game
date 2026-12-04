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

The primary ranking metric is **absolute incremental acquisition cashflow per hour**. Payback time and acquisition price are secondary tie-breakers/viability checks. A large company is not automatically the best target if its founder payout is weak, its operating state is stale, or its asking price consumes the available reserve.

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
- Rank the remaining candidates by highest absolute incremental acquisition cashflow/hour, then shorter payback, then lower acquisition price.

## 5. Evidence gates

A ranking request is blocked unless it has a verified, fresh market snapshot, online state, authenticated buyer identity, server-confirmation availability, verified owned-company count/cap and valid balance/reserve. Candidate cashflow must be verified and captured within the same market snapshot age window.

The current observer does **not** expose a verified complete market listing of all acquisition targets or the required per-target founder cashflow. The local player-company cache must not be misrepresented as a complete market feed. This module is consequently a tested decision primitive, not a live acquisition bot.

## 6. Implementation

Added `automation/company-acquisition-core.mjs`:
- `calculateFullAcquisitionPrice`
- `rankCompanyAcquisitions`

The helper is read-only, fails closed, preserves the company slot cap and ranks by absolute founder cashflow rather than valuation alone. It never calls the acquisition RPC, updates local state, clicks a control or spends currency.

## 7. Verification

Initial acquisition ranking CI [#47351139948](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47351139948) passed 114/114 tests. After adding market-cache provenance capture and tests, latest CI [#47351581225](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47351581225) passed 116/116 tests, source syntax, browser bundle, bundled syntax and artifact upload. No acquisition was attempted and no game state was changed.


## 8. Actual market-cache coverage discovered in the full extraction

A follow-up trace of `EGP_EMPIRE_VERIFIED_EXTRACTION.txt` (around offset 1,210,243 and the `usePlayerCompanies` hook around 1,222,xxx) clarifies the local cache:

- Key: `egp_empire_player_companies_v3`.
- Cache writer `$g` places all rows owned by the current cache owner first, then keeps at most 80 non-owned rows.
- The refresh path combines the user's owned-company query with a public-market query ordered by `featured_until_ms` and `updated_at`, limited to 45 rows, plus any specifically held companies fetched by ID.
- A separate text search path is limited to 35 matches.
- The cache's `ownerUid` is a local cache label and is not authenticated identity evidence.

This means the observer can safely expose the cached non-owned rows as **partial market candidates**, but cannot claim it has scanned every company in the exchange or found the global best company. The observer now separates owned rows from non-owned rows and labels the cache `partial_non_owned_capped_at_80`; it does not silently treat the cache as a complete market feed. Candidate rows are still normalized by the game with fallback values for some missing database fields, so the current observer does not mark their operating inputs or founder cashflow as verified.

The acquisition ranker continues to require a verified complete market snapshot and verified per-target founder cashflow. Until a complete pagination/search strategy and raw-field completeness checks exist, it must not claim a globally optimal target or trigger an acquisition.


## 9. Marginal acquisition cashflow model

The full verified extraction exposes the player-company dividend aggregation (around offset 1,222,437) and the company helper constants around offset 1,210,243:

- Default local company enhancement state is HQ level 1, no branches, no executives, no active decision, and balanced dividend policy.
- Balanced founder payout is 56%.
- A non-owner shareholder dividend uses the adjusted profit base `p`; after acquisition the owner-share dividend uses the operating profit `d`.
- The shareholder ratio is capped at 40%.
- A qualifying hostile holder receives an additional `p × 0.35 × 0.30` term. The same extraction exposes the hostile threshold helper: `ceil(max(100, floor(max(100,totalShares) × 0.40)) × 0.51)`.
- The total player-company dividend stream is capped at EGP 60,000,000 per second.

Added `calculateAcquisitionCashflowDelta` to reproduce the marginal change for the buyer: default/verified post-acquisition operating profit, founder payout, the before/after shareholder-dividend difference, removal of the buyer's hostile-holder bonus when the takeover metadata is cleared, and the global EGP 60M/sec cap. This is deliberately an **incremental cashflow** calculation, not the company's gross revenue or gross profit.

The helper refuses to calculate unless the upstream adapter explicitly marks all raw source fields as verified (`sourceFieldsVerified: true`) and supplies the buyer's current aggregate company-dividend rate. The local market cache cannot satisfy this flag because its game normalizer fills defaults for some missing DB fields. Therefore this model is implemented and unit-tested but is not yet fed by the observer.

Latest CI after this model: [#47352128738](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352128738) passed 120/120 tests, source syntax, browser bundle, bundled syntax and artifact upload.


## 10. Observer handoff and latest verification

The observer now includes the user's local `playerCompanyHoldings` and `companyEnhancements` as explicitly local-save inputs, plus the partial non-owned market rows. Every cached market row is forcibly marked:
- `sourceFieldsVerified: false`
- `cashflowVerified: false`
- `sourceFieldStatus: "normalized_local_cache_not_raw_db"`

This prevents the game-normalized cache (which supplies defaults for missing fields) from being accidentally passed into the acquisition cashflow calculator as raw verified data. The current company-dividend aggregate still has to come from a trusted live adapter; it is not inferred from generic passive income.

Latest full CI [#47352302462](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352302462) passed 120/120 tests, source syntax, browser bundle, bundled syntax and artifact upload. Artifact: [egp-empire-automation](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352302462/artifacts/15850678472).


## 11. Ranking comparator correction

A regression test now deliberately makes the highest-cashflow company substantially more expensive, so it has a **longer payback** than a cheaper low-yield company. The ranker must still choose the higher absolute incremental cashflow first; payback is only a secondary tie-breaker. The comparator was corrected to sort on `acquisitionCashflowPerHour`, not the legacy founder-cashflow field.

Latest CI [#47352553715](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47352553715) passed 120/120 tests, source syntax, browser bundle, bundled syntax and artifact upload.
