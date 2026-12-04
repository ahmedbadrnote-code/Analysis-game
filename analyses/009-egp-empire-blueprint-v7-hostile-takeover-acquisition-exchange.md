# Analysis 009 — EGP Empire Blueprint V7: Hostile Takeover, Full Acquisition & Player Exchange

- Reported bundle size: **1,735.5 KB**.
- Input: targeted source windows around hostile-company fields, hostile-share math, company dividend aggregation, public-share buyback, full acquisition, and player-exchange UI.
- Comparison baseline: Analysis 008 (V7 actual function definitions + integration blocks), Analysis 007 (V6 God Mode, 1,735.5 KB), and earlier company/share findings in Analysis 004.
- **Artifact identity caution:** this extraction reports the same 1,735.5 KB size as Analysis 007, but no cryptographic hash, build ID, or full raw bundle was supplied. It is a different targeted extraction, not proof of a new deployed build.

## 1. Executive findings

This scan adds substantial company-market mechanics:

1. Hostile-holder fields are part of the player-company database row and are parsed into client state.
2. The hostile takeover path is connected to purchases of player-company shares; the buyer's accumulated holding is compared against a threshold helper before hostile-holder metadata is written.
3. Selling shares can reduce the hostile holder below the threshold and clear the hostile-holder fields.
4. While a hostile takeover is active, the founder's computed payout is reduced to 70% of its normal founder-payout component (a 30% diversion). A qualifying hostile holder receives an additional computed amount whose multiplier CT is not present in the supplied excerpt.
5. The founder can buy back hostile control at a formula-derived price with a 15% premium; successful recovery raises company health by 10 points (maximum 100), clears hostile-holder metadata, and records maintenance time.
6. Full company acquisition has a separate price formula based on company market capitalization, bounded between EGP 2.5 million and EGP 800 billion. The client calls a database RPC and contains a direct-update fallback if the RPC is missing.
7. The company exchange UI exposes an exchange tab and a count of listed companies; the supplied excerpt does not contain the complete ordinary buy/sell exchange UI.
8. The public-share buyback snippet reduces total and available shares and updates share price, but contains **no explicit hostile-takeover immunity check**. The heading “IMMUNITY CHECK” is not itself evidence of immunity.

## 2. Database schema and row normalization

The company query column list is extended from the ordinary company fields with:
- hostile_holder_id
- hostile_holder_name
- hostile_shares
- last_maintained_at

The code first requests the extended column list. If the database reports a missing-column error (42703 or a message indicating that a column does not exist), it disables the extended-column mode and retries with the legacy column list. The update helper similarly retries an update without hostile metadata if those columns are unavailable.

This is a compatibility fallback: older schemas can still return/update ordinary company data, but hostile metadata will not be persisted through that legacy path.

The row normalizer maps:
- hostile_holder_id to hostileHolderId only when it is a non-empty string, otherwise null;
- hostile_holder_name similarly;
- hostile_shares to a positive floored integer, otherwise 0;
- last_maintained_at to the client timestamp field.

**Implication:** hostile state is represented in persistent company-row fields, not only transient React UI state. This does not prove that database row-level security or server-side business rules prevent forged updates.

## 3. Hostile takeover trigger during share purchases

The purchase path shown in Block 3 performs the following sequence:

1. Computes the buyer's post-purchase holding as current shares held in that company plus newly purchased shares.
2. Computes a takeover threshold using s0(totalShares).
3. Checks that the buyer is not the founder, that the post-purchase holding reaches the threshold, and that it is at least the existing hostileShares value.
4. If the condition passes, the company update includes:
   - hostile_holder_id = current user's UID
   - hostile_holder_name = display name (or fallback "مستثمر"), truncated to 60 characters
   - hostile_shares = buyer's post-purchase holding
5. Updates the local company list and reports hostile takeover, saying the buyer controls more than 51% of the shares offered and will divert 30% of the founder's profits until control is recovered.

The purchase condition also compares the new buyer's holding with the currently stored hostileShares value and does not visibly require hostile_holder_id to be empty. Therefore, in this client path, a different buyer whose holding reaches the threshold and is at least the recorded hostileShares can write their own hostile-holder identity over the previous record. The excerpt does not show whether a database policy/RPC/trigger blocks this, and it does not transfer or erase the previous holder's actual shares; it only changes the single hostile-holder metadata record. Treat this as a potential client-side takeover-record replacement path, not proof that a second hostile takeover is authoritatively accepted.

The exact body of s0 is not included in this V7 extraction. Analysis 004 previously captured a threshold helper based on a 40% hostile tranche and 51% of that tranche (approximately 20.4% of total shares for large companies). V7's use of s0 is consistent with that previously documented helper role, but this extraction alone does not prove that the helper implementation or threshold is unchanged.

**Important wording distinction:** the UI says “more than 51%” in relation to the offered/hostile tranche; it should not be paraphrased as 51% of all company shares.

## 4. Selling shares and losing hostile control

The sell path recalculates the seller's remaining holding after a sale and compares it with s0(totalShares).

- If the current user is the hostile holder and the remaining holding falls below the threshold, the database update clears hostile_holder_id, hostile_holder_name, and hostile_shares.
- If the remaining holding still meets the threshold, the code updates hostile_shares to the remaining holding.
- The local company cache mirrors the clear/update.
- A bankrupt company's shares are handled separately: the holding is removed locally with zero proceeds and the UI says the bankrupt shares were liquidated without return.

This establishes a client-side release path for hostile control when the hostile holder sells down below the threshold. The excerpt does not show a server-side trigger that independently enforces the same threshold.

## 5. Hostile-control recovery (founder buyback)

The V7 helper Y2(t) computes the displayed recovery price:

- hostileSharesUsed = max(1, floor(hostileShares || s0(totalShares)))
- recoveryPrice = max(150,000, round(hostileSharesUsed × sharePrice × 1.15))

The 1.15 factor is a **15% premium** over the marked value of the hostile block, with a minimum price of EGP 150,000.

The recovery callback:
- only proceeds for a logged-in founder who owns the company and when a hostile holder is present;
- rejects insufficient cash;
- deducts the quoted amount before the database write;
- raises health by 10 points, capped at 100;
- clears hostile_holder_id, hostile_holder_name, and hostile_shares;
- updates last_maintained_at and updated_at;
- restores the deducted cash if the database update fails;
- on success, reports that full control has been recovered and hostile profit diversion stopped.

This is consistent with Analysis 004's previously captured 15%-premium hostile buyback formula, though the helper name differs (W2 in the older extraction versus Y2 here). The actual server-side charge/validation is not included.

## 6. Company dividend and hostile-profit calculation

The playerCompaniesDividendPerSec aggregation loops through non-bankrupt companies and computes company financials using Zx(...) (not included here).

For each company, the excerpt derives:
- Re: calculated net profit per second;
- ct: health adjustment ratio, based on effective health divided by stored health;
- nt: adjusted profit estimate, capped by unknown Gs, using the maximum of calculated net profit and health-/macro-adjusted reported revenue;
- Bt: hostile threshold from s0(totalShares);
- ut: whether a hostile holder exists and its hostile share count reaches the threshold;
- W: whether the current player is the qualifying hostile holder.

### Founder payout

When the current player is the founder:

founderComponent = Re × founderPayoutRate

If a qualifying hostile takeover is active:

founderComponentPaid = founderComponent × 0.70

Otherwise the full founder component is included.

Thus the code confirms a **30% reduction/diversion of the founder-payout component** while hostile control is active. It does not show the destination or settlement schedule for the diverted amount in this excerpt.

### Shareholder dividend component

For a positive holding:
- ownership fraction is capped at 40%: min(0.4, heldShares / max(100,totalShares));
- the dividend component uses Re for the founder and nt for a non-founder;
- it multiplies by the company's dividendRate and the capped ownership fraction.

For the qualifying hostile holder, an additional term is added:

nt × 0.35 × CT

CT is not defined in the supplied source window. Therefore the exact hostile-holder bonus amount, cadence conversion, and whether this is a direct transfer of the founder's diverted 30% cannot be established here. Do not equate this additional term with the founder's 30% reduction without locating CT and the complete payout flow.

The final aggregate is floored and capped by unknown kT.

### Remaining dividend questions
- What exactly CT, Gs, and kT represent.
- Whether the extra hostile-holder term is credited on the same per-second basis or transformed elsewhere.
- Whether the 30% founder reduction is transferred to the hostile holder, retained by the company, or distributed through another mechanism.
- Whether the server recomputes and enforces the same dividend math.

## 7. Full company acquisition

The full-acquisition price helper hm(t) is:

- marketCap = max(100,000, sharePrice × totalShares)
- price = max(2,500,000, min(800,000,000,000, round(marketCap × 1.20)))

In other words, the asking price is approximately **120% of company market capitalization**, with a floor of EGP 2.5 million and a ceiling of EGP 800 billion.

The acquireCompany callback checks:
- a logged-in, non-anonymous user;
- buyer is not already the founder;
- company is not bankrupt;
- buyer has not reached the maximum owned-company count (Ue);
- sufficient cash for the computed price;
- online connection and the local busy guard.

It then deducts the price and calls the database RPC:

acquire_player_company({ p_company_id, p_buyer_name })

If the RPC returns an object with ok === true and the returned founder_id matches the buyer UID, the client treats the transfer as successful.

If the RPC is missing (recognized missing-function errors), the code falls back to directly updating player_companies with the new founder_id, founder_name, and timestamp, while clearing hostile-holder fields. It verifies that the returned row has the buyer as founder.

On success, local state changes the founder identity and clears hostile state. The UI message claims the company is officially transferred and protected for 24 hours. The 24-hour protection mechanism/field is **not visible in the supplied fallback update**, so it may be implemented inside the RPC or another path; it is not proven by this excerpt.

On failure, the client refunds the acquisition price.

### Security and consistency caveat

The RPC-first design suggests an intended server-side transaction. However, the client fallback directly updates ownership when the RPC is unavailable. Whether that fallback can actually succeed safely depends on database permissions, RLS policies, triggers, and server-side constraints not included in the bundle excerpt. Do not assume the client-side checks are authoritative.

## 8. Public-share buyback and immunity question

The supplied “PUBLIC SHARE BUYBACK (IMMUNITY CHECK)” block shows the founder:
- checks eligibility and available cash;
- deducts the buyback cost;
- reduces total_shares but never below 2,000;
- reduces available_shares;
- updates share_price to the calculated next price;
- increments shareBuybacksCount;
- restores the cash if the database update fails.

**No explicit hostile-holder check, hostile-field reset, immunity flag, or hostile-threshold protection appears in this block.** Therefore:
- this snippet proves ordinary public-share buyback/cancellation;
- it does not prove immunity from hostile takeover;
- because total shares change, the threshold helper may produce a different threshold afterward, but the impact cannot be determined without the exact s0 implementation and full transaction ordering.

The helper tk(...) that calculates the buyback cost, number of shares, price lift and next share price is not included in the supplied block. Analysis 002 had previously shown public buyback fields being updated, but not the full formula.

## 9. Player exchange UI

The UI excerpt confirms:
- a بورصة اللاعبين (Player Exchange) tab;
- the tab label includes the current listed-company count;
- a management view contains a flow for establishing a new joint-stock company and listing it on the exchange;
- the supplied snippet is only a partial UI window and does not include the complete exchange buy/sell controls or their calculations.

The full-acquisition button is separately visible in the company listing UI and displays the price from hm(company). It is not the same operation as buying a minority share position.

## 10. Cross-analysis comparison

### New in Analysis 009
- Persistent hostile-holder schema fields and backward-compatible column/update fallback.
- Explicit hostile metadata write during share purchase when the buyer reaches the threshold helper.
- Explicit hostile metadata clearing/update when the hostile holder sells below/remains above threshold.
- Dividend aggregation evidence for 30% reduction of the founder payout component and a separate hostile-holder term nt × 0.35 × CT.
- Recovery action details: 15% premium formula, health +10, clear hostile fields, timestamp update and refund on failure.
- Full acquisition helper and RPC-first ownership transfer flow with missing-RPC fallback.
- Player Exchange tab/count and company-formation UI evidence.
- Public-share buyback excerpt checked for hostile immunity; no explicit immunity code found in that snippet.

### Reconfirmed from Analysis 004
- The hostile threshold was previously captured as 51% of a 40% tranche (approximately 20.4% of total shares for large companies).
- Hostile recovery valuation uses a 15% premium and a minimum price.
- Additional share issuance uses a 25%-of-current-supply calculation bounded to 2,000–50,000 shares, with a 4% fee and dilution adjustment.
- Full acquisition was previously described as 1.2× market cap with 2.5m–800b bounds. The current hm excerpt gives a slightly more explicit max(100k, marketCap) intermediate before applying 1.2×; the outer bounds remain the same.

### Not newly established
- Exact s0, CT, Gs, kT, and tk implementations in this extraction.
- Server-side/RLS enforcement for hostile share changes, recovery, public buybacks, and acquisition.
- The implementation of the advertised 24-hour post-acquisition protection.
- Complete Player Exchange buy/sell UI and transaction logic.
- Whether public-share buyback grants any indirect or direct hostile-takeover immunity.

## 11. Evidence discipline and next extraction targets

For the next scan, prioritize:
1. Definition and all call sites of s0 (hostile threshold), CT, Gs, and kT.
2. Definition of tk (public-share buyback calculation) and the complete buyback handler.
3. The RPC/database implementation of acquire_player_company, including the 24-hour protection mechanism and ownership constraints.
4. Database RLS/policies/triggers for player_companies, especially hostile fields and founder_id.
5. Complete player-exchange buy/sell handlers and their price/fee/slippage calculations.
6. Full dividend settlement path, to determine where the hostile 30% reduction and extra 35% × CT term are credited.

No automation has been designed or implemented. Continue analysis only until the user explicitly says **«خلصت»**.
