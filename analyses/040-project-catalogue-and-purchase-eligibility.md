# Analysis 040 — Project catalogue, purchase cost and eligibility

Date: 2026-12-04  
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, main bundle `index-BklVzDTD.js`.

## Confirmed source facts

- The upgrade catalogue is `Ft`; entries are grouped by `category` values including `click`, `special`, and `project`.
- Project entries expose `id`, `baseCost`, `costMultiplier`, `incomePerSec`, and `unlockAtEarned`. Some click/special entries instead expose `clickBonus`, `maxLevel`, or descriptive effect fields.
- The actual purchase callback is `On`, exported as `buyProject`.
- The cost helper is `$f(e,t,n)`: `e * t ** +n`, returning `Math.floor(result)`; non-finite values or results >= `1e300` become `Infinity`.
- For a requested catalogue ID, the callback reads `projectsOwned[id] ?? 0`.
- First-time unlock gate: reject only when `prestigeCount === 0`, current level is zero, and `totalEarned < unlockAtEarned`. A positive existing level or any prestige bypasses this earned-total gate.
- A truthy `maxLevel` blocks purchases when current level is already at or above that maximum. Entries without a truthy maxLevel have no max-level gate in this callback.
- Purchase is rejected if cost is non-finite, negative, or exceeds current balance.
- On acceptance, local balance is reduced and owned level increments; the callback returns true. Special-category purchases trigger a gold cue/toast; other categories use an emerald cue.
- The callback updates a current-state ref optimistically and separately updates React state, invoking the persistence callback `V(a)` from the React state updater. This is client-side behavior, not proof of cloud persistence or server settlement.

## Automation implementation

- Added `evaluateProjectPurchase` as a pure, fail-closed mirror of the visible client-side eligibility and cost gates.
- The helper requires explicit valid state fields and a matching catalogue item. It does not perform a purchase, touch browser state, or imply server authorization.
- Existing `projectCost` remains the standalone cost calculation; tests cover the exact floor/exponent rule, eligibility bypasses, maximum levels, insufficient balance, and malformed state.

## Important limits

- This is a client bundle trace. No authoritative server-side purchase validation, cloud-save acknowledgement, or cross-device reconciliation was established here.
- The helper must only be used for candidate evaluation / dry-run until identity, persistence and server truth are verified.
- The current observer still does not collect all purchase inputs with trusted provenance and freshness. Therefore this analysis does not authorize automatic buying.
- No live game action or RPC was executed.

## Verification

- Unit tests and CI are run after the branch update; the resulting workflow run is recorded in the project status and changelog.
