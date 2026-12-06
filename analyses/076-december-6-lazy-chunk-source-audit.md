# Analysis 076 — December 6 lazy-chunk audit

## Scope

Audited the readable lazy chunks in the two supplied game-source exports. The export manifest identifies the main bundle as `/assets/index-CUwPDBZ6.js`, but marks its source text as redacted. Its raw digest is available, but a digest cannot substitute for readable source when validating formulas.

## Directly observed

### Company panel
- The panel receives `maxOwnedCompanies` and `hasTycoonVip` as props. It does not define the authoritative capacity rule in this chunk.
- Founder cashflow displayed by the panel is `round(netProfitPerSec * founderPayoutRate)`.
- With a hostile holder, the panel displays `round(founderPayout * 0.7)`.
- The UI shows branch count as `branches.length / 6`; this is a branch-slot display, not evidence that owned-company capacity is six.

### Auction panel
- Auction rooms, tier minimum bids and tier bid data are passed in as props.
- Bid amount presets are minimum, 1.25× minimum, and 1.6× minimum.
- The relic UI consumes minimum bid, passive bonus percentage, tax discount percentage, market-fee discount percentage and duration in days.
- This chunk does not define the authoritative relic catalogue or auction settlement.

### Tax and financial summary panels
- Tax UI displays investment shield discount, gold exemption bonus, taxable idle cash, effective operating overhead, idle-cash tax, operating cost, invested ratio and active-investor bonus.
- The idle-cash display states a maximum of 35% of passive income.
- The financial summary separates project/automatic income from player-company/share dividends, and separates operating tax from idle-cash tax.
- Loan drag is a separate displayed component. The automation strategy continues to exclude loans entirely.

## Status

This is a semantic audit of readable lazy chunks only. It is not a trusted source baseline and does not validate core formulas, project catalogue, global multipliers, tax calculation, company sector ranking, auction catalogue or settlement.

The previous trusted baseline is unchanged. All game actions remain disabled. The supplied export must be regenerated with the main bundle source readable before core economic formula parsers can be updated safely.
