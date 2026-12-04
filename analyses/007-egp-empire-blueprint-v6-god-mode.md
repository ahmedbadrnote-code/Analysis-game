# Analysis 007 — EGP Empire V6 God Mode (Fever, Crises, Luxury, Achievements, Flash & Heist UI)

- Received: 2026-12-04.
- Reported bundle size: **1,735.5 KB**, compared with 1,725.8 KB in Analysis 006 and V4/V5: **+9.7 KB**.
- The user labels this extraction V6 again; this report is named **V6 God Mode / Analysis 007** to distinguish it from the earlier V6 hook inventory.
- Evidence type: selected minified JavaScript excerpts and UI wiring fragments, not the complete raw bundle. No bundle hash or build ID was supplied. Size growth identifies a different-sized artifact/extraction, but does not by itself prove a new deployed release.
- Some snippets begin or end mid-expression. Missing portions are treated as unknown.

## 1. Diamond Fever and combo display

The UI fragment around the Arabic key «وضع الانفجار الماسي» exposes several visible states:

- A diamond-explosion state displays «وضع الانفجار الماسي!» and a multiplier of **×2.1**, with remaining seconds.
- Other visual states are labelled «طاقة قصوى! واصل!», «اشتعل الحماس!», and «تسخين الكومبو».
- When the combo counter is at least 3, the UI displays «كومبو ×N».
- When the diamond state is not active, the UI says rapid clicking activates «وضع الانفجار ×2.1».
- The component also displays a multiplier value and a percentage, but the supplied fragment does not show how either is calculated.
- Progress-bar rendering and animation classes are visible, but the excerpt is truncated before the full component and state sources.

**Established:** the interface communicates a ×2.1 fever/explosion mode, a combo counter and several hype intensity states.

**Unknown:** activation threshold, combo timing window, decay/reset, duration calculation, whether ×2.1 applies to click value only or other income, stacking/priority with other boosts, and the underlying handlers. Do not infer these from UI labels.

## 2. Anti-cheat / leaderboard integrity surface

The fragment contains a numeric quantizer called tx:

- Returns 0 for non-finite or zero values.
- For absolute values below 50,000, rounds to the nearest 1,000 while preserving sign.
- For larger values, returns sign × (50 + floor(log10(abs(value)) × 115)).

Gu builds a delimited fingerprint-like string from quantized and state-derived values, including:
- net worth, total earned and balance;
- gems;
- a value derived from stats.totalClicks / 100;
- summed company enhancement indicators (HQ level, branch count and active-decision presence);
- total floored player-company shares;
- claimed clan chest counts and daily mission claim counts;
- prestige count, bankruptcy count, compensation count and royal-luxury ID count.

The ME component signature accepts antiCheatFlagged, leaderboard visibility, active online player count, game state, net worth, total earned, daily earned, card tier, prestige count and total clicks. It also accepts onRestoreCloudSave and onServerTruthSync callbacks and keeps current values in refs.

**Limits:** the supplied excerpt does not show the full leaderboard sync protocol, server comparison, fingerprint hashing/signing, flagging criteria, punishment, or whether the fingerprint is submitted or enforced. The Gu string is not by itself proof of a secure anti-cheat system. The quantization is lossy by design and should not be mistaken for cryptographic integrity.

## 3. Remaining crisis catalogue and mechanics

The crisis generator explicitly lists nine crisis IDs:

1. cyber_code_breach
2. liquidity_freeze
3. market_flash_crash
4. server_blackout
5. regulatory_audit
6. fake_invoice_hunt
7. vault_wire_defuse
8. quick_math_ledger
9. virus_firewall_purge

The generator excludes the previously used crisis ID when an exclusion argument is supplied. The common loss/timer setup visible at the beginning computes:
- d = n × 3,000 + (i ? 5,000 : 0);
- u = min(0.18, 0.11 + r × 0.008 + random × 0.03);
- loss percentage p = max(0.04, u × (1 - n × 0.15)), rounded to two decimals.

The first five mechanics were already documented in Analysis 003; this extraction repeats them and adds detail for the remaining crisis types.

### 3.1 Vault wire defuse

- ID: vault_wire_defuse.
- Action mode: wire_cut.
- Time limit: 16 seconds plus the shared duration term d.
- A rule set is randomly selected from Y1; its wires are copied, initialized as uncut, and shuffled for display.
- State includes the rule, wires, and nextWireOrder = 1.
- Description says wires must be cut in the required order and any incorrect wire immediately triggers the loss.

The actual Y1 rule catalogue is not included in this file. The earlier V6 source-block addendum documented two ordered wire-rule patterns but could not map them to crisis IDs; this new generator context links Y1 rule selection to vault_wire_defuse, but does not reproduce the full rule literals here. Exact rule options and handler outcome remain incomplete.

### 3.2 Quick math ledger

- ID: quick_math_ledger.
- The snippet begins its title and description but is cut off before the returned object is complete.
- The hook exposes answerCrisisMath, but this excerpt does not show generated equations, answer validation, attempt limits, reward/loss branch or timing details.

### 3.3 Virus firewall purge

- ID: virus_firewall_purge.
- The crisis list and hook callback clickCrisisVirusNode confirm the type/action surface.
- A separate previously seen fragment generates shuffled nodes with isVirus flags and purged=false; however, the current excerpt does not include the complete generator branch, number of virus/clean nodes, time limit, click rules or success/failure handler.
- Do not infer the full puzzle from the callback name alone.

### 3.4 Crisis handler exposure

The returned game-hook object exposes hitCrisisTimingZone, answerCrisisAudit, cutCrisisWire, answerCrisisMath and clickCrisisVirusNode, along with previously captured handlers for code entry, sequence, blackout and fake-item selection.

These names prove UI/application exposure, not their complete internal implementations. In particular, answerCrisisAudit remains the visible handler for the regulatory-audit puzzle, but this file does not reveal its complete challenge data or scoring rules.

## 4. Black Swan warning and flash events

### 4.1 Black Swan warning UI

The bank panel receives blackSwanWarningUntil and computes remaining seconds when that timestamp is in the future. During the warning, it displays:
- «إنذار رادار الأزمات: انهيار سوق قادم!»
- A warning that global company stocks and BYTC are about to fall sharply, while gold rises as a safe haven.
- A prompt to convert assets before the event.

This establishes a timed warning presentation and the described expected market direction. It does not expose the trigger probability, warning lead time, actual price mutations, asset scope beyond the UI text, or whether the gold rise is guaranteed.

### 4.2 Flash event catalogue

The nw array defines six flash-event templates. The rE helper chooses one by random array index and returns an event with start/expiry timestamps, title, description, badge, click/passive multipliers and tone.

| Event ID | Duration | Click multiplier | Passive multiplier | Described scope |
|---|---:|---:|---:|---|
| gold_btc_boom | 32s | 1.15× | 1.15× | Gold and BYTC surge |
| stock_crash_sale | 30s | 1× | 1.2× | Discounted global stocks |
| click_happy_hour | 26s | 2× | 1.15× | Click value doubles |
| luxury_boom | 34s | 1.15× | 1.15× | Luxury assets appreciate |
| luxury_crash | 32s | 1.05× | 1.05× | Luxury assets temporarily discounted |
| income_surge | 28s | 1.15× | 1.6× | Projects and share distributions accelerate |

The template data proves configured event multipliers and durations. The excerpt does not show the scheduler/call site, event frequency, overlap policy, actual asset-price update functions, or whether event multipliers stack multiplicatively or are capped elsewhere.

## 5. Luxury and reward-wheel fragments

### 5.1 Weighted prize entries

A partially captured prize array referenced by oo and selected by sE shows these entries:

| Visible prize | Weight |
|---|---:|
| 5 grams of gold | 16 |
| 45-minute anti-steal shield | 14 |
| Fever ×2.1 | 12 |
| 3 grams of 24K gold | 9 |
| +75% hype and cash | 7 |
| Cash jackpot +14% | 4 |

sE sums all weights and selects an entry using a random weighted roll. Because the beginning of the array is missing, this is only a partial prize list; the total weight and full probability distribution cannot be calculated from this excerpt.

### 5.2 Luxury integration in profile modal

The profile/social modal receives:
- the player's luxury assets, luxury portfolio value, luxury defense percentage and luxury click-bonus factor;
- royal luxury IDs and royal luxury levels;
- callbacks to buy/sell ordinary luxury items and buy/upgrade royal luxury items;
- target profile, steal chance/bounds estimators, steal execution and cash-gift actions;
- espionage status/fee/execution;
- shield expiry, steal/gift counters and incoming events.

This confirms that the luxury, royal-luxury, social-steal, gift and espionage systems are wired into the same profile modal. It does not add the missing royal-luxury catalogue, item prices, bonus formulas or transaction implementation already marked unresolved in earlier analyses.

### 5.3 Auction buff activation wiring

The clan/auction integration callback looks up a relic by relicId and calls activateAuctionBuff with:
- passive bonus from the relic's passiveBonusPct;
- tax discount;
- market fee discount;
- a hard-coded defense bonus of 10%;
- the supplied expiry timestamp.

This is a UI-to-game-state mapping visible in the excerpt. It does not establish backend auction validation or prove that all relics should receive the same 10% defense value; the shown callback applies 10% to the activated buff object.

## 6. Achievements, daily wheel and clan/social UI

### 6.1 Achievement surface

The game hook exposes achievementsProgress, unlockedAchievementsCount, unclaimedAchievementsCount, claimAchievement and claimAllAchievements.

This establishes progress/count/claim interfaces. The current file does not include the achievement catalogue or claim-handler bodies. The 21-entry achievement catalogue remains documented in Analysis 006's source-block addendum; no new achievement targets or reward amounts are shown here.

### 6.2 Daily wheel / daily rewards surface

The hook exposes claimDailyStreakReward, claimLuckyWheelPrize, claimDailyGrandChest, canClaimDailyToday, canSpinWheelToday and shouldAutoOpenDailyModal.

The prize-array fragment adds the partial weighted entries in section 5.1. It does not show the complete wheel probability table, spin limits/cooldowns, prize-claim mutation or server reconciliation.

### 6.3 Clan chests and missions

The state contains claimedClanChests and dailyMissionsClaimed; the anti-cheat fingerprint incorporates their aggregate claim counts. Clan integration receives the claimed-chest state and exposes callbacks to mark a clan chest claimed, adjust cash and deliver support cash. This is UI/state wiring only; no new chest payout values, mission catalogue, claim validation or backend authority is established.

## 7. Steal and gift UI integration

The profile modal wires onExecuteSteal, onSendCashGift, estimateStealChance, estimateStealBounds, onExecuteEspionage and isTargetScouted, alongside the target profile and action-busy state.

This is consistent with Analysis 005's steal/gift/espionage surface and Analysis 006's hook inventory. The new excerpt does not reveal the underlying financial handler bodies or prove authoritative sender debit, receiver credit, shield application, cooldown enforcement or server-side anti-cheat checks. Preserve the prior unresolved status.

## 8. Upgrades/projects and company UI integration

The companies/projects tab passes balance, net worth, total earned, prestige count, owned projects and company stocks, plus fee-discount factor, insider-radar level and callbacks for buying projects and company ownership percentages.

The community tab exposes leaderboard, global chat, clans and friends, with clan/friend notification indicators. These fragments confirm navigation and component wiring; they do not add new project prices, company formulas or social transaction rules.

## 9. Comparison with Analysis 006 and prior reports

### Newly evidenced in this extraction
- Diamond-fever UI state with displayed ×2.1 multiplier and combo count display.
- Numeric quantization helper tx and a composite state fingerprint string Gu, plus anti-cheat/leaderboard component inputs and server-sync callbacks.
- Explicit nine-ID crisis catalogue and generator linkage for the wire-defuse crisis.
- Six flash-event templates with durations and click/passive multipliers.
- Black Swan warning text and countdown UI.
- Partial weighted reward-wheel entries.
- More complete profile-modal wiring connecting ordinary/royal luxury, steal, gift and espionage controls.
- Explicit achievement, daily-wheel and claim-all-achievement hook interfaces; these extend the known UI surface without new reward catalogue values.
- Auction relic activation mapping includes a 10% defense field in the shown callback.

### Repeated or not newly resolved
- Loan/steal/gift transaction function bodies remain absent.
- Static loan catalogue and steal/gift estimates remain as previously documented; no new financial terms are established.
- Royal luxury item catalogue, prices and bonus calculations remain absent.
- Achievement catalogue remains the 21 entries captured in Analysis 006's addendum.
- Complete crisis puzzle handlers and complete reward-wheel table remain missing.
- No server-authoritative anti-cheat, money-transfer or reward-claim enforcement is proven.

## 10. Artifact identity and confidence

- Reported size increased by 9.7 KB versus the previous 1,725.8 KB extraction.
- No hash/build ID or full raw bundle is supplied. This supports treating the current material as a distinct extraction/artifact size, but does not prove a distinct deployed release or exact code revision.
- Confidence is high for literal UI labels, listed event template values, crisis IDs and hook names shown in the snippets.
- Confidence is medium for intended behavior described in UI copy where actual event/handler code is missing.
- Confidence is low/unresolved for scheduling, backend authority, anti-cheat enforcement, financial effects and logic hidden by truncated excerpts.

## Status and next targets

Analysis only. Do not design or implement the automation until the user explicitly says «خلصت».

Highest-value next extraction targets:
1. Full declarations and call sites for fever/combo state, including the handler that increments/resets combo and applies the ×2.1 multiplier.
2. Full crisis generator branches and handlers for quick_math_ledger, virus_firewall_purge and regulatory_audit, plus the complete Y1 wire-rule table.
3. Black Swan trigger and market mutation functions.
4. Flash-event scheduler and multiplier application/overlap rules.
5. Full weighted wheel array and claim handlers.
6. Actual anti-cheat fingerprint submission/verification path, if present.
7. Full luxury catalogue and royal-luxury calculations, plus backend transaction path for social transfers.
