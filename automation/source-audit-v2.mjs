/**
 * December 6, 2026 lazy-chunk semantic audit.
 * Records readable UI contracts only; never trusts a baseline or enables actions.
 */
const has = (source, pattern) => typeof source === "string" && source.includes(pattern);

export function inspectDecember6LazySources({ companyPanel = "", auctionPanel = "", taxModal = "", financialSummary = "" } = {}) {
  const company = {
    componentReceivesDynamicCapacity: has(companyPanel, "maxOwnedCompanies:D") && has(companyPanel, "hasTycoonVip:O"),
    founderPayoutUsesNetProfit: has(companyPanel, "Math.round(u.netProfitPerSec*ce.founderPayoutRate)"),
    hostileHolderPayoutFactor: has(companyPanel, "Math.round(R*.7)"),
    branchDisplayLimitSix: has(companyPanel, "s.branches.length") && has(companyPanel, "/6 مفتوحة")
  };
  const auction = {
    tierRoomsAreDataDriven: has(auctionPanel, "k.rooms[R]") && has(auctionPanel, "A[R]") && has(auctionPanel, "j[R]"),
    bidModes: { minimum: has(auctionPanel, "):q"), middleMultiplier: has(auctionPanel, "Math.ceil(q*1.25)"), boldMultiplier: has(auctionPanel, "Math.ceil(q*1.6)") },
    relicFields: ["minBid", "passiveBonusPct", "taxDiscountPct", "marketFeeDiscountPct", "durationDays"].every(key => has(auctionPanel, key))
  };
  const tax = {
    visibleTaxProfileFields: ["investmentShieldDiscountPct", "goldExemptionBonus", "taxableIdleCash", "effectiveOverheadRate", "idleCashTaxPerSec", "operatingCostPerSec", "investedRatioPct", "activeInvestorBonusPct"].filter(key => has(taxModal, key)),
    idleCashDisplayMentionsPassiveIncomeCap35: has(taxModal, "بحد أقصى 35% من الدخل السلبي")
  };
  const summary = {
    separatesProjectAndCompanyStreams: has(financialSummary, "autoProjectsPerSec") && has(financialSummary, "companiesDividendsPerSec"),
    separatesIdleCashAndOperatingTax: has(financialSummary, "idleCashTaxPerSec") && has(financialSummary, "incomeTaxPerSec"),
    exposesLoanDragSeparately: has(financialSummary, "loanDragPerSec")
  };
  const complete = Object.values(company).every(Boolean) && auction.tierRoomsAreDataDriven && Object.values(auction.bidModes).every(Boolean) && auction.relicFields && tax.visibleTaxProfileFields.length === 8 && tax.idleCashDisplayMentionsPassiveIncomeCap35 && summary.separatesProjectAndCompanyStreams && summary.separatesIdleCashAndOperatingTax && summary.exposesLoanDragSeparately;
  return { valid: complete, trustedBaseline: false, executionEnabled: false, sourceDate: "2026-12-06",
    sourcePaths: { companyPanel: "/assets/PlayerCompaniesPanel-DXBp8Atu.js", auctionPanel: "/assets/EmpireAuctionPanel-CdlB_8Pb.js", taxModal: "/assets/StagesAndTaxModal-Cf9jLjPS.js", financialSummary: "/assets/FinancialSummaryModal-De2L3MJu.js" },
    company, auction, tax, summary,
    limitations: ["The main bundle index-CUwPDBZ6.js is redacted in the supplied export; core formula bodies cannot be revalidated.", "The company panel imports founderPayoutRate and capacity inputs from the main bundle; neither definition is visible here.", "The auction panel receives room, tier and relic data as props; it does not define the authoritative catalogue or settlement rules.", "The tax modal displays tax-profile fields but does not contain the tax calculation."]
  };
}


/**
 * December 6 core-bundle formula audit.
 * Parses exact source signatures but deliberately never trusts a runtime baseline.
 */
export function inspectDecember6CoreSource({ source = "", sourceSha256 = null } = {}) {
  const stock = source.match(/function fp\\(e\\)\\{if\\(!Number\\.isFinite\\(e\\)\\|\\|e<=0\\)return 0;let t=([0-9.e+-]+);if\\(e<=t\\)return e;let n=t\\+Math\\.sqrt\\(\\(e-t\\)\\*t\\);return Math\\.min\\(([0-9.e+-]+),n\\)\\}/);
  const wealth = source.match(/function pp\\(e\\)\\{let t=([0-9.e+-]+),n=(0x[0-9a-f]+);if\\(!Number\\.isFinite\\(e\\)\\|\\|e<=t\\)return 1;if\\(e<=n\\)\\{let n=Math\\.log10\\(e\\/t\\);return Math\\.max\\(([0-9.]+),1\\/\\(1\\+n\\*([0-9.]+)\\)\\)\\}let r=Math\\.log10\\(e\\/n\\);return Math\\.max\\(([0-9.]+),([0-9.]+)\\/\\(1\\+r\\*([0-9.]+)\\)\\)\\}/);
  const caps = source.match(/var mp=([0-9.]+),hp=([0-9.]+)/);
  const brackets = [...source.matchAll(/\\{index:(\\d+),name:[\\x60]([^\\x60]+)[\\x60],minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+)/g)]
    .map(m => ({ index: Number(m[1]), name: m[2], minNetWorth: Number(m[3]),
      idleCashAllowance: Number(m[4]), idleCashRatePerMin: Number(m[5]), operatingOverheadRate: Number(m[6]) }));
  const policies = [...source.matchAll(/\\{id:[\\x60]([^\\x60]+)[\\x60][^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)]
    .map(m => ({ id: m[1], clickMult: Number(m[2]), passiveMult: Number(m[3]), taxMult: Number(m[4]) }));
  const companyPolicies = [...source.matchAll(/\\{id:[\\x60](growth|balanced|generous)[\\x60],label:[\\x60]([^\\x60]+)[\\x60],founderPayoutRate:([^,]+),publicDividendRate:([^,]+)/g)]
    .map(m => ({ id: m[1], founderPayoutRate: Number(m[3]), publicDividendRate: Number(m[4]) }));
  const global = source.match(/let e=1\\+\\(it\\.cashbackRate\\+\\(Je\\?\\.3:0\\)\\+\\(qe\\?\\.15:0\\)\\+\\(_t\\?\\.2:0\\)\\+Math\\.min\\(20,Math\\.max\\(0,w\\.clanIncomePct\\)\\)\\/100\\),t=ft\\?1\\.18:1,n=pt\\?1\\.28:1,r=mt\\?1\\.18:1,i=ht\\?1\\.24:1,a=Math\\.min\\(1\\.65,t\\*n\\*r\\*i\\),o=lt\\?\\.55:1/);
  const passiveBase = source.includes("special_passive_synergy??0)*.05") &&
    source.includes("let i=fp(r)") && source.includes("Math.max(0,w.companyDividendPerSec)");
  const effectivePassive = source.includes("Math.min(mp,kt*yt*xt.passiveFactor*Xt.policyPassiveMult*e*$t.passiveMultiplier*tn)*t") &&
    source.includes("return Lt*n+rn") &&
    source.includes("Math.max(0,an-Math.min(an*.45,Xt.operatingCostPerSec))");
  const autoClick = source.includes("return We*.45*t") &&
    source.includes("Math.min(mp,kt*wt*vt*Xt.policyClickMult*$t.clickMultiplier*tn)");
  const taxFormula = source.includes("h>=75?g=38:h>=55?g=28:h>=35?g=18:h>=18&&(g=8)") &&
    source.includes("h>=70?_=12:h>=50?_=8:h>=30&&(_=4)") &&
    source.includes("Math.round(Math.max(0,i)*.45)") &&
    source.includes("C=Math.max(.28,x*f.taxMult*S*ee)") &&
    source.includes("T=Math.min(.45,u.operatingOverheadRate*C)") &&
    source.includes("re=w<=0?0:Math.max(0,Math.min(O,te,k))");
  const relicCount = (source.match(/relicId:/g) || []).length;
  const expectedHash = "7b88d50965e6160007a85532ad16bfe31d7c95a6441352cc28658122d46d85af";
  const sections = {
    stockDividendTransform: !!stock,
    wealthPenaltyTransform: !!wealth,
    multiplierCaps: !!caps,
    globalIncomeStack: !!global,
    passiveBaseStreams: passiveBase,
    effectivePassiveFormula: effectivePassive,
    autoClickFormula: autoClick,
    taxFormula,
    tenTaxBrackets: brackets.length === 10,
    threeFinancialPolicies: policies.length === 3,
    threeCompanyDividendPolicies: companyPolicies.length === 3,
    tenAuctionRelics: relicCount === 10
  };
  const valid = Object.values(sections).every(Boolean);
  return {
    valid,
    trustedBaseline: false,
    executionEnabled: false,
    sourcePath: "/assets/index-CUwPDBZ6.js",
    expectedSourceSha256: expectedHash,
    suppliedSourceSha256: sourceSha256,
    sourceHashMatches: sourceSha256 === expectedHash,
    sections,
    parameters: {
      stockDividendTransform: stock ? { linearThreshold: Number(stock[1]), cap: Number(stock[2]) } : null,
      wealthPenalty: wealth ? {
        threshold1: Number(wealth[1]), threshold2: Number(BigInt(wealth[2])),
        firstFloor: Number(wealth[3]), firstSlope: Number(wealth[4]),
        secondFloor: Number(wealth[5]), secondBase: Number(wealth[6]), secondSlope: Number(wealth[7])
      } : null,
      passiveMultiplierCap: caps ? Number(caps[1]) : null,
      manualClickMultiplierCap: caps ? Number(caps[2]) : null,
      globalIncome: global ? { cashbackRateAdditive: true, vipBonuses: [0.3, 0.15, 0.2],
        clanIncomePctCap: 20, temporaryBoosts: [1.18, 1.28, 1.18, 1.24],
        temporaryBoostProductCap: 1.65, penaltyMultiplier: 0.55 } : null,
      taxBrackets: brackets,
      financialPolicies: policies,
      companyDividendPolicies: companyPolicies,
      auctionRelicCount: relicCount
    },
    note: "Formula signatures and numeric values are parsed from the supplied source fragments. A hash match and full resource manifest plus runtime checks are still required before any adapter can be trusted."
  };
}
