# Analysis 024 — simulated markets, share dividends and trading costs

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source regions: market generators around 809,000–812,000; core economy loop around 837,000–844,000; buy/sell handlers around 854,000–862,000.

## 1. Market timing and price generation

- The main economy loop runs every 250 ms.
- Market prices are updated every sixth loop: approximately every 1.5 seconds while the game loop is active.
- FX/commodity phase lengths are generally 12–31 market ticks; stock phase lengths are generally 12–29 ticks. At the observed tick cadence, a phase can last roughly 18–46 seconds.
- Asset prices use phase drift, risk/volatility noise, a market bear-bias and min/max clamps.
- Stock prices use phase drift plus volatility noise and occasional randomly generated surge/crash events. A stock already far above its base price receives negative drift and higher crash probability; a stock far below base can receive positive drift and surge probability.
- Both generators use `Math.random()`. These are simulated game markets, not live external exchange prices. Short-term direction is probabilistic, not reliably predictable from a single phase label.

## 2. Asset market transaction rules

- A buy request is a fraction of current balance (0–100%). Safe assets can use the requested fraction; high-risk assets are additionally constrained by a 25% net-worth position cap and the remaining room under that cap.
- A sell request is a fraction of the owned units.
- Transaction fee = asset fee rate × fee-reduction factor × current market fee factor.
- Fee-reduction factor is `max(0.30, 1 - 0.10 × special_fee_reducer_level - 0.20 × vip_crisis_radar_owned)`.
- Currency-to-gold conversion sells all USD/EUR/SAR holdings into GOLD24 after the gold purchase fee.
- The inspected buy/sell handlers mutate local game state and rely on the normal save path; no per-trade server RPC appears in these handlers.

Base asset examples:
- SAR: 0.8% fee, 0.65% volatility, safe.
- USD: 1.0% fee, 0.9% volatility, safe.
- GOLD24: 1.2% fee, 1.1% volatility, safe; also adds an idle-cash tax exemption equal to 45% of gold value.
- EUR: 1.3% fee, 1.1% volatility, safe.
- APEX: 2.0% fee, 4.4% volatility, moderate.
- BTC: 2.8% fee, 6.0% volatility, extreme.

## 3. Global stock market

The 14 global share instruments have fixed per-share dividends per second in the game catalogue. At catalogue base price:

| Ticker | Base price | Dividend / share / sec | Base-price gross payback |
|---|---:|---:|---:|
| APLX | 14,000 | 0.7 | 5.7 hours |
| MCRS | 40,000 | 1.9 | 6.0 hours |
| GOGL | 135,000 | 5.5 | 7.0 hours |
| AMZNX | 450,000 | 17 | 7.6 hours |
| METO | 1,750,000 | 58 | 8.6 hours |
| TSLO | 6,800,000 | 200 | 9.8 hours |
| NVDO | 30,000,000 | 760 | 11.3 hours |
| TSMX | 125,000,000 | 2,900 | 12.3 hours |
| ARMK | 480,000,000 | 11,000 | 12.4 hours |
| LVX | 1,850,000,000 | 36,000 | 14.7 hours |
| OIA | 6,200,000,000 | 115,000 | 15.5 hours |
| SPXO | 16,500,000,000 | 280,000 | 17.0 hours |
| BRKX | 36,000,000,000 | 590,000 | 17.4 hours |
| BLRK | 78,000,000,000 | 1,180,000 | 18.9 hours |

Payback above is catalogue base price divided by per-share dividend after adjusting for the initial purchase fee at the ticker's base fee rate. It excludes operating overhead, tax, policy effects, temporary modifiers, price changes and the liquidity opportunity cost. Actual net payback must use the current price and net incremental passive income.

Trading rules:
- A share ticker unlocks at its `unlockAtEarned` threshold, unless already owned.
- A single ticker position is capped at 25% of net worth.
- A single buy call is capped at 25% of current cash balance; repeated calls are possible but must respect the position cap and reserve.
- Purchase fee = ticker fee × fee-reduction factor × market fee factor.
- Dividend income is added to gross passive income every economy tick.
- Sell proceeds are reduced by the same fee. Only positive realized profit (proceeds after fee minus average purchase cost) is added to `totalEarned`; returned principal is not new income.

## 4. Strategy implications

1. **Dividend yield is the strongest structural reason to hold global shares.** The listed base-price gross payback is measured in hours, not days. This can dominate short-term speculative price trading if the dividend formula remains active and the position is held.
2. The best candidate is not automatically the lowest-priced ticker: rank by current per-share dividend / effective per-share cost, then apply tax/overhead, position concentration, unlock, liquidity reserve and risk.
3. Because the game updates prices every ~1.5 seconds and uses random shocks, the bot must not chase every tick. Use a smoothed price/phase signal and a minimum expected return above round-trip fee friction.
4. Market fee reducer levels can have high value if trading is frequent, but their own upgrade cost must be compared against expected fee savings.
5. Do not count gross dividends as net income. The core loop applies card/Whale/VIP/clan/boost/policy/luxury multipliers and then subtracts operating overhead and idle-cash tax.
6. Global shares and safe assets are local-save mutations in the inspected client path; durable success still depends on the normal cloud save and fresh hydration checks.

## 5. Automation classification

- Global share acquisition for dividend yield: **priority candidate after live-state and tax-adjusted payback calculation**.
- Holding shares for recurring dividends: **priority** while expected net dividend exceeds alternatives and position cap is respected.
- Selling shares solely because of a temporary price dip: **prohibited**.
- Short-term stock speculation: **optional low allocation only**, after the core dividend portfolio and reserves are funded.
- Gold/FX trading: **tax/liquidity management first**, speculation second.
- BTC/APEX speculation: **disabled by default** until risk-adjusted performance is proven.
- Company-share trading and hostile takeovers remain separately gated by the company audit and user's exclusions.

## 6. Evidence limits

This report traces the client-side simulation and transaction handlers. It does not inspect backend SQL or prove that a client-side market state is authoritative after cloud hydration. No trade or currency conversion was performed.
