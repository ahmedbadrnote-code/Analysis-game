# Analysis 039 — Global income multiplier and starter boost audit

- Date: 2026-12-04
- Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, main bundle around offsets 829000–834900 and the `Od` helper near offset 748000.
- Scope: resolve the exact global income multiplier inputs and the timed new-player boost. Static source analysis and unit tests only.

## 1. Global income multiplier — confirmed

The game computes `Tt` as a product of:
- Card-tier cashback: `1 + cashbackRate`.
- VIP factor: `1 + 0.30` for Black Card + `0.15` for Starter Crown + `0.20` for active Whale Pass.
- Clan income factor: `1 + min(20, max(0, clanIncomePct)) / 100`.
- Temporary boost product: quiz ×1.20, VIP ×1.35, call ×1.22, wheel ×1.30, capped at 1.85.
- Penalty factor: ×0.55 while the income penalty is active, otherwise ×1.

The flash-event passive multiplier is separate from `Tt` and is multiplied afterward. Luxury/auction passive factor is also separate.

## 2. Starter boost — confirmed

The game helper `Od(startedAt, now)` applies a short initial-session boost only when elapsed time is at least zero and strictly less than 180,000 ms:
- Click multiplier: ×1.5.
- Passive multiplier: ×1.35.
- At or beyond 180 seconds, both return to ×1.

This is not a stage progression multiplier. The earlier Analysis 038 wording “stage multiplier” has been corrected to “starter boost multiplier”.

## 3. Implementation

Added:
- `calculateGlobalIncomeMultiplier` with the exact VIP, clan cap, temporary product cap and penalty factors.
- `calculateStarterBoost` with exact three-minute boundary behavior.
- Renamed the passive-income helper input from `stagePassiveMultiplier` to `starterPassiveMultiplier` to avoid misrepresenting the source.

Tests cover all VIP factors, clan cap, temporary cap, penalty, invalid cashback, the 180-second boundary and future/missing start timestamps.

## 4. Limits

These helpers are not yet wired to live observer inputs. The observer still needs trustworthy current VIP entitlement, clan bonus, card cashback, active temporary boosts, penalty expiry, start timestamp and current time. The calculation helpers must remain advisory until those fields are captured with provenance and freshness. No game actions or RPCs were executed.


## Verification addendum

GitHub Actions run [47322237504](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47322237504) completed successfully:
- 42 tests passed, 0 failed.
- Source syntax checks passed.
- Browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.

No live browser/game integration was performed.
