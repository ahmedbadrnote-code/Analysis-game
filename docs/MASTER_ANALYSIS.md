

## V4 additions — wealth tiers, social interactions and company share formulas

Detailed report: [Analysis 004](../analyses/004-egp-empire-blueprint-v4.md).

- V4 reports 1,725.8 KB, +26.5 KB over V1–V3 (1,699.3 KB). No hash/build ID proves deployment identity.
- Regex scans still do not find global caps xi/Gd or company profit cap Fs; values remain unknown.
- Wealth stages 12–25 are visible, with partial stage 26. Stages 20–25 add requirements for profitable trades, luxury ownership and (stage 25) 1m clan donations.
- Social hook exposes steal chance/bounds, scouting, espionage, execute-steal and gift functions, but the actual steal formulas/outcome body are not present. Gift success text promises a 20-minute shield; same-player support is blocked for 10 minutes.
- Fine helper Fh deducts up to 35% of positive balance first, then up to 15m additional, with unresolved outer bounds Jd/gi and unknown caller.
- Company formulas: hostile tranche is 40% of shares, threshold is 51% of that tranche (~20.4% total); hostile buyback estimate includes 15% premium; share issuance adds 25% of supply (bounded 2k–50k) and 4% fee; acquisition cost is 1.2x share market cap (bounded 2.5m–800b); buy/sell public share helpers implement exponential slippage and 2.5% fees.
- Company sale valuation and health decay helpers are also visible. Exact server validation remains unknown.
- Royal luxury levels normalize 1–5; auction buff fields have explicit caps (passive 60%, tax 35%, market fee 40%, defense 25%; expiry <=8 days).
- Loan/luxury implementations, gift transfer details, steal limits/chance, global caps, and server authority remain unresolved.
