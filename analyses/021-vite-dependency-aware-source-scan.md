# Analysis 021 — Vite dependency-aware source scan and partial current-build income parser

Date: 2026-12-05  
Branch: `automation-v1`  
Current main bundle: `/assets/index-DJJ2hNZz.js`  
Raw SHA-256 from the submitted source export: `b20d35343318afa7dc769197b42526578bb88f478317c60e065717df1b938938`

## 1. New source evidence

The December 5 main bundle contains a Vite `__vite__mapDeps` array with 22 lazy JavaScript resources. It also statically imports the matching JSX runtime. The previous observer scanned only scripts visible in the document/performance resource list; it did not traverse this declared dependency map.

The main bundle's dependency map is same-origin asset-path data. The new extractor accepts only relative `assets/*.js` paths, rejects absolute URLs and traversal segments, deduplicates paths, and resolves them against the current page origin. Fetches remain GET-only with `credentials: "omit"`, redirect-origin validation, a timeout, and a hard resource-count limit.

## 2. Partial income expressions independently re-parsed

The new source profile recognizes the current main-bundle aliases and validates the exact local source regions before returning partial values.

Global multiplier values observed:
- Black VIP bonus: 0.30
- Starter Crown bonus: 0.15
- Whale Pass bonus: 0.20
- Clan income cap: 20%
- Four timed multipliers: 1.18, 1.28, 1.18, 1.24
- Combined timed-multiplier cap: 1.65
- Penalty multiplier: 0.55

Passive base expression:
- Project income is summed from project-category entries in the current project catalogue.
- Passive synergy is `1 + special_passive_synergy_level × 0.05`.
- Owned company-stock dividends are summed from `ownedShares × dividendPerSharePerSec`.
- Nonnegative external company dividends are added.

These values were independently re-run against the captured main source text and matched the parser's expected captures.

## 3. Deliberate limits

The new parser reports `partialValid`, not `valid`. It does not claim complete economic parameter extraction. Starter boost, luxury, tax, financial policy, cashback and project catalogue sections remain unverified by this parser version. The current source profile is diagnostic only and is not passed to gameplay calculations.

The overall source guard still requires revalidation. The new resource filenames and chunk hashes are not accepted automatically. No adapter is newly authorized, no game action is enabled, and no financial operation is performed.

## 4. Implementation and tests

Implemented:
- `extractViteDependencyPaths()` with same-origin-safe path filtering.
- Source scanner recursively fetches Vite-declared lazy chunks for a newly named main bundle and reports detected/downloaded/missing dependency paths.
- Source export now adds Vite-declared lazy chunks to its TXT output, subject to the existing resource and total-size limits.
- Current-build income inspection recognizes the global multiplier and passive-base regions without relying on old hook aliases.
- Diagnostic TXT export and observer panel expose lazy dependency coverage and partial parser status.
- Added tests for path filtering, current-build numeric extraction, and recursive lazy-resource scanning.

CI run #485 passed all 203 tests, syntax checks and browser bundle validation before the final source-export traversal addition. CI run #486 passed all 203 tests, syntax checks, browser bundle validation and artifact upload. Artifact: [15919333699](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47488976855/artifacts/15919333699).

## 5. Next work

1. Verify CI run #486.
2. Build a full current-build parser for cashback tiers, financial policies, tax brackets/formula, luxury caps and the current project catalogue, with independent tests.
3. Map each adapter to its actual owning main/lazy resource and require exact resource evidence before adapter verification.
4. Only after those checks, reassess which read-only income calculations can safely consume current source parameters.
