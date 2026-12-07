# Analysis 080 — December 7 source guard revalidation

## Source identity pinned

The December 7 user-provided export is complete for discoverable same-origin resources:

- Capture: `2026-12-07T07:10:03.899Z`
- Main bundle: `/assets/index-inCxKwRe.js`
- Main bundle SHA-256: `4ece4b2127aab8bc37d8a1d4486122d65355080ad1240ab52deb3824c3bf8c6c`
- Export coverage: 27/27 resources, complete, no reported missing resources.
- Executable script manifest: 24 script resources; two inline JSON-LD data scripts and one stylesheet are not executable script adapters.

Added the exact script hashes to `automation/current-game-source-baseline.mjs`. The observer now identifies this build as `2026-12-07-current-build` rather than incorrectly comparing it with the December 4/5 bundles.

## Company-capacity parser update

The December 7 source moved the VIP-dependent company capacity expression into the main company hook:

- Hook signature: `function hv({user:...,hasTycoonVip:o,...})`
- Capacity expression: `de=o?6:3`
- Returned capacity field: `maxOwnedCompanies:de`

Updated `extractSourceCompanyCapacity()` to parse this current main-hook signature while retaining the older pinned-build signature. The diagnostics adapter now reads the main-bundle source for this parser and still requires the PlayerCompaniesPanel lazy chunk to match the exact December 7 manifest before trusting the capacity result.

The parser fixture tests both the 3/6 values and fail-closed behavior when the expression changes.

## Adapter compatibility remains deliberately conservative

The December 7 resource paths are now mapped in `automation/source-adapter-map.mjs`. This does not mean every formula or hook adapter is approved:

- The existing economic-parameter parser still uses older source anchors and does not validate the December 7 economic sections.
- The current hook-layout parser now recognizes the December 7 main component `Fp`: it confirms five state hooks before `activeCrisis` and eight before `activeFlashEvent`, preserving hook indices 6 and 9. This is static slot evidence only; live values still need a fresh observer capture.
- The exact source manifest proves byte identity, not semantic compatibility or server-side behavior.
- The December 7 diagnostic supplied by the user reported 0/11 adapters verified at capture time. A new live observer capture is still required to confirm the updated guard and parser on the actual page.

Company-sale proceeds and server-side slot release remain unverified. The client export does not include the Supabase RPC/database implementation.

## Tests and CI

GitHub Actions run #861 passed 299/299 tests with zero failures. This run includes the December 7 React hook-layout parser and its fail-closed tests. Source syntax, browser bundling, bundled syntax checks, artifact upload and publication all succeeded.

## Safety boundary

- No game transactions were executed.
- No loans are used.
- No live sale or founding was attempted to validate a parser.
- Execution remains disabled.
- All changes remain on `automation-v1`; nothing was merged to `main`.
