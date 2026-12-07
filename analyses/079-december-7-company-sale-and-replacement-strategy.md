# Analysis 079 — December 7 company sale and replacement strategy

## Scope and source identity

- Game source capture: `2026-12-07T07:10:03.906Z`
- Main bundle: `/assets/index-inCxKwRe.js`
- Main bundle SHA-256: `4ece4b2127aab8bc37d8a1d4486122d65355080ad1240ab52deb3824c3bf8c6c`
- Source export manifest: complete, 27/27 resources.
- This report analyzes the client bundle only. The Supabase RPC/database implementation is not included in the export.

## Confirmed client sale flow

The player-company hook exposes `sellCompany`. It first verifies that the signed-in user is the founder, that the game is online, and that the company action is not blocked by the client safety guard.

It then calculates a local preview amount using `U_(company)`, and calls:

```js
Y.rpc("sell_player_company", { p_company_id: company.companyId })
```

The RPC success path accepts `data.ok === true`. The client does not read a server-returned sale amount from that response. On success, it credits the locally calculated preview amount through the client cash-adjustment function and removes the company from the local owned-company list.

The client also contains fallback paths after RPC failure/timeout: it attempts a founder-filtered delete from `player_companies`; if that does not confirm deletion, it can attempt to mark the row as sold/bankrupt and zero selected fields. The client then treats a successful fallback mutation as a sale and credits the same locally calculated preview. This fallback is not proof of the database's authoritative sale rules or amount.

**Important boundary:** the exported bundle does not contain the server-side body of `sell_player_company`. We cannot certify that the server uses the same formula, that it always releases capacity under all conditions, or that the local preview equals the actual amount persisted to the player's cash balance.

## Client-side sale preview formula

For a non-bankrupt company, the client preview computes:

- `saleShares = max(100, floor(totalShares * 0.60))`
- `shareComponent = round(saleShares * sharePrice * 0.72)`
- `treasuryComponent = round(min(10,000,000,000, treasury) * 0.75)`
- `foundingFloor = round(sector.foundingCost * 0.65)`
- `estimatedProceeds = max(foundingFloor, min(500,000,000,000, shareComponent + treasuryComponent))`

For a bankrupt company:

- `estimatedProceeds = max(50,000, round(sector.foundingCost * 0.35))`

These are **client-preview estimates**, not verified server receipts. The client-side amount is what the inspected callback uses for its post-sale cash adjustment.

## Strategy change

The former rule “wait for the highest-yield company before founding anything” is no longer the correct default after the user confirmed that the sell-company option is available.

The new advisory policy is:

1. If the player owns no company, start with the cheapest sector that can be afforded while preserving the configured cash reserve.
2. Reassess after founding. Prefer adding the highest-yield company in a free slot when it is affordable, because that preserves the existing company's income.
3. Also evaluate an early sell-and-replace path before capacity is full: if the next high-yield company is not affordable in a free slot, estimate the sale value of an existing company and test whether the proceeds unlock a profitable replacement while preserving the cash reserve.
4. Prefer free-slot expansion when it is affordable. Recommend early replacement only when free-slot expansion is not yet affordable, the estimated post-sale balance covers the replacement cost without consuming the reserve, and the new company's modeled founder cashflow exceeds the old company's.
5. After any confirmed sale, re-read the company list, balance, available capacity, VIP entitlement and new server state before planning the replacement.
6. Repeat one company at a time. The long-term target remains the highest-return sector, currently green energy in the inspected catalogue.

## New advisory implementation on automation-v1

Added:

- `automation/company-transition-core.mjs`
  - `estimateCompanySaleProceeds()`
  - `planInitialCompanyFounding()`
  - `planCompanyReplacement()`
- `automation/observer-planning.mjs` now routes a verified zero-company account to the cheapest-first planner; once at least one company exists, the existing higher-yield sector planner remains in use for open slots.
- `automation/src/main.mjs` help text documents the revised behavior.
- `automation/tests/company-transition-core.test.mjs` and the observer/fresh-account tests cover the new path.

The module is calculation-only. It does not call the game, mutate balances, sell a company, or found a company. The observer now exposes `planCompanyReplacements({ reserve })`, which binds the replacement model to a fresh owner-matched company cache, each company's local enhancement record, and the local `playerCompanyHoldings` map. Company normalization now retains `hostileHolderId` and `hostileShares`; hostile control is derived using the current client threshold. A missing holdings-map entry is treated as zero shares, matching the game's dividend calculation. No founder-share count is invented.

The replacement plan exposes `serverSaleValueVerified: false`, `requiresServerConfirmedSaleReceipt: true`, and `executionEnabled: false`. This is intentional until the authoritative server sale receipt and post-sale capacity/balance changes are independently verified. Newly founded-company forecasts now assume zero separately recorded player share holdings until the local holdings map actually records shares; this avoids adding a speculative share-dividend component to the direct founder payout.

## Current implementation and remaining verification

- `planCompanyReplacements({ reserve })` now evaluates replacement candidates even when free slots remain.
- It also calculates the best free-slot expansion alternative. If that purchase is already affordable, expansion is preferred because it preserves the existing company's income.
- If the free-slot purchase is not affordable but estimated sale proceeds unlock a profitable higher-yield replacement while preserving the reserve, the planner can recommend selling and replacing before capacity is full.
- With no free slots, it ranks replacement candidates as before. It never executes a sale or founding action.
- Remaining server-side verification: inspect the authoritative `sell_player_company` response and database contract through safe read-only evidence; confirm actual proceeds and capacity release from an already completed sale or a redacted before/after diagnostic.
- The company planner remains advisory until server proceeds, post-sale balance, and capacity release can be independently verified.

## CI verification

- GitHub Actions run #816 passed on `automation-v1`: syntax checks, full unit-test suite, browser bundle build, bundle syntax check, and artifact upload/publish all succeeded.
- The preceding failed runs were caused by the fresh-account baseline test still asserting the superseded highest-yield-first policy; that test was updated to assert cheapest-first behavior before run #816 passed.

## Observer integration and CI verification

- Added `buildOwnedCompanyReplacementPlanFromSnapshot()` to `automation/observer-planning.mjs` and exposed it as `window.__EGP_AUTOMATION_V1__.planCompanyReplacements({ reserve })`.
- The adapter fails closed unless the source guard, local save, owned-company count, fresh owner-matched cache, company enhancements, local holdings map, VIP runtime, and dynamic company capacity are all valid.
- It ranks replacement candidates by eligibility, incremental founder cashflow, and payback. The target sector is selected from the current highest-yield founding rank. This is a planning preview, not a sale instruction.
- GitHub Actions run #854 passed: 298 tests, 0 failures; syntax checks, browser bundle build/check, artifact upload, and publishing succeeded. The published browser bundle commit is recorded separately by CI.

## Safety status

- No in-game sale, purchase, acquisition, loan, gift, theft or trade was executed.
- Loans remain excluded from the strategy.
- No player/account identifiers are included.
- No merge to `main`.
