# Analysis 044 — active-session value of click upgrades

Date: 2026-12-04  
Source: main bundle click-value and auto-click calculations around offsets 833,700–835,500.

## Why click upgrades need a separate model

Click upgrades add `clickBonus` to base click power. Their value is not passive project income:
- Manual value depends on actual manual clicks per second.
- Auto-clicker value also increases because auto-clicker gross income scales with base click power.
- Hype affects manual click value, but is excluded from the auto-clicker multiplier chain.
- Session duration matters: an upgrade can have a good active-session return and poor value if the user is offline or not clicking.

## Implementation

Added `calculateClickUpgradeMarginalValue`:
- Computes manual click value before and after adding one click bonus, including the 1-unit floor and full manual click multiplier chain.
- Computes auto-clicker value before and after the click-power increase, preserving the separate no-hype multiplier chain and its own floor.
- Multiplies manual marginal value by an explicitly measured manual click rate.
- Returns combined gross marginal cash per second and projected value over a supplied session horizon.
- Returns zero during bank freeze and rejects missing/invalid activity or multiplier inputs.

## Limitations

- This is gross active-session value. It does not forecast idle-cash tax, future boost expiry, user inactivity, changing hype or server-side click settlement.
- A trustworthy click rate must come from a timestamped rolling observation, not a guessed default or lifetime total-click count.
- It is not directly comparable with passive-project after-tax payback until the common horizon and tax treatment are normalized.
- No purchase or live RPC was executed.
