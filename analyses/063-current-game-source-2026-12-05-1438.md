# Analysis 063 — Current game source update (2026-12-05 14:38 UTC)

## Capture and identity

Owner-provided source export:
- `incoming/game-source/egp-game-source-2026-12-05T14-38-01-482Z-part-01.txt`
- `incoming/game-source/egp-game-source-2026-12-05T14-38-01-482Z-part-02.txt`

Capture timestamp: `2026-12-05T14:38:01.472Z`
Page: `https://egp-empire.pages.dev/`
Current main bundle: `/assets/index-BYe1eSQ7.js`
Raw main-bundle SHA-256: `e983c6d1c4110ac26fd9f3f45faba2a3e5f9d12d7abf59f0e2b9d7ec2b087142`
Exported (redacted text) SHA-256: `17023840fc7f42466d92c24e82fab93c9d9df9768f3b58bf658571bd3c9c1e89`

The export contains 24 JavaScript resources: the main bundle, 22 Vite-declared lazy dependencies, and the Workbox runtime. It also contains one stylesheet and two inline scripts. The export explicitly excludes cross-origin resources, localStorage, cookies, credentials, authenticated headers, and account save data. The raw-source hashes from its manifest are pinned in `automation/current-game-source-baseline.mjs`; redacted text hashes are not used as raw-source fingerprints.

This replaces the previous current main path `index-DJJ2hNZz.js`. The company panel also changed to `PlayerCompaniesPanel-B_EqbQza.js`. Important current lazy resources include:
- `StagesAndTaxModal-WzpHCvRH.js`
- `EmpireAuctionPanel-CrIPFbRm.js`
- `VipStoreModal-BHyiuxIu.js`
- `ClansPanel-CcoNis5v.js`
- `ClanSideDrawer-BnV2u85t.js`

## Confirmed economy changes and formulas

### Global income multiplier

The current expression combines:
- Meeza cashback rate.
- VIP additions: Black Card +30%, Starter Crown +15%, Whale Pass +20%.
- Clan income percentage, clamped to 0–20%.
- Four timed boost factors: 1.18, 1.28, 1.18, and 1.24; their product is capped at 1.65.
- A 0.55 multiplier while the penalty state is active; otherwise 1.

The current Meeza cashback table has ten levels. The highest level is 18% cashback at a 150-billion-EGP threshold and requires 8,500 grams of gold. Other levels are 1%, 2.5%, 4%, 6%, 8%, 10.5%, 13%, and 15.5%, at thresholds 75k, 600k, 8m, 75m, 500m, 3b, 15b, and 50b EGP respectively.

### Passive-income base and caps

The source constructs the passive base from:
1. Owned project income per second.
2. A synergy factor of `1 + 0.05 × special_passive_synergy level`.
3. Owned company-stock dividends, passed through `pp(r)`.
4. Nonnegative external `companyDividendPerSec`.

The `pp(r)` stock-dividend limiter returns the full amount up to 200,000/sec, then applies `200,000 + sqrt((r - 200,000) × 200,000)`, capped at 2,500,000/sec. This is a material cap and is now recorded explicitly.

The effective passive expression applies the global factor, external VIP passive factor, financial-policy passive multiplier, active-investor bonus, starter multiplier, vault boost, the 5.5 combined passive multiplier cap, and the net-worth penalty. The source's wealth penalty has two bands:
- At or below 50 billion EGP: 1.0.
- 50 billion to 1 trillion: logarithmic decline with a 0.45 floor.
- Above 1 trillion: a second logarithmic decline with a 0.15 floor.

The source also defines `hp = 5.5` and `gp = 8.5` as passive/click multiplier caps. Bank freeze forces passive generation to zero. The tax profile's gross-passive input remains separate from the final policy/starter/vault-adjusted passive amount.

### Tax model

The current `St` function confirms:
- Ten net-worth tax brackets.
- Gold exemption equal to 45% of gold value, added to the idle-cash allowance.
- Investment-ratio shield discounts of 8%, 18%, 28%, and 38% at 18%, 35%, 55%, and 75% invested.
- Active-investor bonuses of 4%, 8%, and 12% at 30%, 50%, and 70% invested.
- Tycoon VIP tax factor of 0.85.
- Additional tax-discount input capped at 45%.
- Minimum combined tax multiplier of 0.28.
- Operating overhead capped at 55% of the bracket's operating-overhead rate.
- Idle-cash tax is capped by the minimum of raw idle-cash tax, 35% of gross passive income, and gross passive income remaining after operating overhead.

The new parser fixture and current-build parser were updated for the current variable names and the 55% cap. These values are source-derived; live balance/portfolio values still require a fresh in-game diagnostic.

## Player-owned companies

The current company panel lazy chunk was recovered and is now a required resource for the company cashflow adapter. The five current sectors and their source values are:

| Sector | Founding cost | Initial share price | Revenue / employee / sec | Payroll / employee / min |
|---|---:|---:|---:|---:|
| Food retail | 400,000 | 150 | 420 | 10,800 |
| Tech AI | 900,000 | 320 | 880 | 24,500 |
| Real estate | 2,200,000 | 680 | 1,550 | 40,000 |
| Fintech | 4,800,000 | 1,350 | 3,100 | 82,000 |
| Green energy | 10,000,000 | 2,600 | 6,200 | 165,000 |

Before macro and enhancement effects, the corresponding per-employee revenue less payroll (payroll converted from per-minute to per-second) is approximately 240, 471.67, 883.33, 1,733.33, and 3,450 EGP/sec. Green energy is highest on founding cost, initial share price, base revenue per employee, and this baseline employee margin. Actual company net profit still depends on macro phase, HQ, branches, executives, enhancements, product/marketing levels, payroll discounts, and other company state.

The founder/public dividend policy rates remain:
- Growth: 42% founder / 16% public.
- Balanced: 56% founder / 24% public.
- Generous: 70% founder / 32% public.

The current company panel confirms the founder payout is reduced to 70% of its normal payout while a hostile takeover is active. This is a 30% reduction of the founder payout, not a 30-percentage-point change to the policy rate.

## Social interactions: current model corrected

The main bundle's live social service exposed differences from the older `automation/social-core.mjs` model. The pure calculation helper and tests have been updated.

Current steal success chance:
- Base 38%.
- Attacker's owned luxury count: +1.5% each, capped at +14%.
- Successful economic scouting of the target: +6%.
- Target luxury defense: −2.5% each, capped at −24%.
- Target Royal Vault VIP: −16%.
- Target clan defense: up to −14%.
- Clamp base chance to 12–62%.
- DDA loss additions: 0%, 5%, 16%, 26%, then 32% for 4+ losses.
- Revenge adds 25%, with final chance capped at 88%.

The loot calculation uses:
- Target cash base = max(10,000, visible target cash or 22% of target net worth).
- Own-worth cap = max(50,000, 18% of attacker's net worth).
- The source expression `min(120m, max(500m, netWorth × 12%))` resolves to a fixed 120m ceiling in the current code.
- Maximum loot = min(120m, 15% of target cash base, own-worth cap).
- Minimum loot = up to 35% of maximum loot, with a 2,000-EGP floor where the ceiling allows it.
- Failure fine = min(10% of attacker's cash balance, max(2,500, half the minimum loot)).

Normal steal cooldown is ten minutes. Revenge bypasses target shield/cooldown checks and requires a priced revenge-ticket cost in the advisory calculation. A successful steal sets a 30-minute target shield.

Cash gifts are not income for the sender: minimum 1,000 EGP, maximum 500m EGP, ten-minute same-target cooldown, and a 20-minute protection shield. Incoming gifts and blocked-steal compensation increase cash and total-earned. Incoming successful theft is capped at 5% of the recipient's current cash balance; a recipient with Royal Vault pays only 25% of that capped amount (75% reduction) and receives a 45-minute shield instead of 30 minutes. Incoming interaction IDs are deduplicated in a 60-item window. The helper now models the source's reverse processing order and requires a trusted current balance before calculating an incoming successful-theft loss.

No social action was executed. These are advisory calculations only; online/authenticated actions remain outside automation.

## Crisis and runtime hook layout

The current main bundle still contains all nine crisis puzzle modes and the source-backed generation function. The loss-percent expression is bounded between 4% and 18%; its current form includes a base 11%, a level-dependent increment, a random increment capped by the 18% ceiling, and a level adjustment with a 4% floor.

The inspected root game component still places:
- `activeCrisis` at zero-based React state hook index 6.
- `activeFlashEvent` at zero-based React state hook index 9.

The current-build parser fixture now includes the captured root-component hook fragment, and CI verifies the two positions. This is static source-layout verification, not proof that a live session currently has an active crisis or Flash event.

## Repository changes and verification

Updated on `automation-v1` only:
- `automation/current-game-source-baseline.mjs`: new 24-script SHA-256 manifest.
- `automation/source-adapter-map.mjs`: new main/company resources and current related UI chunks.
- `automation/source-drift-inspector.mjs`: current dividend/tax formula parsing and legacy/current probe compatibility.
- `automation/tests/fixtures/current-build-2026-12-05-income-fragments.txt`: current formula and hook-layout fragments.
- Diagnostics and source-drift tests: current source manifest and hook positions.
- `automation/social-core.mjs` and its tests: current steal, gift, Royal Vault and incoming-interaction formulas.

GitHub Actions run [#592](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47533825546) passed 227/227 tests, source syntax, browser bundling, bundled syntax, and artifact upload. Browser artifact: [egp-empire-automation #15938133298](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47533825546/artifacts/15938133298).

## Verification boundaries and next action

The exact source manifest and static parsers are now updated. This does not yet prove the live page loaded the same 24 files or that authenticated VIP/Clan/Flash state is readable in the current session. Run the new browser artifact in the game, then export a fresh diagnostic report. Only that live report can confirm 11/11 adapters and runtime values.

No loans, purchases, gifts, steals, crisis clicks, or other gameplay actions were executed. No changes were merged to `main`.
