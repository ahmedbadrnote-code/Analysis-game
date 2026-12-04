# Analysis 022 — Whale Pass purchase and daily reward economics

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source region: approximately 910,000–912,000; VIP UI chunk `VipStoreModal-C1R8W5vV.js`.

## 1. Purchase

- Whale Pass costs exactly 100 gems (`WHALE_PASS_30D`).
- The purchase handler first acquires a 800 ms action lock, then spends gems through the shared gem-spend path with purchase ID `whale_pass_30d`.
- If the server-side gem spend fails, the callback restores the previous local expiry.
- On success, it extends from `max(Date.now(), currentExpiry)` by 2,592,000,000 ms (30 days), so an active pass is extended rather than overwritten.
- The UI describes the pass as 30 days, +25% income, a blue whale card and 2 gems every three days.

## 2. Daily claim

The daily claim handler:
- Requires the pass to be active.
- Rejects a duplicate claim for the current game-day key.
- Uses the shared `whale_daily` 1,000 ms action lock.
- Increments the total claimed days.
- Pays 2 gems every third successful claim (days 3, 6, 9, ...).
- Pays cash = `round(max(250,000, min(5,000,000,000, max(netPassivePerSec × 450, netWorth × 0.03))))`.
- Updates local balance, total-earned, daily-earned, gems, last-claim day and claim count.
- On a gem-bearing claim, calls the gem synchronization helper `Sd(2, "whale_daily")` and applies the returned server gem balance.

## 3. Economics

A full 30-day term can yield:
- At least 7,500,000 EGP in daily claim cash if all 30 claims are collected (30 × 250,000 floor).
- Up to 150,000,000,000 EGP in daily claim cash at the per-day 5b cap (30 × 5b).
- 20 gems over 30 daily claims (10 three-day rewards).
- The VIP-store tooltip advertises +25% income while the pass is active. However, the core income formula directly shows a +20% factor from an active `whalePassExpiresAtMs`. The remaining 5 percentage points are not isolated in the inspected code, so the automation must use the verified +20% factor until the extra effect is identified.

These are upper/lower bounds on the daily claim component, not a guarantee of total net profit. The pass costs 100 gems and has an opportunity cost: gems can be used for other game features. A precise buy recommendation must compare the expected 30-day 25% income uplift plus daily cash and 20 gems against the current best alternative use of 100 gems, and must account for how often the bot can actually claim daily.

## 4. Automation policy

- If the pass is already active, daily claim is a priority free reward. It can be scheduled once per game day, with post-claim checks on day key, cash delta and gems.
- Do not purchase or renew automatically merely because the balance has 100 gems.
- The purchase decision belongs in the gem-allocation optimizer and must require a positive conservative net value versus holding gems for other verified benefits.
- A purchase timeout must be reconciled against both server gem balance and pass expiry before any retry.
- Never claim a daily reward as durable until the regular cloud-save/server-truth path has reconciled it.

## 5. Evidence limits

The client bundle reveals the shared gem-spend helper and the daily claim mutation, but the SQL/RPC implementation behind the gem-spend and gem-sync helpers is not included in the extraction. The tooltip's +25% claim does not fully match the directly visible +20% whale-pass factor in the core income loop; the extra 5% is unresolved. No gems were spent and no daily reward was claimed during analysis.
