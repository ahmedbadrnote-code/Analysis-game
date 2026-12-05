# Analysis 019 — Calibration export entrypoint mismatch

Date: 2026-12-05
Branch: automation-v1

## Finding
The checked-in `automation/dragon-engine.js` is an older standalone observer. Its panel contains only Start, Stop, Refresh and Close controls. It does not implement the income-calibration export button. Therefore, running that source file cannot display the requested calibration control.

The current modular observer source, `automation/src/observer.mjs`, does contain the `تقرير معايرة الدخل TXT` button and its click handler. The handler collects a fresh observer snapshot and passes it to the privacy-minimal `exportIncomeCalibration` diagnostic exporter.

## Correct runtime artifact
Use the generated single-file bundle from GitHub Actions, not the checked-in legacy source file:

- Workflow run: [#474](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47482922345)
- Artifact: [egp-empire-automation](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47482922345/artifacts/15916792773)
- Build source: `automation/src/main.mjs` plus its imported modules.

## Corrective changes
1. Updated `automation/README.md` to distinguish the generated bundle from the legacy source file and link the verified artifact.
2. Added a visible Arabic warning banner to the legacy standalone file. It remains read-only and does not claim to provide calibration.
3. Updated project status, changelog and roadmap with the exact outstanding runtime check.

## Validation and limits
- Source inspection confirms the calibration button and handler exist in the modular observer.
- CI run [#475](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47487067976) passed 200/200 tests, source syntax, bundle creation, bundled syntax and artifact upload. The resulting artifact is [15918663090](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47487067976/artifacts/15918663090).
- The user must still run the generated artifact and confirm the button appears. No live calibration values have been captured by this correction.
- This does not validate owned-company rows in a live session.
- No gameplay actions, purchases, RPCs or financial operations were enabled.
- The final game-change adaptation phase remains deferred.
