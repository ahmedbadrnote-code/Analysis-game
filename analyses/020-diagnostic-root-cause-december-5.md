# Analysis 020 — Diagnostic root cause: December 5 build

Date: 2026-12-05  
Branch: `automation-v1`  
Evidence:
- `incoming/diagnostics/egp-diagnostic-report-session-2026-12-05T06-09-32-633Z.txt`
- `incoming/game-source/egp-game-source-2026-12-05T04-43-36-488Z-part-01.txt`
- `incoming/game-source/egp-game-source-2026-12-05T04-43-36-488Z-part-02.txt`
- `incoming/game-source/egp-lazy-source-2026-12-05T05-05-51-117Z.txt`

## 1. Diagnostic result

The observer ran in read-only mode and the local save was structurally valid. The calibration export succeeded, but the income model remained unavailable.

Observed source-guard facts:
- Current discoverable-resource scan: 7 resources, all 7 fetched; no fetch failures.
- 22 baseline lazy resources were not observed in this page session; one was required by the current adapter map.
- Three newly named scripts were classified as unknown: `GlobalChatDrawer-DXzhLspX.js`, `index-DJJ2hNZz.js`, and `workbox-window.prod.es5-Bd17z0YL.js`.
- The old required main path `/assets/index-BklVzDTD.js` was absent.
- 16 formula probes failed; 36 economic-parameter fields were unavailable.
- Auction catalogue extraction succeeded and returned 10 relics.
- All 11 source adapters remained `needs_revalidation`; verified count was 0/11.
- No runtime errors were recorded in the report.

The 22-resource lazy export is separate evidence from this diagnostic session. It proves those files were downloadable in the earlier export capture, not that they were loaded or observed by the current page-session scanner.

## 2. Confirmed parser incompatibility

The current source bundle is `/assets/index-DJJ2hNZz.js`, raw SHA-256:
`b20d35343318afa7dc769197b42526578bb88f478317c60e065717df1b938938`.

The current parser is pinned to old minified hook aliases and exact source signatures from `index-BklVzDTD.js`. Direct comparison with the new main-bundle export confirms that key expressions still exist but their minified aliases and surrounding layout changed. Examples:
- Global income multiplier now begins at `wt=(0,z.useMemo)(()=>`, not the old `Tt=(0,R.useMemo)(()=>`.
- Passive base now begins at `Mt=(0,z.useMemo)(()=>`, not the old `Nt=(0,R.useMemo)(()=>`.
- The current global factors visible in this bundle are 1.18, 1.28, 1.18 and 1.24, with a combined cap of 1.65 and penalty factor 0.55.
- The passive base expression still combines project income, the `special_passive_synergy` level factor, owned company-stock dividends, and nonnegative external company dividends.
- Luxury/passive calculations have also changed: the visible current passive luxury cap is 65%, not the older parser's expected 140% cap.
- Current company UI source is in the new lazy chunk set; company row projection and company-enhancement data must continue to be validated against that chunk, not assumed from the main bundle alone.

Therefore the 16 `anchor_missing` probe results do not prove that all corresponding game features disappeared. They primarily show that the old structural signatures no longer match the new minified build. Each formula still needs semantic extraction and independent validation.

## 3. Separate source-guard compatibility defect

The dynamic revalidation gate currently requires:
- the exact old main-bundle path to be the sole mismatched script;
- zero unknown script paths;
- the old resource inventory and old main-path identity;
- every old hook-index-dependent probe and parameter extraction to pass.

That condition cannot accept the current deployment, whose main bundle and chunk filenames have changed. The scanner also only collects scripts discoverable from the current document/performance resource list; it does not currently close the 22-resource lazy-dependency gap from the Vite dependency map.

This is a separate issue from parser extraction. Updating parser anchors alone would not make the current compatibility gate pass.

## 4. Safe remediation plan

1. Rebuild the source inventory from the current main bundle's same-origin dependency map and fetch the referenced lazy chunks using credential-free same-origin GETs. Keep cross-origin and server-side code explicitly out of scope.
2. Introduce a new reviewed source manifest for the current build, with exact resource paths and hashes. Do not silently trust an unknown filename or merely accept any `index-*.js` file.
3. Replace hook-alias-dependent formula parsing with semantic/property-anchored extraction where possible. Treat ambiguous or missing fields as unavailable; do not fill them from the previous build.
4. Add regression fixtures using the captured December 5 main and lazy sources. Test both expected values and deliberate mutations/removals to ensure the parser fails closed.
5. Separate adapter verification by its actual owning resource. A verified main-bundle income formula must not accidentally verify a lazy company, auction, or crisis adapter.
6. Keep all gameplay execution disabled until the required adapter set has passed source, runtime-state, and action-specific verification.

## 5. Current safety status

- No financial or gameplay action was executed.
- Loans remain excluded by user scope.
- The source-change adaptive automation phase remains the final roadmap phase and is not being activated here.
- This analysis records the diagnosis only; it does not mark source compatibility or any of the 11 adapters as verified.
