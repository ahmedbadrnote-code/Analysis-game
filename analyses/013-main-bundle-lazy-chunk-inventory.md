# Analysis 013 — Main bundle lazy-chunk inventory and live deployment handoff

## Purpose
Continue from Analysis 012 without repeating the core-engine analysis. This report inventories the lazy-loaded JavaScript dependencies declared by the main bundle already stored in this repository and prepares the next evidence-gathering step.

## Evidence inspected
- Repository artifact: `index-BklVzDTD.js`
- Git blob SHA: `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
- Exact stored content length: 1,395,736 characters.
- Vite dependency map: `__vite__mapDeps`, initialized from `m.f`.
- Extraction method: parse the literal `assets/*.js` entries in the dependency-map array. This is a static inventory from the repository artifact, not a live-network fetch.

## Discovered dependency list (22 entries)

| # | Asset filename | Initial classification |
|---:|---|---|
| 1 | `AdminAnalyticsModal-CkNpUyVJ.js` | Admin analytics |
| 2 | `jsx-runtime-d5rYQebX.js` | Shared React JSX runtime |
| 3 | `activity-DKE-QuVC.js` | Shared activity/icon dependency (exact role to confirm) |
| 4 | `award-C7K9Hdx3.js` | Shared award/icon dependency (exact role to confirm) |
| 5 | `ClanSideDrawer-bJbnqsGs.js` | Clan side drawer |
| 6 | `ClanEmblem-BuhiUnY-.js` | Clan emblem |
| 7 | `ClansPanel-CBySRFNG.js` | Clans panel |
| 8 | `circle-plus-DS-JiNzp.js` | Shared icon dependency |
| 9 | `DailyRewardsModal-DkXP8jdX.js` | Daily rewards |
| 10 | `EmpireAuctionPanel-CES066ZY.js` | Empire auction |
| 11 | `FinancialSummaryModal-BKksFdaa.js` | Financial summary |
| 12 | `GlobalChatDrawer-CrU9ijyt.js` | Global chat |
| 13 | `PlayerCompaniesPanel-CHUmmaJG.js` | Player companies |
| 14 | `PlayerProfileModal-Cz-qjecW.js` | Player profile |
| 15 | `image-B5FD_qxz.js` | Shared image dependency |
| 16 | `PrivateChatModal-DYZyJ9cG.js` | Private chat |
| 17 | `ReferralInviteModal-Dz9RHdfd.js` | Referrals |
| 18 | `SupportAndShareModals-Cmw-WaJz.js` | Support/share |
| 19 | `phone-call-CBzGZADj.js` | Shared phone/call dependency |
| 20 | `StagesAndTaxModal-CxPXVCK0.js` | Stages and tax |
| 21 | `VaultOpeningModal-vkPR9OOL.js` | Vault opening |
| 22 | `VipStoreModal-C1R8W5vV.js` | VIP store |

The initial classifications above are based on filenames only. Actual code behavior, exports, call sites, RPC calls, and server authority must be verified by inspecting each chunk.

## Important distinction
The supplied game URL was opened, but the available page reader returned no HTML lines. A direct attempt to open the stored bundle URL through the web reader was inaccessible. The browser connector also reported that no originating connected-browser context was available.

Therefore:
- The 22 filenames are confirmed in the repository's stored main bundle.
- They are **not yet confirmed to be the exact currently deployed asset set** at `https://egp-empire.pages.dev/`.
- Do not label them as live-current until the browser's own loaded script URL and fetched dependency responses are checked.
- The older remembered filename `index-C_fJqrUY.js` and the separately observed `index-BAqDD0_h.js` belong to earlier extraction contexts; neither should be substituted for the repository's current Analysis 012 artifact without verification.

## Next evidence required
Use the game's own browser context (Eruda Console) to:
1. Read the actual loaded `script[type="module"]` URL(s).
2. Fetch the active main bundle from that exact URL.
3. Extract its literal Vite `assets/*.js` dependency map.
4. Fetch the 22 dependencies relative to the active bundle URL, recording HTTP status, final URL, content type, byte length, and SHA-256 for each.
5. Download a single ZIP or text manifest plus the individual source files for upload into this repository.
6. Compare the active live bundle hash and filenames with Analysis 012 before treating any chunk as a new version.

Do not modify localStorage, trigger game actions, call game RPCs, or execute automation during this analysis workflow.

## Status
- [x] Re-read repository README and current project status.
- [x] Re-read Analysis 012 and verified the main bundle SHA/length.
- [x] Extracted the 22 dependency filenames from the stored main bundle.
- [x] Recorded the inventory and live-verification limitation.
- [ ] Verify active live main bundle identity from the game browser.
- [ ] Fetch and archive the 22 live dependencies.
- [ ] Analyze relevant chunks one by one, preserving exact source identity and chronological comparison.
- [ ] Continue analysis only; wait for explicit «خلصت» before automation design or implementation.
