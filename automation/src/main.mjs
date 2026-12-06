import { installObserver } from "./observer.mjs";
import { installCrisisAdapter } from "../crisis-adapter.mjs";
import { selectNextAction } from "../decision-core.mjs";
import * as economy from "../economy-core.mjs";
import * as company from "../company-core.mjs";
import * as social from "../social-core.mjs";
import * as growthRanking from "../growth-ranking-core.mjs";
import * as companyAcquisition from "../company-acquisition-core.mjs";
import * as execution from "../execution-core.mjs";
import { buildCompanyFoundingPlanFromSnapshot, buildOwnedCompanyUpgradePlanFromSnapshot } from "../observer-planning.mjs";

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
  planOwnedCompanyUpgrades(options = {}) {\n    const snapshot = observer.collect();\n    return buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, options);\n  },\n  planFounding(options = {}) {
    const snapshot = observer.collect();
    return buildCompanyFoundingPlanFromSnapshot(snapshot, options);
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
      social: "social.estimateStealOutcome(), social.evaluateCashGift(), social.summarizeIncomingSocialCash() are advisory calculators only",
      ranking: "growthRanking.rankGrowthCandidates(candidates, context) ranks verified, normalized expected net EGP/hour; never executes actions",
      passiveProjects: "collect().passiveProjectCandidateAssembly returns same-snapshot, after-tax recurring project candidates; advisory only, no reserve inference or purchases",
      founding: "planFounding({ hasTycoonVip, reserve, plannedCompanyCount? }) builds a reserve-safe repeat-sector plan from a fresh verified observer snapshot; never creates companies",\n      ownedCompanies: "planOwnedCompanyUpgrades({ hasTycoonVip, reserve, hiringBatchSize? }) ranks recurring operating-profit upgrades for companies matched from the local company cache and enhancement IDs; advisory only, macro-phase-sensitive, never executes actions",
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
