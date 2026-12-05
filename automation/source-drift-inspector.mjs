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
  const passiveRegion = sourceText.slice(passiveStart, passiveStart + 2400);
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
