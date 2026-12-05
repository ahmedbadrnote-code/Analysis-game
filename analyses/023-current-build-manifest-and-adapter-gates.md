# Analysis 023 — exact current-build manifest and adapter-specific verification

Date: 2026-12-05  
Branch: `automation-v1`  
Current source baseline: `2026-12-05-index-DJJ2hNZz`

## 1. Reviewed 24-script manifest

Added `automation/current-game-source-baseline.mjs` with exact SHA-256 hashes for:
- the main bundle `/assets/index-DJJ2hNZz.js`;
- all 22 JavaScript paths declared by its Vite dependency map;
- the separate Workbox script `/assets/workbox-window.prod.es5-Bd17z0YL.js`.

The 22 lazy paths exactly match the 22 file sections in the submitted lazy-source export. The JSX runtime and GlobalChatDrawer hashes cross-match the independent main-source export manifest. The main bundle and Workbox hashes also come from that main-source export manifest.

The source scanner now selects this manifest when the current main path is present, recursively fetches the 22 declared same-origin lazy resources, and verifies all 24 script hashes. Current-build baseline verification requires all 24 resources to be observed and match; any missing, unknown or changed script blocks verification. JSON-LD/import-map data scripts are counted separately and do not masquerade as executable code.

## 2. Source parameters are trusted only after exact manifest match

The current parser returns all 11 mapped sections successfully from actual captured source fragments. Its raw parser result remains diagnostic-only. The scanner promotes those parameters to `valid:true` only when:
- the exact current main bundle hash matches;
- all 22 Vite-declared lazy resources match;
- the Workbox resource matches;
- no unknown, missing or mismatched script remains;
- every mapped economic section parsed successfully.

Only then can the existing read-only observer calculations consume the current source parameters. This does not enable game actions.

## 3. Adapter-specific current-build map

The source adapter map now distinguishes current-build dependencies and required parser sections. With an exact current manifest and complete parser sections, the following 7 of 11 adapters can be marked verified:
1. Global income factors
2. Passive-income base
3. Financial policy and tax profile
4. Luxury/auction effect inputs
5. Auction relic catalogue
6. Cashback tiers
7. Project/upgrade catalogue

These remain blocked until their exact source manifest is verified in the live session.

Four adapters remain explicitly unverified because their current-build semantic/source mapping is not yet complete:
- Effective passive income and tax drains
- VIP/clan/Flash runtime state
- Company cashflow ranking
- Crisis solver formulas

The old minified hook-index compatibility flag remains false for the new build. The overall manifest being exact does not imply old hook aliases are compatible.

## 4. Tests and CI

Added tests for:
- exact equality between the 22 Vite-declared paths and the 22 exported lazy-source paths;
- current main + 22 lazy chunks + Workbox exact hash verification;
- JSON-LD inline-data filtering;
- parameter promotion only after exact manifest match;
- the 7/11 adapter-specific current-build gate.

CI run [#506](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47490470053) passed 208/208 tests, source syntax, browser bundle validation and artifact upload. Artifact [15920296774](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47490470053/artifacts/15920296774).

## 5. Remaining validation

The tests use the captured source fixture and controlled resource responses. They do not prove that the live game page still serves these exact bytes today. Run the new observer artifact in the live game and export a fresh diagnostic TXT. If all 24 hashes match, the live observer should report the current manifest verified and 7/11 adapters verified. If even one resource differs, the source guard will remain blocked.

No gameplay action is enabled. Loans remain excluded. Source-change adaptation remains the final roadmap phase.
