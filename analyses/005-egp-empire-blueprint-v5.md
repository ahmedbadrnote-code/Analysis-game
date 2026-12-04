# Analysis 005 — EGP Empire Blueprint V5 (Steal, Gifts, Loans, Royal & Stages 26–35)

- Date: 2026-12-04.
- Reported size: **1,725.8 KB**, same as V4 and +26.5 KB versus V1–V3 (1,699.3 KB).
- Evidence: targeted minified excerpts, not the complete raw bundle. No hash/build ID is supplied; V5 is a broader extraction, not proof of a newly deployed build.

## 1. Full steal chance formula

The social hook now exposes the previously missing \`estimateStealChance\` implementation.

For target profile \(t\), let:
- \(B\) = count of the attacker's owned luxury asset entries with owned > 0, plus count of attacker royalLuxuryIds.
- \(H\) = target luxuryCount, falling back to target luxuryIds.length.
- \(S\) = 0.06 if this target is currently scouted, otherwise 0.
- \(V\) = 0.16 if target VIP items include \`vip_royal_vault\`, otherwise 0.
- \(C\) = target clan defense value, capped at 0.14 (zero if target has no clan).
- \(D=\min(0.14,B\times0.015)\).
- Base chance before clamp = \(0.38+D+S-\min(0.24,H\times0.025)-V-C\).
- Final normal chance is clamped to **12%–62%** and rounded to two decimal places.

Revenge mode adds **25 percentage points** to the calculated chance, with an upper cap of **88%**. This is a client estimate/roll in the supplied excerpt; server-side authoritative enforcement is not established.

## 2. Steal loot and failure fine

The target-derived estimate uses:
- Visible target cash \(B_t=\max(10,000,\ cashVisible\ ||\ round(netWorth\times0.22))\).
- Attacker net-worth limit \(H_a=\max(50,000,\ attackerNetWorth\times0.18)\).
- Another upper bound \(O=\min(gi\times0.05,\max(\$m,attackerNetWorth\times0.15))\), where \`$m\` is unresolved.
- Candidate maximum \(D=\min(O,\lfloor\min(B_t\times0.15,H_a)\rfloor)\).
- Minimum loot \(L_{min}=\min(\max(2,000,\lfloor D\times0.35\rfloor),D)\).
- Maximum loot \(L_{max}=\max(2,000,D)\).
- Failure fine \(F=\min(\lfloor\max(0,attackerBalance)\times0.10\rfloor,\max(2,500,\lfloor L_{min}\times0.5\rfloor))\).

On a successful roll, loot is uniformly sampled over the interval from minLoot to maxLoot using Math.random; on failure, the fine is used. Because \`$m\` and some global limits are unresolved, this is not a complete standalone numerical model.

## 3. Steal execution gates and side effects

Confirmed client-side checks:
- Signed-in, non-anonymous account and own profile ID are required; self-steal is blocked.
- A single in-flight action guard blocks concurrent attempts.
- Revenge mode requires a positive revenge-ticket count.
- Normal mode checks target-specific steal cooldown and target shield; it fetches the target profile again and rechecks the shield.
- Offline and server-busy conditions block execution.
- A public \`player_interactions\` row is inserted with type \`steal\`, IDs, sender/recipient names, amount, success, note, and timestamp.
- Success applies a positive local outcome, plays a heist cue, updates a target profile shield locally, and schedules inbox refresh.
- Failure applies a negative local outcome and reports the fine.
- Error handling distinguishes recent duplicate/nearby attempts (message says once per target every 10 minutes), server busy, slow connection and generic failure.
- Cooldown deadline uses unknown constant \`CE\`; local shield duration uses unknown \`Hx\`. Their numeric values and server-side guarantees are not shown.
- Revenge interaction IDs use a distinct \`rev_\` prefix. The exact server policy for consuming the ticket is not in this excerpt.

Important distinction: the normal target shield is checked twice in the client path; this is not proof that the database independently enforces it against forged requests.

## 4. Economic espionage

- Requires signed-in non-anonymous user, a target other than self, enough cash, and online/non-busy state.
- Fee = \(\min(\max(10,000,\lfloor targetNetWorth\times0.015\rfloor),\max(10,000,\lfloor\max(0,balance)\times0.04\rfloor))\).
- On payment, it fetches target profile data and marks target scouted until **10 minutes** from now.
- Success message claims visibility of target liquidity and effective defense, plus **+6 percentage points** steal accuracy during the scout period.
- The displayed chance formula separately adds 0.06 when the target is scouted.
- Whether the fetched information truly reveals cash/defense and whether the fee/scout status are server-authoritative remain unverified.

## 5. Gifts / support

The send-cash-gift handler is now visible:
- Requires signed-in non-anonymous user; self-gifting is blocked.
- Amount is floored and clamped to \([0,\$m]\), where \`$m\` is unresolved.
- Minimum amount is **1,000 EGP**.
- Sender balance must cover the amount; offline/server-busy states block.
- Inserts a public \`player_interactions\` row with type \`gift\`, success=true, amount and note.
- On success, calls local \`applyGiftSent\`, plays gift sound and schedules inbox refresh.
- Message promises recipient an immediate **20-minute shield** as a reward.
- Duplicate/recent gift attempt to same player is blocked with a message saying once every **10 minutes**.
- This excerpt still does not show the database trigger/RPC that actually debits sender, credits recipient, applies shield to recipient, or validates the interaction. A client-side insert plus local handler is not proof of authoritative transfer.

## 6. Bank loan catalogue — exact static terms

Three loan definitions are visible:

| Loan | Minimum net worth | Principal sizing | Minimum | Maximum | Interest per minute | Origination fee | Duration |
|---|---:|---:|---:|---:|---:|---:|---:|
| \`loan_starter\` | 35,000 | 20% net worth | 25,000 | 3,000,000 | 5% | 3% | 180 sec |
| \`loan_expansion\` | 400,000 | 35% net worth | 300,000 | 50,000,000 | 8% | 4% | 210 sec |
| \`loan_sovereign\` | 12,000,000 | 50% net worth | 5,000,000 | 750,000,000 | 12% | 5% | 240 sec |

Descriptions flag expansion as broad asset-collateral risk and sovereign lending as possible liquidation of gold, currencies and shares plus a **15% penalty** on default. These are catalogue descriptions, not complete implementation details.

Not shown: actual principal calculation/clamping call site, interest compounding convention, exact repayment amount, due-time behavior, collateral lock implementation, default detection, liquidation order, 15% penalty base, rescue price, or server-side validation. Action names \`takeBankLoan\`, \`repayBankLoan\`, and \`rescueActiveLoanWithGems\` are exported elsewhere, but their bodies are not included here. Do not infer that interest is compounded each minute merely from the displayed “per minute” rate.

## 7. Wealth stages 26–35

The newly visible progression entries:

| Stage | Threshold | Label | Extra requirements |
|---:|---:|---|---|
| 26 | 5e23 | حاكم السبتيليون | 22 profitable trades; 7 luxury items |
| 27 | 5e26 | إمبراطور الأوكتيليون | 25 profitable trades; 8 luxury items |
| 28 | 1e30 | سلطان النونيليون | 30 profitable trades; 9 luxury items |
| 29 | 1e34 | قيصر الديسيليون | 35 profitable trades; 10 luxury items |
| 30 | 1e40 | سيد الدوديسيليون | 40 profitable trades; 10 luxury items |
| 31 | 1e48 | ملك الكوينديسيليون | 45 profitable trades; 11 luxury items |
| 32 | 1e56 | طليعة الفيجينتيليون | 50 profitable trades; 12 luxury items |
| 33 | 1e63 | كاسر سقف الفيجينتيليون | 55 profitable trades; 12 luxury items |
| 34 | 1e75 | إمبراطور ما بعد الفيجينتيليون | 65 profitable trades; 14 luxury items |
| 35 | 1e93 | سيد التريجينتيليون الخالد | 75 profitable trades; 15 luxury items |

Stage 25 from V4 also required 18 profitable trades, 6 luxury items and at least 1,000,000 clan donations. Stage 26 and onward no longer show clan donation requirements in this excerpt. This does not prove no other progression gates exist elsewhere.

Progression helper behavior:
- \`Ux(stage,context)\` checks profitable-trade count, luxury-owned count, owned-company count if configured, and clan-contribution total if configured.
- \`k2\` iterates stages in order and stops at the first stage whose wealth threshold or extra requirements are unmet. Therefore a player cannot skip a lower unmet stage merely by exceeding a later wealth threshold.
- Stage 35 is currently the last listed stage; the helper reports 100% when no next stage exists. It does not establish a permanent future cap on progression.

## 8. Card tier 9 — Imperial Black

New card tier after V2/V3 tiers 0–8:
- Level 9, Arabic name \`الإمبراطورية السوداء\`, English label \`Imperial Black 12T\`.
- Wealth threshold: \`15e12\` = **15 trillion**.
- Cashback rate: **22%**.
- Required gold: **18,000 grams**.
- Dark black/gold visual shell.

The tier table's final visible entry is now level 9; it may still not be the complete catalogue.

## 9. Global wealth cap and save-owner integrity helpers

- \`gi = 1e300\`: explicit large numeric upper bound used in several normalization/calculation paths. This is a client-side numeric cap, not evidence that every server/database field supports values to 10^300.
- Adjacent constants: \`Lx=-1e8\`, \`Jd=-25e7\`, save-owner key \`egp_empire_save_owner_uid_v1\`, \`db=2\`, and marker string \`EGP_EMP_2026_SOVEREIGN_GUARD_#9173\`. Their full semantics are not established from this excerpt.
- \`D1\` is a 32-bit FNV-like string hash routine; \`ub\` composes two hashes over a marker and user-supplied string slices/length. This is an integrity/identifier helper, **not cryptographic authentication or encryption**.
- \`b2\` and \`yA\` are Base64 encode/decode helpers using TextEncoder/TextDecoder and browser btoa/atob, with fallback behavior in encoder. Base64 is encoding, not encryption.
- \`mt\` normalizes numeric values to min/max and optional integer bounds; invalid/non-finite values fall back to the minimum/default.
- Existing V1–V3 save key family remains visible elsewhere; the new owner key suggests an additional ownership guard but its enforcement/call sites are not included.

## 10. Royal luxury items — what this scan does and does not prove

The requested section around \`luxuryClickBonusFactor\` mostly repeats the game-state hook's returned API:
- \`luxuryClickBonusFactor\`, \`luxuryDefenseBonusPct\`, \`luxuryStrategicPerks\`, \`buyRoyalLuxuryWithGems\`, and \`upgradeRoyalLuxuryWithGems\` are exposed.
- This excerpt does **not** include the luxury catalogue, item prices, upgrade costs, click/defense multiplier formulas, or strategic perk calculation. Those remain unresolved.
- V3 already showed royal luxury levels normalized to 1–5 and auction-buff field caps; V5 does not replace those findings.

## 11. Comparison against Analysis 004 (V4)

Newly resolved in V5:
1. Actual client-side steal chance formula, including attacker luxury bonuses, target luxury/VIP/clan defense, scouting bonus, clamp and revenge boost.
2. Steal loot bounds and failure-fine formula, though \`$m\`, \`CE\`, and \`Hx\` remain unknown.
3. Steal execution gates, interaction row shape, local outcome path and error handling.
4. Economic espionage fee and 10-minute scouting period.
5. Gift amount validation, minimum, interaction row, duplicate window and 20-minute shield success message.
6. Exact static terms for three loan products.
7. Full wealth stages 26–35 and ordered progression gate behavior.
8. Card tier 9 Imperial Black.
9. Explicit \`gi=1e300\`, save-owner key, hash and Base64 helpers.

Still unresolved:
- Server-side authorization and authoritative financial mutation for steals, gifts and loans.
- Numeric values/call sites for \`$m\`, \`CE\`, \`Hx\`, and actual loan implementation/rescue.
- Luxury catalogue and strategic multiplier calculations.
- Cryptographic/server trust boundary; the shown hash is not cryptographic security.
- Whether V5 is a distinct deployed build (same reported size as V4; no hash/build ID).
- Prior \`xi/Gd\` and company \`Fs\` findings remain unresolved unless a direct definition is found.

## 12. Automation relevance — analysis only

V5 reveals more formulas, but these are economically consequential, network-backed interactions. Do not automate steals, gifts, loan issuance/repayment/rescue, or other financial actions from client estimates alone. Any later automation must first distinguish preview calculations from server-authoritative outcomes, understand idempotency/cooldowns, and reconcile server responses. No automation design or implementation is started before the user explicitly says **«خلصت»**.
