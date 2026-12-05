/**
 * Privacy-minimal live income calibration pack.
 * Includes only income model inputs/outputs and matching visible income labels.
 * Never includes balances, holdings, player identifiers, saves, cookies or credentials.
 */
const finiteOrNull = value => Number.isFinite(value) ? value : null;

function pick(source, keys) {
  const result = {};
  for (const key of keys) result[key] = finiteOrNull(source?.[key]);
  return result;
}

export function buildIncomeCalibrationReport(snapshot, visiblePageText = "") {
  const base = snapshot?.basePassiveIncomeSnapshot || {};
  const effective = snapshot?.effectivePassiveIncomeSnapshot || {};
  const global = snapshot?.globalIncomeFactorPreview || {};
  const external = snapshot?.externalIncomeRuntime || {};
  const source = snapshot?.sourceGuard || {};

  const visibleIncomeLines = String(visiblePageText)
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line && /(?:passive|income|دخل|سلبي|\b\/sec\b|\bper second\b)/i.test(line))
    .slice(0, 20)
    .map(line => {
      const values = line.match(/[-+]?\\d[\\d,]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?(?:\\s*(?:ج\\.م|EGP|LE|\\/ث|\\/sec|per sec|\\/s))?/gi) || [];
      return values.length ? "visible_income_value: " + values.slice(0, 5).join(" | ") : null;
    })
    .filter(Boolean);

  return {
    reportType: "income-calibration",
    schemaVersion: 1,
    capturedAt: Number.isFinite(snapshot?.capturedAt) ? snapshot.capturedAt : null,
    localSaveStructurallyValid: snapshot?.localSaveVerified === true,
    sourceCompatibility: typeof source.compatibility === "string" ? source.compatibility : "unknown",
    sourceStatus: typeof source.status === "string" ? source.status : "unknown",
    savedPassivePerSec: finiteOrNull(snapshot?.passivePerSec),
    basePassive: {
      valid: base.valid === true,
      reason: typeof base.reason === "string" ? base.reason : null,
      ...pick(base, ["projectIncomePerSec", "synergyMultiplier", "projectIncomeAfterSynergyPerSec",
        "companyStockDividendsPerSec", "externalCompanyDividendsPerSec", "basePassivePerSec"])
    },
    globalIncome: {
      valid: global.valid === true,
      complete: global.complete === true,
      reason: typeof global.reason === "string" ? global.reason : null,
      knownLocalFactor: finiteOrNull(global.knownLocalFactor),
      fullFactor: finiteOrNull(global.fullFactor),
      components: pick(global.components, ["cashbackFactor", "whalePassFactor", "temporaryFactor",
        "penaltyFactor", "vipFactor", "clanFactor"])
    },
    externalRuntime: {
      valid: external.valid === true,
      companyDividendPerSec: finiteOrNull(external.companyDividendPerSec),
      clanIncomePct: finiteOrNull(external.clanIncomePct),
      activeFlashValid: external.activeFlashEvent?.valid === true,
      activeFlash: external.activeFlashEvent?.active === true,
      flashPassiveMultiplier: finiteOrNull(external.activeFlashEvent?.passiveMultiplier)
    },
    effectiveIncome: {
      valid: effective.valid === true,
      reason: typeof effective.reason === "string" ? effective.reason : null,
      ...pick(effective, ["prePolicyPassivePerSec", "boostedPassivePerSec", "autoClickerGrossPerSec",
        "grossPassivePerSec", "operatingCostPerSec", "effectivePassivePerSec",
        "idleCashTaxPerSec", "loanDragPerSec", "estimatedCashNetPerSec",
        "globalIncomeMultiplier", "luxuryPassiveFactor", "policyPassiveMultiplier",
        "starterPassiveMultiplier", "vaultMultiplier", "activeInvestorBonusPct"])
    },
    visibleIncomeLines,
    privacy: "No balance, net worth, holdings, company names, player/account identifiers, local save, cookies, tokens or credentials are included."
  };
}
