/**
 * Focused, conservative inspection of source regions that back current observer formulas.
 * A probe match is diagnostic evidence only; it never authorizes a changed bundle.
 */
const PROBES = Object.freeze([
  {
    id: "global_income_multiplier",
    label: "Global income multiplier",
    anchor: "Tt=(0,R.useMemo)(()=>",
    windowChars: 1400,
    required: [
      "Math.min(20,Math.max(0,T.clanIncomePct))/100",
      "Math.min(1.85,r*i*a*o)",
      "ut?1.2:1",
      "dt?1.35:1",
      "ft?1.22:1",
      "pt?1.3:1",
      "st?.55:1"
    ]
  },
  {
    id: "passive_income_base",
    label: "Passive-income base",
    anchor: "Nt=(0,R.useMemo)(()=>",
    windowChars: 1100,
    required: [
      "(t.projectsOwned.special_passive_synergy??0)*.05",
      "e.ownedShares*e.dividendPerSharePerSec",
      "Math.max(0,T.companyDividendPerSec)"
    ]
  },
  {
    id: "luxury_effect_caps",
    label: "Luxury and auction multipliers",
    anchor: "yt=(0,R.useMemo)(()=>",
    windowChars: 1900,
    required: [
      "Math.min(120,e)/100",
      "Math.min(140,n)/100",
      "Math.min(75,r)",
      "Math.min(45,i)",
      "Math.max(.4,1-Math.min(60,a)/100)"
    ]
  },
  {
    id: "effective_passive_income",
    label: "Effective passive income",
    anchor: "tn=(0,R.useMemo)(()=>",
    windowChars: 950,
    required: [
      "Nt*Tt*_t*yt.passiveFactor*Kt.policyPassiveMult*e*Yt.passiveMultiplier*Qt+en"
    ]
  },
  {
    id: "auto_clicker_income",
    label: "Auto-clicker income",
    anchor: "en=(0,R.useMemo)(()=>",
    windowChars: 650,
    required: ["He*.45*e", "if(He<=0||lt)return 0"]
  },
  {
    id: "operating_cost_and_bank_freeze",
    label: "Operating costs and bank freeze",
    anchor: "nn=(0,R.useMemo)(()=>",
    windowChars: 420,
    required: ["lt?0:Math.max(0,tn-Kt.operatingCostPerSec)"]
  },
  {
    id: "external_income_state",
    label: "External VIP/clan/company runtime state",
    anchor: "vipItems:[],clanIncomePct:0,companyDividendPerSec:0,companyPortfolioValue:0",
    windowChars: 180,
    required: ["vipItems:[]", "clanIncomePct:0", "companyDividendPerSec:0", "companyPortfolioValue:0"]
  },
  {
    id: "flash_event_export",
    label: "Active Flash event state export",
    anchor: "activeFlashEvent:_",
    windowChars: 220,
    required: ["activeFlashEvent:_"]
  },
  {
    id: "royal_luxury_scaling",
    label: "Royal luxury level scaling",
    anchor: "function En(e,t){",
    windowChars: 700,
    required: [
      "r=1+(n-1)*.45",
      "Math.min(18,Math.round(e.taxDiscountPct*(1+(n-1)*.35)))",
      "Math.round(e.defenseBonusPct*(1+(n-1)*.25))"
    ]
  },
  {
    id: "royal_luxury_catalogue",
    label: "Royal luxury source catalogue",
    anchor: "wn=[{id:`royal_gold_jet`",
    windowChars: 1700,
    required: [
      "clickBoostPct:15,passiveBoostPct:12,taxDiscountPct:3,defenseBonusPct:6",
      "clickBoostPct:25,passiveBoostPct:20,taxDiscountPct:5,defenseBonusPct:9",
      "clickBoostPct:40,passiveBoostPct:32,taxDiscountPct:8,defenseBonusPct:12"
    ]
  },
  {
    id: "financial_policy_table",
    label: "Financial policy multipliers",
    anchor: "St=[{id:`balanced`",
    windowChars: 1500,
    required: [
      "clickMult:1,passiveMult:1,taxMult:1",
      "clickMult:1.15,passiveMult:1.12,taxMult:1.32",
      "clickMult:.85,passiveMult:.98,taxMult:.8"
    ]
  },
  {
    id: "tax_bracket_table",
    label: "Tax brackets and operating overhead",
    anchor: "xt=[{index:0",
    windowChars: 2600,
    required: [
      "minNetWorth:35e4,idleCashAllowance:65e4,idleCashRatePerMin:8e-4,operatingOverheadRate:.04",
      "minNetWorth:0x38d7ea4c68000,idleCashAllowance:0xc816bdd9c000,idleCashRatePerMin:.007,operatingOverheadRate:.25",
      "minNetWorth:1e63,idleCashAllowance:15e61,idleCashRatePerMin:.0095,operatingOverheadRate:.29"
    ]
  },
  {
    id: "tax_formula",
    label: "Tax shield and tax drain formula",
    anchor: "function Ct(e){let{balance:",
    windowChars: 1900,
    required: [
      "h>=75?g=38:h>=55?g=28:h>=35?g=18:h>=18&&(g=8)",
      "h>=70?_=12:h>=50?_=8:h>=30&&(_=4)",
      "Math.max(0,i)*.45",
      "Math.min(45,Math.max(0,c))",
      "Math.max(.28,x*f.taxMult*S*C)",
      "Math.min(.58,u.operatingOverheadRate*w)"
    ]
  },
  {
    id: "cashback_tier_table",
    label: "Meeza cashback tier table",
    anchor: "Mt=[{level:0",
    windowChars: 3200,
    required: [
      "englishLabel:`Classic Meeza`,threshold:0,cashbackRate:0",
      "englishLabel:`World Elite`,threshold:1e10,cashbackRate:.1",
      "englishLabel:`Nile Imperial`,threshold:32e11,cashbackRate:.19",
      "englishLabel:`Imperial Black 12T`,threshold:0xda475abf000,cashbackRate:.22"
    ]
  },
  {
    id: "upgrade_project_catalogue",
    label: "Upgrade and passive-project catalogue",
    anchor: "Ft=[{id:`click_boost`",
    windowChars: 10000,
    required: [
      "id:`special_passive_synergy`",
      "id:`cd_27`",
      "id:`green_hydrogen`",
      "id:`global_central_reserve`"
    ]
  },
  {
    id: "auction_relic_catalogue",
    label: "Auction relic catalogue",
    anchor: "Ih=[{relicId:`",
    windowChars: 6500,
    required: [
      "relic_starter_kiosk_permit",
      "relic_mid_industrial_zone",
      "relic_central_bank_fee",
      "relic_sovereign_exchange",
      "passiveBonusPct:",
      "taxDiscountPct:",
      "marketFeeDiscountPct:"
    ]
  },
  {
    id: "company_cashflow_payout",
    label: "Founder cashflow, dividends and hostile-holder payout",
    anchor: "p=Math.min(t_,Math.round(Math.max(u.netProfitPerSec,a.revenuePerSec*f*u.macro.revenueMult)))",
    windowChars: 1100,
    required: [
      "founderPayoutRate",
      "a.hostileShares||0)>=m",
      "Math.min(.4,c/Math.max(100,a.totalShares))",
      "g&&(t+=p*.35*c_)",
      "return Math.min(n_,Math.floor(t))"
    ]
  },
  {
    id: "crisis_solver_generation",
    label: "Crisis puzzle generation and drain mechanics",
    anchor: "actionMode:`timing_zone`",
    windowChars: 6500,
    required: [
      "timingHitsRequired:3",
      "chargePerTap:Math.max(6.2,7.2-t*.1)",
      "chargeDrainPerTick:Math.min(2.15,1.45+t*.08)",
      "wireRule:t.rule",
      "mathSteps:up(2)",
      "virusWavesTotal:2",
      "auditSteps:u"
    ]
  }
]);

export function extractViteDependencyPaths(sourceText) {
  if (typeof sourceText !== "string" || sourceText.length === 0) return [];
  const paths = new Set();
  const add = raw => {
    if (typeof raw !== "string" || !raw || raw.startsWith("/") || raw.includes("..") ||
        !/^assets\/[A-Za-z0-9._-]+\.m?js$/.test(raw)) return;
    paths.add("/" + raw);
  };
  const mapMatch = sourceText.match(/m\.f\|\|\(m\.f=\[([\s\S]*?)\]\)/);
  if (mapMatch) {
    for (const match of mapMatch[1].matchAll(/["']([^"']+)["']/g)) add(match[1]);
  }
  for (const match of sourceText.matchAll(/(?:from|import)\s*["'](\.\/[^"']+\.m?js)["']/g)) {
    try { add(new URL(match[1], "https://local.invalid/assets/index.js").pathname.replace(/^\//, "")); }
    catch { /* Ignore malformed module specifiers. */ }
  }
  return [...paths].sort();
}

function inspectCurrentBuildIncome(sourceText, sourcePath) {
  const globalStart = sourceText.indexOf("wt=(0,z.useMemo)(()=>");
  const passiveStart = sourceText.indexOf("Mt=(0,z.useMemo)(()=>");
  if (globalStart < 0 || passiveStart < 0) return null;
  const globalRegion = sourceText.slice(globalStart, globalStart + 1800);
  const passiveRegion = sourceText.slice(passiveStart, passiveStart + 3000);
  const probes = [
    {
      id: "global_income_multiplier",
      label: "Global income multiplier",
      region: globalRegion,
      required: ["tt.cashbackRate", "clanIncomePct"]
    },
    {
      id: "passive_income_base",
      label: "Passive-income base",
      region: passiveRegion,
      required: ["special_passive_synergy", "ownedShares", "dividendPerSharePerSec", "companyDividendPerSec"]
    }
  ].map(item => {
    const missingPatterns = item.required.filter(pattern => !item.region.includes(pattern));
    return { id: item.id, label: item.label,
      status: missingPatterns.length ? "signature_changed" : "known_signature_matches",
      missingPatterns, excerpt: missingPatterns.length ? item.region.slice(0, 500) : "" };
  });
  const changedRegions = probes.filter(item => item.status !== "known_signature_matches");
  return {
    sourcePath, status: changedRegions.length ? "formula_or_state_drift_detected" : "known_income_signatures_match",
    compatibility: "needs_revalidation", profile: "vite-current-income-v4",
    coverage: "2_income_regions_only", probes, changedRegions,
    note: "Only global multiplier and passive-base expressions were inspected. The exact current-build parser separately validates additive bonuses, boost constants, stock-dividend diminishing returns, and tax parameters; other adapters and lazy-resource logic remain unverified."
  };
}

export function inspectKnownSourceDrift(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
  if (typeof sourceText !== "string" || sourceText.length === 0) {
    return {
      sourcePath, status: "source_unavailable", compatibility: "needs_revalidation",
      probes: [], changedRegions: [], note: "A source hash mismatch cannot be semantically checked without readable source text."
    };
  }
  const currentBuildInspection = inspectCurrentBuildIncome(sourceText, sourcePath);
  if (currentBuildInspection) return currentBuildInspection;
  const probes = PROBES.map(probe => {
    const anchorIndex = sourceText.indexOf(probe.anchor);
    if (anchorIndex < 0) {
      return {
        id: probe.id, label: probe.label, status: "anchor_missing",
        missingPatterns: [...probe.required], excerpt: ""
      };
    }
    const region = sourceText.slice(anchorIndex, anchorIndex + probe.windowChars);
    const missingPatterns = probe.required.filter(pattern => !region.includes(pattern));
    return {
      id: probe.id, label: probe.label,
      status: missingPatterns.length ? "signature_changed" : "known_signature_matches",
      missingPatterns,
      excerpt: missingPatterns.length ? region.slice(0, 700) : ""
    };
  });
  const changedRegions = probes.filter(probe => probe.status !== "known_signature_matches");
  return {
    sourcePath,
    status: changedRegions.length ? "formula_or_state_drift_detected" : "known_probes_match",
    compatibility: "needs_revalidation",
    probes,
    changedRegions,
    note: "Probe matches are not proof of full source compatibility. Any changed bundle remains blocked until re-analysis and a new trusted baseline."
  };
}

export function getSourceDriftProbeIds() {
  return PROBES.map(probe => probe.id);
}

export function extractSourceEconomicParameters(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
  // December 8, 2026: the Vite entry bundle delegates the live economy to App-CFffbnej.js.
  const december8Build = typeof sourceText === "string" &&
    ["Ft=(0,G.useMemo)(()=>", "Rt=(0,G.useMemo)(()=>", "function Ko(e)",
      "function qo(e)", "function ms(){let e=(0,G.useRef)(null);", "var Jo=3.8,Yo=3.2"]
      .every(token => sourceText.includes(token));
  if (december8Build) {
    const capture = (region, pattern, group = 1) => {
      const match = region.match(pattern);
      if (!match) return null;
      const value = Number(match[group]);
      return Number.isFinite(value) ? value : null;
    };
    const sliceFrom = (token, length = 1800) => {
      const at = sourceText.indexOf(token);
      return at < 0 ? "" : sourceText.slice(at, at + length);
    };
    const section = (startToken, endToken) => {
      const start = sourceText.indexOf(startToken);
      const end = start < 0 ? -1 : sourceText.indexOf(endToken, start);
      return start < 0 || end < 0 ? "" : sourceText.slice(start, end);
    };
    const globalRegion = sliceFrom("Ft=(0,G.useMemo)(()=>", 900);
    const passiveRegion = sliceFrom("Rt=(0,G.useMemo)(()=>", 800);
    const effectiveRegion = sliceFrom("sn=(0,G.useMemo)(()=>", 1100);
    const netRegion = sliceFrom("cn=(0,G.useMemo)(()=>", 350);
    const globalBaseFormulaObserved = globalRegion.includes(
      "e=1+(mt.cashbackRate+(it?.3:0)+(rt?.15:0)+(Dt?.2:0)+Math.min(20,Math.max(0,M.clanIncomePct))/100)"
    );
    const globalIncome = {
      baseFormulaAdditive: globalBaseFormulaObserved,
      blackVipBonus: capture(globalRegion, /\(it\?([0-9.]+):0\)/),
      starterCrownBonus: capture(globalRegion, /\(rt\?([0-9.]+):0\)/),
      whalePassBonus: capture(globalRegion, /\(Dt\?([0-9.]+):0\)/),
      clanCapPct: capture(globalRegion, /Math\.min\(([0-9.]+),Math\.max\(0,M\.clanIncomePct\)\)\/100/),
      quizBoost: capture(globalRegion, /t=St\?([0-9.]+):1/),
      vipBoost: capture(globalRegion, /n=Ct\?([0-9.]+):1/),
      callBoost: capture(globalRegion, /r=wt\?([0-9.]+):1/),
      wheelBoost: capture(globalRegion, /i=Tt\?([0-9.]+):1/),
      temporaryBoostCap: capture(globalRegion, /Math\.min\(([0-9.]+),t\*n\*r\*i\)/),
      penaltyMultiplier: capture(globalRegion, /o=yt\?([0-9.]+):1/)
    };
    const stockMatch = sourceText.match(/function Ko\(e\)\{if\(!Number\.isFinite\(e\)\|\|e<=0\)return 0;let t=([0-9.e+-]+);if\(e<=t\)return e;let n=t\+Math\.sqrt\(\(e-t\)\*t\);return Math\.min\(([0-9.e+-]+),n\)\}/);
    const stockDividendDiminishingReturns = stockMatch
      ? { linearThreshold: Number(stockMatch[1]), cap: Number(stockMatch[2]) } : null;
    const capsMatch = sourceText.match(/var Jo=([0-9.]+),Yo=([0-9.]+),Xo=([0-9.e+-]+),Zo=([0-9.e+-]+)/);
    const wealthMatch = sourceText.match(/function qo\(e\)\{let t=([0-9.e+-]+),n=(0x[0-9a-f]+);if\(!Number\.isFinite\(e\)\|\|e<=t\)return 1;if\(e<=n\)\{let n=Math\.log10\(e\/t\);return Math\.max\(([0-9.]+),1\/\(1\+n\*([0-9.]+)\+Math\.max\(0,n-([0-9.]+)\)\*\*([0-9.]+)\*([0-9.]+)\)\)\}let r=Math\.log10\(e\/n\);return Math\.max\(([0-9.]+),([0-9.]+)\/\(1\+r\*([0-9.]+)\)\)\}/);
    const passive = {
      synergyPerLevel: capture(passiveRegion, /special_passive_synergy\?\?0\)\*([0-9.]+)/),
      autoClickerPerLevel: capture(sourceText, /et\*([0-9.]+)\*t\},\[et,xt/),
      globalMultiplierCap: capsMatch ? Number(capsMatch[1]) : null,
      autoClickerMultiplierCap: capsMatch ? Number(capsMatch[2]) : null,
      clickMultiplierCap: capsMatch ? Number(capsMatch[3]) : null,
      wealthPenalty: wealthMatch ? {
        threshold1: Number(wealthMatch[1]), threshold2: Number(wealthMatch[2]),
        firstFloor: Number(wealthMatch[3]), firstSlope: Number(wealthMatch[4]),
        excessLogStart: Number(wealthMatch[5]), excessLogPower: Number(wealthMatch[6]),
        excessLogSlope: Number(wealthMatch[7]), secondFloor: Number(wealthMatch[8]),
        secondBase: Number(wealthMatch[9]), secondSlope: Number(wealthMatch[10])
      } : null
    };
    const parseArray = (start, end) => section(start, end);
    const cashbackRegion = parseArray("yn=[", "];function bn");
    const cashbackTiers = [...cashbackRegion.matchAll(/\{level:(\d+),name:[\x60]([^\x60]+)[\x60],englishLabel:[\x60]([^\x60]+)[\x60],threshold:([^,]+),cashbackRate:([^,]+),requiredGoldGrams:([^,]+)/g)]
      .map(m => ({ level: Number(m[1]), name: m[2], englishLabel: m[3],
        threshold: Number(m[4]), cashbackRate: Number(m[5]), requiredGoldGrams: Number(m[6]) }));
    const taxRegion = parseArray("un=[", "],dn=[");
    const taxBrackets = [...taxRegion.matchAll(/\{index:(\d+),name:[\x60]([^\x60]+)[\x60],minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+)/g)]
      .map(m => ({ index: Number(m[1]), name: m[2], minNetWorth: Number(m[3]),
        idleCashAllowance: Number(m[4]), idleCashRatePerMin: Number(m[5]), operatingOverheadRate: Number(m[6]) }));
    const policyRegion = parseArray("dn=[", "];function fn");
    const financialPolicies = [...policyRegion.matchAll(/\{id:[\x60]([^\x60]+)[\x60][^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)]
      .map(m => ({ id: m[1], clickMult: Number(m[2]), passiveMult: Number(m[3]), taxMult: Number(m[4]) }));
    const projectRegion = parseArray("xn=[", "];function Sn");
    const projectCatalogue = [...projectRegion.matchAll(/\{id:[\x60]([^\x60]+)[\x60],name:[\x60]([^\x60]+)[\x60],subtitle:[\x60]([^\x60]+)[\x60],category:[\x60]([^\x60]+)[\x60],([^}]+)\}/g)]
      .map(m => {
        const body = m[5];
        const read = key => {
          const found = body.match(new RegExp("(?:^|,)" + key + ":([^,]+)"));
          return found ? Number(found[1]) : null;
        };
        const item = { id: m[1], name: m[2], subtitle: m[3], category: m[4],
          baseCost: read("baseCost"), costMultiplier: read("costMultiplier"), unlockAtEarned: read("unlockAtEarned") };
        for (const key of ["clickBonus", "incomePerSec", "maxLevel"]) {
          const value = read(key);
          if (value !== null) item[key] = value;
        }
        return item;
      });
    const royalRegion = parseArray("lr=[", "];function dr");
    const royalCatalogue = [...royalRegion.matchAll(/\{id:[\x60](royal_[^\x60]+)[\x60][^}]*?clickBoostPct:([0-9.]+),passiveBoostPct:([0-9.]+),taxDiscountPct:([0-9.]+),defenseBonusPct:([0-9.]+)/g)]
      .map(m => ({ id: m[1], clickBoostPct: Number(m[2]), passiveBoostPct: Number(m[3]),
        taxDiscountPct: Number(m[4]), defenseBonusPct: Number(m[5]) }));
    const scalingMatch = sourceText.match(/function dr\(e,t\)\{let n=Math\.max\(1,Math\.min\((\d+),Math\.floor\(t\|\|1\)\)\),r=1\+\(n-1\)\*([0-9.]+);return\{level:n,clickBoostPct:Math\.round\(e\.clickBoostPct\*r\),passiveBoostPct:Math\.round\(e\.passiveBoostPct\*r\),taxDiscountPct:Math\.min\(([0-9.]+),Math\.round\(e\.taxDiscountPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\),defenseBonusPct:Math\.round\(e\.defenseBonusPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\}/);
    const luxuryStart = sourceText.indexOf("clickFactor:1+Math.min(75,e)/100");
    const luxuryRegion = luxuryStart < 0 ? "" : sourceText.slice(luxuryStart, luxuryStart + 350);
    const luxuryCaps = {
      clickPct: capture(luxuryRegion, /clickFactor:1\+Math\.min\(([0-9.]+),e\)\/100/),
      passivePct: capture(luxuryRegion, /passiveFactor:1\+Math\.min\(([0-9.]+),n\)\/100/),
      defensePct: capture(luxuryRegion, /defenseBonusPct:Math\.min\(([0-9.]+),r\)/),
      taxPct: capture(luxuryRegion, /taxDiscountPct:Math\.min\(([0-9.]+),i\)/),
      marketFeeFloor: capture(luxuryRegion, /marketFeeFactor:Math\.max\(([0-9.]+),1-Math\.min\([0-9.]+,a\)\/100/),
      marketFeeDiscountPct: capture(luxuryRegion, /marketFeeFactor:Math\.max\([0-9.]+,1-Math\.min\(([0-9.]+),a\)\/100/)
    };
    const taxStart = sourceText.indexOf("function fn(e){let{balance:");
    const taxEnd = taxStart < 0 ? -1 : sourceText.indexOf("}var pn=", taxStart);
    const taxFunction = taxStart < 0 || taxEnd < 0 ? "" : sourceText.slice(taxStart, taxEnd + 1);
    const shieldMatch = taxFunction.match(/h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)&&\(g=(\d+)\)/);
    const investorMatch = taxFunction.match(/h>=(\d+)\?_=([0-9]+):h>=(\d+)\?_=([0-9]+):h>=(\d+)&&\(_=([0-9]+)\)/);
    const starterMatch = sourceText.match(/function ba\(e,t\)\{if\(!e\|\|e<=0\)return\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\};let n=t-e;return n<0\|\|n>=([0-9.e+-]+)\?\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\}:\{active:!0,remainingSec:Math\.max\(1,Math\.ceil\(\(va-n\)\/1e3\)\),clickMultiplier:([0-9.]+),passiveMultiplier:([0-9.]+)\}/);
    const taxModel = {
      investmentShieldThresholds: shieldMatch ? [
        { minPct: Number(shieldMatch[1]), discountPct: Number(shieldMatch[2]) },
        { minPct: Number(shieldMatch[3]), discountPct: Number(shieldMatch[4]) },
        { minPct: Number(shieldMatch[5]), discountPct: Number(shieldMatch[6]) },
        { minPct: Number(shieldMatch[7]), discountPct: Number(shieldMatch[8]) }
      ] : null,
      activeInvestorThresholds: investorMatch ? [
        { minPct: Number(investorMatch[1]), bonusPct: Number(investorMatch[2]) },
        { minPct: Number(investorMatch[3]), bonusPct: Number(investorMatch[4]) },
        { minPct: Number(investorMatch[5]), bonusPct: Number(investorMatch[6]) }
      ] : null,
      goldExemptionMultiplier: capture(taxFunction, /Math\.round\(Math\.max\(0,i\)\*([0-9.]+)\)/),
      extraTaxDiscountCapPct: capture(taxFunction, /Math\.min\(([0-9.]+),Math\.max\(0,c\)\)/),
      minimumTaxMultiplier: capture(taxFunction, /Math\.max\(([0-9.]+),x\*f\.taxMult\*S\*C\)/),
      secondsPerMinute: capture(taxFunction, /O=b\*D\/([0-9.]+)/),
      operatingOverheadCap: capture(taxFunction, /Math\.min\(([0-9.]+),u\.operatingOverheadRate\*w\)/),
      idleCashTaxPassiveCapPct: capture(taxFunction, /k=T\*([0-9.]+)/) * 100
    };
    const starterBoost = starterMatch ? { durationMs: Number(starterMatch[1]),
      clickMultiplier: Number(starterMatch[2]), passiveMultiplier: Number(starterMatch[3]) } : null;
    const effectiveIncomeShapeObserved =
      effectiveRegion.includes("Math.min(Jo,Ft*kt*jt.passiveFactor*qt.policyPassiveMult*e*Yt.passiveMultiplier*Zt)") &&
      effectiveRegion.includes("return Rt*n+nn") &&
      netRegion.includes("Math.max(0,sn-Math.min(sn*.45,qt.operatingCostPerSec))");
    const effectiveIncomeFormula = { shapeObserved: effectiveIncomeShapeObserved,
      valid: effectiveIncomeShapeObserved, reason: effectiveIncomeShapeObserved ? null : "december8_effective_income_formula_unverified" };
    const sectionsValid = {
      globalIncome: globalIncome.baseFormulaAdditive === true &&
        Object.entries(globalIncome).filter(([key]) => key !== "baseFormulaAdditive").every(([, value]) => Number.isFinite(value) && value >= 0),
      passive: Number.isFinite(passive.synergyPerLevel) && passive.synergyPerLevel >= 0 &&
        Number.isFinite(passive.autoClickerPerLevel) && passive.autoClickerPerLevel >= 0,
      stockDividendDiminishingReturns: !!stockMatch && [stockDividendDiminishingReturns?.linearThreshold, stockDividendDiminishingReturns?.cap].every(Number.isFinite),
      cashbackTiers: cashbackTiers.length === 10 && cashbackTiers.every(item => [item.threshold, item.cashbackRate, item.requiredGoldGrams].every(Number.isFinite)),
      taxBrackets: taxBrackets.length === 10 && taxBrackets.every(item => [item.minNetWorth, item.idleCashAllowance, item.idleCashRatePerMin, item.operatingOverheadRate].every(Number.isFinite)),
      financialPolicies: financialPolicies.length === 3 && financialPolicies.every(item => [item.clickMult, item.passiveMult, item.taxMult].every(Number.isFinite)),
      projectCatalogue: projectCatalogue.length === 25 && projectCatalogue.every(item => item.id && item.name && item.category && [item.baseCost, item.costMultiplier, item.unlockAtEarned].every(Number.isFinite)),
      royalCatalogue: royalCatalogue.length === 3 && royalCatalogue.every(item => [item.clickBoostPct, item.passiveBoostPct, item.taxDiscountPct, item.defenseBonusPct].every(Number.isFinite)),
      royalLuxuryScaling: !!scalingMatch,
      luxuryCaps: Object.values(luxuryCaps).every(value => Number.isFinite(value) && value >= 0),
      taxModel: !!shieldMatch && !!investorMatch && [taxModel.goldExemptionMultiplier, taxModel.extraTaxDiscountCapPct, taxModel.minimumTaxMultiplier,
        taxModel.secondsPerMinute, taxModel.operatingOverheadCap, taxModel.idleCashTaxPassiveCapPct].every(Number.isFinite),
      starterBoost: !!starterMatch,
      effectiveIncomeFormula: effectiveIncomeFormula.valid,
      effectivePassiveCapAndWealthPenalty: !!capsMatch && !!wealthMatch &&
        [passive.globalMultiplierCap, passive.autoClickerMultiplierCap, passive.clickMultiplierCap,
          passive.wealthPenalty?.threshold1, passive.wealthPenalty?.threshold2, passive.wealthPenalty?.firstFloor,
          passive.wealthPenalty?.firstSlope, passive.wealthPenalty?.excessLogStart, passive.wealthPenalty?.excessLogPower,
          passive.wealthPenalty?.excessLogSlope, passive.wealthPenalty?.secondFloor,
          passive.wealthPenalty?.secondBase, passive.wealthPenalty?.secondSlope].every(Number.isFinite)
    };
    const missing = Object.entries(sectionsValid).filter(([, valid]) => valid !== true).map(([name]) => name);
    const parameters = { globalIncome, passive, stockDividendDiminishingReturns, cashbackTiers, taxBrackets,
      financialPolicies, projectCatalogue, royalCatalogue, luxuryCaps, taxModel, starterBoost,
      effectiveIncomeFormula, royalLuxuryScaling: scalingMatch ? {
        levelScalePerLevel: Number(scalingMatch[2]), taxDiscountCap: Number(scalingMatch[3]),
        taxScalePerLevel: Number(scalingMatch[4]), defenseScalePerLevel: Number(scalingMatch[5]),
        maxLevel: Number(scalingMatch[1])
      } : null };
    return { valid: missing.length === 0, partialValid: Object.values(sectionsValid).some(Boolean),
      sourcePath, parserVersion: 6, profile: "vite-current-economy-v6-december8",
      sectionsValid, missing, parameters, extractedAtMs: Date.now(),
      note: missing.length === 0 ? "All required December 8 economic formula and catalogue sections matched."
        : "December 8 App bundle recognized, but one or more formula or catalogue sections remain unverified." };
  }
  // December 7, 2026 Vite bundle: parse its renamed hooks and formula layout separately.
  const december7Build = typeof sourceText === "string" &&
    ["kt=(0,R.useMemo)(()=>", "Lt=(0,R.useMemo)(()=>", "xt=(0,R.useMemo)(()=>",
      "an=(0,R.useMemo)(()=>", "on=(0,R.useMemo)(()=>", "function _p(e)",
      "function vp(e)", "var yp=5.5,bp=8.5", "function Ct(e){", "function Wd(e,t)",
      "var Mt=[", "xt=[{index:", "St=[{id:\x60balanced\x60", "var Ft=["]
      .every(token => sourceText.includes(token));
  if (december7Build) {
    const number = (region, pattern, group = 1) => {
      const match = region.match(pattern);
      if (!match) return null;
      const value = Number(match[group]);
      return Number.isFinite(value) ? value : null;
    };
    const fraction = (region, pattern) => {
      const match = region.match(pattern);
      return match ? Number("0." + match[1]) : null;
    };
    const region = (token, length = 1800) => {
      const at = sourceText.indexOf(token);
      return at < 0 ? "" : sourceText.slice(at, at + length);
    };
    const section = (startToken, endToken) => {
      const start = sourceText.indexOf(startToken);
      const end = start < 0 ? -1 : sourceText.indexOf(endToken, start);
      return start < 0 || end < 0 ? "" : sourceText.slice(start, end);
    };
    const globalRegion = region("kt=(0,R.useMemo)(()=>", 900);
    const passiveRegion = region("Lt=(0,R.useMemo)(()=>", 700);
    const luxuryRegion = region("xt=(0,R.useMemo)(()=>", 1000);
    const autoRegion = region("rn=(0,R.useMemo)(()=>", 420);
    const effectiveRegion = region("an=(0,R.useMemo)(()=>", 520);
    const effectiveNetRegion = region("on=(0,R.useMemo)(()=>", 260);
    const taxStart = sourceText.indexOf("function Ct(e){");
    const taxEnd = taxStart < 0 ? -1 : sourceText.indexOf("}var wt=", taxStart);
    const taxFunction = taxStart < 0 || taxEnd < 0 ? "" : sourceText.slice(taxStart, taxEnd + 1);
    const globalIncome = {
      baseFormulaAdditive: globalRegion.includes("e=1+(it.cashbackRate+(Je?.3:0)+(qe?.15:0)+(_t?.2:0)+Math.min(20,Math.max(0,w.clanIncomePct))/100)"),
      blackVipBonus: fraction(globalRegion, /\(Je\?\.([0-9.]+):0\)/),
      starterCrownBonus: fraction(globalRegion, /\(qe\?\.([0-9.]+):0\)/),
      whalePassBonus: fraction(globalRegion, /\(_t\?\.([0-9.]+):0\)/),
      clanCapPct: number(globalRegion, /Math\.min\(([0-9.]+),Math\.max\(0,w\.clanIncomePct\)\)\/100/),
      quizBoost: number(globalRegion, /t=ft\?([0-9.]+):1/),
      vipBoost: number(globalRegion, /n=pt\?([0-9.]+):1/),
      callBoost: number(globalRegion, /r=mt\?([0-9.]+):1/),
      wheelBoost: number(globalRegion, /i=ht\?([0-9.]+):1/),
      temporaryBoostCap: number(globalRegion, /Math\.min\(([0-9.]+),t\*n\*r\*i\)/),
      penaltyMultiplier: fraction(globalRegion, /o=lt\?\.([0-9.]+):1/)
    };
    const stockMatch = sourceText.match(/function _p\(e\)\{if\(!Number\.isFinite\(e\)\|\|e<=0\)return 0;let t=([0-9.e+-]+);if\(e<=t\)return e;let n=t\+Math\.sqrt\(\(e-t\)\*t\);return Math\.min\(([0-9.e+-]+),n\)\}/);
    const stockDividendDiminishingReturns = stockMatch ? {
      linearThreshold: Number(stockMatch[1]), cap: Number(stockMatch[2])
    } : null;
    const wealthMatch = sourceText.match(/function vp\(e\)\{let t=([0-9.e+-]+),n=(0x[0-9a-f]+);if\(!Number\.isFinite\(e\)\|\|e<=t\)return 1;if\(e<=n\)\{let n=Math\.log10\(e\/t\);return Math\.max\(([0-9.]+),1\/\(1\+n\*([0-9.]+)\)\)\}let r=Math\.log10\(e\/n\);return Math\.max\(([0-9.]+),([0-9.]+)\/\(1\+r\*([0-9.]+)\)\)\}/);
    const capsMatch = sourceText.match(/var yp=([0-9.]+),bp=([0-9.]+)/);
    const passive = {
      synergyPerLevel: number(passiveRegion, /special_passive_synergy\?\?0\)\*([0-9]*\.[0-9]+)/),
      autoClickerPerLevel: number(autoRegion, /We\*([0-9]*\.[0-9]+)\*t/),
      globalMultiplierCap: capsMatch ? Number(capsMatch[1]) : null,
      autoClickerMultiplierCap: capsMatch ? Number(capsMatch[1]) : null,
      clickMultiplierCap: capsMatch ? Number(capsMatch[2]) : null,
      wealthPenalty: wealthMatch ? {
        threshold1: Number(wealthMatch[1]), threshold2: Number(wealthMatch[2]),
        firstFloor: Number(wealthMatch[3]), firstSlope: Number(wealthMatch[4]),
        secondFloor: Number(wealthMatch[5]), secondBase: Number(wealthMatch[6]),
        secondSlope: Number(wealthMatch[7])
      } : null
    };
    const cashbackRegion = section("var Mt=[", "];function Nt");
    const cashbackTiers = [...cashbackRegion.matchAll(/\{level:(\d+),name:\x60([^\x60]+)\x60,englishLabel:\x60([^\x60]+)\x60,threshold:([^,]+),cashbackRate:([^,]+),requiredGoldGrams:([^,]+)/g)]
      .map(m => ({ level: Number(m[1]), name: m[2], englishLabel: m[3],
        threshold: Number(m[4]), cashbackRate: Number(m[5]), requiredGoldGrams: Number(m[6]) }));
    const taxRegion = section("xt=[{index:", "],St=[");
    const taxBrackets = [...taxRegion.matchAll(/\{index:(\d+),name:\x60([^\x60]+)\x60,minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+),badge:/g)]
      .map(m => ({ index: Number(m[1]), name: m[2], minNetWorth: Number(m[3]),
        idleCashAllowance: Number(m[4]), idleCashRatePerMin: Number(m[5]), operatingOverheadRate: Number(m[6]) }));
    const policyRegion = section("St=[{id:\x60balanced\x60", "];function Ct");
    const financialPolicies = [...policyRegion.matchAll(/\{id:\x60([^\x60]+)\x60[^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)]
      .map(m => ({ id: m[1], clickMult: Number(m[2]), passiveMult: Number(m[3]), taxMult: Number(m[4]) }));
    const projectRegion = section("var Ft=[", "];function Lt");
    const projectCatalogue = [...projectRegion.matchAll(/\{id:\x60([^\x60]+)\x60,name:\x60([^\x60]+)\x60,subtitle:\x60([^\x60]+)\x60,category:\x60([^\x60]+)\x60,([^}]+)\}/g)]
      .map(m => {
        const body = m[5];
        const read = key => {
          const found = body.match(new RegExp("(?:^|,)" + key + ":([^,]+)"));
          return found ? Number(found[1]) : null;
        };
        const item = { id: m[1], name: m[2], subtitle: m[3], category: m[4],
          baseCost: read("baseCost"), costMultiplier: read("costMultiplier"), unlockAtEarned: read("unlockAtEarned") };
        for (const key of ["clickBonus", "incomePerSec", "maxLevel"]) {
          const value = read(key);
          if (value !== null) item[key] = value;
        }
        const effect = body.match(/effectLabel:\x60([^\x60]+)\x60/);
        if (effect) item.effectLabel = effect[1];
        return item;
      });
    const royalStart = sourceText.indexOf("[{id:\x60royal_");
    const royalEnd = royalStart < 0 ? -1 : sourceText.indexOf("];function En", royalStart);
    const royalRegion = royalStart < 0 || royalEnd < 0 ? "" : sourceText.slice(royalStart, royalEnd);
    const royalCatalogue = [...royalRegion.matchAll(/\{id:\x60(royal_[^\x60]+)\x60[^}]*?clickBoostPct:([0-9.]+),passiveBoostPct:([0-9.]+),taxDiscountPct:([0-9.]+),defenseBonusPct:([0-9.]+)/g)]
      .map(m => ({ id: m[1], clickBoostPct: Number(m[2]), passiveBoostPct: Number(m[3]),
        taxDiscountPct: Number(m[4]), defenseBonusPct: Number(m[5]) }));
    const scalingMatch = sourceText.match(/function Dn\(e,t\)\{let n=Math\.max\(1,Math\.min\((\d+),Math\.floor\(t\|\|1\)\)\),r=1\+\(n-1\)\*([0-9.]+);return\{level:n,clickBoostPct:Math\.round\(e\.clickBoostPct\*r\),passiveBoostPct:Math\.round\(e\.passiveBoostPct\*r\),taxDiscountPct:Math\.min\(([0-9.]+),Math\.round\(e\.taxDiscountPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\),defenseBonusPct:Math\.round\(e\.defenseBonusPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\}\}/);
    const luxuryCaps = {
      clickPct: number(luxuryRegion, /clickFactor:1\+Math\.min\(([0-9.]+),e\)\/100/),
      passivePct: number(luxuryRegion, /passiveFactor:1\+Math\.min\(([0-9.]+),n\)\/100/),
      defensePct: number(luxuryRegion, /defenseBonusPct:Math\.min\(([0-9.]+),r\)/),
      taxPct: number(luxuryRegion, /taxDiscountPct:Math\.min\(([0-9.]+),i\)/),
      marketFeeFloor: number(luxuryRegion, /marketFeeFactor:Math\.max\(([0-9.]+),1-Math\.min\([0-9.]+,a\)\/100\)/),
      marketFeeDiscountPct: number(luxuryRegion, /marketFeeFactor:Math\.max\([0-9.]+,1-Math\.min\(([0-9.]+),a\)\/100\)/)
    };
    const shieldMatch = taxFunction.match(/h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)&&\(g=(\d+)\)/);
    const investorMatch = taxFunction.match(/h>=(\d+)\?_=([0-9]+):h>=(\d+)\?_=([0-9]+):h>=(\d+)&&\(_=([0-9]+)\)/);
    const taxModel = {
      investmentShieldThresholds: shieldMatch ? [
        { minPct: Number(shieldMatch[1]), discountPct: Number(shieldMatch[2]) },
        { minPct: Number(shieldMatch[3]), discountPct: Number(shieldMatch[4]) },
        { minPct: Number(shieldMatch[5]), discountPct: Number(shieldMatch[6]) },
        { minPct: Number(shieldMatch[7]), discountPct: Number(shieldMatch[8]) }
      ] : null,
      activeInvestorThresholds: investorMatch ? [
        { minPct: Number(investorMatch[1]), bonusPct: Number(investorMatch[2]) },
        { minPct: Number(investorMatch[3]), bonusPct: Number(investorMatch[4]) },
        { minPct: Number(investorMatch[5]), bonusPct: Number(investorMatch[6]) }
      ] : null,
      goldExemptionMultiplier: number(taxFunction, /Math\.round\(Math\.max\(0,i\)\*([0-9.]+)\)/),
      extraTaxDiscountCapPct: number(taxFunction, /Math\.min\(([0-9.]+),Math\.max\(0,c\)\)/),
      minimumTaxMultiplier: number(taxFunction, /Math\.max\(([0-9.]+),x\*f\.taxMult\*S\*ee\)/),
      secondsPerMinute: number(taxFunction, /O=b\*D\/([0-9.]+)/),
      operatingOverheadCap: number(taxFunction, /Math\.min\(([0-9.]+),u\.operatingOverheadRate\*C\)/),
      idleCashTaxPassiveCapPct: number(taxFunction, /te=w\*([0-9.]+)/) * 100
    };
    const starterMatch = sourceText.match(/function Wd\(e,t\)\{if\(!e\|\|e<=0\)return\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\};let n=t-e;return n<0\|\|n>=([0-9.e+-]+)\?\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\}:\{active:!0,remainingSec:Math\.max\(1,Math\.ceil\(\(Vd-n\)\/1e3\)\),clickMultiplier:([0-9.]+),passiveMultiplier:([0-9.]+)\}\}/);
    const starterBoost = starterMatch ? { durationMs: Number(starterMatch[1]),
      clickMultiplier: Number(starterMatch[2]), passiveMultiplier: Number(starterMatch[3]) } : null;
    const royalLuxuryScaling = scalingMatch ? {
      levelScalePerLevel: Number(scalingMatch[2]), taxDiscountCap: Number(scalingMatch[3]),
      taxScalePerLevel: Number(scalingMatch[4]), defenseScalePerLevel: Number(scalingMatch[5]),
      maxLevel: Number(scalingMatch[1])
    } : null;
    const effectiveIncomeShapeObserved = effectiveRegion.includes("if(dt)return 0") &&
      effectiveRegion.includes("let e=1+Xt.activeInvestorBonusPct/100") &&
      effectiveRegion.includes("Math.min(yp,kt*yt*xt.passiveFactor*Xt.policyPassiveMult*e*$t.passiveMultiplier*tn)*t") &&
      effectiveRegion.includes("return Lt*n+rn") &&
      effectiveNetRegion.includes("Math.max(0,an-Math.min(an*.45,Xt.operatingCostPerSec))");
    const effectiveIncomeFormula = { shapeObserved: effectiveIncomeShapeObserved,
      valid: effectiveIncomeShapeObserved && !!capsMatch && !!wealthMatch,
      reason: effectiveIncomeShapeObserved && !!capsMatch && !!wealthMatch ? null : "december7_effective_income_formula_unverified" };
    const sectionsValid = {
      globalIncome: globalIncome.baseFormulaAdditive === true &&
        Object.entries(globalIncome).filter(([key]) => key !== "baseFormulaAdditive").every(([, value]) => Number.isFinite(value) && value >= 0),
      passive: Number.isFinite(passive.synergyPerLevel) && passive.synergyPerLevel >= 0 &&
        Number.isFinite(passive.autoClickerPerLevel) && passive.autoClickerPerLevel >= 0 &&
        passiveRegion.includes("e.ownedShares*e.dividendPerSharePerSec") &&
        passiveRegion.includes("let i=_p(r)") && passiveRegion.includes("Math.max(0,w.companyDividendPerSec)"),
      stockDividendDiminishingReturns: !!stockMatch && [stockDividendDiminishingReturns?.linearThreshold, stockDividendDiminishingReturns?.cap].every(Number.isFinite),
      cashbackTiers: cashbackTiers.length === 10 && cashbackTiers.every(item => [item.threshold, item.cashbackRate, item.requiredGoldGrams].every(Number.isFinite)),
      taxBrackets: taxBrackets.length === 10 && taxBrackets.every(item => [item.minNetWorth, item.idleCashAllowance, item.idleCashRatePerMin, item.operatingOverheadRate].every(Number.isFinite)),
      financialPolicies: financialPolicies.length === 3 && financialPolicies.every(item => [item.clickMult, item.passiveMult, item.taxMult].every(Number.isFinite)),
      projectCatalogue: projectCatalogue.length === 25 && projectCatalogue.every(item => item.id && item.name && item.category && [item.baseCost, item.costMultiplier, item.unlockAtEarned].every(Number.isFinite)),
      royalCatalogue: royalCatalogue.length === 3 && royalCatalogue.every(item => [item.clickBoostPct, item.passiveBoostPct, item.taxDiscountPct, item.defenseBonusPct].every(Number.isFinite)),
      royalLuxuryScaling: !!scalingMatch,
      luxuryCaps: Object.values(luxuryCaps).every(value => Number.isFinite(value) && value >= 0),
      taxModel: !!shieldMatch && !!investorMatch && [taxModel.goldExemptionMultiplier, taxModel.extraTaxDiscountCapPct, taxModel.minimumTaxMultiplier, taxModel.secondsPerMinute, taxModel.operatingOverheadCap, taxModel.idleCashTaxPassiveCapPct].every(Number.isFinite),
      starterBoost: !!starterMatch && [starterBoost.durationMs, starterBoost.clickMultiplier, starterBoost.passiveMultiplier].every(Number.isFinite),
      effectiveIncomeFormula: effectiveIncomeFormula.valid,
      effectivePassiveCapAndWealthPenalty: !!capsMatch && !!wealthMatch && [passive.globalMultiplierCap, passive.autoClickerMultiplierCap, passive.clickMultiplierCap,
        passive.wealthPenalty?.threshold1, passive.wealthPenalty?.threshold2, passive.wealthPenalty?.firstFloor, passive.wealthPenalty?.firstSlope,
        passive.wealthPenalty?.secondFloor, passive.wealthPenalty?.secondBase, passive.wealthPenalty?.secondSlope].every(Number.isFinite)
    };
    const missing = Object.entries(sectionsValid).filter(([, valid]) => valid !== true).map(([name]) => name);
    const parameters = { globalIncome, passive, stockDividendDiminishingReturns, cashbackTiers, taxBrackets,
      financialPolicies, projectCatalogue, royalCatalogue, luxuryCaps, taxModel, starterBoost,
      effectiveIncomeFormula, royalLuxuryScaling };
    const valid = missing.length === 0;
    return { valid, partialValid: Object.values(sectionsValid).some(Boolean), sourcePath, parserVersion: 5,
      profile: "vite-current-economy-v5-december7", sectionsValid, missing, parameters, extractedAtMs: Date.now(),
      note: valid ? "All required December 7 economic formula and catalogue sections matched exact source signatures."
        : "December 7 source was recognized, but required economic sections did not match; calibration remains blocked." };
  }
  if (typeof sourceText === "string" &&
      sourceText.includes("wt=(0,z.useMemo)(()=>") &&
      sourceText.includes("Mt=(0,z.useMemo)(()=>") &&
      sourceText.includes("w.clanIncomePct") &&
      sourceText.includes("w.companyDividendPerSec")) {
    const globalStart = sourceText.indexOf("wt=(0,z.useMemo)(()=>");
    const passiveStart = sourceText.indexOf("Mt=(0,z.useMemo)(()=>");
    const globalRegion = sourceText.slice(globalStart, globalStart + 900);
    const passiveRegion = sourceText.slice(passiveStart, passiveStart + 900);
    const capture = (region, pattern) => {
      const match = region.match(pattern);
      return match ? Number(match[1]) : null;
    };
    const globalBaseFormulaObserved = globalRegion.includes("e=1+(tt.cashbackRate+(Ge?.3:0)+(We?.15:0)+(mt?.2:0)+Math.min(20,Math.max(0,w.clanIncomePct))/100)");
    const globalIncome = {
      baseFormulaAdditive: globalBaseFormulaObserved,
      blackVipBonus: capture(globalRegion, /\(Ge\?([0-9]*\.[0-9]+|[0-9]+):0\)/),
      starterCrownBonus: capture(globalRegion, /\(We\?([0-9]*\.[0-9]+|[0-9]+):0\)/),
      whalePassBonus: capture(globalRegion, /\(mt\?([0-9]*\.[0-9]+|[0-9]+):0\)/),
      clanCapPct: capture(globalRegion, /Math\.min\(([0-9.]+),Math\.max\(0,w\.clanIncomePct\)\)\/100/),
      quizBoost: capture(globalRegion, /t=lt\?([0-9.]+):1/),
      vipBoost: capture(globalRegion, /n=ut\?([0-9.]+):1/),
      callBoost: capture(globalRegion, /r=dt\?([0-9.]+):1/),
      wheelBoost: capture(globalRegion, /i=ft\?([0-9.]+):1/),
      temporaryBoostCap: capture(globalRegion, /Math\.min\(([0-9.]+),t\*n\*r\*i\)/),
      penaltyMultiplier: capture(globalRegion, /o=ot\?([0-9]*\.[0-9]+|[0-9]+):1/)
    };
    const stockDividendMatch = sourceText.match(/function pp\(e\)\{if\(!Number\.isFinite\(e\)\|\|e<=0\)return 0;let t=([0-9.e+-]+);if\(e<=t\)return e;let n=t\+Math\.sqrt\(\(e-t\)\*t\);return Math\.min\(([0-9.e+-]+),n\)\}/);
    const stockDividendDiminishingReturns = stockDividendMatch ? {
      linearThreshold: Number(stockDividendMatch[1]),
      cap: Number(stockDividendMatch[2])
    } : null;
    const capMatch = sourceText.match(/var hp=([0-9.]+),gp=([0-9.]+)/);
    const wealthMatch = sourceText.match(/function mp\(e\)\{let t=([0-9.e+-]+),n=(0x[0-9a-f]+);if\(!Number\.isFinite\(e\)\|\|e<=t\)return 1;if\(e<=n\)\{let n=Math\.log10\(e\/t\);return Math\.max\(([0-9.]+),1\/\(1\+n\*([0-9.]+)\)\)\}let r=Math\.log10\(e\/n\);return Math\.max\(([0-9.]+),([0-9.]+)\/\(1\+r\*([0-9.]+)\)\)\}/);
    const passive = {
      synergyPerLevel: capture(passiveRegion, /special_passive_synergy\?\?0\)\*([0-9]*\.[0-9]+)/),
      autoClickerPerLevel: capture(sourceText, /Ve\*([0-9]*\.[0-9]+)\*t/),
      globalMultiplierCap: capMatch ? Number(capMatch[1]) : null,
      autoClickerMultiplierCap: capMatch ? Number(capMatch[1]) : null,
      clickMultiplierCap: capMatch ? Number(capMatch[2]) : null,
      wealthPenalty: wealthMatch ? {
        threshold1: Number(wealthMatch[1]), threshold2: Number(wealthMatch[2]),
        firstFloor: Number(wealthMatch[3]), firstSlope: Number(wealthMatch[4]),
        secondFloor: Number(wealthMatch[5]), secondBase: Number(wealthMatch[6]),
        secondSlope: Number(wealthMatch[7])
      } : null
    };
    const arrayRegion = (startToken, endToken) => {
      const startAt = sourceText.indexOf(startToken);
      const endAt = startAt < 0 ? -1 : sourceText.indexOf(endToken, startAt);
      return startAt < 0 || endAt < 0 ? "" : sourceText.slice(startAt, endAt + (endToken === "];" ? 2 : 0));
    };
    const cashbackRegion = arrayRegion("jt=[", "];function Mt");
    const cashbackTiers = [...cashbackRegion.matchAll(/\{level:(\d+),name:[\x60]([^\x60]+)[\x60],englishLabel:[\x60]([^\x60]+)[\x60],threshold:([^,]+),cashbackRate:([^,]+),requiredGoldGrams:([^,]+)/g)]
      .map(match => ({ level: Number(match[1]), name: match[2], englishLabel: match[3],
        threshold: Number(match[4]), cashbackRate: Number(match[5]), requiredGoldGrams: Number(match[6]) }));
    const taxRegion = arrayRegion("bt=[{index:", "],xt=[");
    const taxBrackets = [...taxRegion.matchAll(/\{index:(\d+),name:[\x60]([^\x60]+)[\x60],minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+),badge:/g)]
      .map(match => ({ index: Number(match[1]), name: match[2], minNetWorth: Number(match[3]),
        idleCashAllowance: Number(match[4]), idleCashRatePerMin: Number(match[5]), operatingOverheadRate: Number(match[6]) }));
    const policyRegion = arrayRegion("xt=[{id:", "];function St");
    const financialPolicies = [...policyRegion.matchAll(/\{id:[\x60]([^\x60]+)[\x60][^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)]
      .map(match => ({ id: match[1], clickMult: Number(match[2]), passiveMult: Number(match[3]), taxMult: Number(match[4]) }));
    const projectRegion = arrayRegion("Pt=[", "];");
    const projectCatalogue = [...projectRegion.matchAll(/\{id:[\x60]([^\x60]+)[\x60],name:[\x60]([^\x60]+)[\x60],subtitle:[\x60]([^\x60]+)[\x60],category:[\x60]([^\x60]+)[\x60],([^}]+)\}/g)]
      .map(match => {
        const body = match[5];
        const read = key => {
          const found = body.match(new RegExp("(?:^|,)" + key + ":([^,]+)"));
          return found ? Number(found[1]) : null;
        };
        const item = { id: match[1], name: match[2], subtitle: match[3], category: match[4],
          baseCost: read("baseCost"), costMultiplier: read("costMultiplier"), unlockAtEarned: read("unlockAtEarned") };
        const clickBonus = read("clickBonus"), incomePerSec = read("incomePerSec"), maxLevel = read("maxLevel");
        if (clickBonus !== null) item.clickBonus = clickBonus;
        if (incomePerSec !== null) item.incomePerSec = incomePerSec;
        if (maxLevel !== null) item.maxLevel = maxLevel;
        return item;
      });
    const royalRegion = arrayRegion("Cn=[", "];function wn");
    const royalCatalogue = [...royalRegion.matchAll(/\{id:[\x60](royal_[^\x60]+)[\x60][^}]*?clickBoostPct:([0-9.]+),passiveBoostPct:([0-9.]+),taxDiscountPct:([0-9.]+),defenseBonusPct:([0-9.]+)/g)]
      .map(match => ({ id: match[1], clickBoostPct: Number(match[2]), passiveBoostPct: Number(match[3]),
        taxDiscountPct: Number(match[4]), defenseBonusPct: Number(match[5]) }));
    const scalingMatch = sourceText.match(/function Tn\(e,t\)\{[\s\S]{0,220}?r=1\+\(n-1\)\*([0-9.]+)[\s\S]{0,260}?taxDiscountPct:Math\.min\(([0-9.]+),Math\.round\(e\.taxDiscountPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\),defenseBonusPct:Math\.round\(e\.defenseBonusPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)/);
    const luxuryStart = sourceText.indexOf("clickFactor:1+Math.min(75,e)/100");
    const luxuryRegion = luxuryStart < 0 ? "" : sourceText.slice(luxuryStart, luxuryStart + 300);
    const luxuryCaps = {
      clickPct: capture(luxuryRegion, /clickFactor:1\+Math\.min\(([0-9.]+),e\)\/100/),
      passivePct: capture(luxuryRegion, /passiveFactor:1\+Math\.min\(([0-9.]+),n\)\/100/),
      defensePct: capture(luxuryRegion, /defenseBonusPct:Math\.min\(([0-9.]+),r\)/),
      taxPct: capture(luxuryRegion, /taxDiscountPct:Math\.min\(([0-9.]+),i\)/),
      marketFeeFloor: capture(luxuryRegion, /marketFeeFactor:Math\.max\(([0-9.]+),1-Math\.min\([0-9.]+,a\)\/100\)/),
      marketFeeDiscountPct: capture(luxuryRegion, /marketFeeFactor:Math\.max\([0-9.]+,1-Math\.min\(([0-9.]+),a\)\/100\)/)
    };
    const taxStart = sourceText.indexOf("function St(e){");
    const taxEnd = taxStart < 0 ? -1 : sourceText.indexOf("}var Ct=", taxStart);
    const taxFunction = taxStart < 0 || taxEnd < 0 ? "" : sourceText.slice(taxStart, taxEnd + 1);
    const shieldMatch = taxFunction.match(/h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)&&\(g=(\d+)\)/);
    const investorMatch = taxFunction.match(/h>=(\d+)\?_=([0-9]+):h>=(\d+)\?_=([0-9]+):h>=(\d+)&&\(_=([0-9]+)\)/);
    const starterMatch = sourceText.match(/function zd\(e,t\)\{if\(!e\|\|e<=0\)return\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\};let n=t-e;return n<0\|\|n>=([0-9.e+-]+)\?\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\}:\{active:!0,remainingSec:Math.max\(1,Math.ceil\(\(Fd-n\)\/1e3\)\),clickMultiplier:([0-9.]+),passiveMultiplier:([0-9.]+)\}\}/);
    const starterBoost = starterMatch ? {
      durationMs: Number(starterMatch[1]), clickMultiplier: Number(starterMatch[2]),
      passiveMultiplier: Number(starterMatch[3])
    } : null;
    const taxModel = {
      investmentShieldThresholds: shieldMatch ? [
        { minPct: Number(shieldMatch[1]), discountPct: Number(shieldMatch[2]) },
        { minPct: Number(shieldMatch[3]), discountPct: Number(shieldMatch[4]) },
        { minPct: Number(shieldMatch[5]), discountPct: Number(shieldMatch[6]) },
        { minPct: Number(shieldMatch[7]), discountPct: Number(shieldMatch[8]) }
      ] : null,
      activeInvestorThresholds: investorMatch ? [
        { minPct: Number(investorMatch[1]), bonusPct: Number(investorMatch[2]) },
        { minPct: Number(investorMatch[3]), bonusPct: Number(investorMatch[4]) },
        { minPct: Number(investorMatch[5]), bonusPct: Number(investorMatch[6]) }
      ] : null,
      goldExemptionMultiplier: capture(taxFunction, /Math\.max\(0,i\)\*([0-9.]+)/),
      extraTaxDiscountCapPct: capture(taxFunction, /Math\.min\(([0-9.]+),Math\.max\(0,c\)\)/),
      minimumTaxMultiplier: capture(taxFunction, /Math\.max\(([0-9.]+),x\*f\.taxMult\*S\*ee\)/),
      secondsPerMinute: capture(taxFunction, /O=b\*D\/([0-9.]+)/),
      operatingOverheadCap: capture(taxFunction, /Math\.min\(([0-9.]+),u\.operatingOverheadRate\*C\)/)
    };
    const effectiveIncomeStart = sourceText.indexOf("en=(0,z.useMemo)(()=>");
    const effectiveIncomeRegion = effectiveIncomeStart < 0 ? "" : sourceText.slice(effectiveIncomeStart, effectiveIncomeStart + 900);
    const effectiveNetStart = sourceText.indexOf("tn=(0,z.useMemo)(()=>", effectiveIncomeStart);
    const effectiveNetRegion = effectiveNetStart < 0 ? "" : sourceText.slice(effectiveNetStart, effectiveNetStart + 220);
    const effectiveIncomeShapeObserved = effectiveIncomeRegion.includes("if(ct)return 0") &&
      effectiveIncomeRegion.includes("let e=1+Gt.activeInvestorBonusPct/100") &&
      effectiveIncomeRegion.includes("Math.min(hp,wt*gt*vt.passiveFactor*Gt.policyPassiveMult*e*Jt.passiveMultiplier*Zt)*t") &&
      effectiveIncomeRegion.includes("return Mt*n+$t") &&
      effectiveNetRegion.includes("Math.max(0,en-Gt.operatingCostPerSec)");
    const effectiveIncomeFormula = {
      shapeObserved: effectiveIncomeShapeObserved,
      valid: effectiveIncomeShapeObserved && !!capMatch && !!wealthMatch,
      reason: effectiveIncomeShapeObserved && !!capMatch && !!wealthMatch
        ? null : "global_passive_cap_and_mp_transform_not_yet_mapped"
    };
    const sectionsValid = {
      globalIncome: globalIncome.baseFormulaAdditive === true &&
        Object.entries(globalIncome).filter(([key]) => key !== "baseFormulaAdditive")
          .every(([, value]) => Number.isFinite(value) && value >= 0),
      passive: Number.isFinite(passive.synergyPerLevel) && passive.synergyPerLevel >= 0 &&
        passiveRegion.includes("e.ownedShares*e.dividendPerSharePerSec") &&
        passiveRegion.includes("let i=pp(r)") &&
        (passiveRegion.includes("Math.max(0,w.companyDividendPerSec)") || passiveRegion.includes("Math.max(0,T.companyDividendPerSec)")),
      stockDividendDiminishingReturns: !!stockDividendMatch &&
        [stockDividendDiminishingReturns.linearThreshold, stockDividendDiminishingReturns.cap].every(Number.isFinite),
      cashbackTiers: cashbackTiers.length === 10 && cashbackTiers.every(item =>
        [item.threshold, item.cashbackRate, item.requiredGoldGrams].every(Number.isFinite)),
      taxBrackets: taxBrackets.length === 10 && taxBrackets.every(item =>
        [item.minNetWorth, item.idleCashAllowance, item.idleCashRatePerMin, item.operatingOverheadRate].every(Number.isFinite)),
      financialPolicies: financialPolicies.length === 3 && financialPolicies.every(item =>
        [item.clickMult, item.passiveMult, item.taxMult].every(Number.isFinite)),
      projectCatalogue: projectCatalogue.length === 25 && projectCatalogue.every(item =>
        item.id && item.name && item.category && [item.baseCost, item.costMultiplier, item.unlockAtEarned].every(Number.isFinite)),
      royalCatalogue: royalCatalogue.length === 3,
      royalLuxuryScaling: !!scalingMatch,
      luxuryCaps: Object.values(luxuryCaps).every(value => Number.isFinite(value) && value >= 0),
      taxModel: !!shieldMatch && !!investorMatch &&
        [taxModel.goldExemptionMultiplier, taxModel.extraTaxDiscountCapPct, taxModel.minimumTaxMultiplier,
          taxModel.secondsPerMinute, taxModel.operatingOverheadCap].every(Number.isFinite),
      starterBoost: !!starterMatch && [starterBoost.durationMs, starterBoost.clickMultiplier,
        starterBoost.passiveMultiplier].every(Number.isFinite),
      effectiveIncomeFormula: effectiveIncomeFormula.valid,
      effectivePassiveCapAndWealthPenalty: !!capMatch && !!wealthMatch &&
        [passive.globalMultiplierCap, passive.autoClickerMultiplierCap, passive.clickMultiplierCap,
          passive.wealthPenalty?.threshold1, passive.wealthPenalty?.threshold2,
          passive.wealthPenalty?.firstFloor, passive.wealthPenalty?.firstSlope,
          passive.wealthPenalty?.secondFloor, passive.wealthPenalty?.secondBase,
          passive.wealthPenalty?.secondSlope].every(Number.isFinite)
    };
    const missing = Object.entries(sectionsValid).filter(([, valid]) => !valid).map(([name]) => name);
    const coreSections = Object.keys(sectionsValid);
    const allObservedSectionsValid = coreSections.every(name => sectionsValid[name] === true);
    const parameters = {
      globalIncome, passive, stockDividendDiminishingReturns, cashbackTiers, taxBrackets, financialPolicies, projectCatalogue,
      royalCatalogue, luxuryCaps, taxModel, starterBoost, effectiveIncomeFormula,
      royalLuxuryScaling: scalingMatch ? {
        levelScalePerLevel: Number(scalingMatch[1]), taxDiscountCap: Number(scalingMatch[2]),
        taxScalePerLevel: Number(scalingMatch[3]), defenseScalePerLevel: Number(scalingMatch[4]), maxLevel: 5
      } : null
    };
    return {
      valid: false, partialValid: allObservedSectionsValid, sourcePath, parserVersion: 4,
      profile: "vite-current-economy-v4", sectionsValid,
      missing, parameters, extractedAtMs: Date.now(),
      note: "All currently mapped current-build economic sections are parsed independently. The result remains diagnostic-only until the exact source manifest and each consuming adapter are separately verified."
    };
  }
  if (typeof sourceText !== "string" || sourceText.length === 0) {
    return { valid: false, sourcePath, missing: ["source_text"], parameters: null };
  }
  const capture = (region, pattern, group = 1) => {
    const match = region.match(pattern);
    return match ? match[group] : null;
  };
  const decimal = value => value === null ? null : Number(value);
  const dottedDecimal = value => value === null ? null : Number("0." + value);
  const globalStart = sourceText.indexOf("Tt=(0,R.useMemo)(()=>");
  const globalRegion = globalStart < 0 ? "" : sourceText.slice(globalStart, globalStart + 1600);
  const passiveStart = sourceText.indexOf("Nt=(0,R.useMemo)(()=>");
  const passiveRegion = passiveStart < 0 ? "" : sourceText.slice(passiveStart, passiveStart + 1100);
  const luxuryStart = sourceText.indexOf("yt=(0,R.useMemo)(()=>");
  const luxuryRegion = luxuryStart < 0 ? "" : sourceText.slice(luxuryStart, luxuryStart + 1900);
  const autoStart = sourceText.indexOf("en=(0,R.useMemo)(()=>");
  const autoRegion = autoStart < 0 ? "" : sourceText.slice(autoStart, autoStart + 650);
  const starterMatch = sourceText.match(/function Od\(e,t\)\{[\s\S]{0,400}?n>=([0-9.]+e[0-9.]+|[0-9.]+)[\s\S]{0,300}?:\{active:!0,[\s\S]{0,250}?clickMultiplier:([0-9.]+),passiveMultiplier:([0-9.]+)/);
  const royalScalingMatch = sourceText.match(/function En\(e,t\)\{[\s\S]{0,180}?r=1\+\(n-1\)\*([0-9.]+)[\s\S]{0,260}?taxDiscountPct:Math\.min\(([0-9.]+),Math\.round\(e\.taxDiscountPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\),defenseBonusPct:Math\.round\(e\.defenseBonusPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)/);
  const royalCatalogue = [...sourceText.matchAll(/\{id:`(royal_[^`]+)`[^}]*?clickBoostPct:([0-9.]+),passiveBoostPct:([0-9.]+),taxDiscountPct:([0-9.]+),defenseBonusPct:([0-9.]+)/g)]
    .map(match => ({ id: match[1], clickBoostPct: Number(match[2]), passiveBoostPct: Number(match[3]),
      taxDiscountPct: Number(match[4]), defenseBonusPct: Number(match[5]) }));
  const taxStart = sourceText.indexOf("xt=[{index:");
  const taxEnd = taxStart < 0 ? -1 : sourceText.indexOf("],St=[", taxStart);
  const taxRegion = taxStart < 0 || taxEnd < 0 ? "" : sourceText.slice(taxStart, taxEnd + 1);
  const taxBrackets = [...taxRegion.matchAll(/\{index:(\d+),name:`([^`]+)`,minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+),badge:/g)]
    .map(match => ({ index: Number(match[1]), name: match[2], minNetWorth: Number(match[3]),
      idleCashAllowance: Number(match[4]), idleCashRatePerMin: Number(match[5]),
      operatingOverheadRate: Number(match[6]) }));
  const policyStart = sourceText.indexOf("St=[");
  const policyEnd = policyStart < 0 ? -1 : sourceText.indexOf("];function Ct", policyStart);
  const policyRegion = policyStart < 0 || policyEnd < 0 ? "" : sourceText.slice(policyStart, policyEnd);
  const financialPolicies = [...policyRegion.matchAll(/\{id:`([^`]+)`[^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)]
    .map(match => ({ id: match[1], clickMult: Number(match[2]), passiveMult: Number(match[3]), taxMult: Number(match[4]) }));
  const cashbackStart = sourceText.indexOf("var Mt=[");
  const cashbackEnd = cashbackStart < 0 ? -1 : sourceText.indexOf("];function Nt", cashbackStart);
  const cashbackRegion = cashbackStart < 0 || cashbackEnd < 0 ? "" : sourceText.slice(cashbackStart, cashbackEnd + 1);
  const cashbackTiers = [...cashbackRegion.matchAll(/\{level:(\d+),name:`([^`]+)`,englishLabel:`([^`]+)`,threshold:([^,]+),cashbackRate:([^,]+),requiredGoldGrams:([^,]+)/g)]
    .map(match => ({ level: Number(match[1]), name: match[2], englishLabel: match[3],
      threshold: Number(match[4]), cashbackRate: Number(match[5]), requiredGoldGrams: Number(match[6]) }));
  const projectStart = sourceText.indexOf("var Ft=[");
  const projectEnd = projectStart < 0 ? -1 : sourceText.indexOf("];", projectStart);
  const projectRegion = projectStart < 0 || projectEnd < 0 ? "" : sourceText.slice(projectStart, projectEnd + 1);
  const projectCatalogue = [...projectRegion.matchAll(/\{id:`([^`]+)`,name:`([^`]+)`,subtitle:`([^`]+)`,category:`([^`]+)`,([^}]+)\}/g)]
    .map(match => {
      const body = match[5];
      const property = (key, pattern) => {
        const found = body.match(pattern);
        return found ? found[1] : null;
      };
      const number = value => value === null ? null : Number(value);
      const item = {
        id: match[1], name: match[2], subtitle: match[3], category: match[4],
        baseCost: number(property("baseCost", /baseCost:([^,]+)/)),
        costMultiplier: number(property("costMultiplier", /costMultiplier:([^,]+)/)),
        unlockAtEarned: number(property("unlockAtEarned", /unlockAtEarned:([^,]+)/))
      };
      const clickBonus = property("clickBonus", /clickBonus:([^,]+)/);
      const maxLevel = property("maxLevel", /maxLevel:([^,]+)/);
      const incomePerSec = property("incomePerSec", /incomePerSec:([^,]+)/);
      const effectLabel = property("effectLabel", /effectLabel:`([^`]+)`/);
      if (clickBonus !== null) item.clickBonus = number(clickBonus);
      if (maxLevel !== null) item.maxLevel = number(maxLevel);
      if (incomePerSec !== null) item.incomePerSec = number(incomePerSec);
      if (effectLabel !== null) item.effectLabel = effectLabel;
      return item;
    });
  const taxFunctionStart = sourceText.indexOf("function Ct(e){let{balance:");
  const taxFunctionEnd = taxFunctionStart < 0 ? -1 : sourceText.indexOf("}var wt=", taxFunctionStart);
  const taxFunction = taxFunctionStart < 0 || taxFunctionEnd < 0 ? "" : sourceText.slice(taxFunctionStart, taxFunctionEnd + 1);
  const shieldMatch = taxFunction.match(/h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)&&\(g=(\d+)\)/);
  const investorMatch = taxFunction.match(/h>=(\d+)\?_=([0-9]+):h>=(\d+)\?_=([0-9]+):h>=(\d+)&&\(_=([0-9]+)\)/);
  const values = {
    globalIncome: {
      blackVipBonus: dottedDecimal(capture(globalRegion, /\(Ke\?\.([0-9.]+):0\)/)),
      starterCrownBonus: dottedDecimal(capture(globalRegion, /\(Ge\?\.([0-9.]+):0\)/)),
      whalePassBonus: dottedDecimal(capture(globalRegion, /\(ht\?\.([0-9.]+):0\)/)),
      clanCapPct: decimal(capture(globalRegion, /Math\.min\(([0-9.]+),Math\.max\(0,T\.clanIncomePct\)\)\/100/)),
      quizBoost: decimal(capture(globalRegion, /ut\?([0-9.]+):1/)),
      vipBoost: decimal(capture(globalRegion, /dt\?([0-9.]+):1/)),
      callBoost: decimal(capture(globalRegion, /ft\?([0-9.]+):1/)),
      wheelBoost: decimal(capture(globalRegion, /pt\?([0-9.]+):1/)),
      temporaryBoostCap: decimal(capture(globalRegion, /Math\.min\(([0-9.]+),r\*i\*a\*o\)/)),
      penaltyMultiplier: dottedDecimal(capture(globalRegion, /st\?\.([0-9.]+):1/))
    },
    passive: {
      synergyPerLevel: dottedDecimal(capture(passiveRegion, /special_passive_synergy\?\?0\)\*\.([0-9.]+)/)),
      autoClickerPerLevel: dottedDecimal(capture(autoRegion, /He\*\.([0-9.]+)\*e/))
    },
    luxuryCaps: {
      clickPct: decimal(capture(luxuryRegion, /Math\.min\(([0-9.]+),e\)\/100/)),
      passivePct: decimal(capture(luxuryRegion, /Math\.min\(([0-9.]+),n\)\/100/)),
      defensePct: decimal(capture(luxuryRegion, /Math\.min\(([0-9.]+),r\)/)),
      taxPct: decimal(capture(luxuryRegion, /Math\.min\(([0-9.]+),i\)/)),
      marketFeeFloor: decimal(capture(luxuryRegion, /Math\.max\(([0-9.]+),1-Math\.min\(([0-9.]+),a\)\/100\)/)),
      marketFeeDiscountPct: decimal(capture(luxuryRegion, /Math\.max\([0-9.]+,1-Math\.min\(([0-9.]+),a\)\/100\)/, 1))
    },
    starterBoost: {
      durationMs: starterMatch ? decimal(starterMatch[1]) : null,
      clickMultiplier: starterMatch ? decimal(starterMatch[2]) : null,
      passiveMultiplier: starterMatch ? decimal(starterMatch[3]) : null
    },
    royalLuxuryScaling: {
      levelScalePerLevel: royalScalingMatch ? decimal(royalScalingMatch[1]) : null,
      taxDiscountCap: royalScalingMatch ? decimal(royalScalingMatch[2]) : null,
      taxScalePerLevel: royalScalingMatch ? decimal(royalScalingMatch[3]) : null,
      defenseScalePerLevel: royalScalingMatch ? decimal(royalScalingMatch[4]) : null,
      maxLevel: 5
    },
    taxModel: {
      investmentShieldThresholds: shieldMatch ? [
        { minPct: Number(shieldMatch[1]), discountPct: Number(shieldMatch[2]) },
        { minPct: Number(shieldMatch[3]), discountPct: Number(shieldMatch[4]) },
        { minPct: Number(shieldMatch[5]), discountPct: Number(shieldMatch[6]) },
        { minPct: Number(shieldMatch[7]), discountPct: Number(shieldMatch[8]) }
      ] : null,
      activeInvestorThresholds: investorMatch ? [
        { minPct: Number(investorMatch[1]), bonusPct: Number(investorMatch[2]) },
        { minPct: Number(investorMatch[3]), bonusPct: Number(investorMatch[4]) },
        { minPct: Number(investorMatch[5]), bonusPct: Number(investorMatch[6]) }
      ] : null,
      goldExemptionMultiplier: decimal(capture(taxFunction, /Math\.max\(0,i\)\*([0-9.]+)/)),
      extraTaxDiscountCapPct: decimal(capture(taxFunction, /Math\.min\(([0-9.]+),Math\.max\(0,c\)\)/)),
      minimumTaxMultiplier: decimal(capture(taxFunction, /Math\.max\(([0-9.]+),x\*f\.taxMult\*S\*C\)/)),
      secondsPerMinute: decimal(capture(taxFunction, /E=b\*T\/([0-9.]+)/)),
      operatingOverheadCap: decimal(capture(taxFunction, /Math\.min\(([0-9.]+),u\.operatingOverheadRate\*w\)/))
    }
  };
  const missing = [];
  if (royalCatalogue.length !== 3) missing.push("royalCatalogue");
  if (taxBrackets.length !== 10 || taxBrackets.some(item =>
      ![item.minNetWorth, item.idleCashAllowance, item.idleCashRatePerMin, item.operatingOverheadRate].every(Number.isFinite))) {
    missing.push("taxBrackets");
  }
  if (financialPolicies.length !== 3 || financialPolicies.some(item =>
      ![item.clickMult, item.passiveMult, item.taxMult].every(Number.isFinite))) missing.push("financialPolicies");
  if (cashbackTiers.length !== 10 || cashbackTiers.some(item =>
      ![item.threshold, item.cashbackRate, item.requiredGoldGrams].every(Number.isFinite))) missing.push("cashbackTiers");
  if (projectCatalogue.length !== 25 || projectCatalogue.some(item =>
      !item.id || !item.name || !item.category ||
      ![item.baseCost, item.costMultiplier, item.unlockAtEarned].every(Number.isFinite))) missing.push("projectCatalogue");
  for (const [group, fields] of Object.entries(values)) {
    for (const [key, value] of Object.entries(fields)) {
      if (Array.isArray(value)) {
        if (value.length === 0) missing.push(group + "." + key);
      } else if (!Number.isFinite(value) || value < 0) {
        missing.push(group + "." + key);
      }
    }
  }
  return {
    valid: missing.length === 0,
    sourcePath,
    parserVersion: 1,
    missing,
    parameters: missing.length === 0 ? { ...values, royalCatalogue, taxBrackets, financialPolicies, cashbackTiers, projectCatalogue } : null,
    extractedAtMs: Date.now(),
    note: "Values parsed from the current main bundle. They may be consumed only when the pinned source baseline is verified; a changed bundle remains blocked."
  };
}

/**
 * Extract the company-capacity rule from the current PlayerCompaniesPanel lazy chunk.
 * The rule is tied to the live hasTycoonVip prop; caller must separately verify
 * the exact lazy-resource hash and current VIP entitlement.
 */
export function extractSourceCompanyCapacity(sourceText, sourcePath = null) {
  if (typeof sourceText !== "string" || sourceText.length === 0) {
    return { valid: false, sourcePath, reason: "company_source_unavailable",
      standard: null, tycoonVip: null, parserVersion: 2 };
  }
  // December 7 moved the capacity expression into the main company hook.
  const currentHookStart = sourceText.indexOf("function hv({user:");
  const currentHookRegion = currentHookStart < 0 ? "" :
    sourceText.slice(currentHookStart, currentHookStart + 60_000);
  const currentCapacityMatch = currentHookRegion.match(
    /hasTycoonVip:o[\s\S]{0,12000}?de=o\?(\d+):(\d+)[\s\S]{0,30000}?maxOwnedCompanies:de/
  );
  // Keep the earlier lazy-panel signature for pinned older builds.
  const legacyHookStart = sourceText.indexOf("function lv({user:");
  const legacyHookRegion = legacyHookStart < 0 ? "" :
    sourceText.slice(legacyHookStart, legacyHookStart + 12_000);
  const legacyCapacityMatch = legacyHookRegion.match(
    /hasTycoonVip:o[\s\S]{0,10000}?le=o\?(\d+):(\d+)/
  );
  const match = currentCapacityMatch || legacyCapacityMatch;
  if (!match) return { valid: false, sourcePath,
    reason: "company_capacity_signature_unrecognized",
    standard: null, tycoonVip: null, parserVersion: 2 };
  const tycoonVip = Number(match[1]);
  const standard = Number(match[2]);
  if (!Number.isInteger(standard) || standard < 0 ||
      !Number.isInteger(tycoonVip) || tycoonVip < standard) {
    return { valid: false, sourcePath, reason: "company_capacity_values_invalid",
      standard: null, tycoonVip: null, parserVersion: 2 };
  }
  return {
    valid: true, sourcePath, standard, tycoonVip, parserVersion: 2,
    source: currentCapacityMatch
      ? "main_company_hook.hasTycoonVip_capacity_expression"
      : "legacy_company_panel.hasTycoonVip_capacity_expression"
  };
}

export function extractSourceAuctionCatalogue(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
  if (typeof sourceText !== "string" || sourceText.length === 0) {
    return { valid: false, sourcePath, relics: [], missing: ["auction_source_text"] };
  }
  const relics = [...sourceText.matchAll(/\{relicId:`([^`]+)`,tier:`([^`]+)`,title:`([^`]+)`,emoji:`([^`]+)`,perkSummary:`([^`]+)`,durationDays:([^,]+),minBid:([^,]+),passiveBonusPct:([^,]+),taxDiscountPct:([^,]+),marketFeeDiscountPct:([^}]+)\}/g)]
    .map(match => ({
      relicId: match[1], tier: match[2], title: match[3], emoji: match[4], perkSummary: match[5],
      durationDays: Number(match[6]), minBid: Number(match[7]), passiveBonusPct: Number(match[8]),
      taxDiscountPct: Number(match[9]), marketFeeDiscountPct: Number(match[10])
    }));
  const ids = new Set(relics.map(item => item.relicId));
  const valid = relics.length === 10 && ids.size === relics.length && relics.every(item =>
    ["starter", "middle", "elite"].includes(item.tier) &&
    [item.durationDays, item.minBid, item.passiveBonusPct, item.taxDiscountPct, item.marketFeeDiscountPct]
      .every(value => Number.isFinite(value) && value >= 0));
  return {
    valid, sourcePath, relicCount: relics.length,
    tierCounts: {
      starter: relics.filter(item => item.tier === "starter").length,
      middle: relics.filter(item => item.tier === "middle").length,
      elite: relics.filter(item => item.tier === "elite").length
    },
    relics: valid ? relics : [],
    missing: valid ? [] : ["expected_10_unique_valid_relics"],
    note: "Parsed from the verified auction lazy chunk; never use when the source hash is not verified."
  };
}



/**
 * Verify the current build's React hook slot used for activeFlashEvent.
 * The runtime reader depends on this exact source layout: one useRef followed
 * by eight useState hooks, then activeFlashEvent as hook index 9 (zero-based).
 * This is structural evidence only; it does not prove runtime values or persistence.
 */
export function inspectCurrentBuildHookLayout(sourceText, sourcePath = "/assets/index-inCxKwRe.js") {
  const invalid = reason => ({ valid: false, status: "hook_layout_unverified", sourcePath,
    hookIndex: null, reason, source: "current_build_static_hook_layout" });
  if (typeof sourceText !== "string" || sourceText.length === 0) return invalid("source_unavailable");

  const december8Anchor = "function ms(){let e=(0,G.useRef)(null);";
  if (sourceText.includes(december8Anchor)) {
    const componentStart = sourceText.indexOf(december8Anchor);
    const crisisTarget = sourceText.indexOf("[d,f]=(0,G.useState)(null)", componentStart);
    const flashTarget = sourceText.indexOf("[_,b]=(0,G.useState)(null)", componentStart);
    const crisisExported = sourceText.indexOf("activeCrisis:d", componentStart);
    const flashExported = sourceText.indexOf("activeFlashEvent:_", componentStart);
    if (crisisTarget < componentStart || flashTarget < componentStart ||
        crisisExported < 0 || flashExported < 0 || flashTarget <= crisisTarget) {
      return invalid("december8_active_crisis_or_flash_state_export_missing");
    }
    const beforeCrisis = sourceText.slice(componentStart, crisisTarget);
    const beforeFlash = sourceText.slice(componentStart, flashTarget);
    const crisisStateHooksBefore = (beforeCrisis.match(/\\(0,G\\.useState\\)/g) || []).length;
    const flashStateHooksBefore = (beforeFlash.match(/\\(0,G\\.useState\\)/g) || []).length;
    const crisisRefHooksBefore = (beforeCrisis.match(/\\(0,G\\.useRef\\)/g) || []).length;
    const flashRefHooksBefore = (beforeFlash.match(/\\(0,G\\.useRef\\)/g) || []).length;
    if (crisisStateHooksBefore !== 5 || flashStateHooksBefore !== 8 ||
        crisisRefHooksBefore !== 1 || flashRefHooksBefore !== 1) {
      return { ...invalid("december8_hook_order_changed"), crisisStateHooksBefore,
        flashStateHooksBefore, crisisRefHooksBefore, flashRefHooksBefore, layoutVersion: "december_8" };
    }
    return { valid: true, status: "hook_layout_matches", sourcePath,
      hookIndex: 9, hookIndices: { activeCrisis: 6, activeFlashEvent: 9 },
      crisisStateHooksBefore, flashStateHooksBefore, crisisRefHooksBefore, flashRefHooksBefore,
      crisisExportFound: true, flashExportFound: true, layoutVersion: "december_8",
      source: "current_build_static_hook_layout",
      note: "December 8 App bundle: activeCrisis is hook 6 and activeFlashEvent is hook 9; runtime values still require live capture." };
  }
  const layouts = [
    { anchor: "function Fp(){let e=(0,R.useRef)(null);", namespace: "R", version: "december_7" },
    { anchor: "function jp(){let e=(0,z.useRef)(null);", namespace: "z", version: "legacy_current_build" }
  ];
  const layout = layouts.find(item => sourceText.includes(item.anchor));
  if (!layout) return invalid("game_component_anchor_missing");
  const { namespace, version } = layout;
  const componentStart = sourceText.indexOf(layout.anchor);
  const boundary = sourceText.indexOf("M=(0," + namespace + ".useRef)(t)", componentStart);
  const crisisTarget = sourceText.indexOf("[d,f]=(0," + namespace + ".useState)(null)", componentStart);
  const flashTarget = sourceText.indexOf("[_,v]=(0," + namespace + ".useState)(null)", componentStart);
  const crisisExported = sourceText.indexOf("activeCrisis:d", componentStart);
  const flashExported = sourceText.indexOf("activeFlashEvent:_", componentStart);
  if (boundary < 0 || crisisTarget < componentStart || crisisTarget >= boundary ||
      flashTarget < componentStart || flashTarget >= boundary || crisisExported < 0 || flashExported < 0) {
    return invalid("active_crisis_or_flash_state_export_missing");
  }
  const beforeCrisis = sourceText.slice(componentStart, crisisTarget);
  const beforeFlash = sourceText.slice(componentStart, flashTarget);
  const statePattern = new RegExp("\\(0," + namespace + "\\.useState\\)", "g");
  const refPattern = new RegExp("\\(0," + namespace + "\\.useRef\\)", "g");
  const crisisStateHooksBefore = (beforeCrisis.match(statePattern) || []).length;
  const flashStateHooksBefore = (beforeFlash.match(statePattern) || []).length;
  const crisisRefHooksBefore = (beforeCrisis.match(refPattern) || []).length;
  const flashRefHooksBefore = (beforeFlash.match(refPattern) || []).length;
  if (crisisStateHooksBefore !== 5 || flashStateHooksBefore !== 8 ||
      crisisRefHooksBefore !== 1 || flashRefHooksBefore !== 1) {
    return { ...invalid("hook_order_changed"), crisisStateHooksBefore, flashStateHooksBefore,
      crisisRefHooksBefore, flashRefHooksBefore, layoutVersion: version };
  }
  return {
    valid: true, status: "hook_layout_matches", sourcePath,
    hookIndex: 9, hookIndices: { activeCrisis: 6, activeFlashEvent: 9 },
    crisisStateHooksBefore, flashStateHooksBefore,
    crisisRefHooksBefore, flashRefHooksBefore,
    crisisExportFound: true, flashExportFound: true, layoutVersion: version,
    source: "current_build_static_hook_layout",
    note: "The current game component places activeCrisis at hook index 6 and activeFlashEvent at hook index 9; runtime values still require a live capture."
  };
}

function normalizeSourceNumbers(value) {
  return value.replace(/(?<![A-Za-z_$])(?:0x[0-9a-f]+|(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:e[+-]?[0-9]+)?)(?![A-Za-z_$])/gi, "#");
}

export function inspectKnownSourceStructure(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
  if (typeof sourceText !== "string" || sourceText.length === 0) {
    return { valid: false, status: "source_unavailable", sourcePath, probes: [], failedProbeIds: [] };
  }
  const probes = PROBES.map(probe => {
    const start = sourceText.indexOf(probe.anchor);
    if (start < 0) return { id: probe.id, status: "anchor_missing", missingPatternCount: probe.required.length };
    const region = normalizeSourceNumbers(sourceText.slice(start, start + probe.windowChars));
    const missingPatternCount = probe.required.filter(pattern =>
      !region.includes(normalizeSourceNumbers(pattern))).length;
    return { id: probe.id, status: missingPatternCount === 0 ? "structure_matches" : "structure_changed",
      missingPatternCount };
  });
  const failedProbeIds = probes.filter(item => item.status !== "structure_matches").map(item => item.id);
  return {
    valid: failedProbeIds.length === 0,
    status: failedProbeIds.length === 0 ? "structure_matches" : "structure_changed",
    sourcePath, probes, failedProbeIds,
    note: "Numeric literals may differ; known formula/state anchors and required identifiers must remain recognizable. This does not approve changes to unprobed logic."
  };
}
