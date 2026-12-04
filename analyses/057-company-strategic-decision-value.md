# Analysis 057 — time-weighted company strategic decisions

Date: 2026-12-04
Branch: `automation-v1`
Source: `EGP_EMPIRE_VERIFIED_EXTRACTION.txt`, strategic-decision catalogue near offset 325,125 and launch callback near offset 1,247,767.
Related: [Analysis 053](./053-company-operating-and-hiring-marginal-value.md), [Analysis 056](./056-company-enhancement-investment-value.md).

## 1. Verified strategic-decision catalogue

| Decision | Cost multiplier × share price | Active duration | Cooldown | Revenue bonus | Health |
|---|---:|---:|---:|---:|---:|
| R&D sprint | 120× | 180 sec | 240 sec | +24% | +5 |
| Viral marketing | 165× | 120 sec | 210 sec | +38% | +2 |
| Regional expansion deal | 240× | 240 sec | 330 sec | +30% | +6 |

The launch cost is `max(35,000, round(sharePrice × costShareMult × vipFactor))`, with VIP factor 0.65 for Tycoon VIP and 1 otherwise.

## 2. Time-weighted marginal model

Added `calculateCompanyStrategicDecisionValue`. It:
- Compares the current operating model against the same company with the decision's active revenue bonus and health gain.
- Integrates the marginal profit across the exact active interval.
- Splits the interval at every 15-minute sector macro boundary, so a decision crossing a boundary does not incorrectly apply one phase for its entire duration.
- Subtracts the one-time decision cost and checks affordability after the configured reserve.
- Rejects a still-active decision or an unexpired decision cooldown.

It reports the modeled incremental cashflow during the active window and the net benefit after cost. It does not value the share-price bump as recurring income.

## 3. Execution boundary

The source callback uses a detached/best-effort database update for the company row and updates local enhancement state. A local success message is not proof that the server persisted the decision. Accordingly, every result is marked:
- `automationEligible: false`
- `persistenceClass: "best_effort_hold"`

No strategic decision was launched and no RPC or game mutation was executed.

## 4. Verification

GitHub Actions run [#172](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47341747271) completed successfully:
- 84 tests passed, 0 failed.
- Source syntax checks passed.
- Browser bundle build and bundled syntax check passed.
- Browser-ready artifact upload passed.
