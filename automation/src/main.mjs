import { installObserver } from "./observer.mjs";
import { installCrisisAdapter } from "../crisis-adapter.mjs";
import { selectNextAction } from "../decision-core.mjs";
import * as economy from "../economy-core.mjs";
import * as company from "../company-core.mjs";
import * as social from "../social-core.mjs";
import * as growthRanking from "../growth-ranking-core.mjs";
import * as companyAcquisition from "../company-acquisition-core.mjs";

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
      founding: "company.rankCompanyFoundingSectors(context) ranks the five founding sectors by initial founder cashflow and returns a reserve-safe repeat-sector plan for up to three remaining slots; never creates companies",
      acquisition: "companyAcquisition.rankCompanyAcquisitions(candidates, context) ranks the visible 45-row market sample by verified absolute founder cashflow/hour; never executes acquisitions",
      safety: "No general action executor is enabled in this build."
    };
  },
  status() {
    return {
      ...observer.status(),
      crisis: crisis.status(),
      actionExecutionEnabled: false
    };
  }
};

window[KEY] = api;
console.info("[EGP Automation] Modular build loaded. Observer is read-only; crisis solver is disabled until explicitly enabled.", api);
