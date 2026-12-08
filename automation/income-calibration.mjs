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
  const liveHeader = snapshot?.financialHeaderRuntime || {};
  const source = snapshot?.sourceGuard || {};

  const classifyVisibleIncomeLine = line => {
    const value = line.toLowerCase();
    if (/الدخل السلبي المسجل|saved passive/.test(value)) return "saved_passive";
    if (/قاعدة الدخل السلبي|base passive/.test(value)) return "base_passive";
    if (/الدخل السلبي الفعلي|effective passive/.test(value)) return "effective_passive";
    if (/gross passive|إجمالي الدخل السلبي/.test(value)) return "gross_passive";
    if (/ضريبة التشغيل|مصاريف التشغيل|operating cost|operating overhead/.test(value)) return "operating_cost";
    if (/ضريبة الكاش العاطل|idle.cash tax/.test(value)) return "idle_cash_tax";
    // The game's compact financial header deliberately has no text label:
    // it renders +<passivePerSec>/ث and -<estimatedExpensePerSec>/ث as separate spans.
    if (/^\+\s*[-+]?\d[\d٠-٩,٬]*(?:[.,٫]\d+)?\s*(?:[KMBT]|ألف|مليون|مليار|تريليون)?\s*\/(?:ث|sec|s)\s*$/i.test(value)) return "header_passive_rate";
    if (/^-\s*\d[\d٠-٩,٬]*(?:[.,٫]\d+)?\s*(?:[KMBT]|ألف|مليون|مليار|تريليون)?\s*(?:\/(?:ث|sec|s)|per\s*sec)\s*$/i.test(value)) return "header_expense_rate";
    if (/^مصاريف\s*0(?:\s|$)/.test(value)) return "operating_cost";
    if (/الدخل السلبي|passive income|passive per second/.test(value)) return "passive_income";
    if (/\bincome\b|\bearnings?\b|الدخل/.test(value)) return "income";
    return null;
  };

  const visibleIncomeLines = String(visiblePageText)
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean)
    .slice(0, 80)
    .flatMap(line => {
      // React renders the two financial-header spans as adjacent flex children.
      // innerText may concatenate them into one line (for example +12K/ث-1K/ث),
      // so extract each signed per-second token independently before label parsing.
      const compactRates = [...line.matchAll(/([+-])\s*(\d[\d٠-٩,٬]*(?:[.,٫]\d+)?(?:[eE][+-]?\d+)?\s*(?:[KMBT]|ألف|مليون|مليار|تريليون)?)(?:\s*(?:ج\.م|جنيه(?:\s*مصري)?|EGP|LE))?\s*\/(?:ث|sec|s)/gi)];
      if (compactRates.length) {
        return compactRates.slice(0, 5).map(match => {
          const category = match[1] === "-" ? "header_expense_rate" : "header_passive_rate";
          return "visible_income_value[" + category + "]: " + match[0].trim();
        });
      }
      const category = classifyVisibleIncomeLine(line);
      if (!category) return [];
      // Keep only currency/per-second measurements. Never export the raw page line,
      // player names, balances, IDs, or unrelated numbers.
      const values = [...line.matchAll(/[-+]?\d[\d٠-٩,٬]*(?:[.,٫]\d+)?(?:[eE][+-]?\d+)?\s*(?:[KMBT]|ألف|مليون|مليار|تريليون)?\s*(?:ج\.م|جنيه(?:\s*مصري)?|EGP|LE|\/ث|\/sec|per\s*sec|\/s)(?:\s*\/\s*(?:ث|sec|s))?/gi)]
        .map(match => match[0].trim());
      if (!values.length && category === "operating_cost" && /^مصاريف\s*0(?:\s|$)/.test(line)) values.push("0");
      return values.length ? ["visible_income_value[" + category + "]: " + values.slice(0, 5).join(" | ")] : [];
    });

  const visibleValueFor = category => {
    const prefix = "visible_income_value[" + category + "]: ";
    const line = visibleIncomeLines.find(value => value.startsWith(prefix));
    if (!line) return null;
    const first = line.slice(prefix.length).split(" | ")[0];
    const match = first.match(/([-+]?\d[\d٠-٩,٬]*(?:[.,٫]\d+)?(?:[eE][+-]?\d+)?)(?:\s*(K|M|B|T|ألف|مليون|مليار|تريليون))?/i);
    if (!match) return null;
    const scale = ({ K: 1e3, M: 1e6, B: 1e9, T: 1e12, "ألف": 1e3, "مليون": 1e6, "مليار": 1e9, "تريليون": 1e12 })[String(match[2] || "").toUpperCase()] || 1;
    const normalized = match[1].replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))).replace(/[٬,]/g, "").replace("٫", ".");
    const parsed = Number(normalized) * scale;
    const value = category === "operating_cost" || category === "header_expense_rate" ? Math.abs(parsed) : parsed;
    return Number.isFinite(value) ? value : null;
  };
  const compareVisible = (category, modelValue) => {
    const expected = finiteOrNull(modelValue);
    const observed = visibleValueFor(category);
    if (expected === null || observed === null) {
      return { available: false, modelValue: expected, visibleValue: observed,
        delta: null, tolerance: null, matches: null };
    }
    const delta = observed - expected;
    const tolerance = Math.max(0.01, Math.abs(expected) * 0.005);
    return { available: true, modelValue: expected, visibleValue: observed,
      delta, tolerance, matches: Math.abs(delta) <= tolerance };
  };

  // Keep the reconstructed formula as a diagnostic only. The live React header
  // props are authoritative for the displayed expense when available.
  const grossPassivePerSec = finiteOrNull(effective.grossPassivePerSec);
  const operatingCostPerSec = finiteOrNull(effective.operatingCostPerSec);
  const idleCashTaxPerSec = finiteOrNull(effective.idleCashTaxPerSec);
  const loanDragPerSec = finiteOrNull(effective.loanDragPerSec);
  const effectivePassivePerSec = finiteOrNull(effective.effectivePassivePerSec);
  const estimatedIncomeTaxPerSec = grossPassivePerSec === null || operatingCostPerSec === null
    ? null : Math.min(grossPassivePerSec * 0.45, operatingCostPerSec);
  // The live header's expense line is the tax profile's operating cost + idle-cash tax + loan drag.
  // Income tax is a separate cap used by the net-passive formula, not an extra header expense item.
  const estimatedHeaderIdleCashTaxPerSec = idleCashTaxPerSec;
  const estimatedExpensePerSec = [operatingCostPerSec, estimatedHeaderIdleCashTaxPerSec, loanDragPerSec]
    .every(value => value !== null)
    ? operatingCostPerSec + estimatedHeaderIdleCashTaxPerSec + loanDragPerSec : null;

  const liveHeaderExpenseAvailable = liveHeader.valid === true &&
    Number.isFinite(liveHeader.headerExpensePerSec);
  const headerExpenseComparison = compareVisible("header_expense_rate",
    liveHeaderExpenseAvailable ? liveHeader.headerExpensePerSec : estimatedExpensePerSec);
  headerExpenseComparison.sourceFormula = liveHeaderExpenseAvailable
    ? "live_react_header_props.estimatedExpensePerSec"
    : "operating_cost + idle_cash_tax + loan_drag";
  if (liveHeaderExpenseAvailable) {
    headerExpenseComparison.modelEstimate = estimatedExpensePerSec;
    headerExpenseComparison.modelDelta = estimatedExpensePerSec !== null
      ? liveHeader.headerExpensePerSec - estimatedExpensePerSec : null;
  }
  if (!headerExpenseComparison.available) {
    headerExpenseComparison.reason = liveHeaderExpenseAvailable
      ? "visible_header_value_unavailable" : "required_model_components_unavailable";
  }

  const visibleIncomeComparisons = {
    savedPassivePerSec: compareVisible("saved_passive", snapshot?.passivePerSec),
    headerPassiveRatePerSec: compareVisible("header_passive_rate", finiteOrNull(effective.effectivePassivePerSec) ?? snapshot?.passivePerSec),
    // Compare the combined header estimate against the source-derived tax/expense formula,
    // never against operatingCostPerSec alone.
    headerExpenseRatePerSec: headerExpenseComparison,
    basePassivePerSec: compareVisible("base_passive", base.basePassivePerSec),
    effectivePassivePerSec: compareVisible("effective_passive", effective.effectivePassivePerSec),
    operatingCostPerSec: compareVisible("operating_cost", effective.operatingCostPerSec)
  };

  return {
    reportType: "income-calibration",
    schemaVersion: 2,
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
        "autoClickerLevel", "autoClickerClickMultiplier", "autoClickerMultiplierCap",
        "flashClickMultiplier", "globalPassiveMultiplierCap", "passiveWealthMultiplier",
        "grossPassivePerSec", "operatingCostPerSec", "effectivePassivePerSec",
        "idleCashTaxPerSec", "loanDragPerSec", "estimatedCashNetPerSec",
        "globalIncomeMultiplier", "luxuryPassiveFactor", "policyPassiveMultiplier",
        "starterPassiveMultiplier", "vaultMultiplier", "activeInvestorBonusPct",
        "grossForTaxPerSec", "operatingOverheadRate", "effectiveTaxMultiplier",
        "effectiveIdleRatePerMin", "rawIdleCashTaxPerSec", "goldExemptionBonus",
        "idleCashAllowance", "taxableIdleCash", "taxBracket", "policyTaxMultiplier",
        "investedRatioPct", "investmentShieldDiscountPct", "extraTaxDiscountPct",
        "portfolioValue", "netWorth"]),
      estimatedIncomeTaxPerSec,
      estimatedHeaderIdleCashTaxPerSec,
      estimatedExpensePerSec
    },
    liveHeaderRuntime: {
      valid: liveHeader.valid === true,
      reason: typeof liveHeader.reason === "string" ? liveHeader.reason : null,
      summaryAvailable: liveHeader.summaryAvailable === true,
      ...pick(liveHeader, ["grossPassivePerSec", "netPassivePerSec", "companiesDividendsPerSec",
        "autoProjectsPerSec", "idleCashTaxPerSec", "incomeTaxPerSec", "loanDragPerSec",
        "operatingCostPerSec", "taxProfileIdleCashTaxPerSec", "estimatedExpensePerSec",
        "headerPassivePerSec", "headerExpensePerSec", "headerExpenseDelta", "headerPassiveDelta"]),
      headerInstanceCount: Number.isInteger(liveHeader.headerInstanceCount) ? liveHeader.headerInstanceCount : null,
      financialSummaryInstanceCount: Number.isInteger(liveHeader.financialSummaryInstanceCount) ? liveHeader.financialSummaryInstanceCount : null,
      source: typeof liveHeader.source === "string" ? liveHeader.source : null,
      trust: typeof liveHeader.trust === "string" ? liveHeader.trust : null,
      modelDeltas: {
        headerPassivePerSec: liveHeader.valid === true &&
          Number.isFinite(liveHeader.headerPassivePerSec) && Number.isFinite(effective.effectivePassivePerSec)
          ? liveHeader.headerPassivePerSec - effective.effectivePassivePerSec : null,
        grossPassivePerSec: liveHeader.valid === true &&
          Number.isFinite(liveHeader.grossPassivePerSec) && Number.isFinite(effective.grossPassivePerSec)
          ? liveHeader.grossPassivePerSec - effective.grossPassivePerSec : null,
        operatingCostPerSec: liveHeader.valid === true &&
          Number.isFinite(liveHeader.operatingCostPerSec) && Number.isFinite(effective.operatingCostPerSec)
          ? liveHeader.operatingCostPerSec - effective.operatingCostPerSec : null,
        idleCashTaxPerSec: liveHeader.valid === true &&
          Number.isFinite(liveHeader.taxProfileIdleCashTaxPerSec) && Number.isFinite(effective.idleCashTaxPerSec)
          ? liveHeader.taxProfileIdleCashTaxPerSec - effective.idleCashTaxPerSec : null,
        estimatedExpensePerSec: liveHeader.valid === true && Number.isFinite(liveHeader.estimatedExpensePerSec) &&
          Number.isFinite(estimatedExpensePerSec)
          ? liveHeader.estimatedExpensePerSec - estimatedExpensePerSec : null
      }
    },
    visibleIncomeLines,
    visibleIncomeComparisons,
    privacy: "No balance, net worth, holdings, company names, player/account identifiers, local save, cookies, tokens or credentials are included."
  };
}
