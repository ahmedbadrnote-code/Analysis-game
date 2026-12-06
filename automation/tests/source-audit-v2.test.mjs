import test from "node:test";
import assert from "node:assert/strict";
import { inspectDecember6LazySources } from "../source-audit-v2.mjs";
const companyPanel = ["maxOwnedCompanies:D","hasTycoonVip:O","Math.round(u.netProfitPerSec*ce.founderPayoutRate)","Math.round(R*.7)","s.branches.length","/6 مفتوحة"].join("|");
const auctionPanel = ["k.rooms[R]","A[R]","j[R]","):q","Math.ceil(q*1.25)","Math.ceil(q*1.6)","minBid","passiveBonusPct","taxDiscountPct","marketFeeDiscountPct","durationDays"].join("|");
const taxModal = ["investmentShieldDiscountPct","goldExemptionBonus","taxableIdleCash","effectiveOverheadRate","idleCashTaxPerSec","operatingCostPerSec","investedRatioPct","activeInvestorBonusPct","بحد أقصى 35% من الدخل السلبي"].join("|");
const financialSummary = ["autoProjectsPerSec","companiesDividendsPerSec","idleCashTaxPerSec","incomeTaxPerSec","loanDragPerSec"].join("|");
test("December 6 lazy chunks expose only the observed UI contracts", () => {
 const result = inspectDecember6LazySources({ companyPanel, auctionPanel, taxModal, financialSummary });
 assert.equal(result.valid, true); assert.equal(result.trustedBaseline, false); assert.equal(result.executionEnabled, false);
 assert.equal(result.company.hostileHolderPayoutFactor, true); assert.equal(result.auction.bidModes.middleMultiplier, true); assert.equal(result.auction.bidModes.boldMultiplier, true); assert.equal(result.tax.visibleTaxProfileFields.length, 8);
});
test("missing or changed lazy signatures fail closed", () => {
 const result = inspectDecember6LazySources({ companyPanel: companyPanel.replace("hasTycoonVip:O","vipFlag:O"), auctionPanel, taxModal, financialSummary });
 assert.equal(result.valid, false); assert.equal(result.trustedBaseline, false); assert.equal(result.executionEnabled, false);
});
test("panel evidence does not claim authoritative company capacity or tax formulas", () => {
 const result = inspectDecember6LazySources({ companyPanel, auctionPanel, taxModal, financialSummary });
 assert.equal(result.company.componentReceivesDynamicCapacity, true); assert.equal(result.company.branchDisplayLimitSix, true); assert.equal(result.tax.idleCashDisplayMentionsPassiveIncomeCap35, true); assert.equal(result.limitations.length, 4);
});
