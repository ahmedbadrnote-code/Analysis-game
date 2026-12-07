# Analysis 081 — December 7 income-calibration parser and formula parity

## Scope

This change targets the reviewed December 7, 2026 game baseline (\`index-inCxKwRe.js\`) and its 24 executable script resources. The baseline manifest records 27/27 exported resources. This work updates the read-only source parser and the economic calculation adapters; it does not enable gameplay actions.

## Parser profile

Added \`vite-current-economy-v5-december7\` to recognize the renamed current-build regions and functions:

- Global factor: \`kt\` useMemo.
- Base passive: \`Lt\` useMemo.
- Luxury factors: \`xt\` useMemo.
- Effective passive and displayed net: \`an\` / \`on\`.
- Stock dividend diminishing returns: \`_p\`.
- Wealth penalty: \`vp\`.
- Starter boost: \`Wd\`.
- Current tax function: \`Ct\`.

The parser extracts the source-defined tax brackets, financial policies, cashback tiers, project catalogue, royal-luxury catalogue and scaling, luxury caps, stock dividend transform, global-income factors, starter boost, passive caps and wealth penalty. It returns invalid when required build signatures or any required section are missing. The observer only promotes the parsed values to trusted inputs when the exact current source manifest is verified.

## Formula values verified from the December 7 source

- Global additive bonuses: Black VIP 30%, Starter Crown 15%, Whale Pass 20%, clan cap 20%.
- Temporary factors: 1.18, 1.28, 1.18 and 1.24; product cap 1.65; penalty multiplier 0.55.
- Project passive synergy: 5% per level.
- Stock dividend diminishing returns: linear threshold 200,000 EGP; cap 2,500,000 EGP/sec.
- Auto-clicker contribution: 0.45 clicks/sec per level.
- Combined passive factor cap: 5.5. The auto-clicker factor cap is also 5.5; the separate click factor cap is 8.5.
- Wealth penalty thresholds: 50 billion and 1 trillion EGP, with the exact source floors and slopes extracted dynamically.
- Luxury caps: click 75%, passive 65%, defense 75%, tax discount 45%, market-fee floor 0.4 and discount cap 60%.
- Starter boost: 180 seconds, 1.5x click and 1.35x passive.
- Tax model: 10 brackets, 3 policies, 10 cashback tiers, 25 projects and 3 royal-luxury entries.
- Tax constants: gold exemption 45%, extra tax-discount cap 45%, minimum tax multiplier 0.28, 60 seconds/minute, operating overhead cap 45%, and idle-cash tax protection cap 30% of the tax-base passive income.

## Adapter corrections

1. \`buildEffectivePassiveIncomeSnapshot\` now checks the December 7 effective-income and cap/wealth sections explicitly.
2. The tax base now matches the source order: base passive multiplied by the lesser of the 5.5 cap and the global × flash-passive × luxury-passive factors, then multiplied by the wealth penalty. Policy, investor, starter, vault and auto-clicker layers are not included in this tax-base calculation.
3. Idle-cash tax uses the source-defined percentage cap. The legacy default remains 35% for callers without extracted source parameters; the December 7 parser supplies 30%.
4. The auto-clicker factor cap is mapped to 5.5, not the separate 8.5 click-factor cap.

## Verification

- Added an exact-source fixture built from the December 7 bundle's relevant formula and catalogue regions.
- Added tests for extracted values, missing-signature fail-closed behavior, source-specific idle-tax cap and the capped/wealth-adjusted tax base.
- CI run [#880](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47784556100): 303/303 tests passed; syntax checks, browser bundle, bundled syntax and artifact upload/publish all passed.
- Browser artifact: [egp-empire-automation](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47784556100/artifacts/16043748420).

## Remaining verification

The code-side parser and formula-parity stage is complete. A fresh live observer run is still required to prove that the current game session matches the pinned manifest, that the external VIP/Clan/Flash inputs are available, that all 11 adapters resolve, and that the reconstructed base/effective/operating-cost values match the visible game values. Until that evidence exists, all outputs remain advisory and no buying, selling, loans or other gameplay mutations are authorized.
