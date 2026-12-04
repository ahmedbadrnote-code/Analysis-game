# Analysis 025 — free vault generation, rarity and rewards

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source regions: vault rarity/reward helpers around 446,000; click/vault progression around 853,000–855,000; reward resolver around 883,700.

## 1. Free vault generation

- A starter vault is granted once, with base rarity `rare`.
- Normal vault progress increments from eligible main clicks and creates a free vault every 500 progress clicks.
- Pending vault queue is capped at six. When queue capacity is reached or the alternating slot condition applies, the game may place a timed vault in one of three slots.
- Hype/fever can grant an extra timed vault with a 15% chance when a slot is available.
- Free vault slots can be started without spending gems. Only one slot countdown may run at a time.
- Skipping a countdown costs gems; the cost is prorated to remaining time and must never be used by the default bot.

## 2. Rarity and reward model

The mini-game upgrades the vault's base rarity through random checks. The chance is capped at 45% and depends on current rarity plus a hidden dry-streak helper. A near-miss state is also tracked. The exact dry-streak-to-probability mapping is not yet isolated.

The reward base value is:

`B = max(450, effectiveClickValue×35, passivePerSec×28, min(netWorth×1.5%, max(passivePerSec×140, effectiveClickValue×280, 250,000)))`

| Final rarity | Cash multiplier | Gems | Gold | Timed boost |
|---|---:|---:|---:|---|
| Common | 0.90–1.25× B | 20% chance of 1 | 0g | none |
| Rare | 1.80–2.35× B | 1 or 2 (65% chance of 2) | 45% chance of 1g | ×1.5 for 25s |
| Epic | 3.40–4.30× B | 2 or 3 (45% chance of 3) | 2g | ×2 for 45s |
| Legendary | 6.50–8.00× B | 5 or 7 (35% chance of 7) | 5g | ×2.5 for 75s |

Reward resolution:
- Removes the opened vault from the pending queue.
- Adds cash and total-earned using the normal local save-state update.
- Adds gems and gold; gold average cost is preserved or initialized to current price.
- Extends the vault boost expiry and keeps the strongest active boost multiplier.
- Resets vault dry streak on epic/legendary; otherwise increments it, capped at 20.
- Increments total vaults opened.

## 3. Automation policy

- Free pending vaults: **priority claim**, because they require no currency spend and offer cash/gems/gold/temporary boosts.
- Free timed slots: start countdown whenever no other slot is running; claim immediately after expiry.
- Paid instant skip: **never automatic**; gem cost is an opportunity cost.
- Flash-shop vaults: purchase only after separate cash/gem expected-value analysis; not part of default automation.
- Open the vault through the game's normal UI mini-game. Do not invent rarity results or directly call the reward resolver with a chosen rarity.
- Verify the pending-queue change, reward deltas, and cloud save before marking the reward durable.

## 4. Tapping implications

The game main-click handler keeps a rolling one-second tap window and rejects taps once the window already contains 14 events. It also computes the tap interval distribution for anti-abuse behavior. The replacement should use conservative, genuine UI interactions and adapt to measured acceptance; do not fabricate `isTrusted` or call private React props as Dragon-bot does.

## 5. Evidence limits

The rarity upgrade helper includes an additional dry-streak function not fully traced here. The vault reward and queue mutations are client-side and depend on the regular cloud-save path for durability. No vault was opened, skipped or claimed during analysis.
