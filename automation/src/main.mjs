import { installObserver } from "./observer.mjs";
import { installCrisisAdapter } from "../crisis-adapter.mjs";
import { selectNextAction } from "../decision-core.mjs";
import * as economy from "../economy-core.mjs";
import * as company from "../company-core.mjs";
import * as social from "../social-core.mjs";
import * as growthRanking from "../growth-ranking-core.mjs";
import * as companyAcquisition from "../company-acquisition-core.mjs";
import * as execution from "../execution-core.mjs";
import { buildCompanyFoundingPlanFromSnapshot, buildOwnedCompanyUpgradePlanFromSnapshot, buildOwnedCompanyReplacementPlanFromSnapshot } from "../observer-planning.mjs";

const KEY = "__EGP_AUTOMATION_V1__";
const observer = installObserver();
const crisis = installCrisisAdapter({
  documentRef: document,
  onResult: result => console.info("[EGP Automation] Crisis result:", result)
});

const api = {
  ...observer,
  crisis,
  economy,
  company,
  social,
  growthRanking,
  companyAcquisition,
  execution,
  planOwnedCompanyUpgrades(options = {}) {
    const snapshot = observer.collect();
    return buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, options);
  },
  planFounding(options = {}) {
    const snapshot = observer.collect();
    return buildCompanyFoundingPlanFromSnapshot(snapshot, options);
  },
  planCompanyReplacements(options = {}) {
    const snapshot = observer.collect();
    return buildOwnedCompanyReplacementPlanFromSnapshot(snapshot, options);
  },
  enableCrisisSolver() {
    crisis.start();
    return crisis.status();
  },
  disableCrisisSolver() {
    crisis.stop();
    return crisis.status();
  },
  plan(candidates, context) {
    return selectNextAction(candidates, context);
  },
  help() {
    return {
      monitor: "start() / stop() / collect()",
      crisis: "enableCrisisSolver() / disableCrisisSolver()",
      planning: "plan(candidates, context) returns a candidate only; it never executes actions",
      social: "social.estimateStealOutcome(), social.evaluateCashGift(), social.summarizeIncomingSocialCash() and collect().incomingSocialCashPreview are read-only; inbox preview is pending reconciliation, never realized income or a growth candidate",
      ranking: "growthRanking.rankGrowthCandidates(candidates, context) requires one shared metric basis, source timestamp and valuation horizon; mixed bases are rejected; never executes actions",
      passiveProjects: "collect().passiveProjectCandidateAssembly returns same-snapshot, after-tax recurring project candidates; advisory only, no reserve inference or purchases",
      founding: "planFounding({ reserve, plannedCompanyCount? }) starts a fresh account with one affordable cheapest-sector company, then ranks higher-yield sectors for remaining open slots; derives Tycoon VIP and dynamic capacity from verified runtime; never creates companies",
      ownedCompanies: "planOwnedCompanyUpgrades({ reserve, hiringBatchSize? }) derives Tycoon VIP from live runtime and ranks only fresh owned-company cache rows intersected with local enhancement IDs; empty new accounts return zero candidates; advisory only, never executes actions",
      companyReplacement: "planCompanyReplacements({ reserve }) waits until all company slots are occupied, then ranks sale-and-replacement options using fresh owner-matched rows, local holdings, dividend policy and hostile-control state; sale values remain client previews; never executes sales or founding",
      acquisition: "companyAcquisition.rankCompanyAcquisitions(candidates, context) ranks the visible 45-row market sample by verified absolute founder cashflow/hour; never executes acquisitions",
      execution: "execution.createExecutionController() provides a serialized, fail-closed lifecycle for separately verified adapters; no game-specific adapter is installed or enabled",
      safety: "No game action adapter or live action execution is enabled in this build."
    };
  },
  status() {
    return {
      ...observer.status(),
      crisis: crisis.status(),
      actionExecutionEnabled: false,
      executionFrameworkAvailable: true,
      gameActionAdaptersInstalled: false
    };
  }
};

window[KEY] = api;
console.info("[EGP Automation] Modular build loaded. Observer is read-only; no game action adapter is installed.", api);
