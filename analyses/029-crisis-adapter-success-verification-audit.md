# Analysis 029 — Crisis adapter success-verification audit

Date: 2026-12-04
Branch: `automation-v1`
Scope: static review of `automation/crisis-adapter.mjs` and `automation/crisis-core.mjs`, followed by a fail-closed correction.

## Confirmed defect

Before this change, `successVisible(root)` returned true whenever the crisis modal root was no longer connected to the DOM. The same adapter also returned `success: true` when the modal disappeared during its initial 1.1-second observation delay.

Those conditions prove only that the modal disappeared. They do not prove that the requested puzzle was solved, that the game accepted the answer, or that the crisis penalty was avoided. A timeout, route transition, external close, or unrelated UI change could therefore be misreported as success.

Several individual solvers also treat modal disappearance as a successful early exit. The final result now applies an independent verification gate, so those early exits cannot override the missing success evidence.

## Correction implemented

- Added pure helper `hasExplicitCrisisSuccess(text)` in `automation/crisis-core.mjs`.
- The helper accepts only the explicit success phrases already recognized by the adapter:
  - `تم إحباط`
  - `اجتياز التفتيش`
  - `فك تجميد السيولة`
  - `إعادة تشغيل السيرفرات`
  - `تثبيت السوق بنجاح`
- `successVisible(root)` now requires both a still-connected modal and one of those explicit success markers.
- If the modal disappears before solving or during a solver, the result is now `success: false` with reason `modal_closed_without_success_signal`.
- Final success is independently gated by the explicit signal; a solver's own boolean is not enough.
- Added a unit test proving an explicit marker is accepted while an empty or generic modal-closed message is rejected.

## Safety impact

This intentionally favors false negatives over false positives. A valid game resolution that closes the modal without leaving one of the recognized success messages may now be reported as unverified and stop the crisis loop. That is safer than falsely recording success and continuing unattended.

## Verification

- Source changes committed to `automation-v1`.
- GitHub Actions run `47308683747` completed successfully: source syntax checks, unit tests, single-file bundle build, bundled syntax check and artifact upload all passed.
- No live game crisis was triggered and no game state was mutated during this audit.

## Remaining work

1. Inspect real modal success/failure behavior to determine whether success markers remain visible outside the modal or whether the game exposes a stronger post-crisis state signal.
2. Add DOM integration tests for modal disappearance, explicit success, and failure/timeout states.
3. Do not enable the crisis adapter by default until live modal behavior is verified.
