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
  }
]);

export function inspectKnownSourceDrift(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
  if (typeof sourceText !== "string" || sourceText.length === 0) {
    return {
      sourcePath, status: "source_unavailable", compatibility: "needs_revalidation",
      probes: [], changedRegions: [], note: "A source hash mismatch cannot be semantically checked without readable source text."
    };
  }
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
