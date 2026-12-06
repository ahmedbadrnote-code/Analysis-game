import test from "node:test";
import assert from "node:assert/strict";
import { inspectDecember6LazySources, inspectDecember6CoreSource } from "../source-audit-v2.mjs";
import { readFile } from "node:fs/promises";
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

test("December 6 raw core fragments parse the changed passive, tax, company and auction formulas", async () => {
 const source = await readFile(new URL("./fixtures/december-6-core-source-fragments.txt", import.meta.url), "utf8");
 const result = inspectDecember6CoreSource({
  source,
  sourceSha256: "7b88d50965e6160007a85532ad16bfe31d7c95a6441352cc28658122d46d85af"
 });
 assert.equal(result.valid, true);
 assert.equal(result.trustedBaseline, false);
 assert.equal(result.executionEnabled, false);
 assert.equal(result.sourceHashMatches, true);
 assert.equal(result.parameters.stockDividendTransform.linearThreshold, 200000);
 assert.equal(result.parameters.stockDividendTransform.cap, 2500000);
 assert.equal(result.parameters.wealthPenalty.threshold1, 50000000000);
 assert.equal(result.parameters.wealthPenalty.threshold2, 1000000000000);
 assert.equal(result.parameters.passiveMultiplierCap, 5.5);
 assert.equal(result.parameters.manualClickMultiplierCap, 8.5);
 assert.equal(result.parameters.taxBrackets.length, 10);
 assert.deepEqual(result.parameters.companyDividendPolicies.map(x => x.founderPayoutRate), [0.42, 0.56, 0.7]);
 assert.equal(result.parameters.auctionRelicCount, 10);
});
test("December 6 core parser rejects incomplete or changed source fragments", () => {
 const result = inspectDecember6CoreSource({ source: "function pp(e){}", sourceSha256: null });
 assert.equal(result.valid, false);
 assert.equal(result.trustedBaseline, false);
 assert.equal(result.executionEnabled, false);
 assert.equal(result.sourceHashMatches, false);
});
