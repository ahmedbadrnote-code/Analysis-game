# Analysis 021 — cloud save, hydration and server-truth reconciliation

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source region: approximately 756,000–775,000.

## 1. Save transport

The signed-in cloud-save path uses the Supabase RPC `save_player_progress`. The client packages:
- Serialized save data (`p_save_data`)
- A version marker payload (`p_payload`)
- Net worth, total earned and daily earned
- Prestige count, display name, photo URL and card-tier label
- Day key, leaderboard-sync flag and schema version

The regular save function `Je(force)` refuses to save when the player is missing/anonymous, data is not loaded (unless forced), the app is in a protected state, the browser is offline, or an anti-cheat guard is active. It checks the cloud state first if cloud hydration is not complete. It blocks stale local overwrite when local total-earned falls below 95% of the known cloud total-earned at the same or lower bankruptcy count.

The RPC has a 10-second timeout wrapper. A returned `ok:false` is treated as a failed save; server-returned gem and Whale Pass fields may still be reconciled. On successful RPC response, the client updates its last-saved signature/time and cloud-sync status to `saved`.

## 2. Emergency page-hide save is weaker evidence

The separate page-hide / visibility-hidden path `qe()` uses `fetch(...save_player_progress...)` with `keepalive:true`, but it does not await the response; it catches network rejection and updates its local last-attempt timestamp/signature immediately. Therefore the fact that this path was attempted is **not** proof the server persisted the save.

The regular awaited save and its returned status are stronger evidence. A bot must not infer a successful cloud write from a local state change or from the keepalive path being initiated.

## 3. Cloud hydration and conflict handling

On authenticated startup, the client fetches candidate cloud rows, parses payload/save_data, selects a best cloud state using bankruptcy count and score/total-earned, and hydrates the local state. It records owner UID and cloud metadata. If the local owner UID differs, it treats the local save as belonging to another account and may replace it. If local progress appears materially ahead, the client schedules a forced cloud save rather than blindly replacing it.

The save system also tracks a compact state signature and avoids redundant saves. Server-returned gem and Whale Pass entitlement fields are synchronized separately from the local serialized game state.

## 4. Automation consequences

1. The observer must display account/auth status and cloud-sync status separately from local balance.
2. A mutation is not durable until the regular save path reports success or a fresh authenticated hydration returns the changed field.
3. If cloud status is `syncing`, `error`, offline, or unknown, the action scheduler must pause further spending actions.
4. Do not trigger a second spend after a timeout or ambiguous result. Rehydrate/reconcile first.
5. Never write directly to localStorage or invoke `save_player_progress` independently. Let the game's own save mechanism preserve its guards, schema, entitlement sync and conflict logic.
6. Do not use page-hide keepalive attempt as transaction confirmation.
7. The browser tab must remain alive for normal scheduling; pagehide and background throttling remain platform limitations.

## 5. Evidence limits

The JavaScript bundle exposes client behavior and RPC names/arguments, not the database function implementation, RLS policy, SQL constraints or transaction internals. This report does not claim to have inspected the server-side implementation of `save_player_progress`. No save RPC was executed during analysis.
