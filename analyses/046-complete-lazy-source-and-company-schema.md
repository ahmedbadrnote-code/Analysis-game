# Analysis 046 — Complete lazy-source capture and company schema (2026-12-05)

## Capture integrity

- Uploaded file: `incoming/game-source/egp-lazy-source-2026-12-05T05-05-51-117Z.txt` on `main`.
- Git blob SHA: `e5587f3a330517445efe53148950fcf01f2336b1`.
- Export header reports: 22 expected, 22 downloaded, 0 failed.
- Parsed file sections: exactly 22 unique JavaScript resources; all 22 have a `STATUS: DOWNLOADED` section.
- The lazy chunks import the same current main bundle, `./index-DJJ2hNZz.js`, previously identified in Analysis 017. This ties the lazy capture to the updated bundle family, not the old `index-BklVzDTD.js` baseline.
- The export is a concatenated/redacted text capture; its Git blob SHA is not the raw SHA-256 of the original live JavaScript assets.

## Company panel: verified data shape

Source: `PlayerCompaniesPanel-DOcoykhS.js`.

The company panel receives a distinct `companyEnhancements` map, defaulting to an empty object, and reads a company's enhancement state by company ID:

```js
companyEnhancements: Le = {}
const companyState = Le[company.companyId] ?? defaultCompanyState
```

The company enhancement keys explicitly present in the UI catalogue are:

| Key | Arabic label | UI-described effect |
|---|---|---|
| `productLv` | المنتج والبحث | +14% revenue; unlocks tenders |
| `marketingLv` | التسويق والانتشار | +11% total revenue |
| `efficiencyLv` | كفاءة التشغيل | -7% salary cost |
| `legalLv` | القانون والأمان | +6% health; reduces contract risks |

These are UI hints/catalogue descriptions, not yet a complete proof of the underlying per-level formula, stacking, caps, or costs. The actual company-finance helper `pe(...)` is supplied through the main bundle import graph; this lazy panel calls it but does not define it in this chunk.

The separate default company-management state includes:
- `hqLevel`
- `branches`
- `executives`
- `activeDecision`
- `decisionCooldownUntilMs`
- `dividendPolicy`
- `lastClaimedDividendAtMs`
- `activeContract`
- `completedContractsCount`
- `lastContractAtMs`
- `shareBuybacksCount`

Do not merge these management fields into the four-level enhancement object. The UI looks up the enhancement state with `Le[companyId]`; the panel separately uses the company-management state for headquarters, branches, executives, decisions, contracts and dividend policy.

The company panel also exposes callbacks for founding, hiring, upgrading, risky expansion, bailout, maintenance, share issuance/buybacks, HQ upgrades, branches, decisions, dividend policy, executives, contracts, promotion/healing, and stock trading. Their presence in the UI is not proof that any of those handlers are safe or verified for automation.

## Financial and tax UI chunks

- `FinancialSummaryModal-qDmFQLNN.js` is a presentation consumer of normalized financial fields such as `grossPassivePerSec`, `netPassivePerSec`, `autoProjectsPerSec`, `companiesDividendsPerSec`, `incomeTaxPerSec`, `idleCashTaxPerSec`, `loanDragPerSec`, and `taxProfile`. It does not establish the source calculation that produces these fields.
- `StagesAndTaxModal-BnTnU2zA.js` consumes `taxProfile`, including `idleCashTaxPerSec`, `operatingCostPerSec`, `effectiveOverheadRate`, `idleCashAllowance`, bracket metadata and investment-shield fields. It displays policy selection and stage/tax information; the underlying tax calculation remains in the main bundle.
- Therefore these lazy chunks improve the known UI/data contract but do not, by themselves, revalidate the changed tax and income formulas recorded in Analysis 017.

## Other captured resources

The 22 sections are:
1. `AdminAnalyticsModal-BMC3uCTX.js`
2. `jsx-runtime-d5rYQebX.js`
3. `activity-DKE-QuVC.js`
4. `award-C7K9Hdx3.js`
5. `ClanSideDrawer-DZK9utNd.js`
6. `ClanEmblem-QmEkA2Xs.js`
7. `ClansPanel-iTsPmhfB.js`
8. `circle-plus-DS-JiNzp.js`
9. `DailyRewardsModal-CWlSvQRQ.js`
10. `EmpireAuctionPanel-CkirLpma.js`
11. `FinancialSummaryModal-qDmFQLNN.js`
12. `GlobalChatDrawer-DXzhLspX.js`
13. `PlayerCompaniesPanel-DOcoykhS.js`
14. `PlayerProfileModal-BAnGvCNF.js`
15. `image-B5FD_qxz.js`
16. `PrivateChatModal-BsrvOwuN.js`
17. `ReferralInviteModal-DmxkS0Mf.js`
18. `SupportAndShareModals-CEdNO7qd.js`
19. `phone-call-CBzGZADj.js`
20. `StagesAndTaxModal-BnTnU2zA.js`
21. `VaultOpeningModal-C2IbsrhP.js`
22. `VipStoreModal-BMZZbC5n.js`

## Impact on automation

- The missing-lazy-chunk evidence gap from Analysis 017 is resolved for this 22-resource set: the new export reports 22/22 downloaded and the parser found all 22 sections.
- This does **not** mean all game resources are now covered: the export only captures the listed resources, and source dependency maps may contain additional/later lazy resources.
- This does **not** automatically verify any of the 11 source-dependent adapters. The source-dependent calculation and mutation handlers still need to be traced through the new main bundle and any relevant API/data layer.
- The four enhancement field names and the separation of enhancement state from management state are now source-supported and can be used to correct the observer/data model. Do not invent an `enhancements` nested object or assume old field aliases.
- No gameplay action was run. Loans remain excluded from the economic strategy. No adapter is re-enabled by this analysis alone.

## Next steps

1. Trace the new main-bundle company helper `pe(...)` and the actual source handlers that write `productLv`, `marketingLv`, `efficiencyLv`, and `legalLv`; capture exact costs, level caps, multipliers, and side effects.
2. Inspect the data-loading/persistence path that constructs `companyEnhancements` and the company management state, then update the observer schema with strict validation and no guessed aliases.
3. Revalidate company founding, hiring, upgrade, maintenance, branch, contract and dividend adapters individually against the current source.
4. Re-run income calibration against the recognized current bundle and compare observed runtime values with reconstructed calculations.
5. Keep execution disabled until the complete source path, adapter preconditions, and post-action verification are demonstrated. Adaptive source-change handling remains the final roadmap phase.

## Status

- Lazy export integrity: 22/22 downloaded, 0 failed.
- Company enhancement keys: 4 identified.
- Enhancement-vs-management state separation: confirmed in the UI contract.
- Exact enhancement formulas/costs/caps: pending main-bundle and handler tracing.
- Tax/income formula revalidation: pending.
- Source-dependent adapters verified by this analysis: 0.
- Gameplay execution: disabled.
