# Analysis 022 — December 5 current-build economic parser coverage

Date: 2026-12-05  
Branch: `automation-v1`  
Source: `index-DJJ2hNZz.js`  
Raw source SHA-256: `b20d35343318afa7dc769197b42526578bb88f478317c60e065717df1b938938`

## 1. Actual-source parser fixture

Added `automation/tests/fixtures/current-build-2026-12-05-income-fragments.txt`, containing exact source fragments from the submitted December 5 main-bundle export. It includes the main income expressions, all relevant catalogues, the tax function, the royal scaling helper and the starter-boost function. No runtime save or account data is included.

The parser test now runs against these actual captured fragments, not only a synthetic example. All 11 mapped sections pass:
- global income multipliers;
- passive base and auto-clicker per-level factor;
- cashback tiers;
- tax brackets;
- financial policies;
- project catalogue;
- royal catalogue;
- royal luxury scaling;
- luxury caps;
- tax formula parameters;
- starter boost timing and multipliers.

## 2. Extracted current-build values

### Income multipliers
- Black VIP bonus: 30%; Starter Crown bonus: 15%; Whale Pass bonus: 20%.
- Clan income percentage cap: 20%.
- Timed multipliers: 1.18, 1.28, 1.18 and 1.24; combined cap 1.65.
- Penalty multiplier: 0.55.
- Passive synergy: +5% per `special_passive_synergy` level.
- Auto-clicker contribution factor: 0.45 per level in the captured expression.
- Starter boost: 180,000 ms, click multiplier 1.5, passive multiplier 1.35.

### Catalogues and policy
- 10 cashback tiers parsed.
- 10 tax brackets parsed.
- 3 financial policies parsed.
- 25 project catalogue entries parsed.
- 3 royal luxury entries parsed.
- Royal level scaling: 0.45 per level; royal tax-discount cap 18 percentage points; tax scaling 0.35 per level; defense scaling 0.25 per level.
- Luxury caps: click 75%, passive 65%, defense 75%, tax discount 45%; market-fee factor floor 0.40 and market-fee discount cap 60%.

### Tax formula
- Investment-shield thresholds: 18% → 8%, 35% → 18%, 55% → 28%, 75% → 38%.
- Active-investor bonus thresholds: 30% → 4%, 50% → 8%, 70% → 12%.
- Gold exemption multiplier: 0.45.
- Extra tax-discount cap: 45%.
- Minimum tax multiplier: 0.28.
- Idle-cash tax uses 60 seconds per minute.
- Operating-overhead rate cap: 55%.

These are source-extracted constants and formula parameters. They do not by themselves validate live state inputs or settlement behavior.

## 3. Why parser `valid` remains false

All mapped sections parse successfully, but the parser deliberately returns `valid: false` and diagnostic-only parameters. The current main bundle path/hash has not yet been promoted to a reviewed trusted manifest, and no adapter has passed the separate source-resource and runtime-state gates. Parser success must not silently authorize the values for gameplay decisions.

## 4. Verification

CI run [#500](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47489743386) passed 205/205 tests, source syntax, browser bundle validation and artifact upload. Artifact [15919074097](https://github.com/ahmedbadrnote-code/Analysis-game/actions/runs/47489743386/artifacts/15919074097).

No gameplay action was executed or enabled. Loans remain excluded. Adaptive source-change automation remains deferred to the final roadmap phase.

## 5. Next engineering steps

1. Review the new current-build manifest and hashes for the main bundle plus all declared lazy resources; do not accept unknown scripts.
2. Define adapter-specific source dependencies and verification rules. The current income formula parser alone does not validate company operations, auction settlement, rewards, or crises.
3. Reconcile the parsed source values with a fresh runtime snapshot and calibration export.
4. Only then decide which read-only planning calculations can consume this source profile. Keep all execution disabled.
