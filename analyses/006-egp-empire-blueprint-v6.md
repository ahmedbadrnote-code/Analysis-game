# Analysis 006 — EGP Empire Blueprint V6 (Loan, Steal, Gift & Transfer Hook Scan)

- Extraction timestamp: 2026-12-02 20:40:07 UTC (as supplied).
- Reported bundle size: **1,725.8 KB**, matching V4 and V5.
- Evidence quality: keyword occurrence inventory plus a narrow minified excerpt around the game-hook return object. The submitted material does **not** include the function bodies for the named handlers, nor the actual loan configuration objects. No bundle hash/build ID is supplied.

## 1. What V6 actually exposes

The excerpt around position ~1,137,449 shows the game hook returning these callable methods:

- `rescueActiveLoanWithGems: Rc`
- `applyStealOutcome: Cc`
- `applyGiftSent: Ua`
- `applyIncomingInteractions: Lr`
- `takeBankLoan: kn`
- `repayBankLoan: Sc`

This is evidence that the hook exposes these operations to the UI/application layer. It does not reveal their implementation, arguments, return values, validation, persistence, or server-side effects.

Other nearby exposed methods include `adjustCash`, `syncServerTruth`, `hydrateFromCloudSave`, `spendGems`, and `refundGems`. Their proximity in the returned object does not prove that the financial handlers use those methods in any particular way.

## 2. Loan function scan

The scan reports one occurrence each for:

- `takeBankLoan` at position 1,137,449
- `repayBankLoan` at position 1,137,465
- `rescueActiveLoanWithGems` at position 1,136,717

The provided excerpts show only their names in the returned hook object. The reported search windows around these positions repeat the same hook-return excerpt and do not include the function definitions.

The scan also reports one occurrence each for `loan_starter` at position 693,511 and `loan_sovereign` at position 694,139, but supplies no matching source text for either occurrence. Consequently V6 adds no independently inspectable loan terms beyond the static catalogue already documented in Analysis 005.

Still unresolved:
- loan amount selection and actual eligibility enforcement;
- origination-fee deduction and net disbursement;
- whether interest is simple, compound, or otherwise calculated;
- due-time and repayment amount calculation;
- early/late repayment behavior;
- default processing and liquidation order;
- rescue gem price, eligibility, and effects;
- server/database authority and rejection behavior.

The three static product definitions already captured in Analysis 005 remain the only evidenced loan terms in the supplied material: starter 5%/min + 3% fee + 180s; expansion 8%/min + 4% fee + 210s; sovereign 12%/min + 5% fee + 240s. These are catalogue values, not proof of the complete runtime loan lifecycle.

## 3. Steal and gift outcome hooks

V6 reports one occurrence each for:
- `applyStealOutcome` at position 1,137,382;
- `applyGiftSent` at position 1,137,403;
- `applyIncomingInteractions` at position 1,137,420.

The hook-return object confirms all three names are exposed. It does not show their function bodies.

Comparison with Analysis 005:
- Analysis 005 already captured the steal chance/loot estimates and the client-side interaction flow, including a local outcome callback after interaction insertion.
- Analysis 005 already captured gift input checks, minimum amount, same-target repeat window, interaction insertion and the success-message shield claim.
- V6 does not establish the actual recipient credit, sender debit, target shield mutation, incoming-event reconciliation, duplicate handling, or server-authoritative transaction semantics.
- `applyIncomingInteractions` is a useful newly explicit hook name in this extraction, but its existence alone does not establish which records it accepts, whether it is idempotent, or whether it changes balances.

Do not treat client-side outcome application as proof that the financial transaction succeeded on the authoritative backend.

## 4. Differences from Analysis 005

### Confirmed additions in the V6 extraction
- Explicitly enumerates the hook-return references for `takeBankLoan`, `repayBankLoan`, `rescueActiveLoanWithGems`, `applyStealOutcome`, `applyGiftSent`, and `applyIncomingInteractions`.
- Provides keyword occurrence counts and source positions for these names and two loan catalogue IDs.

### Not newly established
- No loan function body or loan terms are shown.
- No steal/gift outcome function body is shown.
- No transfer reconciliation algorithm is shown.
- No new numeric constant, amount, rate, cooldown, shield duration, or server-validation rule is established.
- The occurrence counts and positions are navigation clues, not implementation evidence.

## 5. Artifact identity and confidence

V6 reports **1,725.8 KB**, the same reported size as V4 and V5. With no cryptographic hash, build ID, or full raw bundle, this does not prove that V6 is a distinct deployed build. Treat it as a targeted extraction/navigation scan against the same reported-size artifact family.

Confidence:
- **High:** the six named handlers are exposed in the returned game-hook object shown in the excerpt.
- **High:** the supplied V6 text does not contain the bodies of those handlers.
- **Low / unresolved:** any claim about their internal financial behavior, server authority, or transaction success.

## 6. Next extraction targets

To close the remaining gaps, extract source text around the actual definitions rather than the hook-return references:
1. Search for assignment/declaration forms such as `kn=`, `Sc=`, `Rc=`, `Cc=`, `Ua=`, and `Lr=` and capture enough surrounding code to include each complete function.
2. Capture the complete `loan_starter`, `loan_expansion`, and `loan_sovereign` object literals.
3. Follow any imported/API/database helper called by these functions far enough to distinguish local optimistic state from confirmed server results.

Until those definitions and backend effects are evidenced, financial automation should not invoke these operations based solely on their exposed names.

## Status

Analysis only. No automation design or implementation has started. Continue waiting for the user's explicit **«خلصت»** before changing phase.


## 7. Additional source blocks — achievements, ranks, sectors and local rewards

The follow-up excerpts expand the V6 evidence beyond the original hook-name scan. They do not expose the loan, steal or gift transaction handler bodies.

### 7.1 Achievement catalogue

The `Th` array contains **21 achievements**. The final entry, `ach_wealth_100b`, is marked `isGrandFinale: true` and has zero cash reward; the preceding 20 entries have the following targets and rewards.

| Achievement | Metric / target | Cash reward (EGP) |
|---|---|---:|
| ach_first_100_clicks | clicks 100 | 600 |
| ach_wealth_10k | net worth 10,000 | 2,500 |
| ach_first_gold | gold grams 1 | 12,000 |
| ach_wealth_100k | net worth 100,000 | 25,000 |
| ach_quiz_master | quizzes won 5 | 150,000 |
| ach_wealth_1m | net worth 1,000,000 | 250,000 |
| ach_stock_trader | company shares 10 | 650,000 |
| ach_clicks_1000 | clicks 1,000 | 1,200,000 |
| ach_wealth_10m | net worth 10,000,000 | 2,500,000 |
| ach_calls_5 | calls answered 5 | 5,000,000 |
| ach_crisis_hero | crises repelled 3 | 15,000,000 |
| ach_wealth_100m | net worth 100,000,000 | 12,000,000 |
| ach_gold_100 | gold grams 100 | 30,000,000 |
| ach_wealth_1b | net worth 1,000,000,000 | 100,000,000 |
| ach_celebrities_12 | surpassed celebrities 12 | 320,000,000 |
| ach_wealth_5b | net worth 5,000,000,000 | 550,000,000 |
| ach_wealth_10b | net worth 10,000,000,000 | 1,100,000,000 |
| ach_wealth_25b | net worth 25,000,000,000 | 2,200,000,000 |
| ach_wealth_50b | net worth 50,000,000,000 | 3,800,000,000 |
| ach_wealth_75b | net worth 75,000,000,000 | 5,200,000,000 |
| ach_wealth_100b | net worth 100,000,000,000 | 0 (grand finale) |

The excerpt establishes catalogue values, not the full claim handler, repeat-claim protection or backend authority for reward issuance.

### 7.2 Wealth ranks

The `Rh` array contains 17 ranks. `N2(t)` scans from the highest threshold downward, returns the current and next rank, and calculates linear progress between their net-worth thresholds.

| Rank | ID | Minimum net worth |
|---:|---|---:|
| 1 | r1 | 0 |
| 2 | r2 | 50,000 |
| 3 | r3 | 500,000 |
| 4 | r4 | 5,000,000 |
| 5 | r5 | 50,000,000 |
| 6 | r6 | 500,000,000 |
| 7 | r7 | 5,000,000,000 |
| 8 | r8 | 50,000,000,000 |
| 9 | r9 | 500,000,000,000 |
| 10 | r10 | 2,500,000,000,000 |
| 11 | r11 | 15,000,000,000,000 |
| 12 | r12 | 1e15 |
| 13 | r13 | 1e18 |
| 14 | r14 | 1e27 |
| 15 | r15 | 1e33 |
| 16 | r16 | 1e63 |
| 17 | r17 | 1e93 |

The final rank threshold numerically matches V5 stage 35's wealth threshold, but the rank and stage systems remain distinct; no stage-gate dependency is shown here.

### 7.3 Company sectors

The `pr` catalogue contains five sectors:

| Sector | Founding cost | Initial share price | Total shares | Base revenue / employee | Payroll / employee / minute |
|---|---:|---:|---:|---:|---:|
| food_retail | 400,000 | 150 | 10,000 | 420 | 10,800 |
| tech_ai | 900,000 | 320 | 10,000 | 880 | 24,500 |
| real_estate | 2,200,000 | 680 | 10,000 | 1,550 | 40,000 |
| fintech | 4,800,000 | 1,350 | 10,000 | 3,100 | 82,000 |
| green_energy | 10,000,000 | 2,600 | 10,000 | 6,200 | 165,000 |

These are static sector inputs, not realized profit figures. The previously documented company formula also applies employee productivity, product/marketing levels, health, macro multiplier, enhancements, payroll and the unresolved profit cap `Fs`.

### 7.4 Deterministic sector macro cycle

- `K1=9e5` ms, exactly **15 minutes**.
- `Y1` phases: boom = 1.28 (+28% revenue); growth = 1.10 (+10%); tight = 0.88 (-12%); recession = 0.76 (-24%).
- `Od(sectorId, now)` derives a global 15-minute time bucket, the sector's index in `pr`, and a phase index using arithmetic plus JavaScript bitwise XOR/AND. It also returns seconds until the next 15-minute boundary.

Therefore the shown phase assignment is deterministic from time bucket and sector index, not a random roll. Companies in the same sector and same time bucket receive the same phase when evaluated with the same timestamp. The call sites/caching behavior are not included, so continuous refresh behavior is not established.

### 7.5 Repeated catalogues and puzzle configuration

- Loan `C2` repeats the same three loan products and terms already recorded in Analysis 005; it adds no loan lifecycle implementation.
- Executive `Kd` repeats the CFO/CTO/CMO bonuses from Analysis 003.
- Contract `qx` repeats the three contract definitions from Analysis 002.
- The wire puzzle excerpt contains two ordered rule sets: one requires cutting a blue wire before other listed wires and forbids the red emergency-lock wire; another requires red first, then blue, and forbids green and yellow. The enclosing crisis IDs and outcome handlers are absent, so these rules cannot safely be mapped to a specific crisis type from this snippet alone.

### 7.6 Local reward and state handlers in source block 2

The excerpt exposes partial implementations for:
- Referral welcome: local once-only flag and +5 gems, followed by gem sync reason `referral_welcome`.
- Referral milestones: +10 gems per newly claimed referral count, plus +20 at milestone 3 and +100 at milestone 10 if not already claimed; then sync reason `referral_milestone`.
- Financial policy: same-policy no-op and a 60-second local cooldown; updates `financialPolicy` and `policyCooldownUntilMs`.
- Daily grand chest: validates cash/gem/time inputs; records a daily `__grand_chest__` claim while retaining up to seven date keys; adds cash to balance/totalEarned and gems locally; extends `wheelBoostUntil`; positive gems are synced with reason `daily_grand_chest`.
- Official compensation: rejects blank or previously claimed compensation IDs; clamps cash/minimum balance/minimum total earned, caps total gems at 1e9 and compensated VIP items at 10; updates local state and syncs positive gem compensation with reason `official_compensation`.

These are visible local hook mutations with follow-up sync calls. The sync implementation is not included, so the excerpt does not prove server authority for the cash mutations or gem reconciliation.

## 8. Updated conclusion

This follow-up adds a 21-item achievement catalogue, 17 wealth ranks, five company-sector definitions, a deterministic 15-minute sector macro schedule and partial referral/chest/policy/compensation handlers. It repeats the earlier loan/executive/contract catalogues. Crucially, it still does not expose the bodies of `takeBankLoan`, `repayBankLoan`, `rescueActiveLoanWithGems`, `applyStealOutcome`, `applyGiftSent` or `applyIncomingInteractions`. Financial transaction semantics and backend authority remain unresolved. Analysis only; wait for explicit **«خلصت»** before automation design or implementation.
