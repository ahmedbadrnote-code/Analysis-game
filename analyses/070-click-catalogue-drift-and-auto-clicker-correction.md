# 070 — Click catalogue drift and auto-clicker income correction

Date: 2026-12-05
Branch: `automation-v1`
Status: source-level mismatch identified; catalogue correction committed; automated validation pending.

## Finding

The observer's auto-clicker estimate was overstated because `automation/project-catalogue.mjs` contained click-project bonuses that did not match the archived live-game bundle used by the current source baseline.

Archived game source:
- File: `incoming/game-source/egp-game-source-2026-12-05T14-38-01-482Z-part-01.txt`
- Blob SHA: `06c9d55c41b91b5f559326a8bf0ffa38eb0e1e8d`
- `click_ai_execution.clickBonus = 1600`
- `click_central_ops.clickBonus = 24000`

Before correction, the automation catalogue used 1850 and 36000 respectively. With the observed owned levels (AI execution 2, central ops 1), this inflated base click power by:
`(1850 - 1600) * 2 + (36000 - 24000) = 12500`.

The other observed click project levels were click_boost 7, click_broker_terminal 4, and click_quant_algo 3. Using the archived source values, the source-aligned base click power is:
`1 + 7*1.3 + 4*12 + 3*65 + 2*1600 + 1*24000 = 27453.1`.

## Live React cross-check

Read-only React inspection at 2026-12-05 18:48 showed:
- `effectiveClickValue = 29662.320265622802`
- `hypeMultiplier = 1`
- policy click multiplier = 1
- vault boost multiplier = 1
- flash boost inactive / multiplier 1

The source formula for the displayed click value includes the base passive contribution:
`(baseClickPower + basePassivePerSec * 0.0012) * clickFactors * hypeMultiplier`.

Using base passive `10009.464215122562` and global factor `1.08`:
`(27453.1 + 10009.464215122562 * 0.0012) * 1.08 = 29662.320265622802`.

This exactly reproduces the live React value.

The auto-clicker formula excludes the passive contribution and hype multiplier:
`level * 0.45 * max(1, baseClickPower * min(5.5, global * flash * luxury * policy * starter * vault))`.

With level 5 and observed active factors (global 1.08; remaining click factors 1):
`5 * 0.45 * 27453.1 * 1.08 = 66711.033 EGP/sec`.

Before catalogue correction, the observer produced `autoClickerClickMultiplier = 43149.348` and `autoClickerGrossPerSec = 97086.033`, consistent with the incorrect base click power `39953.1` multiplied by 1.08. The property named `autoClickerClickMultiplier` is the effective click base after factors, not a dimensionless multiplier; avoid interpreting it as the scalar factor.

## Changes

- Updated `click_ai_execution` clickBonus to 1600 and unlock threshold to 1.5m, matching archived source.
- Updated `click_central_ops` clickBonus to 24000 and unlock threshold to 35m, matching archived source.
- Added a regression test that asserts the two source-backed click bonuses and reproduces base click power 27453.1 for the observed levels.

Commits:
- Catalogue: `6486fca6c47282b56b0933aff84604ba4ee32ccf`
- Regression test: `6fc671583d70318c288e100a027824b93951bb58`

## Scope and safety

- No game actions, purchases, transfers, or other state-changing operations were performed.
- No changes were made to `main`.
- This validates the click-catalogue inputs and the derived auto-clicker estimate against the archived source and live React values. It does not establish server persistence or full economic strategy validation.
- GitHub Actions results must pass before this correction is marked operationally verified.
