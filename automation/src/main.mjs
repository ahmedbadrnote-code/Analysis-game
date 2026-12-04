import { installObserver } from "./observer.mjs";
import { installCrisisAdapter } from "../crisis-adapter.mjs";
import { selectNextAction } from "../decision-core.mjs";

const KEY = "__EGP_AUTOMATION_V1__";
const observer = installObserver();
const crisis = installCrisisAdapter({
  documentRef: document,
  onResult: result => console.info("[EGP Automation] Crisis result:", result)
});

const api = {
  ...observer,
  crisis,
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
