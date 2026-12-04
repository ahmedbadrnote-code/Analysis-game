# Analysis 010 — EGP Empire Blueprint V8: Gem Codes, Promos, RPCs & Secret Rewards

## Source and extraction limits

- Script URL: https://egp-empire.pages.dev/assets/index-BklVzDTD.js
- Reported bundle size: 1363.0 KB.
- The supplied extraction is a collection of targeted minified-code windows and symbol inventories, not the complete JavaScript bundle or database schema.
- Earlier scans were reported around 1725.8 KB (V5/V6/V7) and 1735.5 KB (V6 God Mode). V8 is 362.8 KB smaller than 1725.8 KB and uses a different asset filename. This is a materially different bundle/extraction, but size and filename alone do not establish deployment chronology, deleted features, or a complete replacement.
- The scan lists 16 Supabase RPC names and 21 table names. Treat these as the extracted client-visible inventory, not proof that the backend contains exactly and only these objects.

## 1. Supabase RPC inventory (16)

1. acquire_player_company
2. claim_free_game_gems
3. delete_my_account_data
4. get_admin_dashboard_summary
5. load_my_cloud_save
6. migrate_my_vip_entitlements
7. place_empire_auction_bid
8. redeem_public_promo_code
9. redeem_store_code
10. reset_player_bankruptcy
11. save_player_progress
12. sell_player_company
13. send_global_chat_message
14. spend_gems
15. sync_my_public_profile
16. trade_player_company_shares

The supplied excerpts directly show client calls to redeem_public_promo_code and redeem_store_code. The other RPC names are inventory evidence only in this submission; their arguments, return schemas, authorization and effects are not established here.

## 2. Supabase table inventory (21)

1. clan_invites
2. clan_messages
3. clan_wars
4. clans
5. compensation_codes
6. empire_auctions
7. friend_requests
8. globals
9. leaderboard_alltime
10. leaderboard_daily
11. player_companies
12. player_interactions
13. player_profiles
14. public_leaderboard_alltime
15. public_leaderboard_daily
16. public_player_profiles
17. referrals
18. user_saves
19. vip_codes
20. vip_entitlements
21. vip_orders

The excerpts show some direct reads/updates against vip_orders, vip_codes, compensation_codes and vip_entitlements. No complete schema, constraints, indexes, triggers, grants or RLS policies were supplied.

## 3. Public promo-code redemption

A client-side function calls Supabase RPC redeem_public_promo_code with p_code.

Observed preconditions and behavior:
- The code is rejected as not_found when its normalized/local value has fewer than 4 characters.
- Requires navigator.onLine when navigator is available.
- Stops when the local quota guard Z() is active, returning quota_paused.
- Reads the current Supabase session and requires a user ID.
- Rejects anonymous sessions with auth_required.
- Calls Y.rpc("redeem_public_promo_code", {p_code: code}) through a 10-second timeout wrapper.
- If the RPC is missing (Postgres code 42883, PostgREST code PGRST202, or a matching error message), returns rpc_missing / rpcMissing:true.
- Other RPC/network failures return network_error; successful object responses are returned to the caller after ud().

This proves the client-side call path and its prechecks, not the server's code validation, reward calculation, one-time enforcement, expiry rules or transaction atomicity.

## 4. Store and compensation-code redemption

A separate client flow calls redeem_store_code with p_code, also through a 10-second timeout wrapper.

Observed client behavior:
- Applies rv() normalization to the entered code.
- Requires at least 6 characters.
- Requires an online connection and a clear quota guard.
- Sets a busy state and clears the prior status before calling the RPC.
- A missing/negative/non-object response is treated as failure.
- already_redeemed receives a distinct message; the user-facing text distinguishes COMP-prefixed compensation codes from ordinary store codes.
- On success, reads server_gems from the response.

### Compensation response

When response is_compensation is true, the client extracts:
- cash_amount, clamped to a nonnegative number;
- gems_amount, clamped to a nonnegative number;
- note, converted to a string;
- comp_code_id, with a local fallback label if absent;
- server_gems.

It then reports the compensation as successfully activated and returns a structured result with isCompensation:true, compCodeId, cashAmount, gemsAmount, serverGems and note. This excerpt does not show the client directly crediting cash or gems in this branch; it relies on the server response and subsequent surrounding flow.

### Ordinary store-code response

For non-compensation codes, the client reads:
- item_id and resolves it through V(...);
- unlocked_items, filtered to strings and merged with existing entitlement-derived items;
- granted_gems_total;
- whale_pass_expires_at_ms;
- is_supporter and supporter_title;
- server_gems.

The client updates local React state for unlocked items, granted-gem total, whale-pass expiry and supporter fields. The submitted window truncates before the full tail of the success handler, so later persistence/synchronization behavior is not fully described.

## 5. VIP entitlement and local-cache clues

Observed local-storage keys:
- egp_empire_vip_entitlements_v3
- egp_empire_vip_entitlements_v2
- egp_empire_vip_orders_v2_ (prefix)
- egp_empire_vip_admin_v2
- egp_empire_vip_legacy_chk_v1_ (prefix)

The entitlement reader Y_(uid) initializes a record with uid, items, grantedGemsTotal, whalePassExpiresAtMs, isSupporter, supporterTitle and fetchedAt. It reads the v3 key first, then v2, parses JSON, and accepts the cached record only when its uid matches the requested uid. This is a client-side cache guard, not proof of server-side authorization.

A hardcoded mapping q_ contains the key em_3cab8f5c855905c5 mapped to vip_crisis_radar. J_ merges this mapped entitlement and any supplied entitlement strings with existing items. The excerpt does not establish the origin or security meaning of the hash-like key; do not label it a backdoor or a secure secret.

The entitlement normalizer cv(...) contains explicit purchase-item handling:
- vip_emperor_bundle merges the bundle's item list and adds 50 to grantedGemsTotal.
- vip_whale_pass_30d extends the whale-pass expiry by 30 days from the later of its current expiry or now.
- gems_50, gems_125, gems_250 and gems_600 add the corresponding V(itemId).gemsGranted amount to grantedGemsTotal.
- Other item IDs are added to unlockedItems, deduplicated and capped at 10.
This is client-side normalization logic; actual entitlement granting and payment validation are not established by this function alone.

## 6. Whale Pass daily reward and timed boost helper

The visible wrapper Ii calls claimWhalePassDailyReward(). On success it displays the returned cash and, if positive, gems; on failure it says the daily reward was already claimed. This proves a client wrapper around a game-state callback, not the reward formula or reset authority.

A nearby helper uses wd = 180000 milliseconds (3 minutes) and computes a timed effect from a start timestamp:
- inactive for missing/nonpositive timestamps or when elapsed time is negative or at least 180,000 ms;
- active otherwise, with remaining seconds rounded up;
- clickMultiplier = 1.5;
- passiveMultiplier = 1.35.
The excerpt is adjacent to the public-promo redemption function but does not show the call site tying this helper to a specific promo code. Record it as an observed timed boost helper; do not assume every promo grants it.

A date/streak helper Dd distinguishes claimed_today, ready_continue, rescue_available and fresh based on today's date, yesterday, two days ago and the supplied streak. Its surrounding feature ownership is not conclusively established by the supplied window; do not attribute it to promo codes without a call site.

## 7. Gem-service price catalogue

The object jn contains both uppercase and camelCase aliases for the same service costs:

| Service key | Cost (gems) |
|---|---:|
| LOAN_RESCUE / loanRescue | 15 |
| PROMOTE_COMPANY_24H / companyPromote24h | 25 |
| HEAL_COMPANY / companyHealOnly | 10 |
| TICKER_BROADCAST_24H / tickerBroadcast24h | 25 |
| ROYAL_CLAN_FEAST / royalClanFeast | 45 |
| INSTANT_CLAN_CREATE / instantClanCreate | 35 |
| IRON_SHIELD_48H / ironShield48h | 15 |
| REVENGE_TICKET_X2 / revengeTicketX2 | 15 |
| NAME_FRAME_30D / animatedNameFrame30d | 30 |
| WHALE_PASS_30D / whalePass30d | 100 |

### Directly observed service wrappers

- Company promotion: calls lr.promoteCompany24h with a sufficient-gems predicate and a spendGems callback charging 25 gems; success notification says the company is promoted for 24 hours and its health is restored to 100%.
- Company healing: calls lr.healCompanyWithGems with the 10-gem affordability predicate and spend callback.
- Instant clan creation: calls W.createClanWithGems with the 35-gem affordability predicate and spend callback.
- Royal clan feast: calls W.sendRoyalClanFeast with the 45-gem affordability predicate and spend callback; success notification describes a feast in clan chat.
- The clan feast can be claimed through W.claimRoyalClanFeast, with the callback e.claimRoyalFeastCashReward.
- Ticker broadcast wrapper begins in the supplied excerpt but is truncated before the full call completes.
- The 15-gem loan rescue, 15-gem iron shield, 15-gem revenge-ticket multiplier, 30-gem name frame and 100-gem whale pass prices are present in the catalogue; their full service paths are not all shown in this V8 excerpt.

The company component also receives promoteCompany24h and healCompanyWithGems callbacks, confirming these actions are wired into the companies UI.

## 8. VIP-store admin data access

The admin fetch routine queries:
- vip_orders: recent order fields including IDs, item/title, price, sender phone, reference note, status, admin note and creation time;
- vip_codes: recent code ID, item ID, creator, redeemed state/by and creation time;
- compensation_codes: recent code ID, cash/gem amounts, note, creator, redeemed state/by and creation time.

The visible routine orders newest first and limits the result sets (15 orders, 4 VIP codes and 4 compensation codes). It maps raw database rows into normalized client objects. A 150,000 ms cooldown is applied to one repeated fetch path.

The approval path shown:
- refuses an order unless its client-side status is pending;
- updates vip_orders from pending to approved, writes a success admin note and updated_at, and requests the updated id;
- if no row is returned, reports that the order was already approved/rejected;
- then reads the user's vip_entitlements record, selecting email, unlocked_items, granted_gems_total, whale_pass_expires_at_ms, is_supporter and supporter_title.
The excerpt ends during this follow-up. It does not show the entire entitlement write/migration sequence or establish admin authorization; database-side enforcement remains unknown.

## 9. Additional nearby helper fragments

The first promo-keyword block also contains:
- a profanity filter that lowercases text, removes Arabic diacritics/tatweel, strips non-alphanumeric/non-Arabic characters into spaces, and checks substrings against an Arabic/English blocked-word list;
- a normalizer for counters such as vipDealLosses, stealLosses, crisisLosses, quizLosses, vaultDryStreak and totalVaultsOpened;
- two numeric lookup helpers Pn and Fn whose returned values vary with an integer input, plus an In(...) state-update helper. Their complete callers/semantic names are not supplied, so their outputs are recorded as unresolved rather than assigned to a reward or anti-loss feature.

The relic excerpt starts partway through an array and shows only partial starter-tier relic definitions. It is not enough to reconstruct the full relic catalogue.

## 10. Comparison with earlier analyses

- V8 adds a client-visible inventory of 16 Supabase RPC names and 21 table names.
- It supplies concrete public-promo and store/compensation redemption call paths, which were not established in earlier analyses.
- It adds VIP entitlement local-cache keys, a UID-matching cache check, a hardcoded hash-like entitlement mapping, and client-side entitlement normalization for selected store items.
- It adds a 10-item gem-service price catalogue and direct wrappers for company promotion/healing, instant clan creation and royal clan feast.
- It adds a Whale Pass daily-reward wrapper, an observed 3-minute timed boost helper (x1.5 click, x1.35 passive), and partial admin order/code/compensation management.
- It does not expose server SQL/PLpgSQL definitions, table schemas, RLS policies, RPC grants, transaction boundaries, promo-code creation/expiry rules, full store item catalogue, complete admin approval sequence, or all gem-service handlers.
- V8's smaller bundle size and different filename are notable, but without a content hash/build ID or matching deployment history they do not prove which earlier features were removed or whether this is a newer/older deployed build.

## 11. Open questions

- Fetch/inspect the actual Supabase function definitions and table schemas/policies if available.
- Determine whether all 16 listed RPCs are called in the client and map their arguments/return values.
- Locate the server-side rules for public promo and store/compensation codes: expiry, usage limits, account binding, reward application and replay protection.
- Trace spend_gems and verify whether each service charges before or after successful execution, and how failures/refunds are handled.
- Locate the source/call site for the 3-minute x1.5/x1.35 timed boost helper.
- Complete the admin VIP approval flow and determine the server-side authorization boundary.
- Recover the complete store item catalogue and the truncated relic/ticker-broadcast sections.
- Continue analysis only. Do not design or implement the automation until the user explicitly says **«خلصت»**.


## 12. Follow-up extraction: admin code creation, public gift codes, compensation grants and economy helpers

### 12.1 Admin creation of VIP and compensation codes

The later source window (around positions 1,281,921–1,283,271) exposes two admin callbacks:

- VIP code creation inserts into `vip_codes` with generated `id`/`code_id`, supplied `item_id`, `created_by` set to the current admin user ID, `redeemed:false`, empty `redeemed_by`, and an ISO `created_at`. On success it adds the normalized code to the local admin list (keeps the newest four), plays an unlock sound and returns the code. Errors produce a generic creation failure.
- Compensation code creation normalizes `cashAmount` and `gemsAmount` through numeric helpers; it rejects the request only when both are nonpositive. The note defaults to an official compensation message, is trimmed and truncated to 140 characters. It inserts into `compensation_codes` with generated code/id, cash/gem amounts, note, creator ID, `redeemed:false`, empty `redeemed_by`, and creation timestamp. On success it adds the code to the local list (newest four) and returns it.

These are client-side admin flows and direct table inserts. The excerpt does not reveal the database authorization policy, constraints, code-generation entropy, or whether the insert is protected by RLS/privileged server logic.

### 12.2 Admin order approval, rejection and supporter-wall actions

Additional admin code windows show:

- Approval changes a `vip_orders` row to `status:'approved'`, writes an admin note and update timestamp, then attempts a direct update to the recipient's `user_saves` gem balance. The UI distinguishes full success from approval where the direct gem update failed; in the latter case it suggests checking Supabase admin permissions or creating an EGP code for delivery. Thus order approval and successful direct gem delivery are separate outcomes in this client path.
- Rejection updates the selected `vip_orders` row to `status:'rejected'`, writes a fixed explanation in `admin_note`, and mirrors the rejected status in local state.
- The admin supporter-wall callback validates a name (2–60 chars after trim), truncates UID to 128 chars and title to 60 chars, floors nonnegative EGP/gem amounts, reads `globals` row `supporters_wall`, prepends a generated entry and caps the wall at 50 entries, then upserts the global data. A subsequent path attempts a `user_saves` update for the selected UID/gem balance; failure is reflected in the success message as a partial-delivery condition. The excerpt does not prove the recipient-side entitlement or balance update is transactionally coupled to the wall entry.

### 12.3 Public gift-code redemption path

A separate client path normalizes an entered code by converting Arabic-Indic and Persian digits to ASCII, removing whitespace, hyphen variants, underscores and tatweel, then uppercasing. For normalized strings of at least four characters that do not start with `EGP` or `COMP`, it:

- requires a Google-authenticated, non-anonymous user;
- requires an online connection;
- uses a ref guard to prevent concurrent redemption;
- calls `Cd(normalizedCode)`;
- on success, accepts a finite numeric `gems` result, floors/clamps the gem amount and the `added` amount, synchronizes server truth with the returned gem balance, and displays the credited amount;
- handles `already_claimed` separately and has an `expired` response branch (the supplied excerpt is truncated before the complete expiry message/logic).

This is consistent with the earlier `redeem_public_promo_code` RPC path, but the exact implementation of `Cd` is not present in this window. The `EGP`/`COMP` prefix exclusion indicates that this branch deliberately routes those code families elsewhere; it does not by itself establish the complete routing logic for them. Server-side single-use enforcement, expiry checks and account binding remain unverified without the RPC definition.

### 12.4 Hardcoded official-compensation campaign table

A source array `Av` contains eight one-time compensation/grant records keyed by a hash of the account email and an unclaimed compensation ID. The records include:

- wealth-threshold grants with `minBalance` and `minTotalEarned` conditions, commonly paired with 50 gems and optional unlock of all card tiers;
- one special 238.47-trillion-EGP compensation record with 100 gems and the `vip_crisis_radar` entitlement;
- a 50-gem purchase-delivery record with zero wealth thresholds and custom confirmation text;
- a developer/admin grant of 15 trillion EGP, represented by the numeric literal `0xda475abf000`, with a one-time custom confirmation.

Other displayed wealth labels in the table include 70.16T, 90T, 200T, 500T and 1,000T EGP. The source stores hash-like email keys rather than plain email addresses in this table; their security meaning is not established. Do not treat these client-bundled hashes as secrets or as proof of secure identity verification.

A React effect waits for auth/data readiness, hashes the signed-in user's email, finds a matching table entry not already present in `claimedCompensations`, and calls `applyOfficialCompensation` with the record's ID, minimum balance/earned thresholds, cash/gem grants and entitlement unlock options. If applied, it shows the custom compensation modal and schedules a score sync. This demonstrates an automatic client-side eligibility trigger, but the actual grant enforcement/persistence must be checked in the underlying game hook and server/database rules.

The same extraction includes a dated automatic-modal window from 2026-11-27 (start/end and a 12:30 cutoff). This is a separate date-gated UI effect, not evidence that the compensation table itself expires on that date. A daily auto-show marker uses localStorage key `egp_empire_daily_auto_shown_day_v2`.

### 12.5 Achievement thresholds and deterministic sector cycle

A threshold object `Et` exposes the following named values:

| Key | Value |
|---|---:|
| BANK_CARD_CLICKS | 20 |
| BANK_CARD_EARNED_FALLBACK | 25 |
| HYPE_CLICKS | 45 |
| HYPE_EARNED_FALLBACK | 60 |
| PROJECTS_EARNED | 150 |
| MARQUEE_EARNED | 2,500 |
| MARKET_EARNED | 15,000 |
| QUIZ_EARNED | 40,000 |
| BANK_LOANS_EARNED | 85,000 |
| COMPANIES_EARNED | 220,000 |
| WEALTH_EARNED | 500,000 |
| COMMUNITY_EARNED | 500,000 |
| CALLS_EARNED | 750,000 |
| PLAYER_COMPANIES_EARNED | 1,200,000 |
| VIP_DEALS_EARNED | 1,600,000 |
| CLANS_EARNED | 2,200,000 |
| CRISES_EARNED | 3,500,000 |

These are named threshold constants from the client bundle. The full achievement records/callers are not included in the supplied window, so the exact unit and whether each is a cash-earned threshold, click count, or fallback condition must be interpreted from its key rather than assumed uniformly.

A sector macro helper `tn(sectorId, now)` uses a 900,000 ms (15-minute) epoch bucket. It derives a sector index from `Qt`, then deterministically selects one of four phases using the time bucket and sector index. Phase revenue multipliers are:

- `boom` / demand boom: 1.28 (+28%)
- `growth` / steady growth: 1.10 (+10%)
- `tight` / intense competition: 0.88 (-12%)
- `recession` / sector recession: 0.76 (-24%)

It returns phase metadata and seconds until the next 15-minute shift. This adds a concrete deterministic sector-level revenue cycle to the previously observed company financial model. The complete `Qt` sector catalogue and all consumers of this helper are not present in this excerpt.

### 12.6 Repeated/context-only excerpts and scope limits

Other supplied blocks repeat earlier material (executive definitions, stage thresholds, crisis UI, auction bid flow, hostile-takeover recovery and company creation) or contain admin-analytics recommendations. These do not establish a new implementation change by themselves. The admin dashboard text recommending removal of anomalous leaderboard accounts is recommendation/UI copy, not proof that a cleanup action was executed. The crisis excerpt repeats the existing code-entry/sequence challenge; the company recovery excerpt confirms the previously observed founder-only hostile-takeover buyback path but adds no new general redemption behavior.

### 12.7 Follow-up questions

- Inspect the SQL/RPC definition for `redeem_public_promo_code` and the public-gift helper `Cd`.
- Inspect RLS/grants for `vip_codes`, `compensation_codes`, `vip_orders`, `vip_entitlements`, `user_saves` and `globals`.
- Trace `applyOfficialCompensation` and determine whether the client-side email-hash match is revalidated by a trusted server.
- Determine whether VIP order approval, gem delivery and supporter-wall updates are atomic or can partially succeed.
- Locate the full achievement catalogue/callers and sector list/call sites.


## 13. Follow-up extraction — referral gem grants and exact gem RPC wrappers

This follow-up adds source-level detail for three gem-related RPC wrappers and two referral reward callbacks. It appears to continue the same V8 code extraction: the supplied positions overlap the previously documented V8 bundle regions, and no new bundle header/hash was supplied in this message. It is therefore recorded as a V8 follow-up, not a new version or a chronology claim.

### 13.1 Authenticated gem-service wrappers

The client defines three async helpers:

- `xd(amount, reason='purchase', action=null)` — floors and clamps the requested gem amount to a nonnegative integer; amounts at or below zero return `{ok:true}`. It refuses to proceed while offline or while the app's server-busy/quota guard `Z()` is active. It obtains the current Supabase session, requires a user ID and rejects anonymous sessions, then calls RPC `spend_gems` with:
  - `p_amount`: normalized integer amount
  - `p_reason`: string reason, default `purchase`, truncated to 80 characters
  - `p_action`: supplied action value
  The call has a 10-second wrapper timeout. RPC errors are logged through the app's error helper and return null; successful responses are returned as an object when available. This proves the client request shape and preconditions, not the server-side debit, authorization, idempotency or refund behavior.

- `Sd(amount, source='in_game_reward')` — floors/clamps amount similarly; nonpositive values return `{ok:true,added:0}`. It also requires online/non-busy state and a non-anonymous authenticated session. It calls `claim_free_game_gems` with `p_amount` and `p_source` (source truncated to 48 characters), using a 10-second timeout. Errors return null; success returns the RPC object when present. The name and client call suggest a free-reward grant endpoint, but the SQL function must be inspected to establish allowed sources, limits and anti-abuse enforcement.

- `Cd(code)` — strips all non-ASCII alphanumeric characters, uppercases, truncates to 48 characters and rejects fewer than four characters as `not_found`. It requires online/non-busy state and a non-anonymous authenticated session, then calls `redeem_public_promo_code({p_code})` with a 10-second timeout. It distinguishes a missing RPC deployment (`42883`, `PGRST202`, or matching function-name message) as `rpc_missing`; other RPC/network failures map to `network_error`. Successful object data is returned. The separate UI path first converts Arabic-Indic and Persian digits to ASCII and strips whitespace, hyphen variants, underscores and tatweel before calling this helper. The helper itself performs a second, stricter ASCII alphanumeric normalization.

These wrappers establish exact client-side argument normalization, session requirements and RPC names. They do not reveal SQL bodies, grants, RLS, transactionality or authoritative balance mutation.

### 13.2 Referral rewards and local/server synchronization

Two callbacks add referral rewards:

- `li()` grants the referral welcome reward once according to the local game-state flag `referralWelcomeClaimed`: +5 gems, sets the flag, updates local state and plays the reward animation. It then calls `Sd(5,'referral_welcome')`; if a response contains numeric `gems`, the client synchronizes the server gem balance through `Fr({gems})`.
- `ui(referralCount)` compares the supplied count with `referralClaimedCount`. For each newly recognized referral it grants 10 gems. It adds milestone bonuses once when the count reaches 3 (+20 gems) and 10 (+100 gems), tracked in `referralMilestonesClaimed`. It updates local gems/count/milestone state first, then calls `Sd(totalReward,'referral_milestone')`; a numeric returned `gems` value is synchronized from the server. If there is no newly earned base or milestone reward, it returns 0 without an RPC call.

The callback therefore exposes the client reward schedule: +5 welcome; +10 per newly counted referral; +20 at 3 referrals; +100 at 10 referrals. The actual referral qualification/count source and server-side validation are not shown. Because local state is updated before the asynchronous RPC response, this excerpt alone does not prove that a failed or rejected RPC rolls back the optimistic local reward; nor does it prove that a local save can permanently mint gems.

### 13.3 Whale daily reward call site

A separate wrapper invokes `Sd(amount,'whale_daily')` and, when the returned object has a numeric `gems` field, synchronizes the local/server-truth gem value through `Fr({gems})`. This confirms the source label used by that call site. The supplied fragment does not establish the amount, eligibility cadence or server-side daily limit.

### 13.4 Evidence boundaries

- Confirmed: client calls to `spend_gems`, `claim_free_game_gems` and `redeem_public_promo_code`, with the argument shapes and client preconditions described above.
- Confirmed: referral welcome and milestone reward calculations in the client callbacks, plus server-returned gem-balance synchronization when a numeric balance is returned.
- Not confirmed: SQL implementation, server-authoritative referral counts, anti-fraud checks, duplicate protection, atomicity, gem debit/refund behavior, and rollback behavior when RPC calls fail.
- No new bundle hash/build ID was provided; this follow-up must not be described as a newer deployed release.
 
## 14. Additional callback details — hostile-control recovery, contract settlement and steal attempt

### 14.1 Hostile takeover recovery callback

A founder-only callback attempts to recover a company from a hostile holder:

- Resolves the current company record from the latest company cache when available.
- Requires a signed-in user, no company action already in progress, matching `founderId`, and a non-empty `hostileHolderId`.
- Computes the recovery cost through helper `m_(company)`; the helper's formula is not included in this excerpt.
- Checks local cash and deducts the cost before making the remote update.
- Sets health to `min(100,currentHealth+10)`, clears hostile holder ID/name and hostile shares, and updates maintenance/update timestamps through `I_(companyId,...)`.
- On success, updates the local company cache and reports that hostile profit extraction has stopped.
- On failure, refunds the recovery cost locally, reports the failure, and releases the busy guard.

This is stronger evidence of the recovery action's client workflow than the earlier UI label alone. It still does not prove the remote database transaction, server-side founder authorization or whether all fields are protected by RLS.

### 14.2 Contract completion settlement callback

A contract settlement fragment exposes distinct failure and success outcomes after the contract timer/action resolves:

- It clears the active contract, increments completed-contract count and records the last-contract timestamp in company enhancement state.
- It updates company health, treasury, share price and update timestamp.
- On failure, it refunds `round(investedCapital × 0.45)` to the player, plays an error result and reports that only 45% of invested capital was recovered.
- On success, it credits `expectedPayout` to the player, credits `treasuryReward` to company treasury and reports the configured `shareBumpPct` increase.

The excerpt does not show the full probability/failure decision, the original investment debit, or the remote persistence transaction in this same window. The 45% refund is a failure-settlement rule visible in this callback, not a general loan or company liquidation rule.

### 14.3 Competitive steal attempt — live chance modifier and execution sequence

The profile-modal steal path adds a dynamic modifier to the previously documented base chance:

- Rejects unauthenticated users, self-targeting and revenge attempts without a revenge ticket.
- For ordinary steals, checks target-specific steal cooldown and shield expiry; revenge mode bypasses those two early checks in this visible branch.
- Requires internet and a non-busy server state, then fetches/refreshes the target profile and rechecks the target shield for ordinary steals.
- Computes a DDA modifier using `Pn(gameState.behaviorState.dda.stealLosses ?? 0)`; adds it to the base `Te(target)` chance, or to `Te(target)+0.25` in revenge mode, then caps the resulting chance at 0.88.
- Uses `Math.random() < chance` to choose success. On success, chooses a random amount between the previously defined `minLoot` and `maxLoot`; on failure, uses the previously defined `failFine`.
- Inserts a `player_interactions` row with type `steal`, attacker/target IDs and names, amount, success flag, note and public visibility.

The exact DDA helper `Pn` and its scaling/meaning are not shown here. The excerpt proves a client-side chance adjustment based on prior DDA steal-loss state, but not whether the server independently recalculates or validates the outcome. The remainder of the insertion/error handling is truncated in the supplied window.

### 14.4 Repeated material in this batch

The stage 26–35 excerpts, crisis code-entry UI, public company creation preconditions, official compensation table, and public promo-code branch overlap material already recorded in this report or earlier analyses. They are retained as corroboration, not counted as new rules unless the source supplied a new implementation detail above.


## 15. V8.1 follow-up — VIP store, vault opening and referrals

### Source scope
The user supplied three separately bundled UI chunks:
- `VipStoreModal-C1R8W5vV.js` (60.8 KB)
- `VaultOpeningModal-vkPR9OOL.js` (12.5 KB)
- `ReferralInviteModal-Dz9RHdfd.js` (8.3 KB)

These are UI component excerpts, not the underlying game-hook implementations, database schema, SQL/RPC bodies or server authorization. The source does not provide a bundle hash/build ID, so this is recorded as a V8.1 sub-chunk follow-up, not proof of a newly deployed game build.

### 15.1 Referral invite UI — explicit reward values
The referral modal receives `referralLink` and `referralCount` as props. When signed in and a link exists, it:
- Builds a WhatsApp invitation message containing the personal referral link.
- Offers copy-link and WhatsApp share actions.
- Displays a welcome reward of **+5 gems** for the friend on registration.
- Displays **+10 gems** for the inviter per friend who joins.
- Displays a milestone bonus of **+20 gems at 3 referrals**.
- Displays a further milestone bonus of **+100 gems at 10 referrals**.
- Shows progress using `Math.min(3, referralCount)` and `Math.min(10, referralCount)`; these are presentation caps, not proof of server-side qualification or payout rules.
- States that Google sign-in is required to generate/show the personal referral link, and that gems are added automatically when a friend enters through the link and registers with Google.

The component itself contains no referral creation, attribution, qualifying-registration check, reward mutation, anti-abuse check, or server transaction. The reward amounts and automatic-credit statement are therefore **UI claims/call-site expectations**, not independently verified backend behavior. The actual referral callback/RPC and database constraints remain open.

### 15.2 Vault opening — seven-tap reveal flow
The vault modal receives:
- `vault`
- `vaultDryStreak`
- `onResolveReward`

When a vault becomes active, its local state is reset: tap count to zero, rarity to `vault.baseRarity`, mode to `tapping`, reveal state and visual effects cleared.

Observed interaction:
- Tapping is accepted only while mode is `tapping`.
- The component uses `performance.now()` and ignores a tap if fewer than **80 ms** have elapsed since the previous accepted tap.
- Each accepted tap increments the count and alternates the hit animation.
- At the seventh accepted tap (`g=7`), it switches to `suspense`, schedules reveal effects, then calls `onResolveReward(vault.id, selectedRarity, nearMissFlag)` and enters `revealed`.
- The displayed crack stage is derived from the pre-increment tap count: 0–1 before two taps, stage 1 from two, stage 2 from four, and stage 3 from six onward.
- The modal locks document/body scrolling while active and clears scheduled timeouts on reset/unmount.

Rarity evidence:
- Four visual rarity classes are defined: `common`, `rare`, `epic`, `legendary`.
- Each has its own visual palette/background, but these styles do not establish probability.
- The rarity-selection call is `l(currentRarity, tapIndex, vault.guaranteedRarity)`. Its implementation is imported from the main bundle and is not included here. Thus the existence of a `guaranteedRarity` input is confirmed, but its guarantee conditions and probability table are unknown.
- The component also receives `vaultDryStreak`, but this excerpt does not reference it directly in the visible logic. It may be used by the imported selector or by the parent when constructing `vault`; this is unresolved.
- An Epic near-miss branch can set a local flag; at reveal the callback's third argument is true if that flag is set or if the selected rarity is Epic and a random check is below 0.55. This is a callback argument/near-miss signal, not proof that the next vault's probability is changed.
- The callback result is expected to expose fields used by the UI: `headline`, `cashAmount`, `gemsAmount`, `goldGrams`, `boostDurationSec`, `boostMultiplier`, and `wasNearMissLegendary`. The component displays positive reward fields and a near-miss legendary message. It does not calculate the reward amounts.

No vault price, vault catalogue, rarity probabilities, dry-streak guarantee formula, reward-generation formula, or actual reward-credit persistence is present in this component excerpt.

### 15.3 VIP store modal — integration surface and visible actions
The VIP store receives a broad set of game-state props and callbacks, including:
- Whale Pass active/expiry/daily-claim state and `onClaimWhalePassDaily`, `onBuyWhalePassWithGems`.
- Royal luxury IDs/levels and buy/upgrade callbacks.
- Active loan and rescue callback.
- Company promotion/heal callbacks.
- Broadcast publishing, Royal Feast, Iron Shield and Revenge Ticket actions.
- Name-frame purchase, referral count/open-referrals action.
- VIP order loading/submission, code redemption, admin approval/rejection, VIP-code and compensation-code creation, and supporter-wall administration.

Specific UI evidence:
- The Whale Pass action checks local gem balance against the displayed `gemsCost`, then calls `onBuyWhalePassWithGems()`; it displays the returned `ok/message`. A local busy flag is cleared after 600 ms. This is UI wiring, not proof of the callback's debit/persistence semantics.
- The Whale Pass purchase UI can say “activate” or “extend +30 days” depending on whether the pass is already active. This confirms a 30-day extension label, not the exact server expiry calculation.
- Company promotion is labelled as a 24-hour top-of-exchange placement plus 100% health restoration; company healing is labelled as restoring health to 100%. Costs are read from props (e.g. `companyPromote24h`, `companyHealOnly`), not defined in this chunk.
- Broadcast input requires at least four trimmed characters; the UI passes the text to `onPublishBroadcast` and displays the `tickerBroadcast24h` gem cost. Actual duration, charge and server validation are not shown here.
- The store shows a one-time activation code field with a 32-character maximum and normalizes pasted text by removing zero-width/bidi characters, converting dash variants to hyphen and uppercasing. The form delegates redemption to `onRedeemCode`; actual redemption behavior is in the game hook/backend.
- Admin UI exposes one-time gem/VIP/bundle code generation and compensation-code generation. It also offers supporter-wall insertion with a name, optional UID/title, EGP amount and gem gift. The mutation logic is outside this UI component and was analyzed separately in earlier V8 sections.
- Payment-order UI includes Vodafone Cash instructions: transfer first, enter the payer's phone number, optionally enter the last four transaction digits or transfer time, submit, then send a receipt image through WhatsApp. This is a manual review workflow; this component does not prove payment verification or automatic fulfillment.
- The component shows order states and admin controls, but the order approval/fulfillment caveats already recorded in §12 remain: approval and successful gem delivery can be separate outcomes.

The chunk includes references to product IDs such as `gems_50`, `gems_125`, `gems_250`, `gems_600` and VIP IDs such as `vip_starter_crown`, `vip_royal_vault`, `vip_crisis_radar`, `vip_black_card`, `vip_royal_clan`, `vip_tycoon_license`. These are display/icon mappings only; this excerpt does not supply their prices, entitlements or full catalogue definitions.

### 15.4 What this follow-up does and does not establish
Newly confirmed at the UI level:
- Referral reward amounts and milestone display thresholds.
- Seven accepted taps to reveal a vault, with an 80 ms tap debounce.
- Four rarity presentation tiers and the `guaranteedRarity` selector input.
- The vault reward callback's expected result fields.
- VIP store wiring for Whale Pass, Royal Luxury, company services, broadcasts, shields/tickets, code redemption and admin/payment workflows.

Still unresolved:
- Server-side referral attribution, eligibility, duplicate prevention and reward delivery.
- Vault rarity probabilities, dry-streak logic, guarantee rules, reward tables and credit persistence.
- Exact Whale Pass daily reward and purchase/extension calculations.
- Product prices/entitlements and authoritative charge logic for the store actions.
- Payment receipt verification and atomic order-to-gem fulfillment.
