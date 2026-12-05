# 070 — Live Income Calibration: Auto-Clicker and Financial Header

Date: 2026-12-05
Branch: `automation-v1`
Status: **three flash-state calibration samples verified; one same-capture observer/runtime/calibration cross-check verified; saved-passive calibration remains pending**

## Evidence

The 19:05:40 income-calibration report reports:
- global income factor: 1.08
- active flash: true; flash passive multiplier: 1.15
- flash click multiplier: 1.15
- luxury click factor: 1
- policy, starter and vault multipliers: 1
- auto-clicker level: 5
- base click power reconstructed from the owned click-project levels and source catalogue: 27,453.1
- auto-clicker click multiplier: 34,096.7502
- auto-clicker gross income: 76,717.68795 per second
- effective passive income: 89,123.58445570743 per second
- operating cost: 1,020.3984138893568 per second

The auto-clicker multiplier is exactly:
`27,453.1 × 1.08 × 1.15 = 34,096.7502`

The gross auto-clicker income is exactly:
`5 × 0.45 × 34,096.7502 = 76,717.68795`

This agrees with the source formula in the current game bundle: base click power multiplied by the capped product of global income, active flash click, luxury click, policy click, starter click and vault factors; auto-clicker gross is level × source per-level rate × resulting click multiplier.

The financial header showed `+89.1 ألف ج.م/ث` and `-1,020 ج.م/ث`. The reconstructed effective passive value rounds to the positive header display, and operating cost matches within the calibration tolerance. The positive header is intentionally classified as `header_passive_rate`, not as a saved-passive field. The header is rounded and the report therefore does not claim an exact numeric equality for effective passive income.

## Earlier snapshot reconciliation

The 18:58 observer comparison showed a different auto-clicker multiplier (43,149.348) while its exposed factor fields were 1. That snapshot predates the 19:05 calibration and is not internally sufficient to explain its own click multiplier. The 19:05 report has an active 1.15 flash and its click calculation is internally exact. Do not combine values from different capture times or infer that the flash was active in the earlier snapshot. Further same-timestamp observer/calibration sampling is required before declaring all temporal transitions verified.

The React factor scan reported luxury `clickFactor: 1`; repeated `clickBoostPct` values came from catalogue-like React data and are not evidence that all listed bonuses are owned. A stored vault multiplier of 2.5 is not itself proof that the timed vault boost is currently active.

## Code correction

Updated `automation/income-calibration.mjs` so its fallback classifier also labels a positive unlabeled per-second header token as `header_passive_rate`. The primary compact-rate extraction already used that category; this aligns the fallback path with the documented schema and prevents accidental misclassification as `saved_passive`.

## Remaining checks

1. Confirm GitHub Actions after the classifier correction.
2. Capture another same-time observer + income-calibration pair, with active flash state included, and compare every click factor.
3. Keep saved passive calibration marked unavailable until a genuinely labeled saved-passive value is found.
4. Do not execute game actions or financial transactions for calibration.
5. No merge to `main` is authorized or performed.


## Second live calibration sample — 19:13:00

A later report captured active flash with multiplier 1.05 (the prior 19:05 sample had 1.15). The global income factor remained 1.08; luxury click, policy, starter and vault factors remained 1.

Using the same reconstructed base click power of 27,453.1:
- `27,453.1 × 1.08 × 1.05 = 31,131.8154`, exactly matching reported `autoClickerClickMultiplier`.
- `5 × 0.45 × 31,131.8154 = 70,046.58465`, exactly matching reported `autoClickerGrossPerSec`.

The effective passive model value was 81,373.70754651549 per second; the visible header rounded to `+81.4 ألف ج.م/ث`. Operating cost was 931.668117 per second and the visible label rounded to `-931 ج.م/ث`, within the parser's tolerance.

Together with the 19:05 sample, this is evidence that the calibration formula responds correctly across two observed active-flash multiplier values (1.15 and 1.05). It is not a same-instant observer-versus-calibration pair, so it does not close the separate temporal observer snapshot discrepancy. Saved passive income remains unavailable.


## Third live calibration sample — 19:16:34

The third report captured no active flash. The global income factor remained 1.08, while luxury click, policy click, starter click and vault factors were 1.

Using the reconstructed base click power of 27,453.1:
- `27,453.1 × 1.08 × 1.00 = 29,649.348`, exactly matching reported `autoClickerClickMultiplier`.
- `5 × 0.45 × 29,649.348 = 66,711.033`, exactly matching reported `autoClickerGrossPerSec`.

The effective passive model value was 77,498.76909191953 per second; the visible header rounded to `+77.5 ألف ج.م/ث`. Operating cost was 887.3029685994408 per second and the visible label rounded to `-887 ج.م/ث`, within the parser's tolerance.

Across the three calibration reports, the active-flash multipliers 1.15, 1.05 and 1.00 each produce the exact expected auto-clicker click multiplier and gross income. This verifies the calibration arithmetic across these three observed states. It does not independently verify the observer's separate 18:58 snapshot.

## Observer access-path correction

The current bundle's public entry point is `window.__EGP_AUTOMATION_V1__`. The modular bootstrap spreads the observer API onto this object, including `collect()` and `status()`. The observer's `collect()` function creates one normalized snapshot and stores it as `lastSnapshot`; the exact income runtime read is performed from the game's `#root` React container by the source-guarded `readReactExternalIncomeState` adapter.

A later generic traversal of enumerable `window` properties failed to find the observer object. That result is a failed heuristic lookup, not evidence that the observer is unavailable. The next live check called the documented public `collect()` entry point once and emitted a privacy-minimal subset of that single snapshot, preserving its capture timestamps. The paired result is documented below.

Saved passive income remains unavailable (`savedPassivePerSec: null` in all three reports). No gameplay action or financial transaction was used for these checks, and no merge to `main` was performed.


## Fourth live sample — same-capture observer/runtime/calibration cross-check (19:21:01)

The public observer API was successfully reached through `window.__EGP_AUTOMATION_V1__.collect()`. The returned report establishes:
- observer available; version `0.1.0-dev`
- source guard: `verified`, `baseline_verified`, and `hookIndexCompatible: true`
- normalized snapshot capture time: `1796498461962`
- external runtime capture time: `1796498461954`
- calibration capture time: `1796498461954`

The external runtime and income calibration timestamps match exactly (0 ms difference); the enclosing normalized snapshot was captured 8 ms later. The Flash state is valid and inactive, with click and passive multipliers both 1.

All six click factors are present and valid:
- global: 1.08
- flash: 1
- luxury: 1
- policy: 1
- starter: 1
- vault: 1

Their product is 1.08. With the 5.5 cap, the effective factor remains 1.08. Dividing the observed click multiplier (29,649.348) by 1.08 independently infers base click power 27,453.1.

The source-formula check is exact:
- `27,453.1 × 1.08 = 29,649.348`
- `5 × 0.45 × 29,649.348 = 66,711.03300000001`, matching observed auto-clicker gross per second within floating-point precision.

The same report records effective passive income 77,498.76909191953 per second and operating cost 887.3029685994408 per second, matching the 19:16:34 calibration values. All observer/runtime/calibration validity flags are true and both error reasons are null.

This closes the same-capture comparison for the current inactive-Flash state and validates the current public observer access path. It does not retroactively explain the anomalous 18:58 report (43,149.348 with exposed factors of 1); that older snapshot remains an isolated, unresolved historical discrepancy and must not be mixed with this sample.

Saved passive income is still not calibrated: the three earlier calibration reports had `savedPassivePerSec: null`, and this compact paired report does not expose a separately labeled saved-passive value. No gameplay action or financial transaction was executed. No merge to `main` was performed.

## Saved-passive save-field inspection — 19:23 (user-provided console result)

A read-only inspection of the decoded local save returned:

- `saveFound: true`
- `saveDecoded: true`
- `passivePerSecExists: false`
- `passivePerSecType: "undefined"`
- `matchingFields: []`

This confirms that the decoded save inspected in this session does not contain a `passivePerSec` field or another matching saved-passive field found by that probe. It explains why the current calibration report emits `savedPassivePerSec: null`: the observer's report builder reads `snapshot.passivePerSec`, but the inspected save does not establish that value. This is an evidence boundary, not proof that the game has no saved-passive concept anywhere in its runtime or server model. Do not substitute the unlabeled financial header rate; it is separately classified as `header_passive_rate`.

Next investigation should trace the game's current source/runtime for any separately maintained saved-passive value and determine whether it is exposed in React state, a different save key, or not exposed to the local observer at all. Until then, saved-passive calibration remains unavailable and must stay null. No game action or financial transaction was executed; no merge to `main` was performed.

## Runtime source audit — project/stock/company passive base

A source-level comparison against the current `index-BklVzDTD.js` bundle found the following:

1. The game's `Nt` memoized base-passive value sums project income, applies `1 + special_passive_synergy * 0.05` to project income, then directly adds each positive `ownedShares * dividendPerSharePerSec`, and finally adds `max(0, companyDividendPerSec)`.
2. The observer's `buildBasePassiveIncomeSnapshot` currently routes the stock-dividend sum through `applyStockDividendDiminishingReturns` before adding it to the base. The inspected game bundle's `Nt` formula does not show this diminishing-return step.
3. The tick-side passive calculation independently adds company dividends, project income and stock dividends; the effective passive hook then applies global, Flash, luxury, policy, investor, starter and vault factors, adds auto-clicker income, and subtracts operating overhead for the displayed net rate.

**Potential model discrepancy identified:** stock-dividend diminishing returns in the observer may diverge from the currently inspected game formula once raw stock dividends exceed the helper's linear threshold. The live calibration sample's stock-dividend amount was below the threshold, so this did not affect the three verified samples. The current snapshot does not prove correctness at higher stock-dividend levels.

**Action:** do not silently accept this as a verified game rule. Before changing code, inspect the source-parameter extraction/baseline contract and the unit tests that require `stockDividendDiminishingReturns`. If the current source has no such rule, remove the unsupported transform from the observer model and update its tests/required source sections. Keep the change isolated on `automation-v1`, run the full workflow, and obtain a new live calibration sample with raw stock dividends above the former threshold if such a safe test state is available. No in-game transaction should be performed just to create that test state.

A second source-audit note: the current bundle's temporary boost factors in the game tick are `quiz 1.20`, `VIP 1.35`, `call 1.22`, `wheel 1.30`, with a cap of `1.85`. The observer's source-parameter-driven global preview is designed to use verified dynamic parameters; its fallback constants and the pure helper defaults in `economy-core.mjs` are older values. Any path that runs without verified dynamic parameters must remain blocked/unknown rather than using those defaults as current-game truth.

This audit is source inspection, not a live stress calibration. No code was changed in this addendum; no game action or financial transaction was executed; no merge to `main` was performed.

## Correction — current-build stock-dividend rule confirmed

The immediately preceding runtime-audit note compared the observer against the older pinned bundle `index-BklVzDTD.js`. That comparison was not the correct source version for the December 5 current-build manifest and must not be treated as evidence of a current-build defect.

The current-build source fixture `automation/tests/fixtures/current-build-2026-12-05-income-fragments.txt`, captured from `index-BYe1eSQ7.js`, explicitly contains:

```js
function pp(e) {
  if (!Number.isFinite(e) || e <= 0) return 0;
  let t = 2e5;
  if (e <= t) return e;
  let n = t + Math.sqrt((e - t) * t);
  return Math.min(25e5, n);
}
```

The current build's `Mt` base-passive memo applies `pp(rawStockDividends)`, then adds project income after the 5%-per-level synergy and nonnegative external company dividends. This matches the observer's `applyStockDividendDiminishingReturns` behavior and the 200,000 linear threshold / 2,500,000 cap. The prior concern about the stock-dividend transform is therefore **closed for the December 5 current-build source**; no code change is warranted.

The same current-build fixture records the temporary global boosts as 1.18 / 1.28 / 1.18 / 1.24 with a 1.65 cap, matching the current parser's source-derived parameters. The different values seen in the older bundle are source-version drift, not a current-build mismatch.

This correction supersedes the potential-discrepancy interpretation in the preceding addendum. The remaining check is to confirm that the live source guard's verified manifest is specifically `2026-12-05-index-BYe1eSQ7` and that the runtime's economic parser sections are valid for that manifest. No code change or gameplay action was made.


## Fifth live verification — current-build manifest and income adapters (19:27:36)

A read-only console probe called the public observer's current snapshot and returned the following source-integrity results:

- Source guard status: `baseline_verified`; compatibility: `verified`.
- Exact baseline version: `2026-12-05-index-BYe1eSQ7`; source profile: `2026-12-05-current-build`.
- Baseline verified: `true`; 24 script paths verified; 0 unknown paths; 0 mismatched paths.
- Economic parameters: `valid: true`, profile `vite-current-economy-v4`, and `trustedByManifest: true`.
- No missing economic parameters; all 14 reported sections are valid: global income, passive income, stock-dividend diminishing returns, cashback tiers, tax brackets, financial policies, project catalogue, royal catalogue, royal luxury scaling, luxury caps, tax model, starter boost, effective-income formula, and effective-passive cap/wealth penalty.
- Adapter registry: `verified`, 11 of 11 adapters verified.
- All five income-related adapters are individually `verified` with empty `missingResources`: `global_income_factor`, `passive_income_base`, `effective_passive_income`, `financial_policy`, and `external_income_runtime`.

This closes the pending manifest/parser/adapter verification for the December 5 current build. Combined with the 19:21 same-capture check and the three exact live Auto-Clicker calibration samples, the evidence now supports that the observer is attached to the intended current build, its economic parameters are trusted by that manifest, and the relevant income adapters are source-verified.

Scope limitation: this does not prove every economic subsystem's live behavior under every possible state, nor does it complete the whole automation project. Remaining work is to audit and validate the other economic components (project income, stock dividends at higher values where safely observable, external company dividends, policy/investor effects, Flash and temporary boosts, vault effects, operating costs, idle-cash tax, and loan drag) without executing gameplay transactions. Saved-passive remains unavailable and must remain null until a separately labeled runtime/save value is evidenced.

The probe was read-only. No game action or financial transaction was executed, and no merge to `main` was performed.


## Current-build economic formula audit — passive base, wealth penalty, and tax components

The current-build fixture `current-build-2026-12-05-income-fragments.txt` was re-read against the observer implementation. The following source-level matches are established:

1. **Project + synergy + stock + external-company base:** the current game's `Mt` memo sums owned project levels times catalogue `incomePerSec`, applies `1 + special_passive_synergy × 0.05` to project income, sums positive owned stock shares times per-share dividends, applies `pp(rawStockDividends)`, and adds `max(0, companyDividendPerSec)`. This matches the structure in `buildBasePassiveIncomeSnapshot`, including the current-build stock-dividend helper already documented above.
2. **Passive wealth penalty:** the current fixture's `mp` helper uses two net-worth thresholds and logarithmic diminishing multipliers with floors. The observer delegates this to `calculatePassiveWealthMultiplier` using manifest-trusted `passive.wealthPenalty` parameters; no hardcoded current-build values are substituted when trusted parameters are absent.
3. **Passive multiplier chain:** the current fixture's passive memo applies a capped product of global, Flash, luxury, financial-policy, active-investor, starter and vault passive factors, then applies the wealth multiplier to the base passive amount. Auto-clicker income is added separately. The observer's effective-income path models those components separately and applies the passive cap and wealth multiplier to the passive base, while calculating Auto-Clicker gross independently.
4. **Tax/overhead shape:** the current fixture's tax helper `St` selects a bracket from net worth, derives the investment shield and active-investor bonus from invested ratio, applies policy/VIP/extra discounts with a minimum tax multiplier, calculates operating overhead from the supplied gross-passive input, and caps idle-cash tax by both 35% of gross passive and the remaining amount after operating overhead. The observer's `calculateTaxProfile` implements the same visible structure and caps.

**Still requiring live evidence:** the captured income fixture contains the source helper definitions and passive memo, but does not establish the exact call-site value passed into `St` for every runtime state. It also does not contain the loan-interest tick path. Therefore the tax-input boundary and loan-drag formula are not marked live-verified from this source fragment alone. Bank-freeze behavior, idle-cash tax, and active-loan interest need a privacy-minimal same-capture runtime comparison before being declared operationally verified.

No implementation change was made during this audit. The earlier 19:27:36 manifest result establishes current-build source trust and all income adapters as verified; it does not replace live validation of each tax/loan state. No gameplay action or financial transaction was executed; no merge to `main` was performed.


## Sixth live verification — passive, tax, and timed-effect cross-check (19:29:53)

A read-only live snapshot from the verified December 5 build returned complete source trust and valid passive/effective-income inputs. The captured values reconcile as follows:

- Base passive: project income is 0 in this sample; synergy level 3 gives a 1.15 project multiplier but therefore contributes 0; raw and adjusted stock dividends are equal because the raw value is below the source diminishing-return threshold; external-company dividends are included. The reported base is exactly the sum of adjusted stock dividends and external-company dividends (within floating-point precision).
- Global income factor is complete at 1.08, with the cashback factor as the only non-neutral component.
- The effective passive raw multiplier is 1.1664 = 1.08 global factor × 1.08 active-investor factor (the tax profile independently reports an 8% active-investor bonus). It is not a duplicated cashback factor. Policy, Flash, luxury, starter, and vault factors are neutral in this sample; passive wealth multiplier is 1.
- The tax input is intentionally a different stage of the source formula: the game's tax/overhead helper receives the pre-policy/pre-investor passive amount after global and luxury factors. The observer's `grossForTaxPerSec` is therefore base passive × 1.08, while the final passive generation additionally applies the active-investor factor and the other passive-only factors. The current source's main passive formula independently confirms the investor multiplier is applied in the generation path.
- Auto-Clicker gross matches the previously calibrated value. Gross passive equals boosted passive plus Auto-Clicker gross. Operating cost and estimated cash net reconcile exactly: gross passive less operating cost equals the reported estimated cash net, with idle-cash tax and loan drag both zero in this sample.
- Tax profile values are internally consistent with the previously inspected source tax helper: bracket and investment-shield/active-investor outputs are present; the effective overhead rate multiplied by the tax-input gross reproduces the operating cost within floating-point precision. Idle-cash tax is zero for this snapshot.
- Flash and bank freeze are inactive. Vault effect is valid but inactive; its configured multiplier is not applied while remaining time is zero.

This resolves the apparent `1.1664` versus `1.08` difference: they represent different stages of the game's formula, not an observed double-count. The live sample validates the passive/tax arithmetic for this captured state only. It does not validate idle-cash tax under a nonzero taxable balance, an active bank freeze, or an active loan; those remain untested. Loan drag being zero in this snapshot is not proof that the loan path is correct or that all loan states are covered.

No gameplay action or financial transaction was executed. No merge to `main` was performed.


## Scope adjustment — loans excluded by user decision

The user confirmed that bank loans will not be used by the automation. Loan acquisition, repayment, interest modeling, and loan-drag live verification are therefore **out of scope**, not pending work. The observer may continue to expose a read-only loan field where required by its generic calculation contract, but the automation must not recommend or execute loans, and no loan scenario should be requested for testing.

Tax coverage was also checked against the existing unit tests in `automation/tests/economy-core.test.mjs`:

- A positive taxable-idle-cash case verifies the investment shield, gold allowance, effective tax multiplier, operating overhead, and idle-cash tax calculation.
- Separate policy tests verify the aggressive and tax-shelter multipliers and their relative total drain.
- The effective-income test verifies bank-freeze semantics: passive generation, Auto-Clicker generation, and operating overhead become zero while independently supplied idle-cash tax remains applied.
- The live 19:29:53 snapshot verifies the normal, non-frozen case and confirms the operating-cost arithmetic, but has zero idle-cash tax.

Accordingly, the remaining tax-focused live coverage is limited to observing an already-existing positive idle-cash tax state and, if it naturally occurs, an already-active bank freeze. Do not alter balances, buy/sell assets, activate boosts, freeze the bank, or take any other gameplay action merely to manufacture a test state. If these states are not naturally available, retain the unit/source verification and label the live state as unobserved.

Loans are explicitly removed from the remaining-work checklist. No gameplay transaction or main-branch merge was performed.


## Additional current-build audit — global effects, luxury, starter, vault, and bank freeze

A further source-to-observer comparison was completed against the same December 5 fixture:

- **Base passive memo:** the current game sums project income, applies the 5% per-level synergy, adds the diminishing-return-adjusted stock dividends, and adds nonnegative external company dividends. This is the same sequence implemented by `buildBasePassiveIncomeSnapshot`.
- **Normal passive generation:** the current game multiplies the base by the global-income factor, Flash passive factor, luxury passive factor, financial-policy passive factor, active-investor multiplier, starter multiplier, and vault multiplier, then applies the passive-wealth multiplier and adds Auto-Clicker gross. The observer constructs the same factor chain and applies the source-trusted passive cap.
- **Bank freeze:** the current game explicitly sets both the tax-input gross passive and the generated passive result to zero while frozen; operating overhead is also zero. The tax helper's idle-cash tax is additionally capped by 35% of gross passive, so with this source path's zero gross passive the idle-cash tax is also zero. The observer's integrated path follows this by passing zero gross passive into the tax profile. The pure income calculator can accept an externally supplied tax value while frozen, but that is a generic calculation contract, not the current game's integrated frozen-state result.
- **Temporary global effects:** the source has a bounded product of quiz/VIP/call/wheel boosts; the observer reads the same expiry timestamps and applies the source-parameterized factors and cap.
- **Flash:** the current source helper reports the active Flash click/passive multipliers and falls back to neutral factors when inactive; the observer reads the current React runtime Flash state and validates it before using either factor.
- **Luxury and royal luxury:** the source applies percentage bonuses with the click/passive/tax caps and the royal-level scaling rules. The observer reads owned luxury state, royal catalogue and levels, and active auction buff, then applies the same source-parameterized scaling and caps.
- **Starter and vault:** the observer reads the starter start timestamp and source-defined duration/multipliers, and only applies the vault multiplier when its expiry is active and the multiplier is valid. The 19:29:53 live sample observed both as inactive/neutral.

This is a source-structure verification for the listed branches, not a live demonstration of every active effect. No active effect should be triggered solely for testing. If a relevant effect is naturally active during a later snapshot, its same-capture multiplier and remaining time can be compared without changing gameplay state.

The user has explicitly excluded loans from automation scope; no loan workflow, loan action, or loan-specific validation is required.


## Existing unit coverage reviewed — stock dividend threshold and global boost chain

The current test suite already exercises the important stock-dividend curve boundaries:

- At or below 200,000, the result remains linear.
- At 300,000, the expected square-root diminishing-return expression is asserted.
- At a very high raw dividend input, the 2,500,000 cap is asserted.
- The global-income test exercises Black Card VIP, Starter Crown VIP, Whale Pass, clan cap, all four temporary boosts, the temporary cap, and the penalty factor in one deterministic case.

The 19:29:53 live sample's raw stock dividends are below the threshold, so that live observation only verifies the linear branch. The nonlinear branch and cap are covered by deterministic unit tests and the current-build source helper; they are not claimed as live-observed behavior for this account state. No holdings need to be changed to manufacture a higher-value case.
