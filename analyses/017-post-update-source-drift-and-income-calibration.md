# Analysis 017 — Post-update source drift and income calibration

- Date: 2026-12-05
- Incoming branch: `New-data`
- Capture session: `session-2026-12-05T04-42-04-577Z`
- Source capture: `egp-game-source-2026-12-05T04-43-36-488Z-part-01.txt` and `part-02.txt`
- Calibration: `egp-income-calibration-session-2026-12-05T04-42-04-577Z.txt`
- Diagnostic: `egp-diagnostic-report-session-2026-12-05T04-42-04-577Z.txt`
- Session log: `egp-automation-log-session-2026-12-05T04-42-04-577Z.txt`
- Comparison baseline: Analysis 012 / 015 main bundle `index-BklVzDTD.js`

## 1. Incoming file inventory and correct source identity

The owner uploaded the new capture files at the root of branch `New-data`, not inside the subsequently created `incoming/` folders. The files are present and were read directly from the branch.

The new source export manifest identifies the live main script as:

- URL: `/assets/index-DJJ2hNZz.js`
- Raw source SHA-256: `b20d35343318afa7dc769197b42526578bb88f478317c60e065717df1b938938`
- Exported (redacted) text SHA-256: `ab29bda9411c7351e1bc7587b9769f1132c7cac834bd3af5468824daf32d57df`
- Manifest source character count: 1,414,393

This is not the previous main bundle. Analysis 015 recorded the prior `index-BklVzDTD.js` raw SHA-256 as `87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4`. The separate root file `index-BklVzDTD.js` on `New-data` is the old baseline, not the current live script. Do not mistake it for the post-update capture.

The current export contains two inline scripts and five external resources (main JS, CSS, JSX runtime, Workbox helper and GlobalChatDrawer). It does not contain the 22 lazy-loaded feature chunks listed in the new main bundle's dependency map.

## 2. Calibration report result — incomplete by design, not a valid income calibration

The report was generated at `2026-12-05T04:45:45.587Z`.

- Local save structural check: valid.
- Source compatibility: `needs_revalidation`; source status: `baseline_unverified`.
- Saved passive income: unavailable (`null`).
- Base passive model: invalid because source passive parameters are unavailable.
- Global income model: invalid and incomplete because global parameters are unavailable.
- Effective income model: invalid because required inputs are incomplete.
- One external runtime value was observed: company dividend/sec = 15,575; clan income percentage = 0.
- Flash state was not validated.
- No visible income lines were captured.

Therefore the report cannot reconcile saved passive income with reconstructed income and must not be used as a calibrated baseline. The value 15,575 is one observed runtime input only, not the player's complete passive income.

## 3. Source-guard and diagnostic findings

The diagnostic records:

- Main bundle does not match the old baseline; source compatibility remains `needs_revalidation`.
- Formula probe status: `review_required`; 16 formula probes changed or no longer match their old anchors.
- All 11 economic/action adapters require revalidation; verified count is 0/11.
- 22 known lazy resources were not observed in this session; one required resource was not observed.
- Three newly observed script paths were not in the old resource baseline: `GlobalChatDrawer-DXzhLspX.js`, `index-DJJ2hNZz.js`, and `workbox-window.prod.es5-Bd17z0YL.js`.
- Semantic revalidation is false because the required resource set and formula structure are not yet fully verified.

The diagnostic's `changedSincePreviousScan:false` only means no change occurred between the two scans in this same session. It does not mean the new game matches the old baseline.

## 4. Confirmed economic changes from direct old/new main-bundle comparison

### 4.1 Global temporary-boost multiplier

The additive base terms remain visible (cashback, VIP item effects, Whale Pass and clan income percentage), but the four temporary boost factors and their combined cap changed:

| Component | Previous | Current |
|---|---:|---:|
| Timed factor 1 | 1.20 | 1.18 |
| Timed factor 2 | 1.35 | 1.28 |
| Timed factor 3 | 1.22 | 1.18 |
| Timed factor 4 | 1.30 | 1.24 |
| Combined timed-factor cap | 1.85 | 1.65 |
| Penalty factor | 0.55 | 0.55 |

The exact UI/event-to-factor mapping is not asserted here; the values are recorded in source order.

### 4.2 Tax brackets were substantially reworked

All values below are direct source literals. Amounts are EGP. Idle-cash rate is the source's per-minute rate; operating overhead is a rate.

| Tier index | Current net-worth threshold | Current idle allowance | Current idle rate | Current overhead |
|---:|---:|---:|---:|---:|
| 0 | 0 | 500,000 | 0 | 0% |
| 1 | 350,000 | 1,000,000 | 0.0003 | 4% |
| 2 | 3,500,000 | 4,000,000 | 0.0005 | 7% |
| 3 | 35,000,000 | 20,000,000 | 0.0008 | 11% |
| 4 | 250,000,000 | 80,000,000 | 0.0012 | 15% |
| 5 | 1,500,000,000 | 350,000,000 | 0.0016 | 19% |
| 6 | 8,000,000,000 | 1,500,000,000 | 0.0020 | 23% |
| 7 | 35,000,000,000 | 5,000,000,000 | 0.0025 | 27% |
| 8 | 100,000,000,000 | 15,000,000,000 | 0.0030 | 31% |
| 9 | 250,000,000,000 | 30,000,000,000 | 0.0036 | 35% |

The old table had very different high-tier thresholds and allowances (including scientific-notation values up to `1e63`); the new table now ends at 250 billion EGP. Several tier names and the high-tier progression also changed. The complete previous literals remain in the old source baseline and must not be overwritten.

### 4.3 Tax calculation changed, not just the bracket table

Previous formula:
- Idle-cash tax was calculated as taxable idle cash × effective idle-cash rate / 60.
- Operating overhead was capped at 58% of the rate input.

Current formula:
- Operating overhead is capped at 55% of the rate input.
- The raw idle-cash tax is calculated separately.
- Actual idle-cash tax is capped by the minimum of (a) raw idle-cash tax, (b) 35% of the passive-income input, and (c) passive income remaining after operating overhead.
- Total drain is the capped idle-cash tax plus operating overhead.

This is a material protection against tax drains exceeding the available passive-income amount. It changes the economics of holding idle cash and must be reflected in future net-income/ROI calculations.

### 4.4 Cashback card tier table changed

| Tier | Old threshold | Current threshold | Old cashback | Current cashback | Old gold grams | Current gold grams |
|---|---:|---:|---:|---:|---:|---:|
| Classic Meeza | 0 | 0 | 0% | 0% | 1 | 1 |
| Bronze Plus | 85,000 | 75,000 | 1% | 1% | 3 | 3 |
| Gold | 750,000 | 600,000 | 2.5% | 2.5% | 10 | 10 |
| Platinum | 18,000,000 | 8,000,000 | 4.5% | 4% | 30 | 25 |
| Titanium | 450,000,000 | 75,000,000 | 7% | 6% | 120 | 80 |
| World Elite | 10,000,000,000 | 500,000,000 | 10% | 8% | 400 | 250 |
| Royal Diamond | 110,000,000,000 | 3,000,000,000 | 13% | 10.5% | 1,200 | 700 |
| Sovereign Emerald | 750,000,000,000 | 15,000,000,000 | 16% | 13% | 3,200 | 1,800 |
| Nile Imperial | 3,200,000,000,000 | 50,000,000,000 | 19% | 15.5% | 7,500 | 4,000 |
| Imperial Black | 15,000,000,000,000 | 150,000,000,000 | 22% | 18% | 18,000 | 8,500 |

The cashback rate and required gold amount were reduced for the higher tiers; several wealth thresholds were also sharply reduced. The current final tier label is `Imperial Black` (the old source used `Imperial Black 12T`).

### 4.5 Company dividend policy constants

The three visible dividend policy entries still contain the same founder/public rates in both main bundles:

- Growth: founder 42%, public 16%.
- Balanced: founder 56%, public 24%.
- Generous: founder 70%, public 32%.

This only confirms the policy table literals. It does not establish that all company payout handlers, database RPCs, or lazy company-panel logic are unchanged.

### 4.6 Passive base formula — no confirmed change in the inspected main-bundle expression

The inspected expression still combines project income multiplied by the passive-synergy level factor, owned company-stock dividends, and nonnegative external company dividends. The synergy remains +5% per level in the visible expression. This is a narrow main-bundle comparison, not a complete validation of all income modifiers.

## 5. Lazy-loaded source still missing

The new main bundle's dependency map names 22 feature chunks, including company panel, financial summary, tax/stages, auction, daily rewards and VIP store. Those chunks were not included in this capture. The diagnostic independently records all 22 as `notObserved`.

Consequently, the following remain unverified from the post-update source:
- Company founding, operating-cost, maintenance, share and dividend action handlers.
- Full tax UI inputs and any tax-profile state migrations.
- Auction/relic catalogue and purchase effects.
- VIP/Whale Pass/royal-luxury details.
- Daily rewards and other lazy-loaded event handlers.
- The complete live income label/state reconciliation.

## 6. Automation safety decision

- Do not use the old income, tax, cashback or global-boost constants as current.
- Keep all 11 source-dependent adapters disabled pending revalidation.
- Do not execute company founding, upgrades, purchases, sales, trading, tax-policy changes or other financial actions.
- Loans remain excluded by the owner's strategy.
- No source-change adaptation phase is being implemented early; this report is the evidence-driven revalidation step only.

## 7. Next evidence needed

A fresh source capture should be taken after opening the game's lazy-loaded feature areas (especially Companies, Financial Summary, Stages/Tax, Auction, Daily Rewards and VIP Store), then exporting game sources again. This should allow the exporter to include chunks that are loaded only after those views are visited. A new income calibration report should be generated after the updated source is fully observed and the observer has been revised to recognize the new bundle.

The current calibration TXT is retained as evidence of the failed/incomplete calibration attempt; it is not discarded or treated as a baseline.
