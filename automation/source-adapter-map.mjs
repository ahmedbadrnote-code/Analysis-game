/**
 * Evidence map for the observer's source-derived adapters.
 * All current formula/state adapters depend on the pinned or structurally revalidated main game bundle.
 * Formula adapters require the main bundle; the company cashflow adapter also requires its defining lazy panel chunk.
 */
export const SOURCE_ADAPTER_MAP = Object.freeze([
  {
    id: "global_income_factor",
    label: "Global income factors",
    sourceProbeIds: ["global_income_multiplier"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    dynamicSourceCompatible: true,
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: ["globalIncome", "cashbackTiers"],
        relatedUiResources: ["/assets/VipStoreModal-CNh0aa5d.js", "/assets/ClansPanel-BfKA1HoS.js", "/assets/ClanSideDrawer-DTOBVyn-.js"],
    evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/039-global-income-and-starter-boost-audit.md"]
  },
  {
    id: "passive_income_base",
    label: "Passive-income base",
    sourceProbeIds: ["passive_income_base"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    dynamicSourceCompatible: true,
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: ["passive", "stockDividendDiminishingReturns", "projectCatalogue"],
        relatedUiResources: [],
    evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/038-passive-income-engine-audit.md"]
  },
  {
    id: "effective_passive_income",
    label: "Effective passive income and tax drains",
    sourceProbeIds: ["effective_passive_income", "auto_clicker_income", "operating_cost_and_bank_freeze", "tax_formula"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: ["globalIncome", "passive", "stockDividendDiminishingReturns", "financialPolicies", "taxBrackets", "taxModel", "luxuryCaps", "royalCatalogue", "royalLuxuryScaling", "starterBoost", "effectiveIncomeFormula", "effectivePassiveCapAndWealthPenalty"],
        relatedUiResources: [],
    evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/038-passive-income-engine-audit.md", "analyses/039-global-income-and-starter-boost-audit.md"]
  },
  {
    id: "financial_policy",
    label: "Financial policy and tax profile",
    sourceProbeIds: ["financial_policy_table", "tax_bracket_table", "tax_formula"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    dynamicSourceCompatible: true,
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: ["financialPolicies", "taxBrackets", "taxModel"],
        relatedUiResources: ["/assets/StagesAndTaxModal-jyYiGp8d.js"],
    evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/023-financial-policy-and-tax-model.md", "analyses/042-upgrade-catalogue-and-tax-model.md"]
  },
  {
    id: "luxury_auction_effects",
    label: "Luxury and auction effect inputs",
    sourceProbeIds: ["luxury_effect_caps", "royal_luxury_scaling", "royal_luxury_catalogue"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    dynamicSourceCompatible: true,
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: ["luxuryCaps", "royalCatalogue", "royalLuxuryScaling"],
        relatedUiResources: ["/assets/EmpireAuctionPanel-BIRO_wTk.js"],
    evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/027-daily-auction-and-relic-roi.md"]
  },
  {
    id: "external_income_runtime",
    label: "VIP, clan and Flash runtime state",
    sourceProbeIds: ["external_income_state", "flash_event_export"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: [],
    relatedUiResources: ["/assets/VipStoreModal-CNh0aa5d.js", "/assets/ClansPanel-BfKA1HoS.js", "/assets/ClanSideDrawer-DTOBVyn-.js"],
    evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/039-global-income-and-starter-boost-audit.md"]
  },
  {
    id: "company_cashflow_ranking",
    label: "Company founding and acquisition economics",
    sourceProbeIds: ["company_cashflow_payout"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js", "/assets/PlayerCompaniesPanel-BlEEsreY.js"],
    currentBuildRequiredSections: [],
    relatedUiResources: [],
    evidence: ["analyses/017-company-economics-and-settlement-audit.md", "analyses/024-markets-and-dividend-economics.md", "analyses/059-company-founding-value.md", "analyses/062-company-acquisition-ranking.md"]
  },
  {
    id: "crisis_solver",
    label: "Crisis solver formulas",
    sourceProbeIds: ["crisis_solver_generation"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: [],
    relatedUiResources: [],
    evidence: ["analyses/028-crisis-mechanics-and-solver.md", "analyses/029-crisis-adapter-success-verification-audit.md"]
  },
  {
    id: "auction_relic_catalogue",
    label: "Auction relic catalogue and ROI inputs",
    sourceProbeIds: ["auction_relic_catalogue"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    dynamicSourceCompatible: true,
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: [],
        relatedUiResources: ["/assets/EmpireAuctionPanel-BIRO_wTk.js"],
    requiresAuctionCatalogue: true,
    evidence: ["analyses/027-daily-auction-and-relic-roi.md", "EGP_EMPIRE_VERIFIED_EXTRACTION.txt"]
  },
  {
    id: "cashback_tiers",
    label: "Meeza cashback thresholds",
    sourceProbeIds: ["cashback_tier_table"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    dynamicSourceCompatible: true,
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: ["cashbackTiers"],
        relatedUiResources: [],
    evidence: ["analyses/042-upgrade-catalogue-and-tax-model.md", "EGP_EMPIRE_VERIFIED_EXTRACTION.txt"]
  },
  {
    id: "project_upgrade_catalogue",
    label: "Project and upgrade purchase catalogue",
    sourceProbeIds: ["upgrade_project_catalogue"],
    requiredResources: ["/assets/index-BklVzDTD.js"],
    dynamicSourceCompatible: true,
    currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
    currentBuildRequiredSections: ["projectCatalogue"],
        relatedUiResources: [],
    evidence: ["analyses/042-upgrade-catalogue-and-tax-model.md", "EGP_EMPIRE_VERIFIED_EXTRACTION.txt"]
  }
]);

export function buildSourceAdapterCompatibility(sourceGuard) {
  const exactBaseline = sourceGuard?.compatibility === "verified" &&
    sourceGuard?.baselineVerified === true && sourceGuard?.changeDetectedThisSession !== true;
  const dynamicBaseline = sourceGuard?.compatibility === "verified_dynamic" &&
    sourceGuard?.baselineVerified === false && sourceGuard?.semanticRevalidation?.valid === true &&
    sourceGuard?.economicParameters?.valid === true;
  const currentBuild = sourceGuard?.sourceBaselineProfile === "2026-12-07-current-build";
  const verified = new Set(Array.isArray(sourceGuard?.verifiedScriptPaths) ? sourceGuard.verifiedScriptPaths : []);
  const present = new Set(Array.isArray(sourceGuard?.presentScriptPaths) ? sourceGuard.presentScriptPaths : []);
  const economicSections = sourceGuard?.economicParameters?.sectionsValid || {};
  const adapters = SOURCE_ADAPTER_MAP.map(adapter => {
    const paths = exactBaseline ? verified : present;
    const hasCurrentMapping = Array.isArray(adapter.currentBuildRequiredResources);
    const requiredResources = currentBuild
      ? (hasCurrentMapping ? adapter.currentBuildRequiredResources : [])
      : adapter.requiredResources;
    const missingResources = currentBuild && !hasCurrentMapping
      ? ["current_build_resource_mapping_missing"]
      : requiredResources.filter(path => !paths.has(path));
    if (currentBuild && ["external_income_runtime", "crisis_solver"].includes(adapter.id) &&
        sourceGuard?.hookIndexCompatible !== true) {
      missingResources.push("current_build_hook_layout_unverified");
    }
    const requiredSections = currentBuild ? (adapter.currentBuildRequiredSections || []) : [];
    const missingEconomicSections = currentBuild && requiredSections.length
      ? requiredSections.filter(section => sourceGuard?.economicParameters?.valid !== true ||
          economicSections[section] !== true)
      : [];
    const dynamicAllowed = dynamicBaseline && adapter.dynamicSourceCompatible === true &&
      adapter.requiresExactBaseline !== true;
    const sourceReady = exactBaseline || dynamicAllowed;
    const catalogueReady = !adapter.requiresAuctionCatalogue || sourceGuard?.auctionCatalogue?.valid === true;
    const ready = sourceReady && missingResources.length === 0 &&
      missingEconomicSections.length === 0 && catalogueReady;
    return {
      id: adapter.id,
      label: adapter.label,
      status: ready ? (dynamicAllowed ? "verified_dynamic" : "verified") : "needs_revalidation",
      requiredResources: [...requiredResources],
      missingResources,
      requiredEconomicSections: [...requiredSections],
      missingEconomicSections,
      relatedUiResources: [...adapter.relatedUiResources],
      ...(adapter.requiresAuctionCatalogue ? { catalogueValid: sourceGuard?.auctionCatalogue?.valid === true } : {})
    };
  });
  const verifiedCount = adapters.filter(item => item.status === "verified" || item.status === "verified_dynamic").length;
  return {
    status: adapters.every(item => item.status === "verified" || item.status === "verified_dynamic")
      ? dynamicBaseline ? "verified_dynamic" : "verified" : "needs_revalidation",
    verifiedCount,
    dynamicVerifiedCount: adapters.filter(item => item.status === "verified_dynamic").length,
    totalCount: adapters.length,
    adapters
  };
}
