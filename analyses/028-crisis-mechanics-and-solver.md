# Analysis 028 — emergency crisis mechanics and safe solver design

Date: 2026-12-04
Baseline: `index-BklVzDTD.js` SHA `913a4df02291ae6ee2c61dd82076fbc4bb12ebad`
Source region: crisis generation around 814,400–819,000; success/failure handlers around 827,800; UI/handlers around 870,800–875,000.

## 1. Crisis lifecycle and financial effect

Nine crisis types are randomly selected:
1. `cyber_code_breach` — enter a visible five-digit cancellation code.
2. `liquidity_freeze` — complete four numbered recovery steps in order; two options are traps.
3. `market_flash_crash` — stop a moving indicator inside a green zone three times.
4. `server_blackout` — repeatedly charge a generator to 100%.
5. `fake_invoice_hunt` — remove exactly three fake invoices; clicking a real invoice costs two seconds.
6. `vault_wire_defuse` — cut the required wire colors in the exact order described by the on-screen rule.
7. `quick_math_ledger` — solve two arithmetic questions; the second wrong answer causes failure.
8. `virus_firewall_purge` — click all red virus nodes in two waves; clicking a green vault costs two seconds.
9. `regulatory_audit` — answer two multiple-choice compliance questions; one wrong answer fails immediately.

Crisis time windows are approximately 13–20 seconds depending on type and difficulty. The generator sets lossPercent between 4% and 18% (after streak adjustment).

Success:
- Cash reward = min(globalCashCap × 2%, max(2,500, floor(balance × 2.5%))).
- Adds the reward to balance and totalEarned.
- Increments crisesRepelled and updates the behavior-state daily counter.

Failure:
- If balance >= 5,000, loss = min(balance, max(5,000, floor(balance × lossPercent))).
- If balance < 5,000, a separate loss formula can push balance down and may trigger bankruptcy handling.
- Increments crisesFailed and applies a temporary penalty state.

A failed solve can therefore cost a meaningful fraction of the account. The automation must not guess.

## 2. Data visibility makes most solvers deterministic

The generated crisis state is passed into the visible modal. The UI exposes enough information to solve most modes without React Fiber:
- The five-digit target code is visibly rendered.
- Sequence buttons display their numbered labels; traps have no valid 1–4 order.
- The timing slider shows the green zone and moving indicator as DOM geometry.
- Charge level and required button are visible.
- Fake/legitimate invoice labels are visible; the fake and legitimate catalogues are static in the inspected bundle.
- Wire rule and color labels are visible; the rule explicitly states cut order and excluded colors.
- Math equation and answer choices are visible.
- Audit prompt and choices are visible; four prompt/answer pairs are static in the bundle.
- Virus nodes visibly distinguish red virus from green safe vault.

## 3. Safe solver logic

A deterministic solver can use the public DOM and visible labels:
- Code entry: read the five visible digits and submit them in order.
- Sequence: parse the 1–4 prefixes and click each in ascending order.
- Timing: compare indicator center against the green-zone rectangle and press only when inside.
- Charge: click until displayed charge reaches 100%.
- Fake invoices: match exact fake labels from the catalogue; never infer from amount alone.
- Wire: parse the cut-order phrase before the exclusion clause; match visible color labels.
- Math: parse the displayed arithmetic expression with a safe tokenizer (no eval) and select the matching numeric answer.
- Audit: map the exact prompt to the correct choice label from the source catalogue.
- Virus: click only buttons visibly labeled `فيروس!`, never the green `خزينة` nodes.

Event handling:
- Some challenge controls use `onPointerDown`, others `onClick`. The adapter must dispatch only the correct event type for each control and verify progress after every step.
- Do not set or spoof `isTrusted`; do not call private React props/Fiber callbacks.
- The code-entry handler explicitly displays the target code, so there is no need to brute-force or guess.
- Abort if the modal structure is unfamiliar, the countdown is too short, required data is missing, or a step does not advance as expected.

## 4. Automation policy

Crisis handling is a priority defensive task because success yields cash and failure can cause a balance penalty/bankruptcy. The solver must:
1. Detect the modal immediately.
2. Identify one of the nine known modes.
3. Build a deterministic action plan from visible data.
4. Execute one step at a time with a progress check.
5. Stop immediately on an unexpected result; never retry a destructive/ambiguous step blindly.
6. Confirm the success counter and cash delta after resolution.

## 5. Remaining verification

- Confirm exact visible DOM selectors and timing-indicator geometry on a live modal.
- Verify which controls use `pointerdown` versus `click` through normal DOM behavior.
- Unit-test all parsers against captured text.
- Run bounded live verification only when a real crisis appears; do not trigger or fabricate a crisis for testing.

No crisis was triggered or answered during this analysis.
