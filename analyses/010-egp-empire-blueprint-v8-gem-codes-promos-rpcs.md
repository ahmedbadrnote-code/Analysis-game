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
