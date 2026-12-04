# Analysis 027 — daily relic auction, server bidding and ROI

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source region: auction catalogue/schedule around 1,171,000; bid and reconciliation hook around 1,178,000–1,185,000; auction UI chunk `EmpireAuctionPanel-CES066ZY.js`.

## 1. Schedule and eligibility

- Daily auction opens from 21:00 to 22:00 Africa/Cairo.
- Three halls: starter (net worth <5m), middle (5m to <500m), elite (500m+). A player is eligible for the hall matching current net worth.
- Each hall has one daily relic selected deterministically from its catalogue by Cairo day key.
- The client refreshes the `empire_auctions` rows during the live window and checks for a recently ended winning auction after the close.

## 2. Relic catalogue

| Hall | Relic | Duration | Minimum bid | Passive bonus | Tax discount | Market fee discount |
|---|---|---:|---:|---:|---:|---:|
| Starter | Golden Happiness Kiosk Permit | 3d | 25k | 18% | 10% | 8% |
| Starter | Premium Wholesale Trader Permit | 3d | 50k | 22% | 8% | 12% |
| Starter | Silver Goldsmith Stamp | 4d | 75k | 20% | 12% | 10% |
| Middle | Free Industrial Zone | 4d | 1.5m | 28% | 15% | 15% |
| Middle | Mediterranean Shipping Fleet | 4d | 3m | 32% | 14% | 18% |
| Middle | Diamond Real Estate Key | 5d | 5m | 30% | 18% | 16% |
| Elite | Central Bank Commission License | 5d | 50m | 35% | 20% | 10% |
| Elite | Royal Gold Mine Monopoly | 4d | 75m | 45% | 12% | 25% |
| Elite | Golden Suez Corridor | 7d | 120m | 40% | 22% | 18% |
| Elite | Sovereign Exchange Exemption Key | 3d | 40m | 30% | 18% | 30% |

The passive bonus adds to the global passive factor (capped at +140% from the relevant perk aggregate). Tax discount adds to the extra tax discount (capped at 45%). Market discount adds to the market-fee discount aggregate (capped at 60%), with a minimum final market fee factor of 0.40.

## 3. Bidding and server reconciliation

- Next minimum bid is max(initial minBid, ceil(highestBid × 1.08)).
- Bidder must be authenticated (non-anonymous), eligible for the hall, inside the Cairo live window, not already the highest bidder, and have enough cash.
- The client deducts the proposed bid locally, then calls Supabase RPC `place_empire_auction_bid` with auction/day/relic details and amount.
- Server response determines success. If the bid fails, the client refunds the full amount. If the bid times out, it re-reads the `empire_auctions` row and confirms success only if the server row names this user as highest bidder and the amount matches.
- If another user outbids the player, the pending bid amount is refunded automatically.
- Winning the auction activates the relic until `endsAtMs + durationDays × 24h`.
- The SQL function and database constraints are not included in the JavaScript extraction, but this flow has stronger server confirmation than the local-only market/project actions.

## 4. Conservative bid valuation

A bid must be selected by total incremental net value, not by a fixed time or cash threshold.

For a relic:
- Recalculate passive income before/after using the added passive factor.
- Recalculate idle-cash tax and operating overhead before/after using the relic's tax discount.
- Add expected market-fee savings only for planned trading volume; if the strategy does not trade, that component is zero.
- Multiply incremental net passive income by relic duration in seconds.
- Subtract the actual bid amount and a safety margin for competing bids and model uncertainty.
- Preserve a liquidity reserve for projects, company maintenance and daily growth tasks.
- If a relic's effect overlaps an existing active relic, value only the incremental change, not the full listed bonus.

## 5. Automation policy

- Auction is a high-value candidate but not a blind scheduled bid.
- Refresh the server auction state near the end of the window, calculate the current next minimum, and bid only if conservative net value remains positive after a safety margin.
- Use one controlled bid and reconcile the server response. Do not keep escalating against other bidders.
- Do not assume a winning bid is refunded; the bid is the purchase cost.
- No bid if cloud state is uncertain, account is guest/anonymous, hall eligibility is unclear, or the required RPC is unavailable.
- Auction automation is disabled until the relic valuation model is connected to the live economic snapshot and a bounded test confirms bid/refund reconciliation.

## 6. Evidence limits

The client-side auction schedule, catalogue, bid RPC arguments, timeout reconciliation and overbid refund path are visible. Server-side SQL and enforcement are not. No bid was placed during analysis.
