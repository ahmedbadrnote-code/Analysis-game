# Analysis 060 — social economy: robbery, cash gifts and player interactions

Date: 2026-12-04
Branch: `automation-v1`
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, social actions around offsets 787,142–796,796 and incoming interaction settlement around 888,000–892,000.
User scope update: loans are excluded; robbery, gifts and financial interactions with other players are included.

## 1. Robbery — source mechanics

The game requires an authenticated non-anonymous player and an internet connection. It rejects self-targeting, active target shields, and the ordinary per-target cooldown. It fetches the target profile again before the attempt and checks the shield again.

The source success chance is composed from:
- Base chance: 38%.
- Attacker's owned luxury count: +1.5 percentage points per owned luxury, capped at +14 points. The count includes owned luxury assets and royal luxury IDs.
- Active scouting against the target: +6 points.
- Target's owned luxury count: −2.5 points per luxury, capped at −14 points.
- Target Royal Vault VIP: −16 points.
- Target clan defense: subtract its stored defense fraction, capped at 14 points.
- Revenge: +25 points and bypasses the ordinary shield/cooldown checks, but consumes a revenge ticket.
- A further DDA adjustment is added from the player's robbery-loss behavior state. The exact `Pn` helper was subsequently located near source offset 342,916: 0 losses = 0 points; 1 = +5 points; 2 = +16 points; 3 = +26 points; 4 or more = +32 points.
- Final chance is capped at 88%.

Loot bounds:
- Visible target cash basis = max(10,000, visible cash or 22% of target net worth).
- Attacker net-worth cap = max(50,000, 18% of attacker net worth).
- Attacker loot cap = max(500,000,000, 15% of attacker net worth).
- Loot ceiling is the minimum of the attacker loot cap and the smaller of 15% of visible target cash basis and the attacker net-worth cap.
- Minimum loot is max(2,000, floor(35% of the loot ceiling)), capped at the ceiling; maximum loot is max(2,000, loot ceiling).
- On failure, the fine is min(10% of attacker cash, max(2,500, floor(50% of minimum loot))).

The source draws success randomly. Expected value therefore uses probability-weighted average loot on success minus probability-weighted failure fine. Revenge-ticket shadow cost must be supplied to the model; a ticket is not treated as free.

Ordinary attempts have a 10-minute per-target cooldown. The model also blocks a target whose shield or cooldown is still active. The UI may have other cooldown/anti-abuse guards.

## 2. Cash gifts — not a direct profit action

Sending a gift requires an authenticated account, internet access, a different target, at least 1,000 EGP and sufficient cash. It writes a `gift` interaction and then locally debits the sender.

The sender receives a 20-minute shield as a benefit, but the gift itself is a cash outflow, not income. The calculator reports its cost and shield duration separately; it does not fabricate a monetary value for protection.

Received gifts are credited to the recipient's cash balance and included in the incoming interaction accounting. They are not predictable recurring income and must never be budgeted as guaranteed cashflow.

## 3. Incoming and outgoing player interactions

The inbox reads recent `player_interactions` addressed to the logged-in profile, ordered newest first. It is fetched only when the user is authenticated, online and the backend is available. The local game state deduplicates processed interaction IDs and keeps a rolling window of 60 IDs.

Incoming settlement:
- Gift: full positive amount is credited.
- Successful robbery against the player: a loss is applied, capped at 5% of current cash; Royal Vault reduces that loss by 75%. The player receives a protective shield.
- Failed/blocked robbery against the player: the attacker's fine is credited as compensation when the interaction carries a positive amount.

The model reports gift receipts, blocked-robbery compensation and successful-robbery losses separately, then calculates their net cash effect.

## 4. Offline save versus online social actions

The screenshot supplied by the user shows the game's explicit offline-local-save banner. The source confirms the implementation: the save callback writes `egp_empire_save_v1`, the safe backup `egp_empire_save_backup_safe_v1`, and a per-user save key to localStorage; it also records the last-active timestamp. A visible-page interval checks state every 8 seconds and writes changed state, while the pagehide handler flushes a save. This is a real local persistence path, not merely a UI message. The cloud-sync hook listens for the browser's `online` event and retries hydration/saving when connectivity returns; cloud writes go through the `save_player_progress` RPC, with stale-overwrite checks against the best cloud state. Thus the user-described local-first, reconnect-sync flow is supported by the extracted source. It does not mean player-to-player interactions can execute offline: the source explicitly rejects offline robbery and cash gifts, and the inbox fetch returns early while offline.

The automation architecture therefore distinguishes:
- Local game progress and local-save continuity: can remain available offline when the local observer confirms a valid local snapshot.
- Player-to-player actions and incoming interaction synchronization: online-only; queueing or replaying them blindly risks duplicate or stale transactions.
- Reconnection: reconcile local save and interaction IDs before any new online action. Do not replay a social action merely because its local UI did not receive a response.

## 5. Implementation

Added `automation/social-core.mjs`:
- `estimateStealOutcome`: source-aligned success chance including exact DDA tiers, loot bounds, expected loot, failure fine, expected net cash, cooldown/shield/revenge gates.
- `evaluateCashGift`: affordability, 1,000 EGP minimum, 20-minute shield and explicit negative cash delta.
- `summarizeIncomingSocialCash`: deduplicated incoming gifts, blocked-robbery compensation and successful-robbery losses.

All outputs remain advisory with `automationEligible: false`. No robbery, gift or player interaction was executed.

## 6. Exclusions and next steps

Loans remain completely excluded. Robbery, gifts and player-to-player financial interactions are now in scope. The DDA helper is now traced and reproduced. Next, validate transaction-level cooldown/uniqueness behavior and integrate social candidates into the common investment ranking engine. Gift sending should only be considered as a defensive action when the shield's measured avoided-loss value exceeds the cash outflow; it must not be ranked as income.

## 7. Verification

GitHub Actions run [#197](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47345777177) completed successfully after adding the exact DDA tiers:
- 95 tests passed, 0 failed.
- Source syntax checks passed.
- Browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.
