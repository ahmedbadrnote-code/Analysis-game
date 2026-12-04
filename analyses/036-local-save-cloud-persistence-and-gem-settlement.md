# Analysis 036 — Local save, cloud persistence and gem settlement trace

- Date: 2026-12-04
- Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt` (verified live extraction; main bundle matches the Analysis 012 baseline).
- Scope: trace the game's local save writer, cloud hydration/save flow, authenticated identity checks and the free-gem RPC wrapper. This is static client-source analysis; no account was accessed and no RPC was called.

## 1. Local save writer — confirmed

The main game component defines:
- `kf = "egp_empire_save_v1"`: primary local save key.
- `Af = "egp_empire_save_backup_safe_v1"`: backup key.
- `Mf = "egp_empire_last_active_ms_v1"`: last-active marker.
- `Pf(uid) = "egp_empire_save_uid_" + uid`: per-user save key.

The save callback `xn(state, force)` normalizes state through `lr`, compares old/new normalized state through `mr`, serializes through `_r`, then writes the primary key and last-active timestamp. It writes the backup and per-user key when forced or when the started game has a qualifying state change and an authenticated UID reference is present.

A timer checks for state-object changes every 8 seconds while the document is visible and calls the same save callback. Page-hide/visibility handling also invokes the local save callback. These are local browser writes, not proof of cloud durability.

## 2. Cloud identity and hydration — confirmed client behavior

The cloud hook obtains a Supabase session with `Y.auth.getSession()` and subscribes to `onAuthStateChange`. It derives the current user through `Yu(session.user)`, retains the access token in memory, and treats anonymous users separately.

Cloud hydration calls `load_my_cloud_save`. If that RPC is unavailable through the recognized fallback path, the client queries `user_saves` using the authenticated user's ID and may inspect a limited set of rows associated with that user. It parses candidate cloud states, compares bankruptcy count and wealth/earned metrics, then chooses a candidate for restoration.

The client also reads `egp_empire_save_owner_uid_v1` as a local owner marker to decide whether the local state should be replaced during hydration. This marker is not an authenticated identity proof: it is browser storage and can be stale or modified. The current authenticated Supabase session is the relevant identity source.

## 3. Cloud save — two materially different paths

### Awaited RPC path

The normal cloud save callback `Je(force)` checks that a non-anonymous authenticated user exists, cloud hydration has completed, the page is eligible/online, and anti-cheat/save guards permit the operation. It packages the save with `Ke` and awaits `Y.rpc("save_player_progress", payload)`.

It treats RPC errors as failure and explicitly handles a returned object with `ok === false` as rejection. A successful awaited response updates sync bookkeeping and status. This is the strongest client-visible save confirmation found, although SQL/RPC implementation and backend durability guarantees were not present in the extraction.

### Page-hide keepalive path

The separate `qe()` path sends a direct `fetch` to the REST RPC endpoint with `keepalive: true` and the in-memory access token. It does not await or inspect the response; it records local attempt bookkeeping after dispatch. This is best-effort delivery only and must never be treated as confirmed persistence.

The UI's sync state and a fresh cloud hydration are stronger evidence than local save timestamps or a dispatched keepalive request.

## 4. Stale-cloud protection — confirmed client behavior

Before the first cloud overwrite, the client hydrates cloud state and compares it with local state. It records cloud bankruptcy/earned baselines and blocks some stale local overwrites, including a guard where local total-earned falls below 95% of the previously observed cloud total-earned when bankruptcy count has not advanced.

This is a client-side protection, not proof of server-side enforcement. The actual `save_player_progress` SQL/RPC body, grants and RLS policies remain unavailable.

## 5. Free gem settlement — confirmed wrapper, backend unknown

The helper `Sd(amount, source)`:
- floors/clamps the requested amount and returns a no-op success for non-positive values;
- refuses offline/quota-paused calls;
- obtains a Supabase session and requires a user ID that is not anonymous;
- calls `claim_free_game_gems` with `p_amount` and a bounded `p_source`;
- returns null on RPC error/exception, otherwise returns the server response object when present.

The daily streak callback mutates and persists its local reward state first. If the reward includes gems, it separately calls `Sd(gems, "daily_streak")`; only when the response contains a finite `gems` value does it replace the local gem balance and persist again.

Therefore, local streak mutation is not proof that gems were credited. The server response is the relevant client-visible settlement signal. SQL logic, duplicate protection, amount caps and atomicity are still unknown.

## 6. Automation consequences

1. Keep the current observer read-only. Reading `egp_empire_save_v1` proves only that a local payload exists.
2. Never infer account identity from `egp_empire_save_owner_uid_v1` or company-cache owner metadata.
3. Never treat the page-hide keepalive dispatch as a successful cloud save.
4. A future trusted snapshot needs a current authenticated user identity, completed cloud hydration, an explicit successful awaited save response or a fresh server read, and a timestamp/freshness policy.
5. After a timeout or ambiguous RPC outcome, reconcile by fresh server read before any retry. Do not blindly replay gem or financial operations.
6. Do not call `claim_free_game_gems` directly from the bot. If a free reward is eventually automated, use the game's supported UI flow and verify the server response and refreshed balance.
7. No live game action, save RPC or gem RPC was executed during this analysis.

## 7. Confidence and unresolved evidence

| Item | Finding | Confidence |
|---|---|---|
| Local save key and backup | Exact constants and writer found | High |
| Local save cadence | Visible 8-second change detector plus page lifecycle callbacks | High |
| Auth identity source | Supabase session user, anonymous flag | High |
| Cloud hydration RPC | `load_my_cloud_save` plus `user_saves` fallback | High for client path |
| Awaited cloud save | `save_player_progress` awaited with error/`ok:false` handling | High for client path |
| Keepalive cloud save | Fire-and-forget request; response ignored | High |
| Gem credit wrapper | `claim_free_game_gems` arguments/session checks/response path | High for client path |
| Server atomicity, RLS and duplicate protection | SQL definitions not present | Unknown |
| Actual server durability after success | Backend implementation not present | Unknown |

**Bottom line:** local save, cloud save attempt, confirmed awaited cloud response and fresh server hydration are four different evidence levels. The automation must preserve that distinction. No persistence or identity gate can currently be satisfied by the local-only observer.
