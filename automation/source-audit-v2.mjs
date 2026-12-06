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
