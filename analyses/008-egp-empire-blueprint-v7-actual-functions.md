# Analysis 008 — EGP Empire Blueprint V7: Actual Function Definitions (Extraction Validation)

- Extraction timestamp: 2026-12-02 20:41:31.619Z
- Reported bundle size: 1,725.8 KB
- Compared with: Analysis 007 (V6 God Mode, 1,735.5 KB), Analysis 006 (V6 hook inventory, 1,725.8 KB), and Analysis 005 (loan/social catalogue).
- Identity caution: V7 reports the same 1,725.8 KB as Analysis 006 and Analysis 005, and supplies no bundle hash/build ID. The timestamp and label alone do not prove a distinct deployed build.

## Executive finding

**The supplied “ACTUAL SOURCE CODE” block does not contain the requested game handlers.** It is React's internal event-system/runtime code. The short minified identifiers in the scan (`Cc`, `Ua`, `Lr`, `kn`, `Sc`, `Rc`) collide with identifiers used by React internals and cannot be identified as game functions from their names alone.

The scan reports three candidate positions for each requested symbol, but it supplies only one source block. That block begins around the first candidate region (roughly 40–67 KB), where the visible definitions are React event constructors and event normalization helpers. The second and third candidate regions (around 1.10–1.14 MB and 1.67–1.71 MB) are not shown as separate source excerpts. Therefore, this extraction does **not** establish whether the actual game handlers exist at those other positions.

## Candidate inventory supplied

| Requested label | Candidate positions |
|---|---:|
| takeBankLoan [kn] | 42,797; 1,109,499; 1,676,674 |
| repayBankLoan [Sc] | 42,827; 1,110,670; 1,677,502 |
| rescue loan with gems [Rc] | 45,170; 1,120,769; 1,684,921 |
| apply steal outcome [Cc] | 41,855; 1,106,220; 1,676,154 |
| apply gift sent [Ua] | 41,878; 1,106,848; 1,676,484 |
| apply incoming interactions [Lr] | 42,661; 1,107,158; 1,676,607 |

These are reported search/candidate positions, not proof that each position contains a function definition belonging to the game. The labels and minified names need lexical-scope and call-site validation.

## What the displayed source block actually shows

The visible excerpt contains React event infrastructure, including:

- A React synthetic-event constructor factory named `Ua`.
- Synthetic event subclasses/constructors such as `Hs`, `Sc`, `Mc`, `Rc`, and others, built by calling that factory.
- Event property normalization for keyboard, pointer, mouse, touch, clipboard, animation, transition, and form events.
- React DOM event registration/dispatch support and Fiber reconciliation/runtime code.

For example, the visible `Cc` is a function returning `false`, used as an event-default/propagation predicate in the React event layer. The visible `Ua` is a constructor factory for synthetic events. The visible `Lr` is an event-property descriptor object. The visible `kn`, `Sc`, and `Rc` are event constructor/property objects in this runtime section. They are not the loan, steal, gift or incoming-interaction handlers described by the scan headings.

**Important:** minified identifiers are local to scopes and are routinely reused. A name match without its enclosing scope, declaration context and call sites is not a reliable function identity.

## Comparison with prior analyses

### Analysis 005
Analysis 005 remains the source for the captured static loan catalogue:
- starter: 5% per minute, 3% origination fee, 180 seconds;
- expansion: 8% per minute, 4% origination fee, 210 seconds;
- sovereign: 12% per minute, 5% origination fee, 240 seconds.

It also contains the previously extracted client-side steal chance/loot bounds and gift validation details. The authoritative loan lifecycle, money movement and server-side enforcement were already unresolved. V7 does not add verified terms or transaction behavior.

### Analysis 006
Analysis 006 exposed hook-return names for:
`takeBankLoan`, `repayBankLoan`, `rescueActiveLoanWithGems`, `applyStealOutcome`, `applyGiftSent`, and `applyIncomingInteractions`, but did not include their bodies. V7's headings target those same six functions, yet the actual source excerpt supplied is React runtime code rather than those bodies. Thus V7 does not close the Analysis 006 gaps.

### Analysis 007
Analysis 007 added fever/combo UI, anti-cheat fingerprint clues, crisis definitions, flash-event templates, Black Swan warning UI, partial wheel prizes, and luxury/social modal wiring. V7 does not add verified evidence in those areas.

## What remains unresolved

No reliable new evidence is provided for:
- Loan amount calculation and eligibility enforcement inside the transaction handler.
- Loan origination fee deduction and cash disbursement.
- Interest calculation (simple/compound), repayment amount, repayment ordering or partial repayment.
- Due-date processing, default, liquidation order, fines or bankruptcy effects.
- Gem rescue cost, rescue timing or whether it prevents liquidation.
- Actual debit/credit mutation for outgoing and incoming gifts.
- How steal outcomes are reconciled with the target's state, shields or interaction inbox.
- Whether these operations are authoritatively validated by a backend/database rather than trusted client state.

Do not automate or recommend financial transactions based on the V7 source block.

## Required extraction correction for the next pass

For each of the six target functions:

1. Extract a separate source window around **each** reported candidate position, not just the first candidate. Suggested windows should include enough code before and after the position to capture the enclosing function/component and its call sites (for example, 8–15 KB on either side, adjusted to the extractor's output limit).
2. Include the exact declaration and enclosing scope, not just a text match for the minified identifier.
3. Show the function's complete body through its closing brace/statement boundary.
4. Include the call sites and any imported/API/database helpers it invokes, especially for loan creation, repayment, rescue, gift send/receive and steal reconciliation.
5. Validate identity by behavior and call graph. Do not assign a game meaning to a short identifier merely because the search heading labels it that way.
6. If a candidate is React/runtime code, mark it as a false positive and continue to the other candidate positions.

## Status

- [x] Receive V7 extraction.
- [x] Inspect all six reported candidate lists and the supplied source block.
- [x] Identify the displayed block as React event/runtime infrastructure, not the requested game handlers.
- [x] Compare with Analyses 005–007.
- [x] Record the extraction limitation and next-pass requirements.
- [ ] Obtain verified game-handler bodies for loans, steal, gifts and incoming interactions.
- [ ] Continue analysis only; wait for the user's explicit **«خلصت»** before automation design or implementation.


## Block 2 addendum — verified game-hook implementations

Received as a continuation of the same V7 extraction, headed “BLOCK 2 | APPLY STEAL OUTCOME / APPLY GIFT SENT / APPLY INCOMING INTERACTIONS / TAKE BANK LOAN / REPAY BANK LOAN / RESCUE LOAN WITH GEMS”. This block is materially different from the earlier React-runtime false-positive window in this report: the identifiers now appear as assignments inside the game hook, and the returned hook object maps them to the named game actions. This **corrects the earlier conclusion for the six target handlers**. The first displayed window remains React infrastructure; this second window contains the actual client-side game callbacks.

No new bundle size, hash or build ID is supplied with Block 2. Retain the V7 artifact identity caution from the report (1,725.8 KB reported for the extraction; no proof of a distinct deployed build).

### 1. applyStealOutcome — Cc

The callback receives an outcome object and:
- Displays the supplied message, using a success/gold or failure/red presentation.
- Normalizes positive cash gain through fn. For a negative delta, it prevents the balance from falling below zero when starting from a non-negative balance; if the balance is already negative, the expression prevents this handler from making it more negative.
- Recalculates bankruptcy using Ss and the current company-portfolio value; triggers the bank-seizure alarm if the result indicates bankruptcy.
- Stores the target-specific steal cooldown from w.cooldownUntil.
- Increments stealsWon or stealsFailed according to w.success.
- Adds only positive deltaCash to totalEarned and the associated Zr accounting helper.

The callback consumes an already-formed outcome (deltaCash, success, message, targetId, cooldownUntil). This excerpt does **not** show who calculates that outcome, whether it came from a trusted backend, or how the target's state is authoritatively debited. It is a local outcome-application function, not proof of server-side steal settlement.

### 2. applyGiftSent — Ua

After a gift is sent, the callback:
- Shows the gift amount and a shield message.
- Deducts the supplied gift amount from the sender's local balance, clamped at zero.
- Increments giftsSent.
- Extends the sender's shield to at least Date.now() + 1,200,000 ms = **20 minutes**.
- Persists the resulting local state through Pt.

This resolves the earlier ambiguity about the sender-side effect: the sender receives a 20-minute shield after a successful gift application. The callback itself does not show the gift-send database/API call or recipient credit; those must be traced separately. The 10-minute repeat restriction from Analysis 005 remains a separate earlier client-side rule.

### 3. applyIncomingInteractions — Lr

The callback:
- Reads processedInteractionIds and filters out interaction IDs already processed, preventing the same inbox event from being applied again locally.
- Processes the newly received interactions in reverse array order.
- For incoming gifts with positive amounts, adds the full amount to cash, increments giftsReceived, and includes the gift amount in totalEarned.
- For successful incoming steals, calculates a local loss as the lesser of the event amount and 5% of the running cash balance. With vip_royal_vault, only 25% of that calculated loss is charged (a **75% reduction**).
- For unsuccessful/blocked steal events, a finite positive amount is credited as compensation/fine to the target's balance and totalEarned.
- If at least one successful steal is processed, applies an automatic shield. The base duration is Hx; Royal Vault uses round(Hx × 1.5). Hx is not defined in this excerpt.
- Retains the most recent processed interaction IDs, capped to the last 60.
- Updates the processed IDs, giftsReceived, shieldUntil, balance, bankruptcy state and totalEarned locally.

The displayed notification text describes a 30-minute shield after a normal successful incoming steal and 45 minutes with Royal Vault, consistent with a 1.5× modifier. However, the actual duration is computed from Hx, whose literal value is not present here; treat 30/45 minutes as UI copy, not a verified constant until Hx is located.

The loop aggregates financial changes across all new interactions, but the excerpt only retains one notification object in the variable It after iteration. This is a UI-notification detail, not a change to the aggregate accounting.

**Important boundary:** this is the local inbox reconciliation callback. It does not prove that the incoming interaction rows, success flag, amount or compensation were validated by a trusted server, nor does it expose the sender-side authoritative transaction.

### 4. takeBankLoan — kn

The actual client-side loan creation callback is now visible:

1. Rejects a new loan if activeLoan already exists.
2. Enforces a **5-minute credit-review cooldown after repayment**, using Hs.current + 300,000 ms. Hs is set when repayment succeeds.
3. Looks up the requested tier in C2 and rejects unknown tier IDs.
4. Requires current net worth Wt to meet the tier's minNetWorth.
5. Calculates principal:
   principal = min(maxAmount, max(minAmount, floor(netWorth × multiplierOfNetWorth))).
6. Calculates the origination fee as round(principal × originationFeeRate).
7. Credits net proceeds = max(1,000, principal − fee).
8. Creates activeLoan with tierId, title, principal, amountOwed initially equal to principal, interestRatePerMin, takenAt and dueAt = now + durationSec × 1,000.
9. Updates local game state and displays the net deposit and warning that default confiscates gold/stocks with a 15% fine.

This clarifies that the fee is deducted from the loan proceeds, while the initial amountOwed is the **full principal**, not the net deposited amount. It also confirms that the stored per-minute interest rate is separate from the initial amountOwed.

**Still unknown:** this body does not accrue interest or update amountOwed. The actual interest clock/formula, default trigger, liquidation order, 15% fine calculation, server-side eligibility and authoritative loan creation remain outside the supplied block. Do not assume the stored interestRatePerMin is applied as simple or compound interest without locating its update path.

The three C2 product values remain those recorded in Analysis 005: starter 5%/min, 3% fee, 180s; expansion 8%/min, 4%, 210s; sovereign 12%/min, 5%, 240s. This block uses C2 but does not reproduce its object literals.

### 5. repayBankLoan — Sc

The repayment callback:
- Rejects if there is no active loan.
- Sets the required payoff to ceil(activeLoan.amountOwed).
- Requires enough cash to pay the full amount; **partial repayment is not supported by this callback**.
- On success, records Hs.current = Date.now(), deducts the full payoff, clears activeLoan and reports that the bank seizure risk is cleared.
- Rechecks activeLoan and balance inside the state update before committing.

This establishes full-payoff-only client behavior and the start of the five-minute cooldown before another loan. It does not show how amountOwed grows, whether another background handler can change it concurrently, or whether the backend independently validates repayment.

### 6. rescueActiveLoanWithGems — Rc

The rescue callback:
- Rejects if there is no active loan.
- Rejects if interestFrozen is already true.
- Uses an 800 ms local action guard.
- Spends Na.LOAN_RESCUE gems through ss; on spend failure it returns the required gem count. A rollback callback restores the prior activeLoan if the gem-spend service rejects the purchase.
- Sets interestFrozen = true.
- Extends dueAt to max(Date.now(), previous dueAt) + 240,000 ms = **four minutes beyond the later of now or the old due time**.
- Does not change amountOwed in this callback.
- Reports that the loan's interest is frozen at 0% and the deadline extended by four minutes.

The callback confirms the intended rescue effect and that the rescue cost is the constant Na.LOAN_RESCUE. The literal gem price is not present in this block. The code sets a state flag; the separate interest-accrual path must be inspected to prove that every interest update honors interestFrozen. Backend confirmation and liquidation cancellation are also not shown.

### 7. Lucky-wheel prize application

The visible wheel-prize mutation branch now supplies concrete reward effects:
- A 3-gram 24K gold reward increases GOLD24.owned by 3; if no average purchase price exists, it initializes avgBuyPrice from the current gold price.
- A boost reward sets wheelBoostUntil to at least now + 45 seconds; the UI message identifies this as **×1.65 for 45 seconds**.
- A fever reward sets feverUntil to at least now + 16 seconds, sets hype to 100 and identifies **×3.2 for 16 seconds**.
- A shield reward extends socialState.shieldUntil by **45 minutes**.
- The remaining visible branch adds 75 hype and cash equal to floor(3% of the helper input he), bounded from 2,500 to 80,000,000.
- Cash rewards update balance and totalEarned; gold, hype, fever, boost and shield fields are updated in the same state mutation.
- The daily wheel day key is stored to prevent a second claim for that day in this local state path.

This is stronger than Analysis 007's partial prize-array evidence: it shows the effect application for several prize kinds. The complete prize catalogue, weights, and source of helper value he are not included in this block.

### 8. Royal-luxury purchase and upgrade handlers

The block exposes actual callbacks for buying and upgrading royal-luxury items:
- Item lookup is through Dn; unknown IDs are rejected.
- Purchase is blocked if the ID is already owned and uses the item's gemsCost.
- A successful purchase adds the ID to royalLuxuryIds and initializes its level to 1.
- The success message reports item-provided clickBoostPct, passiveBoostPct, taxDiscountPct and defenseBonusPct.
- Upgrade requires ownership, reads the current level (minimum 1), and stops at level 5.
- Upgrade cost is calculated by fb(item.gemsCost, nextLevel).
- On success, royalLuxuryLevels is updated and Bd(item, nextLevel) returns the level-specific click/passive/tax/defense bonuses shown in the message.

The actual catalogue Dn, cost scaling helper fb, and bonus formula Bd are not included. Thus purchase/upgrade flow and level cap are confirmed, but item names, base prices, per-level prices and bonus scaling remain unresolved.

### 9. Daily grand chest, clan chests and daily missions

**Daily grand chest callback fl:**
- Normalizes cash to a positive finite integer capped at gi × 0.05.
- Clamps gems to 0–3 and boost duration to 0–180 seconds.
- Uses a date key and the sentinel __grand_chest__ to prevent a second local claim for that day.
- Adds cash to balance and totalEarned, adds gems, and extends wheelBoostUntil by the requested duration from max(existing expiry, now).
- Persists the date's claim list, retaining the latest seven dates.
- If gems are awarded, calls the gem-sync service asynchronously.

This reveals the shape and client-side claim guard, but not the source of reward arguments or backend claim validation.

**Clan chest callback Ci:**
- Accepts only a week key formatted YYYY-Www and chest tiers 1–5.
- Rejects a duplicate tier for that week.
- Stores unique claimed tiers and retains the latest six week keys.
- This callback records claim state only; it does not calculate or grant chest rewards.

**Daily mission callback Si:**
- Accepts a YYYY-MM-DD date key and a non-empty mission ID.
- Rejects duplicate mission IDs for that date.
- Stores unique claims and retains the latest seven dates.
- This callback records claim state only; reward calculation is elsewhere.

### 10. Whale pass, referrals and other reward handlers

**Whale pass purchase and daily claim:**
- Purchase spends Na.WHALE_PASS_30D gems and extends expiry by 30 days from max(now, existing expiry).
- The UI message advertises +25% income, a Blue Whale card and 2 gems every three days; the actual +25% income implementation is not shown here.
- Daily claim requires an unexpired pass, no claim for the current day and a 1,000 ms local action guard.
- Cash reward = round(max(250,000, min(5,000,000,000, max($t × 450, netWorth × 0.03)))).
- Claim count increments; every third claim awards 2 gems.
- Cash is added to balance and totalEarned; gems are updated locally and sent to the gem service.

**Referral rewards:**
- Welcome referral callback awards 5 gems once, marks referralWelcomeClaimed and calls the gem service.
- Referral milestone callback awards 10 gems per newly counted referral, plus a one-time +20 at 3 referrals and +100 at 10 referrals. It tracks claimed count and milestone IDs and syncs the gem grant.

**Royal feast cash reward:**
- Calculates round(max(250,000, min(5,000,000,000, max($t × 600, netWorth × 0.04)))).
- Adds the result to balance and totalEarned.
- The supplied callback does not show its eligibility/cooldown/claim-once gate; the caller must be inspected.

**Financial policy switch:**
- Rejects invalid IDs by falling back to the first h0 policy.
- Prevents reselecting the active policy and enforces a 60-second cooldown.
- Updates financialPolicy and policyCooldownUntilMs locally.

**Official compensation callback:**
- Requires a non-empty compId (trimmed to 64 characters) not already in claimedCompensations.
- Normalizes optional cash, minimum balance, minimum total earned, gems and VIP-item grants.
- Can raise balance and totalEarned to configured minima, raise the highest card tier (or unlock all tiers when requested), add gems and add up to ten distinct compensated VIP items.
- Records the compensation ID locally (up to 50 IDs) and persists the updated state.
- Calls the gem service for positive gem grants.
- This is a local application/deduplication path; the origin and authenticity of the compensation payload and any server-side one-time validation are not included.

### 11. Gem spending and server synchronization observations

The spendGems helper ss:
- Deducts gems locally first.
- For calls without an immediate server transaction token, schedules the server spend call after 150 ms; calls with a token invoke it immediately.
- If the server returns an explicit failure, invokes the supplied rollback callback and can reconcile the server gem balance/whale-pass expiry.
- The code shown does not specify what happens when the asynchronous helper resolves to null/undefined, so do not assume a confirmed server spend or automatic rollback in that case.

The server-truth helpers Or and Ec reconcile gems, whale-pass expiry and cumulative granted-gem totals. Or avoids decreasing an already-known expiry or cumulative granted-gem total; Ec computes newly granted gems relative to syncedGrantedGemsTotal and can use serverSaveGems when supplied. These are synchronization paths, not proof that all cash/social state is server-authoritative.

### 12. Corrected comparison and remaining gaps

**Now verified by Block 2 (client-side implementation):**
- Actual callback bodies for applyStealOutcome, applyGiftSent, applyIncomingInteractions, takeBankLoan, repayBankLoan and rescueActiveLoanWithGems.
- Loan principal/fee/net-proceeds calculation, full repayment requirement and five-minute post-repayment cooldown.
- Gem-rescue state change, four-minute due-date extension and interestFrozen flag.
- Sender-side 20-minute gift shield; incoming gift credit; local incoming-steal loss cap and Royal Vault reduction.
- Concrete effects for several wheel rewards and the local claim mutation.
- Royal-luxury purchase/upgrade flow and level-5 cap.
- Local guards/recording for daily grand chest, clan chest and daily mission claims.
- Whale-pass and referral reward calculations, policy cooldown and compensation application.

**Still not established:**
- Server-authoritative loan creation, repayment, interest accrual, overdue/default processing, liquidation, fines and rescue settlement.
- Actual value of Na.LOAN_RESCUE, Na.WHALE_PASS_30D, Hx, $t, and the complete C2/Dn catalogues.
- Whether interestFrozen is honored by the separate interest-accrual path.
- Backend validation/credit/debit for gifts, steals, incoming interactions, rewards and compensation claims.
- Complete lucky-wheel catalogue/weights and the exact meaning/source of he.
- Royal-luxury level cost and bonus formulas (fb/Bd).
- Whale pass's advertised +25% income implementation and royal-feast eligibility/cooldown.
- Whether the local anti-duplicate guards are mirrored authoritatively on the backend.

**Correction to the first-block finding:** the earlier React-runtime excerpt was correctly classified as a false positive, but it was not the only supplied source window. This Block 2 places the same short identifiers in the game hook's callback assignments and returned API, so the six requested game handlers are now verified as client-side functions. Do not retain the earlier blanket statement that V7 supplied no handler bodies.

## Updated status

- [x] Receive and inspect Block 2 source window.
- [x] Validate the six target callbacks in the game-hook scope and returned hook object.
- [x] Append the verified implementation evidence and correct the first-block-only conclusion.
- [x] Update master analysis, changelog and project status.
- [ ] Locate interest accrual/default/liquidation and server transaction paths.
- [ ] Continue analysis only; wait for explicit **«خلصت»** before automation design or implementation.


## Block 3 addendum — top-level call sites, loan UI and identifier-scope validation

Received a third source window headed “BLOCK 3 | APPLY STEAL OUTCOME / APPLY GIFT SENT / APPLY INCOMING INTERACTIONS / TAKE BANK LOAN / REPAY BANK LOAN / RESCUE LOAN WITH GEMS”. Unlike Block 2, this window is **not the six handler definitions**. It is a large excerpt from the app's top-level React component, showing how several hook APIs and local callbacks are wired into the UI. The short identifiers are reused in this different lexical scope.

### 1. Critical identifier-scope correction

The assignments in this block show the following meanings in the top-level component scope:

| Identifier | What this block actually assigns/contains | Not the Block 2 game handler |
|---|---|---|
| `Cc` | A callback that finds an auction relic and calls `t.activateAuctionBuff(...)`, copying relic perks and setting a 10% defense bonus. | Not `applyStealOutcome` here. |
| `Ua` | Result of calling `iE(...)`, a hook supplied with user, balance/net worth, panel state, `onAdjustCash`, and `onClaimRelicBuff`. | Not `applyGiftSent` here. |
| `Lr` | Boolean: `dt.playerCompanies || ua.myCompanies.length > 0`. | Not `applyIncomingInteractions` here. |
| `kn` | A `useMemo` object containing passive-income, tax, company-dividend, loan-drag and portfolio metrics. | Not `takeBankLoan` here. |
| `Sc` | Numeric total drain: `idleCashTaxPerSec + incomeTaxPerSec + loanDragPerSec`. | Not `repayBankLoan` here. |
| `Rc` | A callback opening another player's profile, or the user's own profile if the selected user is self. | Not `rescueActiveLoanWithGems` here. |

This is direct evidence that minified names are reused across scopes. It does **not** invalidate the Block 2 handler identification, which was established from the handler assignments and returned game-hook API in that separate scope. It does mean candidate labels based only on a short identifier or text-search position are unsafe without the enclosing scope and call sites.

### 2. Loan interest-cost display path

The `kn` memo computes:
- `operatingCostPerSec` from the tax profile;
- `grossPassivePerSec = passivePerSec + operatingCostPerSec`;
- company dividends and estimated auto-project income;
- idle-cash tax and operating-income tax per second;
- `loanDragPerSec = max(0, amountOwed × interestRatePerMin / 60)`, but only when an active loan exists and `interestFrozen` is false;
- `totalLoanDebt = activeLoan.amountOwed` and active-loan count (0 or 1).

The next assignment sets `Sc = idleCashTaxPerSec + incomeTaxPerSec + loanDragPerSec`.

**Interpretation boundary:** this proves that the UI/summary metrics calculate a per-second loan-cost estimate directly from the current `amountOwed` and stored per-minute rate, and suppress that displayed drag while `interestFrozen` is true. It does **not** show a timer that mutates `amountOwed`, whether the same expression is used by the authoritative accrual path, or whether interest is simple/compound. Do not treat `loanDragPerSec` as proof that debt is actually compounded or even accrued by this memo.

### 3. Active-loan UI and user actions

The rendered UI confirms:
- An active loan panel displays `amountOwed` and a countdown derived from `dueAt - now`.
- When the remaining time is at most 30 seconds, the panel switches to a red warning style.
- The rescue button is shown only while `interestFrozen` is false. Its tooltip says the rescue freezes interest and extends the deadline by four minutes; it displays the required gem count from `Na.loanRescue`.
- If the gem balance is below that displayed cost, the rescue button routes the user to the gems store; otherwise it calls the wrapper `Ee`, which invokes `t.rescueActiveLoanWithGems()`.
- The repayment button is shown when cash is at least the displayed `amountOwed`; it calls `t.repayBankLoan()`. If the balance is lower, the UI routes to the bank.
- This UI wiring is consistent with the Block 2 rescue and full-repayment callbacks.

**Small UI/handler threshold mismatch:** Block 2's repayment handler requires cash at least `ceil(amountOwed)`, whereas this UI visibility test compares cash against the unrounded `amountOwed`. If `amountOwed` is fractional and cash is between the raw amount and its ceiling, the UI may show “Repay now” even though the handler rejects the attempt. Whether this can occur in normal state depends on the unseen debt-update/rounding path.

### 4. Other integration evidence

- The top-level component passes `t.applyStealOutcome`, `t.applyGiftSent`, and `t.applyIncomingInteractions` into the community/social hook `BE(...)` as `onApplyStealOutcome`, `onApplyGiftSent`, and `onReceiveIncomingInteractions`. This is a concrete call-site connection between the game-state handlers documented in Block 2 and the social/community hook.
- The same hook receives `antiCheatFlagged`, clan-defense data, VIP items, supporter status, and the revenge-ticket consumer, showing the inputs available to the social action layer. This still does not prove backend authority.
- A separate company hook is initialized with `onAdjustCash`, `onUpdateHolding`, and `onUpdateCompanyEnhancement`; this is context only, not a new company-financial formula.
- The active-loan UI calls the repayment and rescue callbacks directly; the excerpt does not expose their backend/API calls.

### 5. Updated findings and remaining gaps

**Newly verified from Block 3**
- The three social handlers from Block 2 are wired into the community/social hook.
- Loan cost per second is represented in the summary metrics as `amountOwed × interestRatePerMin / 60`, gated by `!interestFrozen`.
- Loan debt and due time are surfaced in the active-loan UI, with a 30-second urgency style and direct rescue/repayment actions.
- Identifier collisions across the top-level component and game-hook scope are real and demonstrated, so lexical-scope validation is mandatory.

**Still unresolved**
- The actual state mutation that accrues interest into `amountOwed`.
- Whether the displayed loan-drag formula matches the accrual formula and how/when it is applied.
- Default detection, liquidation ordering, 15% fine implementation and bankruptcy consequences.
- Backend/API/database validation and authoritative settlement for loans, gifts and steals.
- The exact literal value of `Na.loanRescue` and whether gem spending is confirmed remotely.

## Block 3 status

- [x] Inspect top-level React component source window.
- [x] Map the six short identifiers to their actual meanings in this lexical scope.
- [x] Trace social handler props into the community/social hook.
- [x] Record the loan interest-cost metric and active-loan UI wiring.
- [x] Compare UI repayment threshold with the Block 2 handler's rounded payoff threshold.
- [ ] Locate the separate interest-accrual and default/liquidation paths.
- [ ] Continue analysis only; wait for explicit **«خلصت»** before automation design or implementation.
