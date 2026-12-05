/**
 * Build a read-only resource-drift report and map observed changes to known adapters.
 * A lazy resource not loaded in the current page session is "not_observed", not missing or changed.
 */
export function buildSourceRevalidationReport({
  baselineResources,
  observedResources,
  adapters
} = {}) {
  const baseline = baselineResources && typeof baselineResources === "object" ? baselineResources : {};
  const observed = Array.isArray(observedResources) ? observedResources : [];
  const adapterList = Array.isArray(adapters) ? adapters : [];
  const observedByPath = new Map();
  for (const item of observed) {
    if (item?.kind !== "script" || typeof item.key !== "string") continue;
    observedByPath.set(item.key, item);
  }

  const baselinePaths = Object.keys(baseline);
  const resources = baselinePaths.map(path => {
    const item = observedByPath.get(path);
    if (!item) return { path, status: "not_observed", expectedSha256: baseline[path], observedSha256: null };
    if (item.status !== "included" || typeof item.sha256 !== "string") {
      return { path, status: "unavailable", expectedSha256: baseline[path], observedSha256: null };
    }
    return {
      path,
      status: item.sha256 === baseline[path] ? "matched" : "changed",
      expectedSha256: baseline[path],
      observedSha256: item.sha256
    };
  });
  const baselineSet = new Set(baselinePaths);
  const added = [...observedByPath.entries()]
    .filter(([path]) => !baselineSet.has(path))
    .map(([path, item]) => ({ path, status: item.status === "included" ? "added_unknown" : "added_unknown_unavailable" }));

  const changedPaths = new Set(resources.filter(item => item.status === "changed").map(item => item.path));
  const unavailablePaths = new Set(resources.filter(item => item.status === "unavailable").map(item => item.path));
  const addedPaths = new Set(added.map(item => item.path));
  const requiredPaths = new Set(adapterList.flatMap(adapter =>
    Array.isArray(adapter?.requiredResources) ? adapter.requiredResources : []
  ));
  const requiredNotObserved = [...requiredPaths].filter(path => !observedByPath.has(path));
  const globalReviewRequired = changedPaths.size > 0 || unavailablePaths.size > 0 ||
    addedPaths.size > 0 || requiredNotObserved.length > 0;

  const adapterImpacts = adapterList.map(adapter => {
    const required = Array.isArray(adapter?.requiredResources) ? adapter.requiredResources : [];
    const related = Array.isArray(adapter?.relatedUiResources) ? adapter.relatedUiResources : [];
    const changedRequired = required.filter(path => changedPaths.has(path));
    const unavailableRequired = required.filter(path => unavailablePaths.has(path));
    const unobservedRequired = required.filter(path => !observedByPath.has(path));
    const changedRelated = related.filter(path => changedPaths.has(path) || unavailablePaths.has(path));
    const addedUnknown = added.length > 0;
    let status = "no_observed_required_resource_change";
    if (changedRequired.length || unavailableRequired.length || unobservedRequired.length) {
      status = "required_resource_needs_revalidation";
    } else if (changedRelated.length) {
      status = "related_ui_evidence_changed";
    } else if (addedUnknown) {
      status = "global_unknown_resource_review";
    }
    return {
      id: adapter.id,
      label: adapter.label,
      status,
      changedRequiredResources: changedRequired,
      unavailableRequiredResources: unavailableRequired,
      unobservedRequiredResources: unobservedRequired,
      changedRelatedUiResources: changedRelated
    };
  });

  const count = status => resources.filter(item => item.status === status).length;
  return {
    status: globalReviewRequired ? "review_required" : "no_observed_drift",
    globalReviewRequired,
    counts: {
      matched: count("matched"),
      changed: count("changed"),
      unavailable: count("unavailable"),
      notObserved: count("not_observed"),
      addedUnknown: added.length,
      requiredNotObserved: requiredNotObserved.length
    },
    resources,
    addedUnknownResources: added,
    adapterImpacts,
    note: "Not-observed lazy chunks are not treated as missing. This report classifies evidence only; it does not approve changed source or enable any adapter."
  };
}
