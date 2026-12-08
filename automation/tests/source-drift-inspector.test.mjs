import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { inspectKnownSourceDrift, getSourceDriftProbeIds, extractSourceEconomicParameters, extractSourceAuctionCatalogue, extractSourceCompanyCapacity, inspectKnownSourceStructure, inspectCurrentBuildHookLayout, extractViteDependencyPaths } from "../source-drift-inspector.mjs";

test("known source formula and state probes match the analyzed source signatures", () => {
  const source = [
    "Tt=(0,R.useMemo)(()=> Math.min(20,Math.max(0,T.clanIncomePct))/100 Math.min(1.85,r*i*a*o) ut?1.2:1 dt?1.35:1 ft?1.22:1 pt?1.3:1 st?.55:1",
    "Nt=(0,R.useMemo)(()=> (t.projectsOwned.special_passive_synergy??0)*.05 e.ownedShares*e.dividendPerSharePerSec Math.max(0,T.companyDividendPerSec)",
    "yt=(0,R.useMemo)(()=> Math.min(120,e)/100 Math.min(140,n)/100 Math.min(75,r) Math.min(45,i) Math.max(.4,1-Math.min(60,a)/100)",
    "tn=(0,R.useMemo)(()=> Nt*Tt*_t*yt.passiveFactor*Kt.policyPassiveMult*e*Yt.passiveMultiplier*Qt+en",
    "en=(0,R.useMemo)(()=> He*.45*e if(He<=0||lt)return 0",
    "nn=(0,R.useMemo)(()=> lt?0:Math.max(0,tn-Kt.operatingCostPerSec)",
    "vipItems:[],clanIncomePct:0,companyDividendPerSec:0,companyPortfolioValue:0",
    "activeFlashEvent:_",
    "function En(e,t){r=1+(n-1)*.45;Math.min(18,Math.round(e.taxDiscountPct*(1+(n-1)*.35)));Math.round(e.defenseBonusPct*(1+(n-1)*.25))}",
    "wn=[{id:`royal_gold_jet`,clickBoostPct:15,passiveBoostPct:12,taxDiscountPct:3,defenseBonusPct:6},{clickBoostPct:25,passiveBoostPct:20,taxDiscountPct:5,defenseBonusPct:9},{clickBoostPct:40,passiveBoostPct:32,taxDiscountPct:8,defenseBonusPct:12}]",
    "St=[{id:`balanced`,clickMult:1,passiveMult:1,taxMult:1},{id:`aggressive`,clickMult:1.15,passiveMult:1.12,taxMult:1.32},{id:`tax_shelter`,clickMult:.85,passiveMult:.98,taxMult:.8}]",
    "xt=[{index:0,minNetWorth:0},{index:1,minNetWorth:35e4,idleCashAllowance:65e4,idleCashRatePerMin:8e-4,operatingOverheadRate:.04},{index:7,minNetWorth:0x38d7ea4c68000,idleCashAllowance:0xc816bdd9c000,idleCashRatePerMin:.007,operatingOverheadRate:.25},{index:9,minNetWorth:1e63,idleCashAllowance:15e61,idleCashRatePerMin:.0095,operatingOverheadRate:.29}]",
    "function Ct(e){let{balance:h>=75?g=38:h>=55?g=28:h>=35?g=18:h>=18&&(g=8);h>=70?_=12:h>=50?_=8:h>=30&&(_=4);Math.max(0,i)*.45;Math.min(45,Math.max(0,c));Math.max(.28,x*f.taxMult*S*C);Math.min(.58,u.operatingOverheadRate*w)}",
    "Mt=[{level:0,englishLabel:`Classic Meeza`,threshold:0,cashbackRate:0},{level:5,englishLabel:`World Elite`,threshold:1e10,cashbackRate:.1},{level:8,englishLabel:`Nile Imperial`,threshold:32e11,cashbackRate:.19},{level:9,englishLabel:`Imperial Black 12T`,threshold:0xda475abf000,cashbackRate:.22}]",
    "Ft=[{id:`click_boost`},{id:`special_passive_synergy`},{id:`cd_27`},{id:`green_hydrogen`},{id:`global_central_reserve`}]",
    "Ih=[{relicId:`relic_starter_kiosk_permit`,tier:`starter`,passiveBonusPct:18,taxDiscountPct:10,marketFeeDiscountPct:8},{relicId:`relic_mid_industrial_zone`},{relicId:`relic_central_bank_fee`},{relicId:`relic_sovereign_exchange`}]",
    "p=Math.min(t_,Math.round(Math.max(u.netProfitPerSec,a.revenuePerSec*f*u.macro.revenueMult))) founderPayoutRate a.hostileShares||0)>=m Math.min(.4,c/Math.max(100,a.totalShares)) g&&(t+=p*.35*c_) return Math.min(n_,Math.floor(t))",
    "actionMode:`timing_zone` timingHitsRequired:3 chargePerTap:Math.max(6.2,7.2-t*.1) chargeDrainPerTick:Math.min(2.15,1.45+t*.08) wireRule:t.rule mathSteps:up(2) virusWavesTotal:2 auditSteps:u"
  ].join(";");
  const report = inspectKnownSourceDrift(source);
  assert.equal(report.status, "known_probes_match");
  assert.equal(report.compatibility, "needs_revalidation");
  assert.equal(report.changedRegions.length, 0);
  assert.equal(report.probes.length, getSourceDriftProbeIds().length);
});

test("changed or missing source formula anchors produce focused re-analysis regions", () => {
  const source = [
    "Tt=(0,R.useMemo)(()=> Math.min(20,Math.max(0,w.clanIncomePct))/100 Math.min(1.9,r*i*a*o)",
    "Nt=(0,R.useMemo)(()=> (t.projectsOwned.special_passive_synergy??0)*.05",
    "activeFlashEvent:_"
  ].join(";");
  const report = inspectKnownSourceDrift(source, "/assets/index-new.js");
  assert.equal(report.status, "formula_or_state_drift_detected");
  assert.equal(report.compatibility, "needs_revalidation");
  assert.ok(report.changedRegions.some(item => item.id === "global_income_multiplier" &&
    item.missingPatterns.includes("Math.min(1.85,r*i*a*o)")));
  assert.ok(report.changedRegions.some(item => item.id === "effective_passive_income" &&
    item.status === "anchor_missing"));
  assert.equal(report.sourcePath, "/assets/index-new.js");
});

test("source drift inspector fails closed when source text is unavailable", () => {
  const report = inspectKnownSourceDrift(null);
  assert.equal(report.status, "source_unavailable");
  assert.equal(report.compatibility, "needs_revalidation");
});

test("all source drift probes match the checked-in verified main bundle", async () => {
  const source = await readFile(new URL("../../index-BklVzDTD.js", import.meta.url), "utf8");
  const report = inspectKnownSourceDrift(source);
  assert.equal(report.status, "known_probes_match", JSON.stringify(report.changedRegions));
  assert.equal(report.probes.length, 18);
});

test("dynamic economy parameter parser extracts source values from the actual verified bundle", async () => {
  const source = await readFile(new URL("../../index-BklVzDTD.js", import.meta.url), "utf8");
  const result = extractSourceEconomicParameters(source);
  assert.equal(result.valid, true, JSON.stringify(result.missing));
  assert.deepEqual(result.parameters.globalIncome, {
    blackVipBonus: 0.3, starterCrownBonus: 0.15, whalePassBonus: 0.2,
    clanCapPct: 20, quizBoost: 1.2, vipBoost: 1.35, callBoost: 1.22,
    wheelBoost: 1.3, temporaryBoostCap: 1.85, penaltyMultiplier: 0.55
  });
  assert.deepEqual(result.parameters.passive, { synergyPerLevel: 0.05, autoClickerPerLevel: 0.45 });
  assert.deepEqual(result.parameters.luxuryCaps, {
    clickPct: 120, passivePct: 140, defensePct: 75, taxPct: 45,
    marketFeeFloor: 0.4, marketFeeDiscountPct: 60
  });
  assert.deepEqual(result.parameters.starterBoost, {
    durationMs: 180000, clickMultiplier: 1.5, passiveMultiplier: 1.35
  });
  assert.deepEqual(result.parameters.royalLuxuryScaling, {
    levelScalePerLevel: 0.45, taxDiscountCap: 18, taxScalePerLevel: 0.35,
    defenseScalePerLevel: 0.25, maxLevel: 5
  });
  assert.deepEqual(result.parameters.royalCatalogue, [
    { id: "royal_gold_jet", clickBoostPct: 15, passiveBoostPct: 12, taxDiscountPct: 3, defenseBonusPct: 6 },
    { id: "royal_empire_yacht", clickBoostPct: 25, passiveBoostPct: 20, taxDiscountPct: 5, defenseBonusPct: 9 },
    { id: "royal_billionaire_island", clickBoostPct: 40, passiveBoostPct: 32, taxDiscountPct: 8, defenseBonusPct: 12 }
  ]);
  assert.deepEqual(result.parameters.financialPolicies, [
    { id: "balanced", clickMult: 1, passiveMult: 1, taxMult: 1 },
    { id: "aggressive", clickMult: 1.15, passiveMult: 1.12, taxMult: 1.32 },
    { id: "tax_shelter", clickMult: 0.85, passiveMult: 0.98, taxMult: 0.8 }
  ]);
  assert.equal(result.parameters.taxBrackets.length, 10);
  assert.deepEqual(result.parameters.taxBrackets[0], {
    index: 0, name: "إعفاء روّاد البداية", minNetWorth: 0,
    idleCashAllowance: 350000, idleCashRatePerMin: 0, operatingOverheadRate: 0
  });
  assert.deepEqual(result.parameters.taxBrackets[7], {
    index: 7, name: "شريحة الكوادريليون السيادية", minNetWorth: 1e15,
    idleCashAllowance: 220000000000000, idleCashRatePerMin: 0.007, operatingOverheadRate: 0.25
  });
  assert.deepEqual(result.parameters.taxModel, {
    investmentShieldThresholds: [
      { minPct: 75, discountPct: 38 }, { minPct: 55, discountPct: 28 },
      { minPct: 35, discountPct: 18 }, { minPct: 18, discountPct: 8 }
    ],
    activeInvestorThresholds: [
      { minPct: 70, bonusPct: 12 }, { minPct: 50, bonusPct: 8 }, { minPct: 30, bonusPct: 4 }
    ],
    goldExemptionMultiplier: 0.45, extraTaxDiscountCapPct: 45,
    minimumTaxMultiplier: 0.28, secondsPerMinute: 60, operatingOverheadCap: 0.58
  });
  assert.equal(result.parameters.cashbackTiers.length, 10);
  assert.deepEqual(result.parameters.cashbackTiers[9], {
    level: 9, name: "الإمبراطورية السوداء", englishLabel: "Imperial Black 12T",
    threshold: 15000000000000, cashbackRate: 0.22, requiredGoldGrams: 18000
  });
  assert.equal(result.parameters.projectCatalogue.length, 25);
  assert.equal(result.parameters.projectCatalogue.find(item => item.id === "special_passive_synergy").maxLevel, 5);
  assert.equal(result.parameters.projectCatalogue.find(item => item.id === "cd_27").incomePerSec, 0.75);
  assert.equal(result.parameters.projectCatalogue.at(-1).id, "global_central_reserve");
});

test("auction relic parser extracts the 10 relics from the verified main bundle", async () => {
  const source = await readFile(new URL("../../index-BklVzDTD.js", import.meta.url), "utf8");
  const result = extractSourceAuctionCatalogue(source);
  assert.equal(result.valid, true, JSON.stringify(result.missing));
  assert.equal(result.relicCount, 10);
  assert.deepEqual(result.tierCounts, { starter: 3, middle: 3, elite: 4 });
  assert.equal(result.relics[0].relicId, "relic_starter_kiosk_permit");
  assert.equal(result.relics.at(-1).relicId, "relic_sovereign_exchange");
});

test("numeric-only source changes preserve recognized formula structure but still require revalidation", async () => {
  const source = await readFile(new URL("../../index-BklVzDTD.js", import.meta.url), "utf8");
  const changed = source.replace("Math.min(1.85,r*i*a*o)", "Math.min(1.9,r*i*a*o)");
  assert.notEqual(changed, source);
  const exactReport = inspectKnownSourceDrift(changed);
  assert.equal(exactReport.status, "formula_or_state_drift_detected");
  const structureReport = inspectKnownSourceStructure(changed);
  assert.equal(structureReport.status, "structure_matches", JSON.stringify(structureReport.failedProbeIds));
  assert.equal(structureReport.valid, true);
});


test("Vite dependency extraction returns only safe same-origin asset module paths", async () => {
  const source = `const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PlayerCompaniesPanel-NEW.js","assets/FinancialSummaryModal-NEW.js","../outside.js","https://evil.example/a.js"])))=>i.map(i=>d[i]);import{a as e}from"./jsx-runtime-NEW.js";`;
  assert.deepEqual(extractViteDependencyPaths(source), [
    "/assets/FinancialSummaryModal-NEW.js",
    "/assets/PlayerCompaniesPanel-NEW.js",
    "/assets/jsx-runtime-NEW.js"
  ]);
});

test("current Vite income parser reports partial results when supporting sections are absent", () => {
  const source = [
    "wt=(0,z.useMemo)(()=>{let e=1+(tt.cashbackRate+(Ge?.3:0)+(We?.15:0)+(mt?.2:0)+Math.min(20,Math.max(0,w.clanIncomePct))/100),t=lt?1.18:1,n=ut?1.28:1,r=dt?1.18:1,i=ft?1.24:1,a=Math.min(1.65,t*n*r*i),o=ot?.55:1;return e*a*o}",
    "Mt=(0,z.useMemo)(()=>{let e=0;Pt.forEach(n=>{n.category===`project`&&n.incomePerSec&&(e+=(t.projectsOwned[n.id]??0)*n.incomePerSec)});let n=1+(t.projectsOwned.special_passive_synergy??0)*.05,r=0;Object.values(t.companyStocks).forEach(e=>{e.ownedShares>0&&(r+=e.ownedShares*e.dividendPerSharePerSec)});let i=pp(r);return e*n+i+Math.max(0,w.companyDividendPerSec)}",
    "function pp(e){if(!Number.isFinite(e)||e<=0)return 0;let t=2e5;if(e<=t)return e;let n=t+Math.sqrt((e-t)*t);return Math.min(25e5,n)}"
  ].join(";");
  const parsed = extractSourceEconomicParameters(source, "/assets/index-current.js");
  assert.equal(parsed.valid, false);
  assert.equal(parsed.partialValid, false);
  assert.equal(parsed.parserVersion, 4);
  assert.equal(parsed.sectionsValid.globalIncome, true);
  assert.equal(parsed.sectionsValid.passive, true);
  assert.equal(parsed.sectionsValid.stockDividendDiminishingReturns, true);
  assert.equal(parsed.sectionsValid.cashbackTiers, false);
  assert.deepEqual(parsed.parameters.globalIncome, {
    blackVipBonus: 0.3, starterCrownBonus: 0.15, whalePassBonus: 0.2, clanCapPct: 20,
    quizBoost: 1.18, vipBoost: 1.28, callBoost: 1.18, wheelBoost: 1.24,
    temporaryBoostCap: 1.65, penaltyMultiplier: 0.55, baseFormulaAdditive: true
  });
  assert.equal(parsed.parameters.passive.synergyPerLevel, 0.05);
  assert.equal(parsed.parameters.globalIncome.baseFormulaAdditive, true);
  assert.deepEqual(parsed.parameters.stockDividendDiminishingReturns, {
    linearThreshold: 200_000, cap: 2_500_000
  });
  assert.ok(parsed.missing.includes("taxModel"));
  const inspection = inspectKnownSourceDrift(source, "/assets/index-current.js");
  assert.equal(inspection.profile, "vite-current-income-v4");
  assert.equal(inspection.status, "known_income_signatures_match");
  assert.equal(inspection.changedRegions.length, 0);
});


test("current Vite economy parser extracts cashback, tax, policy, luxury, royal and project sections", () => {
  const q = String.fromCharCode(96);
  const cashback = Array.from({ length: 10 }, (_, i) =>
    "{level:" + i + ",name:" + q + "Tier " + i + q + ",englishLabel:" + q + "Tier " + i + q + ",threshold:" + (i * 100) + ",cashbackRate:" + (i / 100) + ",requiredGoldGrams:" + (i + 1) + ",gradientClass:" + q + "x" + q + "}").join(",");
  const tax = Array.from({ length: 10 }, (_, i) =>
    "{index:" + i + ",name:" + q + "Bracket " + i + q + ",minNetWorth:" + (i * 1000) + ",idleCashAllowance:" + (i * 2000) + ",idleCashRatePerMin:.001,operatingOverheadRate:.04,badge:" + q + "x" + q + "}").join(",");
  const policies = [
    "{id:" + q + "balanced" + q + ",clickMult:1,passiveMult:1,taxMult:1,perks:[]}",
    "{id:" + q + "aggressive" + q + ",clickMult:1.15,passiveMult:1.12,taxMult:1.32,perks:[]}",
    "{id:" + q + "tax_shelter" + q + ",clickMult:.85,passiveMult:.98,taxMult:.8,perks:[]}"
  ].join(",");
  const projects = Array.from({ length: 25 }, (_, i) => {
    const id = i === 0 ? "special_passive_synergy" : i === 1 ? "cd_27" : "project_" + i;
    const category = i === 0 ? "special" : "project";
    const income = i === 1 ? ",incomePerSec:.75" : "";
    return "{id:" + q + id + q + ",name:" + q + "Project " + i + q + ",subtitle:" + q + "Description " + i + q + ",category:" + q + category + q + ",baseCost:100,costMultiplier:1.5,unlockAtEarned:0" + income + "}";
  }).join(",");
  const royals = [
    "{id:" + q + "royal_gold_jet" + q + ",clickBoostPct:15,passiveBoostPct:12,taxDiscountPct:3,defenseBonusPct:6}",
    "{id:" + q + "royal_empire_yacht" + q + ",clickBoostPct:25,passiveBoostPct:20,taxDiscountPct:5,defenseBonusPct:9}",
    "{id:" + q + "royal_billionaire_island" + q + ",clickBoostPct:40,passiveBoostPct:32,taxDiscountPct:8,defenseBonusPct:12}"
  ].join(",");
  const source = [
    "wt=(0,z.useMemo)(()=>{let e=1+(tt.cashbackRate+(Ge?.3:0)+(We?.15:0)+(mt?.2:0)+Math.min(20,Math.max(0,w.clanIncomePct))/100),t=lt?1.18:1,n=ut?1.28:1,r=dt?1.18:1,i=ft?1.24:1,a=Math.min(1.65,t*n*r*i),o=ot?.55:1;return e*a*o}",
    "Mt=(0,z.useMemo)(()=>{let e=0;Pt.forEach(n=>{n.category===" + q + "project" + q + "&&n.incomePerSec&&(e+=(t.projectsOwned[n.id]??0)*n.incomePerSec)});let n=1+(t.projectsOwned.special_passive_synergy??0)*.05,r=0;Object.values(t.companyStocks).forEach(e=>{e.ownedShares>0&&(r+=e.ownedShares*e.dividendPerSharePerSec)});let i=pp(r);return e*n+i+Math.max(0,w.companyDividendPerSec)}",
    "function pp(e){if(!Number.isFinite(e)||e<=0)return 0;let t=2e5;if(e<=t)return e;let n=t+Math.sqrt((e-t)*t);return Math.min(25e5,n)}",
    "en=(0,z.useMemo)(()=>{if(ct)return 0;let e=1+Gt.activeInvestorBonusPct/100,t=mp(Bt),n=Math.min(hp,wt*gt*vt.passiveFactor*Gt.policyPassiveMult*e*Jt.passiveMultiplier*Zt)*t;return Mt*n+$t}",
    "tn=(0,z.useMemo)(()=>ct?0:Math.max(0,en-Gt.operatingCostPerSec))",
    "Ve*.45*t",
    "function mp(e){let t=5e10,n=0xe8d4a51000;if(!Number.isFinite(e)||e<=t)return 1;if(e<=n){let n=Math.log10(e/t);return Math.max(.45,1/(1+n*.45))}let r=Math.log10(e/n);return Math.max(.15,.45/(1+r*.7))}var hp=5.5,gp=8.5",
    "function zd(e,t){if(!e||e<=0)return{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1};let n=t-e;return n<0||n>=18e4?{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1}:{active:!0,remainingSec:Math.max(1,Math.ceil((Fd-n)/1e3)),clickMultiplier:1.5,passiveMultiplier:1.35}}",
    "jt=[" + cashback + "];function Mt",
    "bt=[" + tax + "],xt=[" + policies + "];function St",
    "Pt=[" + projects + "];",
    "Cn=[" + royals + "];function wn",
    "function Tn(e,t){let n=Math.max(1,Math.min(5,Math.floor(t||1))),r=1+(n-1)*.45;return{level:n,clickBoostPct:Math.round(e.clickBoostPct*r),passiveBoostPct:Math.round(e.passiveBoostPct*r),taxDiscountPct:Math.min(18,Math.round(e.taxDiscountPct*(1+(n-1)*.35))),defenseBonusPct:Math.round(e.defenseBonusPct*(1+(n-1)*.25))}}",
    "clickFactor:1+Math.min(75,e)/100,passiveFactor:1+Math.min(65,n)/100,defenseBonusPct:Math.min(75,r),taxDiscountPct:Math.min(45,i),marketFeeFactor:Math.max(.4,1-Math.min(60,a)/100)",
    "function St(e){h>=75?g=38:h>=55?g=28:h>=35?g=18:h>=18&&(g=8);h>=70?_=12:h>=50?_=8:h>=30&&(_=4);let v=Math.round(Math.max(0,i)*.45),ee=1-Math.min(45,Math.max(0,c))/100,C=Math.max(.28,x*f.taxMult*S*ee),w=Math.max(0,a),T=Math.min(.55,u.operatingOverheadRate*C),D=u.idleCashRatePerMin*C,O=b*D/60}var Ct="
  ].join(";");
  const parsed = extractSourceEconomicParameters(source, "/assets/index-current.js");
  assert.equal(parsed.valid, false);
  assert.equal(parsed.partialValid, true, JSON.stringify(parsed.sectionsValid));
  assert.equal(parsed.parserVersion, 4);
  assert.ok(Object.entries(parsed.sectionsValid).filter(([name]) => name !== "effectiveIncomeFormula")
    .every(([, valid]) => valid === true), JSON.stringify(parsed.sectionsValid));
  assert.equal(parsed.sectionsValid.effectiveIncomeFormula, true);
  assert.equal(parsed.parameters.effectiveIncomeFormula.valid, true);
  assert.ok(!parsed.missing.includes("effectiveIncomeFormula"));
  assert.equal(parsed.parameters.stockDividendDiminishingReturns.linearThreshold, 200_000);
  assert.equal(parsed.parameters.stockDividendDiminishingReturns.cap, 2_500_000);
  assert.equal(parsed.parameters.cashbackTiers.length, 10);
  assert.equal(parsed.parameters.cashbackTiers[9].englishLabel, "Tier 9");
  assert.equal(parsed.parameters.taxBrackets.length, 10);
  assert.equal(parsed.parameters.financialPolicies.length, 3);
  assert.equal(parsed.parameters.projectCatalogue.length, 25);
  assert.equal(parsed.parameters.projectCatalogue.find(item => item.id === "cd_27").incomePerSec, 0.75);
  assert.equal(parsed.parameters.royalCatalogue.length, 3);
  assert.equal(parsed.parameters.royalLuxuryScaling.levelScalePerLevel, 0.45);
  assert.equal(parsed.parameters.luxuryCaps.passivePct, 65);
  assert.equal(parsed.parameters.taxModel.operatingOverheadCap, 0.55);
  assert.equal(parsed.parameters.starterBoost.durationMs, 180000);
  assert.equal(parsed.parameters.starterBoost.clickMultiplier, 1.5);
  assert.equal(parsed.parameters.starterBoost.passiveMultiplier, 1.35);
  assert.equal(parsed.parameters.effectiveIncomeFormula.valid, true);
  assert.ok(!parsed.missing.includes("starterBoost"));
  assert.ok(!parsed.missing.includes("effectiveIncomeFormula"));
});


test("December 5 captured main-bundle fragments pass every current economy section parser", async () => {
  const source = await readFile(new URL("./fixtures/current-build-2026-12-05-income-fragments.txt", import.meta.url), "utf8");
  const parsed = extractSourceEconomicParameters(source, "/assets/index-DJJ2hNZz.js");
  assert.equal(parsed.valid, false);
  assert.equal(parsed.partialValid, true, JSON.stringify(parsed.sectionsValid));
  assert.equal(parsed.parserVersion, 4);
  assert.ok(Object.values(parsed.sectionsValid).every(valid => valid === true), JSON.stringify(parsed.sectionsValid));
  assert.equal(parsed.sectionsValid.effectiveIncomeFormula, true);
  assert.equal(parsed.parameters.cashbackTiers.length, 10);
  assert.equal(parsed.parameters.taxBrackets.length, 10);
  assert.equal(parsed.parameters.financialPolicies.length, 3);
  assert.equal(parsed.parameters.projectCatalogue.length, 25);
  assert.equal(parsed.parameters.royalCatalogue.length, 3);
  assert.equal(parsed.parameters.globalIncome.temporaryBoostCap, 1.65);
  assert.equal(parsed.parameters.globalIncome.baseFormulaAdditive, true);
  assert.deepEqual(parsed.parameters.stockDividendDiminishingReturns, {
    linearThreshold: 200_000, cap: 2_500_000
  });
  assert.equal(parsed.parameters.passive.synergyPerLevel, 0.05);
  assert.equal(parsed.parameters.luxuryCaps.passivePct, 65);
  assert.equal(parsed.parameters.taxModel.operatingOverheadCap, 0.55);
  assert.equal(parsed.parameters.starterBoost.durationMs, 180000);
  assert.equal(parsed.parameters.starterBoost.passiveMultiplier, 1.35);
  assert.equal(parsed.sectionsValid.effectivePassiveCapAndWealthPenalty, true);
  assert.equal(parsed.parameters.passive.globalMultiplierCap, 5.5);
  assert.equal(parsed.parameters.passive.clickMultiplierCap, 8.5);
  assert.equal(parsed.parameters.passive.wealthPenalty.threshold1, 5e10);
  assert.equal(parsed.parameters.passive.wealthPenalty.threshold2, 1e12);
  assert.ok(parsed.parameters.effectiveIncomeFormula.shapeObserved);
  assert.equal(parsed.parameters.effectiveIncomeFormula.valid, true);
  assert.ok(!parsed.missing.includes("effectiveIncomeFormula"));
  assert.ok(!parsed.missing.includes("starterBoost"));
});


test("current-build crisis and Flash hook layouts resolve to indexes 6 and 9", () => {
  const beforeCrisis = Array.from({ length: 5 }, (_, i) =>
    "[state" + i + ",set" + i + "]=(0,z.useState)(null)"
  ).join(",");
  const between = Array.from({ length: 2 }, (_, i) =>
    "[middle" + i + ",setMiddle" + i + "]=(0,z.useState)(null)"
  ).join(",");
  const source = "function jp(){let e=(0,z.useRef)(null);e.current||=xp();let" +
    beforeCrisis + ",[d,f]=(0,z.useState)(null)," + between +
    ",[_,v]=(0,z.useState)(null);M=(0,z.useRef)(t);activeCrisis:d;activeFlashEvent:_";
  const result = inspectCurrentBuildHookLayout(source);
  assert.equal(result.valid, true);
  assert.deepEqual(result.hookIndices, { activeCrisis: 6, activeFlashEvent: 9 });
  assert.equal(result.crisisStateHooksBefore, 5);
  assert.equal(result.flashStateHooksBefore, 8);
  assert.equal(result.crisisRefHooksBefore, 1);
  assert.equal(result.flashRefHooksBefore, 1);
});

test("current-build hook inspection fails closed when the crisis hook order changes", () => {
  const beforeCrisis = Array.from({ length: 4 }, (_, i) =>
    "[state" + i + ",set" + i + "]=(0,z.useState)(null)"
  ).join(",");
  const between = Array.from({ length: 3 }, (_, i) =>
    "[middle" + i + ",setMiddle" + i + "]=(0,z.useState)(null)"
  ).join(",");
  const source = "function jp(){let e=(0,z.useRef)(null);e.current||=xp();let" +
    beforeCrisis + ",[d,f]=(0,z.useState)(null)," + between +
    ",[_,v]=(0,z.useState)(null);M=(0,z.useRef)(t);activeCrisis:d;activeFlashEvent:_";
  const result = inspectCurrentBuildHookLayout(source);
  assert.equal(result.valid, false);
  assert.equal(result.reason, "hook_order_changed");
});



test("company capacity parser reads the live VIP-dependent cap from its lazy panel source", async () => {
  const source = await readFile(new URL("./fixtures/current-company-capacity-2026-12-05.txt", import.meta.url), "utf8");
  const parsed = extractSourceCompanyCapacity(source, "/assets/PlayerCompaniesPanel-B_EqbQza.js");
  assert.equal(parsed.valid, true);
  assert.equal(parsed.standard, 3);
  assert.equal(parsed.tycoonVip, 6);
  const changedSource = source.replace("le=o?6:3", "le=o?8:4");
  const changed = extractSourceCompanyCapacity(changedSource, "/assets/PlayerCompaniesPanel-next.js");
  assert.equal(changed.valid, true);
  assert.equal(changed.standard, 4);
  assert.equal(changed.tycoonVip, 8);
});

test("company capacity parser fails closed when the lazy panel formula changes shape", async () => {
  const source = await readFile(new URL("./fixtures/current-company-capacity-2026-12-05.txt", import.meta.url), "utf8");
  const changedSource = source.replace("le=o?6:3", "le=someOtherFlag?8:4");
  const parsed = extractSourceCompanyCapacity(changedSource);
  assert.equal(parsed.valid, false);
  assert.equal(parsed.reason, "company_capacity_signature_unrecognized");
});

test("December 7 company hook capacity parser reads the live 3/6 VIP-dependent cap", () => {
  const source = "function hv({user:e,hasTycoonVip:o}){let ue=[],de=o?6:3;return{companies:[],myCompanies:ue,maxOwnedCompanies:de}}";
  const parsed = extractSourceCompanyCapacity(source, "/assets/index-inCxKwRe.js");
  assert.equal(parsed.valid, true);
  assert.equal(parsed.standard, 3);
  assert.equal(parsed.tycoonVip, 6);
  assert.equal(parsed.parserVersion, 2);
  assert.equal(parsed.source, "main_company_hook.hasTycoonVip_capacity_expression");
});

test("December 7 company hook capacity parser fails closed when the cap expression changes", () => {
  const source = "function hv({user:e,hasTycoonVip:o}){let ue=[],de=vipTier?8:4;return{companies:[],myCompanies:ue,maxOwnedCompanies:de}}";
  const parsed = extractSourceCompanyCapacity(source, "/assets/index-inCxKwRe.js");
  assert.equal(parsed.valid, false);
  assert.equal(parsed.reason, "company_capacity_signature_unrecognized");
});

test("December 7 main component preserves the verified crisis and Flash hook slots", () => {
  const source = "function Fp(){let e=(0,R.useRef)(null);" +
    "[t,n]=(0,R.useState)(0),[r,i]=(0,R.useState)(0),[a,o]=(0,R.useState)(0)," +
    "[s,c]=(0,R.useState)(null),[l,u]=(0,R.useState)(null)," +
    "[d,f]=(0,R.useState)(null),[p,m]=(0,R.useState)(null)," +
    "[h,g]=(0,R.useState)(\"\"),[_,v]=(0,R.useState)(null);" +
    "M=(0,R.useRef)(t);activeCrisis:d;activeFlashEvent:_";
  const result = inspectCurrentBuildHookLayout(source, "/assets/index-inCxKwRe.js");
  assert.equal(result.valid, true);
  assert.equal(result.layoutVersion, "december_7");
  assert.deepEqual(result.hookIndices, { activeCrisis: 6, activeFlashEvent: 9 });
  assert.equal(result.crisisStateHooksBefore, 5);
  assert.equal(result.flashStateHooksBefore, 8);
});


test("December 7, 2026 source profile extracts the current economy formulas and catalogues", async () => {
  const source = await readFile(new URL("./fixtures/egp-december-7-source.txt", import.meta.url), "utf8");
  const result = extractSourceEconomicParameters(source, "/assets/egp-december-7.js");
  assert.equal(result.valid, true, JSON.stringify(result.sectionsValid));
  assert.equal(result.profile, "vite-current-economy-v5-december7");
  assert.equal(result.parserVersion, 5);
  assert.deepEqual(result.parameters.globalIncome, {
    baseFormulaAdditive: true, blackVipBonus: 0.3, starterCrownBonus: 0.15,
    whalePassBonus: 0.2, clanCapPct: 20, quizBoost: 1.18, vipBoost: 1.28,
    callBoost: 1.18, wheelBoost: 1.24, temporaryBoostCap: 1.65, penaltyMultiplier: 0.55
  });
  assert.deepEqual(result.parameters.passive, {
    synergyPerLevel: 0.05, autoClickerPerLevel: 0.45,
    globalMultiplierCap: 5.5, autoClickerMultiplierCap: 5.5, clickMultiplierCap: 8.5,
    wealthPenalty: {
      threshold1: 5e10, threshold2: 0xe8d4a51000,
      firstFloor: 0.45, firstSlope: 0.45, secondFloor: 0.15,
      secondBase: 0.45, secondSlope: 0.7
    }
  });
  assert.deepEqual(result.parameters.stockDividendDiminishingReturns, {
    linearThreshold: 200000, cap: 2500000
  });
  assert.deepEqual(result.parameters.starterBoost, {
    durationMs: 180000, clickMultiplier: 1.5, passiveMultiplier: 1.35
  });
  assert.equal(result.parameters.taxBrackets.length, 10);
  assert.equal(result.parameters.financialPolicies.length, 3);
  assert.equal(result.parameters.cashbackTiers.length, 10);
  assert.equal(result.parameters.projectCatalogue.length, 25);
  assert.equal(result.parameters.royalCatalogue.length, 3);
  assert.deepEqual(result.parameters.luxuryCaps, {
    clickPct: 75, passivePct: 65, defensePct: 75, taxPct: 45,
    marketFeeFloor: 0.4, marketFeeDiscountPct: 60
  });
  assert.deepEqual(result.parameters.taxModel, {
    investmentShieldThresholds: [
      { minPct: 75, discountPct: 38 }, { minPct: 55, discountPct: 28 },
      { minPct: 35, discountPct: 18 }, { minPct: 18, discountPct: 8 }
    ],
    activeInvestorThresholds: [
      { minPct: 70, bonusPct: 12 }, { minPct: 50, bonusPct: 8 }, { minPct: 30, bonusPct: 4 }
    ],
    goldExemptionMultiplier: 0.45, extraTaxDiscountCapPct: 45,
    minimumTaxMultiplier: 0.28, secondsPerMinute: 60, operatingOverheadCap: 0.45,
    idleCashTaxPassiveCapPct: 30
  });
  assert.equal(result.sectionsValid.effectiveIncomeFormula, true);
  assert.equal(result.sectionsValid.effectivePassiveCapAndWealthPenalty, true);
});

test("December 7 source parser fails closed when a required build signature changes", async () => {
  const source = await readFile(new URL("./fixtures/egp-december-7-source.txt", import.meta.url), "utf8");
  const changed = source.replaceAll("function vp(e)", "function changedWealthTransform(e)");
  assert.notEqual(changed, source);
  const result = extractSourceEconomicParameters(changed, "/assets/changed.js");
  assert.equal(result.valid, false);
  assert.notEqual(result.profile, "vite-current-economy-v5-december7");
});


test("December 8 App bundle parser extracts the new passive, multiplier, tax and catalogue formulas", async () => {
  const source = await readFile(new URL("./fixtures/current-build-2026-12-08-app-income-fragments.txt", import.meta.url), "utf8");
  const result = extractSourceEconomicParameters(source, "/assets/App-CFffbnej.js");
  assert.equal(result.valid, true, JSON.stringify(result.missing));
  assert.equal(result.parserVersion, 6);
  assert.equal(result.profile, "vite-current-economy-v6-december8");
  assert.deepEqual(result.parameters.globalIncome, {
    baseFormulaAdditive: true,
    blackVipBonus: 0.3, starterCrownBonus: 0.15, whalePassBonus: 0.2,
    clanCapPct: 20, quizBoost: 1.18, vipBoost: 1.28,
    callBoost: 1.18, wheelBoost: 1.24, temporaryBoostCap: 1.65, penaltyMultiplier: 0.55
  });
  assert.deepEqual(result.parameters.passive, {
    synergyPerLevel: 0.05, autoClickerPerLevel: 0.45,
    globalMultiplierCap: 3.8, autoClickerMultiplierCap: 3.2,
    clickMultiplierCap: 150000,
    wealthPenalty: {
      threshold1: 1e10, threshold2: 1e12, firstFloor: 0.16,
      firstSlope: 1.38, excessLogStart: 0.8, excessLogPower: 1.5,
      excessLogSlope: 1.2, secondFloor: 0.07, secondBase: 0.16, secondSlope: 0.85
    }
  });
  assert.deepEqual(result.parameters.stockDividendDiminishingReturns, {
    linearThreshold: 45000, cap: 450000
  });
  assert.equal(result.parameters.cashbackTiers.length, 10);
  assert.equal(result.parameters.taxBrackets.length, 10);
  assert.deepEqual(result.parameters.financialPolicies.map(({id,clickMult,passiveMult,taxMult}) =>
    ({id,clickMult,passiveMult,taxMult})), [
      {id:"balanced",clickMult:1,passiveMult:1,taxMult:1},
      {id:"aggressive",clickMult:1.15,passiveMult:1.12,taxMult:1.32},
      {id:"tax_shelter",clickMult:0.85,passiveMult:0.98,taxMult:0.8}
    ]);
  assert.equal(result.parameters.projectCatalogue.length, 25);
  assert.equal(result.parameters.royalCatalogue.length, 3);
  assert.deepEqual(result.parameters.luxuryCaps, {
    clickPct:75, passivePct:65, defensePct:75, taxPct:45,
    marketFeeFloor:0.4, marketFeeDiscountPct:60
  });
  assert.deepEqual(result.parameters.starterBoost, {
    durationMs:180000, clickMultiplier:1.5, passiveMultiplier:1.35
  });
  assert.equal(result.parameters.taxModel.operatingOverheadCap, 0.45);
  assert.equal(result.parameters.taxModel.idleCashTaxPassiveCapPct, 30);
  assert.equal(result.sectionsValid.effectiveIncomeFormula, true);
  assert.equal(result.sectionsValid.effectivePassiveCapAndWealthPenalty, true);
});

test("December 8 App bundle preserves the active crisis and Flash React hook slots", async () => {
  const source = await readFile(new URL("./fixtures/current-build-2026-12-08-app-income-fragments.txt", import.meta.url), "utf8");
  const result = inspectCurrentBuildHookLayout(source, "/assets/App-CFffbnej.js");
  assert.equal(result.valid, true, JSON.stringify(result));
  assert.equal(result.layoutVersion, "december_8");
  assert.deepEqual(result.hookIndices, { activeCrisis: 6, activeFlashEvent: 9 });
  assert.equal(result.crisisStateHooksBefore, 5);
  assert.equal(result.flashStateHooksBefore, 8);
});
