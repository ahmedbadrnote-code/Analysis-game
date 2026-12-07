/* EGP Empire automation — observer-first bootstrap
 * Build: 0.1.0-dev
 * This first runtime milestone is deliberately READ-ONLY.
 * It does not click, mutate game state, call RPCs, or spend currency.
 * Paste into the game's browser console / Eruda after the game loads.
 */
import { PROJECT_CATALOGUE, PROJECT_CATALOGUE_SOURCE } from "../project-catalogue.mjs";
import { assemblePassiveProjectCandidates } from "../candidate-assembly-core.mjs";
import { buildIncomingSocialCashPreview } from "../social-core.mjs";
import { createDiagnostics } from "../diagnostics.mjs";
import { buildSourceAdapterCompatibility } from "../source-adapter-map.mjs";
import { isMissionStateForDay, isCompanyCacheFresh, toFiniteNumber, isLocalSaveStructurallyValid, readRecordCollection, buildProjectPurchasePreview, buildStarterBoostSnapshot, buildTimedGameEffects, buildCardCashbackSnapshot, buildFinancialPolicySnapshot, buildGlobalIncomeFactorPreview, buildBasePassiveIncomeSnapshot, buildEffectivePassiveIncomeSnapshot, readReactExternalIncomeState, readReactFinancialHeaderRuntime, buildCrisisSolutionPlan, inspectCrisisUiTargets, sumOwnedMarketValue, sumCompanyHoldingValue, getDailyRewardAvailability, collectBrowserRuntimeSignals, splitCompanyMarketCache, normalizeCompanyRecord, buildCompanyCapacitySnapshot, resolveAccountScopedSave } from "../observer-core.mjs";

export function installObserver() {
  "use strict";
  const KEY = "__EGP_AUTOMATION_V1__";
  const COMPANY_CACHE_KEY = "egp_empire_player_companies_v3";
  const VERSION = "0.1.0-dev";
  const existing = window[KEY];
  if (existing && typeof existing.stop === "function") existing.stop();

  const state = {
    running: false,
    timer: null,
    panel: null,
    lastSnapshot: null,
    lastError: null,
    startedAt: 0,
    intervalMs: 2000,
    sourceGuardSnapshot: null,
    sourceGuardTimer: null,
    sourceScanInFlight: false
  };

  const diagnostics = createDiagnostics(window, document);
  diagnostics.record("observer.installed", { version: VERSION, mode: "read-only" });
  const safeNumber = toFiniteNumber;

  function decodeSave(raw) {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.p) {
        const decoded = atob(parsed.p);
        const text = decodeURIComponent(Array.from(decoded, ch =>
          "%" + ch.charCodeAt(0).toString(16).padStart(2, "0")
        ).join(""));
        return JSON.parse(text);
      }
      return parsed;
    } catch (error) {
      state.lastError = "Save decode failed: " + String(error?.message || error);
      diagnostics.record("save.decode_failed", { message: state.lastError }, "error");
      return null;
    }
  }

  function readLocalOwnerUid() {
    try {
      const value = localStorage.getItem("egp_empire_save_owner_uid_v1");
      return typeof value === "string" && value.trim().length > 0 ? value.trim() : "";
    } catch {
      return "";
    }
  }

  function readSave() {
    try {
      const ownerUid = readLocalOwnerUid();
      if (!ownerUid) {
        const selection = resolveAccountScopedSave("", null);
        state.accountSaveScope = { valid: false, reason: selection.reason, source: selection.source };
        state.lastError = "Account-scoped save unavailable: " + selection.reason;
        return { ...selection, ownerUid: "" };
      }
      const scopedKey = "egp_empire_save_uid_" + ownerUid;
      const scopedSave = decodeSave(localStorage.getItem(scopedKey));
      const selection = resolveAccountScopedSave(ownerUid, scopedSave);
      state.accountSaveScope = { valid: selection.valid, reason: selection.reason, source: selection.source };
      if (!selection.valid) state.lastError = "Account-scoped save unavailable: " + selection.reason;
      return { ...selection, ownerUid };
    } catch (error) {
      state.lastError = "Account-scoped save read failed: " + String(error?.message || error);
      diagnostics.record("save.read_failed", { message: state.lastError }, "error");
      state.accountSaveScope = { valid: false, reason: "account_scoped_save_read_failed",
        source: "uid_scoped_local_save_only" };
      return { valid: false, save: null, ownerUid: "", reason: "account_scoped_save_read_failed" };
    }
  }

  function readCompanyCache() {
    try {
      const raw = localStorage.getItem(COMPANY_CACHE_KEY);
      if (!raw) return { fetchedAt: 0, ownerUid: "", list: [] };
      const value = JSON.parse(raw);
      return {
        fetchedAt: safeNumber(value?.fetchedAt) || 0,
        ownerUid: typeof value?.ownerUid === "string" ? value.ownerUid : "",
        list: Array.isArray(value?.list) ? value.list : []
      };
    } catch {
      return { fetchedAt: 0, ownerUid: "", list: [] };
    }
  }

  function localDayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function readSocialInboxCache(ownerUid) {
    if (typeof ownerUid !== "string" || ownerUid.trim().length === 0) {
      return { valid: false, reason: "account_owner_marker_missing", events: [], fetchedAt: null };
    }
    try {
      const raw = localStorage.getItem("egp_empire_inbox_cache_v2_" + ownerUid);
      if (!raw) return { valid: false, reason: "social_inbox_cache_missing", events: [], fetchedAt: null };
      const value = JSON.parse(raw);
      if (!value || typeof value !== "object" || !Array.isArray(value.events) ||
          !Number.isFinite(Number(value.fetchedAt)) || Number(value.fetchedAt) <= 0) {
        return { valid: false, reason: "social_inbox_cache_malformed", events: [], fetchedAt: null };
      }
      return {
        valid: true,
        events: value.events,
        lastCheckMs: Number.isFinite(Number(value.lastCheckMs)) ? Number(value.lastCheckMs) : null,
        fetchedAt: Number(value.fetchedAt)
      };
    } catch {
      return { valid: false, reason: "social_inbox_cache_read_failed", events: [], fetchedAt: null };
    }
  }

  function readDailyMissions() {
    try {
      const raw = localStorage.getItem("egp_empire_daily_missions_v2");
      const value = raw ? JSON.parse(raw) : null;
      if (!isMissionStateForDay(value, localDayKey())) return null;
      return value;
    } catch {
      return null;
    }
  }

  function normalizeSnapshot(save, companyCache, runtimeSignals, accountScope) {
    if (!save) return null;
    const capturedAtMs = Date.now();
    const sourceParametersTrusted = state.sourceGuardSnapshot?.compatibility === "verified" ||
      (state.sourceGuardSnapshot?.compatibility === "verified_dynamic" &&
       state.sourceGuardSnapshot?.semanticRevalidation?.valid === true);
    const runtimeSourceParameters = sourceParametersTrusted &&
      state.sourceGuardSnapshot?.economicParameters?.valid === true
      ? state.sourceGuardSnapshot.economicParameters : { valid: false };
    const assets = save.assets && typeof save.assets === "object" && !Array.isArray(save.assets)
      ? save.assets
      : null;
    const gold = assets?.GOLD24 || {};
    const companyRows = companyCache.list || [];
    const companyMarketCache = splitCompanyMarketCache(companyCache, Date.now());
    const holdings = save.playerCompanyHoldings;
    const companies = companyRows.map(normalizeCompanyRecord).filter(Boolean);
    const assetValuation = sumOwnedMarketValue(assets);
    const stockCollection = save.companyStocks && typeof save.companyStocks === "object" && !Array.isArray(save.companyStocks)
      ? Object.fromEntries(Object.entries(save.companyStocks).map(([key, item]) => [key, {
          owned: item?.ownedShares,
          price: item?.price
        }]))
      : null;
    const stockValuation = sumOwnedMarketValue(stockCollection);
    const luxuryValuation = sumOwnedMarketValue(save.luxuryAssets);
    const companyHoldingValuation = sumCompanyHoldingValue(holdings, companyRows);
    const assetValue = assetValuation.value;
    const globalStockValue = stockValuation.value;
    const luxuryValue = luxuryValuation.value;
    const playerCompanyValue = companyHoldingValuation.value;
    const valuationCompleteness = {
      assets: assetValuation.complete,
      globalStocks: stockValuation.complete,
      luxuryAssets: luxuryValuation.complete,
      playerCompanyHoldings: companyHoldingValuation.complete
    };
    const missingValuationComponents = Object.entries(valuationCompleteness)
      .filter(([, complete]) => !complete)
      .map(([name]) => name);
    const balance = safeNumber(save.balance);
    const missionState = readDailyMissions();
    const behavior = save.behaviorState || {};
    const projectsOwnedState = readRecordCollection(save.projectsOwned);
    const projectPurchasePreview = buildProjectPurchasePreview(save, PROJECT_CATALOGUE, capturedAtMs, runtimeSourceParameters);
    const starterBoost = buildStarterBoostSnapshot(save, capturedAtMs, runtimeSourceParameters);
    const timedGameEffects = buildTimedGameEffects(save, capturedAtMs);
    const cardCashback = buildCardCashbackSnapshot(save, capturedAtMs, runtimeSourceParameters);
    const financialPolicySnapshot = buildFinancialPolicySnapshot(save, capturedAtMs, runtimeSourceParameters);
    const externalIncomeRuntime = readReactExternalIncomeState(document.getElementById("root"), capturedAtMs, state.sourceGuardSnapshot);
    const financialHeaderRuntime = readReactFinancialHeaderRuntime(document.getElementById("root"), capturedAtMs);
    const socialInboxCache = readSocialInboxCache(accountScope?.ownerUid);
    const incomingSocialCashPreview = buildIncomingSocialCashPreview({
      inboxCache: socialInboxCache.valid ? socialInboxCache : null,
      socialState: save.socialState,
      currentBalance: balance,
      hasRoyalVault: externalIncomeRuntime.valid === true &&
        Array.isArray(externalIncomeRuntime.vipItems)
        ? externalIncomeRuntime.vipItems.includes("vip_royal_vault") : null,
      nowMs: capturedAtMs
    });
    const crisisSolutionPreview = buildCrisisSolutionPlan(externalIncomeRuntime.activeCrisis);
    const crisisUiDryRun = inspectCrisisUiTargets(document, crisisSolutionPreview);
    const globalIncomeFactorPreview = buildGlobalIncomeFactorPreview(save, cardCashback, timedGameEffects, capturedAtMs, externalIncomeRuntime, runtimeSourceParameters);
    const basePassiveIncomeSnapshot = buildBasePassiveIncomeSnapshot(save, externalIncomeRuntime, PROJECT_CATALOGUE, runtimeSourceParameters);
    const effectivePassiveIncomeSnapshot = buildEffectivePassiveIncomeSnapshot({
      save, basePassive: basePassiveIncomeSnapshot, globalIncome: globalIncomeFactorPreview,
      timedEffects: timedGameEffects, starterBoost, financialPolicy: financialPolicySnapshot,
      externalRuntime: externalIncomeRuntime, catalogue: PROJECT_CATALOGUE,
      sourceParameters: runtimeSourceParameters, capturedAtMs
    });
    const passiveProjectCandidateAssembly = assemblePassiveProjectCandidates({
      capturedAt: capturedAtMs,
      localSaveVerified: isLocalSaveStructurallyValid(save),
      balance,
      goldGrams: safeNumber(gold.owned),
      goldPrice: safeNumber(gold.price),
      sourceGuard: state.sourceGuardSnapshot,
      projectPurchasePreview: { ...projectPurchasePreview, catalogueSource: PROJECT_CATALOGUE_SOURCE },
      basePassiveIncomeSnapshot,
      effectivePassiveIncomeSnapshot,
      externalIncomeRuntime,
      financialPolicySnapshot,
      timedGameEffects,
      projectsOwned: projectsOwnedState.value
    }, PROJECT_CATALOGUE, { nowMs: capturedAtMs });
    const companiesOwnedState = readRecordCollection(save.companiesOwned);
    const companyEnhancementsState = readRecordCollection(save.companyEnhancements);
    const companyCapacityState = buildCompanyCapacitySnapshot(
      state.sourceGuardSnapshot?.companyCapacity,
      externalIncomeRuntime,
      capturedAtMs
    );
    const pendingVaults = Array.isArray(behavior.pendingVaults) ? behavior.pendingVaults : null;
    const vaultSlots = Array.isArray(behavior.vaultSlots) ? behavior.vaultSlots : null;
    const today = localDayKey();
    const dailyReward = save.dailyReward;
    const dailyRewardAvailability = getDailyRewardAvailability(dailyReward, today);
    return {
      capturedAt: Date.now(),
      runtimeSignals,
      localSavePresent: true,
      localSaveVerified: isLocalSaveStructurallyValid(save) && accountScope?.valid === true,
      localOwnerMarkerPresent: accountScope?.ownerMarkerPresent === true,
      accountSaveScope: {
        valid: accountScope?.valid === true,
        source: accountScope?.source || "uid_scoped_local_save_only",
        reason: accountScope?.reason || null,
        globalAndBackupSavesIgnored: true
      },
      authenticatedIdentityVerified: null,
      cloudPersistenceVerified: null,
      persistenceEvidence: "local_only_unverified",
      balance: safeNumber(save.balance),
      totalEarned: safeNumber(save.totalEarned),
      dailyEarned: safeNumber(save.dailyEarned),
      passivePerSec: safeNumber(save.passivePerSec),
      totalClicks: safeNumber(save.stats?.totalClicks),
      prestigeCount: safeNumber(save.prestigeCount),
      gems: safeNumber(save.gems),
      goldGrams: safeNumber(gold.owned),
      goldPrice: safeNumber(gold.price),
      financialPolicy: String(save.financialPolicy || "unknown"),
      projectsOwned: projectsOwnedState.value,
      projectsOwnedState: { valid: projectsOwnedState.valid, count: projectsOwnedState.count },
      projectPurchasePreview: { ...projectPurchasePreview, catalogueSource: PROJECT_CATALOGUE_SOURCE },
      starterBoost,
      timedGameEffects,
      cardCashback,
      financialPolicySnapshot,
      globalIncomeFactorPreview,
      basePassiveIncomeSnapshot,
      effectivePassiveIncomeSnapshot,
      passiveProjectCandidateAssembly,
      externalIncomeRuntime,
      financialHeaderRuntime,
      socialInboxCacheState: {
        valid: socialInboxCache.valid === true,
        reason: socialInboxCache.reason || null,
        fetchedAt: socialInboxCache.fetchedAt ?? null
      },
      incomingSocialCashPreview,
      crisisSolutionPreview,
      crisisUiDryRun,
      sourceGuard: state.sourceGuardSnapshot,
      sourceAdapterCompatibility: buildSourceAdapterCompatibility(state.sourceGuardSnapshot),
      companiesOwned: companiesOwnedState.value,
      companiesOwnedState: { valid: companiesOwnedState.valid, count: companiesOwnedState.count },
      companyCapacityState,
      companyEnhancements: companyEnhancementsState.value,
      companyEnhancementsState: { valid: companyEnhancementsState.valid, count: companyEnhancementsState.count },
      assetValue,
      globalStockValue,
      luxuryValue,
      playerCompanyValue,
      estimatedNetWorth: balance === null ? null : Math.max(0, balance) + assetValue + globalStockValue + luxuryValue + playerCompanyValue,
      valuationCompleteness,
      missingValuationComponents,
      netWorthIsLowerBound: true,
      dailyMissionProgress: missionState ? {
        dayKey: missionState.dayKey,
        completedCount: Object.values(missionState.completed || {}).filter(Boolean).length,
        claimedCount: Object.values(missionState.claimed || {}).filter(Boolean).length,
        grandChestClaimed: Boolean(missionState.grandChestClaimed),
        counts: missionState.counts || {}
      } : null,
      dailyRewardStateValid: dailyRewardAvailability.valid,
      dailyClaimAvailable: dailyRewardAvailability.dailyClaimAvailable,
      wheelAvailable: dailyRewardAvailability.wheelAvailable,
      streakDay: safeNumber(dailyReward?.streakDay),
      pendingVaultCount: pendingVaults === null ? null : pendingVaults.length,
      vaultSlotCount: vaultSlots === null ? null : vaultSlots.length,
      readyVaultSlotCount: vaultSlots === null ? null : vaultSlots.filter(slot => slot && slot.unlockAtMs > 0 && Date.now() >= slot.unlockAtMs).length,
      whalePassActive: save.whalePassExpiresAtMs == null ? null : Number(save.whalePassExpiresAtMs) > Date.now(),
      whalePassExpiresAtMs: safeNumber(save.whalePassExpiresAtMs),
      unlockedAchievementCount: Array.isArray(save.unlockedAchievements) ? save.unlockedAchievements.length : 0,
      claimedAchievementCount: Array.isArray(save.claimedAchievements) ? save.claimedAchievements.length : 0,
      companyCacheFetchedAt: companyCache.fetchedAt,
      companyCacheAgeMs: companyCache.fetchedAt ? Date.now() - companyCache.fetchedAt : null,
      companyCacheOwnerPresent: Boolean(companyCache.ownerUid),
      companyCacheFresh: isCompanyCacheFresh(companyCache.fetchedAt),
      companyAcquisitionLocalInputs: {
        source: "local_save",
        capturedAtMs: Date.now(),
        playerCompanyHoldings: holdings && typeof holdings === "object" && !Array.isArray(holdings) ? holdings : null,
        companyEnhancements: save.companyEnhancements && typeof save.companyEnhancements === "object" && !Array.isArray(save.companyEnhancements) ? save.companyEnhancements : null
      },
      companyMarketCache: {
        source: companyMarketCache.source,
        coverage: companyMarketCache.coverage,
        ownerUidPresent: companyMarketCache.ownerUidPresent,
        ownerUidMatchesAccount: Boolean(accountScope?.ownerUid && companyCache.ownerUid === accountScope.ownerUid),
        ownedCount: companyMarketCache.ownedCompanies.length,
        marketCandidateCount: companyMarketCache.marketCandidates.length,
        fetchedAt: companyMarketCache.fetchedAt,
        ageMs: companyMarketCache.ageMs,
        fresh: companyMarketCache.fresh,
        candidates: companyMarketCache.marketCandidates
      },
      // Explicit owned-only rows, split by the game's cache ownerUid convention.
      // The planner additionally intersects these IDs with local-save enhancement IDs.
      ownedCompanies: companyMarketCache.ownedCompanies.map(normalizeCompanyRecord).filter(Boolean),
      netWorthCompleteness: "partial",
      companies
    };
  }

  function money(value) {
    if (value === null || !Number.isFinite(value)) return "غير متاح";
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]);
  }

  function render(snapshot) {
    if (!state.panel) return;
    const el = state.panel;
    if (!snapshot) {
      el.querySelector("[data-status]").textContent = "لم أتمكن من قراءة الحفظ المحلي";
      el.querySelector("[data-metrics]").textContent = state.lastError || "افتح اللعبة وتأكد من تحميل بيانات الحفظ.";
      return;
    }
    const age = snapshot.companyCacheAgeMs === null ? "غير متاح" : Math.round(snapshot.companyCacheAgeMs / 1000) + "ث";
    const missions = snapshot.dailyMissionProgress
      ? snapshot.dailyMissionProgress.claimedCount + "/5 مطالبات، " + snapshot.dailyMissionProgress.completedCount + "/5 مكتملة"
      : "غير متاح";
    el.querySelector("[data-status]").textContent = state.running ? "المراقبة تعمل — قراءة فقط" : "متوقف";
    el.querySelector("[data-metrics]").innerHTML =
      "<div>حالة المتصفح: <b>" + (snapshot.runtimeSignals.pageVisible === null ? "الظهور غير معروف" : snapshot.runtimeSignals.pageVisible ? "ظاهر" : "في الخلفية") + "</b> — الشبكة: <b>" + (snapshot.runtimeSignals.online === null ? "غير معروفة" : snapshot.runtimeSignals.online ? "متصل حسب المتصفح" : "غير متصل") + "</b> — تحميل الصفحة: <b>" + (snapshot.runtimeSignals.documentReady === null ? "غير معروف" : snapshot.runtimeSignals.documentReady ? "جاهز" : "جارٍ التحميل") + "</b></div>" +
      "<div>الهوية/الحفظ السحابي/حداثة حالة اللعبة/النوافذ المنبثقة/الانشغال: <b>غير متحقق منها</b></div>" +
      "<div>سلامة بنية الحفظ المحلي: <b>" + (snapshot.localSaveVerified ? "صالحة مبدئياً" : "غير مؤكدة") + "</b> — هذا لا يثبت مزامنة السحابة أو هوية الحساب</div>" +
      "<div>الحفظ المحلي: <b>موجود</b> — هوية الحساب/المزامنة السحابية: <b>غير متحقق منهما</b></div>" +
      "<div>علامة مالك محلية: <b>" + (snapshot.localOwnerMarkerPresent === null ? "غير قابلة للقراءة" : snapshot.localOwnerMarkerPresent ? "موجودة (ليست إثبات هوية)" : "غير موجودة") + "</b></div>" +
      "<div>الرصيد: <b>" + money(snapshot.balance) + " ج.م</b></div>" +
      "<div>الحد الأدنى للثروة المرصودة (تقديري): <b>" + money(snapshot.estimatedNetWorth) + " ج.م</b></div>" +
      "<div>اكتمال تقييم الأصول: <b>" + (snapshot.missingValuationComponents.length ? "ناقص: " + snapshot.missingValuationComponents.join("، ") : "كل الفئات المرصودة مكتملة") + "</b></div>" +
      "<div>إجمالي المكتسب: <b>" + money(snapshot.totalEarned) + " ج.م</b></div>" +
      "<div>الدخل السلبي المسجل/ث: <b>" + money(snapshot.passivePerSec) + "</b></div>" +
      "<div>قاعدة الدخل السلبي قبل المضاعفات/ث: <b>" + (snapshot.basePassiveIncomeSnapshot.valid ? money(snapshot.basePassiveIncomeSnapshot.basePassivePerSec) : "غير مكتملة — " + escapeHtml(snapshot.basePassiveIncomeSnapshot.reason)) + "</b></div>" +
      "<div>تفصيل القاعدة: مشاريع بعد التآزر " + (snapshot.basePassiveIncomeSnapshot.valid ? money(snapshot.basePassiveIncomeSnapshot.projectIncomeAfterSynergyPerSec) : "—") + " + توزيعات الأسهم " + (snapshot.basePassiveIncomeSnapshot.valid ? money(snapshot.basePassiveIncomeSnapshot.companyStockDividendsPerSec) : "—") + " + توزيعات الشركات " + (snapshot.basePassiveIncomeSnapshot.valid ? money(snapshot.basePassiveIncomeSnapshot.externalCompanyDividendsPerSec) : "—") + "</div>" +
      "<div>الدخل السلبي الفعلي المحسوب/ث: <b>" + (snapshot.effectivePassiveIncomeSnapshot.valid ? money(snapshot.effectivePassiveIncomeSnapshot.effectivePassivePerSec) : "غير مكتمل — " + escapeHtml(snapshot.effectivePassiveIncomeSnapshot.reason)) + "</b> — صافي التدفق بعد الضريبة والتمويل: <b>" + (snapshot.effectivePassiveIncomeSnapshot.valid ? money(snapshot.effectivePassiveIncomeSnapshot.estimatedCashNetPerSec) : "—") + "</b></div>" +
      "<div>تفصيل المضاعفات: " + (snapshot.effectivePassiveIncomeSnapshot.valid ? "عالمي ×" + snapshot.effectivePassiveIncomeSnapshot.globalIncomeMultiplier.toFixed(3) + " — فخامة ×" + snapshot.effectivePassiveIncomeSnapshot.luxuryPassiveFactor.toFixed(3) + " — مستثمر +" + snapshot.effectivePassiveIncomeSnapshot.activeInvestorBonusPct + "% — auto-clicker " + money(snapshot.effectivePassiveIncomeSnapshot.autoClickerGrossPerSec) + "/ث — ضريبة تشغيل " + money(snapshot.effectivePassiveIncomeSnapshot.operatingCostPerSec) + "/ث" : "بانتظار اكتمال مدخلات الحساب") + "</div>" +
      "<div>الضغطات: <b>" + money(snapshot.totalClicks) + "</b></div>" +
      "<div>الجواهر: <b>" + money(snapshot.gems) + "</b> — الذهب: <b>" + money(snapshot.goldGrams) + " جم</b></div>" +
      "<div>المهام اليومية: <b>" + missions + "</b></div>" +
      "<div>المكافأة اليومية: <b>" + (snapshot.dailyClaimAvailable === null ? "غير معروف" : snapshot.dailyClaimAvailable ? "متاحة" : "تم استلامها") + "</b> — العجلة: <b>" + (snapshot.wheelAvailable === null ? "غير معروف" : snapshot.wheelAvailable ? "متاحة" : "تم تدويرها") + "</b></div>" +
      "<div>الخزائن المعلقة: <b>" + (snapshot.pendingVaultCount === null ? "غير متاح" : snapshot.pendingVaultCount) + "</b> — الخانات الجاهزة: <b>" + (snapshot.readyVaultSlotCount === null ? "غير متاح" : snapshot.readyVaultSlotCount + "/" + snapshot.vaultSlotCount) + "</b></div>" +
      "<div>Whale Pass: <b>" + (snapshot.whalePassActive === null ? "غير متاح" : snapshot.whalePassActive ? "نشط" : "غير نشط") + "</b></div>" +
      "<div>الشركات في الكاش: <b>" + snapshot.companies.length + "</b> — أهداف غير مملوكة مرصودة: <b>" + snapshot.companyMarketCache.marketCandidateCount + "</b> (عينة غير كاملة) — عمر الكاش: " + age + " — " + (snapshot.companyCacheFresh ? "حديث" : "قديم/غير متاح") + "</div>" +
      "<div style=\"color:#fbbf24\">تقدير الثروة جزئي؛ لا يُستخدم وحده لاتخاذ قرار مالي.</div>" +
      "<div>معاينة أهلية الترقيات: <b>" + (snapshot.projectPurchasePreview.valid ? snapshot.projectPurchasePreview.candidates.filter(item => item.valid && item.canBuy).length + "/" + snapshot.projectPurchasePreview.candidates.length + " قابلة للشراء حسب الحفظ المحلي" : "غير متاحة — مدخلات غير مكتملة") + "</b> — لا يتم الشراء</div>" +
      "<div>دفعة البداية: <b>" + (snapshot.starterBoost.valid ? (snapshot.starterBoost.active ? "نشطة — ضغط ×" + snapshot.starterBoost.clickMultiplier + " / سلبي ×" + snapshot.starterBoost.passiveMultiplier + " (" + snapshot.starterBoost.remainingSec + "ث)" : "انتهت") : "غير متاحة — وقت البداية غير موثوق") + "</b></div>" +
      "<div>تأثيرات مؤقتة: <b>" + ["feverUntil","penaltyUntil","bankFreezeUntil","quizBoostUntil","vipBoostUntil","callBoostUntil","wheelBoostUntil","whalePassExpiresAtMs","vaultBoost","activeAuctionBuff"].map(key => { const effect = snapshot.timedGameEffects.effects[key]; return key + ": " + (effect.valid ? (effect.active ? "نشط" : "منتهٍ") : "غير معروف"); }).join(" — ") + "</b></div>" +
      "<div>فئة البطاقة/الكاش باك: <b>" + (snapshot.cardCashback.valid ? snapshot.cardCashback.label + " — " + (snapshot.cardCashback.cashbackRate * 100) + "% (عامل ×" + snapshot.cardCashback.cashbackFactor + ")" : "غير متاح — إجمالي المكتسب غير موثوق") + "</b></div>" +
      "<div>عامل الدخل: <b>" + (snapshot.globalIncomeFactorPreview.complete ? "المضاعف المرصود ×" + snapshot.globalIncomeFactorPreview.fullFactor.toFixed(4) : snapshot.globalIncomeFactorPreview.valid ? "الجزء المحلي ×" + snapshot.globalIncomeFactorPreview.knownLocalFactor.toFixed(4) + " — VIP/الكلان غير متاحين" : "غير مكتمل — توجد بيانات محلية ناقصة") + "</b></div>" +
      "<div>بصمة مصدر اللعبة: <b>" + (snapshot.sourceGuard ? escapeHtml(snapshot.sourceGuard.status) + " — " + (snapshot.sourceGuard.compatibility === "verified" ? "توافق النسخة مثبت" :
        snapshot.sourceGuard.compatibility === "verified_dynamic" ? "تغيّرت أرقام وتم التحقق من بنية المعادلات" : "يحتاج إعادة تحقق") + " — " + escapeHtml(snapshot.sourceGuard.coverage || "تغطية غير مكتملة") : "لم يتم الفحص بعد") + "</b></div>" +
      "<div>توافق قواعد البوت مع المصدر: <b>" + snapshot.sourceAdapterCompatibility.verifiedCount + "/" + snapshot.sourceAdapterCompatibility.totalCount + "</b></div>" +
      "<div>الحد الفعلي للشركات: <b>" + (snapshot.companyCapacityState?.valid ? snapshot.companyCapacityState.maxOwnedCompanies + (snapshot.companyCapacityState.hasTycoonVip ? " (Tycoon VIP)" : " (عادي)") : "غير متحقق — " + escapeHtml(snapshot.companyCapacityState?.reason || "unknown")) + "</b></div>" +
      "<div>معاملات الاقتصاد المقروءة من ملفات اللعبة: <b>" + (snapshot.sourceGuard?.economicParameters?.valid === true ? "مقروءة (" + snapshot.sourceGuard.economicParameters.parserVersion + ")" : "غير متاحة — الحسابات المرتبطة بها متوقفة") + "</b></div>" +
      "<div>كتالوج آثار المزادات: <b>" + (snapshot.sourceGuard?.auctionCatalogue?.valid === true ? snapshot.sourceGuard.auctionCatalogue.relicCount + "/10" : "غير متاح — يحتاج تحقق") + "</b></div>" +
      "<div>فحص اختلاف المعادلات: <b>" + (snapshot.sourceGuard?.sourceDrift ? escapeHtml(snapshot.sourceGuard.sourceDrift.status) + " — مناطق تحتاج مراجعة: " + (snapshot.sourceGuard.sourceDrift.formulaInspection?.changedRegions?.length ?? "غير متاح") : snapshot.sourceGuard?.baselineVerified ? "لا يوجد اختلاف عن خط الأساس" : "لم يحتج فحصًا أو لم يتوفر مصدر قابل للتحليل") + "</b></div>" +
      "<div>تقرير تغيّر الملفات: <b>" + (snapshot.sourceGuard?.resourceRevalidation ? "مطابق " + snapshot.sourceGuard.resourceRevalidation.counts.matched + " — متغير " + snapshot.sourceGuard.resourceRevalidation.counts.changed + " — غير متاح " + snapshot.sourceGuard.resourceRevalidation.counts.unavailable + " — لم يُحمّل " + snapshot.sourceGuard.resourceRevalidation.counts.notObserved + " — إضافي مجهول " + snapshot.sourceGuard.resourceRevalidation.counts.addedUnknown + " — مورد مطلوب غير مرصود " + snapshot.sourceGuard.resourceRevalidation.counts.requiredNotObserved : "غير متاح") + "</b></div>" +
      "<div>ملفات Vite التابعة: <b>" + (snapshot.sourceGuard?.dependencyInventory ? snapshot.sourceGuard.dependencyInventory.downloadedCount + "/" + snapshot.sourceGuard.dependencyInventory.detectedCount + " — ناقص " + snapshot.sourceGuard.dependencyInventory.missingPaths.length : "غير مكتشفة") + "</b></div>" +
      "<div>مراجعة مناطق المعادلات: <b>" + (snapshot.sourceGuard?.formulaProbeImpacts ? "مناطق متغيرة " + snapshot.sourceGuard.formulaProbeImpacts.changedProbeIds.length + " — مناطق غير مرتبطة " + snapshot.sourceGuard.formulaProbeImpacts.unmappedChangedProbeIds.length + " — محولات بلا تغطية فحص " + snapshot.sourceGuard.formulaProbeImpacts.adaptersWithoutProbeCoverage.length : "غير متاحة") + "</b></div>" +
      "<div>بيانات VIP والكلان: <b>" + (snapshot.externalIncomeRuntime.valid ? "مقروءة من حالة React الحالية — الكلان +" + snapshot.externalIncomeRuntime.clanIncomePct + "% — Black VIP: " + (snapshot.externalIncomeRuntime.vipItems.includes("vip_black_card") ? "نعم" : "لا") + " — Starter Crown: " + (snapshot.externalIncomeRuntime.vipItems.includes("vip_starter_crown") ? "نعم" : "لا") : "غير متاحة (" + escapeHtml(snapshot.externalIncomeRuntime.reason || "unknown") + ")") + "</b></div>" +
      "<div>الأزمة النشطة: <b>" + (snapshot.externalIncomeRuntime.activeCrisis?.valid
        ? snapshot.externalIncomeRuntime.activeCrisis.active
          ? escapeHtml(snapshot.externalIncomeRuntime.activeCrisis.crisis.type) + " — خطة إرشادية " +
            snapshot.crisisSolutionPreview.actions.length + " خطوة" +
            (snapshot.crisisSolutionPreview.canAutoSolve ? " — قابلة للتحويل لاحقاً إلى تنفيذ" : " — تحتاج توقيتاً بصرياً")
          : "لا توجد أزمة نشطة"
        : "قراءة غير متاحة — " + escapeHtml(snapshot.externalIncomeRuntime.activeCrisis?.reason || "unknown")) + "</b></div>" +
      "<div>فحص زر الأزمة (بدون ضغط): <b>" + escapeHtml(snapshot.crisisUiDryRun?.status || "غير متاح") +
        " — مطابقات: " + (snapshot.crisisUiDryRun?.matchedCount ?? 0) + "</b></div>" +
      "<div>السياسة المالية: <b>" + escapeHtml(snapshot.financialPolicy) + "</b></div>" +
      "<div>مضاعفات السياسة: <b>" + (snapshot.financialPolicySnapshot.valid ? "ضغط ×" + snapshot.financialPolicySnapshot.clickMultiplier + " — سلبي ×" + snapshot.financialPolicySnapshot.passiveMultiplier + " — ضريبة ×" + snapshot.financialPolicySnapshot.taxMultiplier + (snapshot.financialPolicySnapshot.cooldownValid ? " — تبريد " + (snapshot.financialPolicySnapshot.cooldownActive ? snapshot.financialPolicySnapshot.cooldownRemainingSec + "ث" : "منتهٍ") : " — التبريد غير معروف") : "غير متاحة — السياسة غير موثوقة") + "</b></div>" +
      "<div>آخر قراءة: " + new Date(snapshot.capturedAt).toLocaleTimeString() + "</div>";
    const list = el.querySelector("[data-companies]");
    list.textContent = snapshot.companies.length
      ? snapshot.companies.map(c => c.ticker + " — " + c.name + " | موظفون: " + (c.employees ?? "؟") +
          " | صحة: " + (c.health ?? "؟") + "% | إيراد/ث: " + money(c.revenuePerSec) +
          (c.isBankrupt ? " | مفلسة" : "")).join("\n")
      : "لا توجد شركات في الكاش المحلي.";
  }

  async function refreshSourceGuard() {
    if (state.sourceScanInFlight) return state.sourceGuardSnapshot;
    state.sourceScanInFlight = true;
    try {
      state.sourceGuardSnapshot = await diagnostics.scanSourceFingerprint();
      diagnostics.record("observer.source_guard_updated", {
        status: state.sourceGuardSnapshot?.status || "unavailable",
        compatibility: state.sourceGuardSnapshot?.compatibility || "needs_revalidation",
        changedSincePreviousScan: state.sourceGuardSnapshot?.changedSincePreviousScan === true
      }, state.sourceGuardSnapshot?.changedSincePreviousScan ? "warn" : "info");
      collect();
      return state.sourceGuardSnapshot;
    } catch (error) {
      state.sourceGuardSnapshot = {
        available: false, status: "scan_failed", compatibility: "needs_revalidation",
        baselineVerified: false, reason: String(error?.message || error), capturedAtMs: Date.now()
      };
      diagnostics.record("observer.source_guard_failed", { message: error?.message || error }, "error");
      collect();
      return state.sourceGuardSnapshot;
    } finally {
      state.sourceScanInFlight = false;
    }
  }

  function collect() {
    const runtimeSignals = collectBrowserRuntimeSignals(window, document, Date.now());
    const accountSave = readSave();
    const snapshot = normalizeSnapshot(accountSave.save, readCompanyCache(), runtimeSignals, accountSave);
    state.lastSnapshot = snapshot;
    diagnostics.record("observer.snapshot", {
      valid: Boolean(snapshot?.localSaveVerified),
      accountSaveScopeValid: accountSave.valid === true,
      accountSaveScopeReason: accountSave.reason || null,
      balanceAvailable: Number.isFinite(snapshot?.balance),
      passiveIncomeAvailable: Number.isFinite(snapshot?.passivePerSec),
      effectivePassiveAvailable: snapshot?.effectivePassiveIncomeSnapshot?.valid === true,
      effectivePassiveReason: snapshot?.effectivePassiveIncomeSnapshot?.reason || null,
      globalIncomeComplete: snapshot?.globalIncomeFactorPreview?.complete === true,
      externalRuntimeValid: snapshot?.externalIncomeRuntime?.valid === true,
      activeCrisisValid: snapshot?.externalIncomeRuntime?.activeCrisis?.valid === true,
      activeCrisisType: snapshot?.externalIncomeRuntime?.activeCrisis?.crisis?.type || null,
      crisisPlanReady: snapshot?.crisisSolutionPreview?.ready === true,
      crisisPlanActionCount: snapshot?.crisisSolutionPreview?.actions?.length ?? 0,
      crisisUiDryRunStatus: snapshot?.crisisUiDryRun?.status || "not_available",
      crisisUiTargetMatches: snapshot?.crisisUiDryRun?.matchedCount ?? 0,
      sourceGuardStatus: snapshot?.sourceGuard?.status || "not_scanned",
      sourceGuardCompatibility: snapshot?.sourceGuard?.compatibility || "needs_revalidation",
      sourceAdaptersVerified: snapshot?.sourceAdapterCompatibility?.verifiedCount ?? 0,
      sourceAdaptersTotal: snapshot?.sourceAdapterCompatibility?.totalCount ?? 0,
      sourceDriftStatus: snapshot?.sourceGuard?.sourceDrift?.status || null,
      economicParametersValid: snapshot?.sourceGuard?.economicParameters?.valid === true,
      auctionCatalogueValid: snapshot?.sourceGuard?.auctionCatalogue?.valid === true,
      sourceDriftChangedRegions: snapshot?.sourceGuard?.sourceDrift?.formulaInspection?.changedRegions?.length ?? 0,
      companyRows: snapshot?.companies?.length ?? null,
      runtimeOnline: snapshot?.runtimeSignals?.online ?? null
    });
    render(snapshot);
    return snapshot;
  }

  function createPanel() {
    const old = document.getElementById("egp-automation-observer");
    if (old) old.remove();
    const panel = document.createElement("section");
    panel.id = "egp-automation-observer";
    panel.dir = "rtl";
    panel.style.cssText = [
      "position:fixed","z-index:2147483647","right:10px","bottom:10px",
      "width:min(360px,calc(100vw - 20px))","max-height:70vh","overflow:auto",
      "background:#101827","color:#f8fafc","border:1px solid #475569",
      "border-radius:14px","padding:12px","font:13px/1.7 system-ui",
      "box-shadow:0 8px 30px #0008"
    ].join(";");
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <b>EGP Empire — Automation</b><span style="font-size:10px;color:#94a3b8">${VERSION}</span>
      </div>
      <div data-status style="color:#86efac;margin:6px 0">جاهز</div>
      <div data-metrics style="display:grid;gap:3px"></div>
      <hr style="border-color:#334155;margin:8px 0">
      <b>الشركات المرصودة</b>
      <pre data-companies style="white-space:pre-wrap;overflow-wrap:anywhere;color:#cbd5e1"></pre>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button data-start>بدء المراقبة</button>
        <button data-stop>إيقاف</button>
        <button data-refresh>تحديث الآن</button>
        <button data-source-export>استخراج المصدر الكامل TXT</button>
        <button data-log-export>تصدير سجل التشغيل TXT</button>
        <button data-report-export>تقرير التشخيص TXT</button>
        <button data-income-export>تقرير معايرة الدخل TXT</button>
        <button data-close>إغلاق اللوحة</button>
      </div>
      <div style="font-size:10px;color:#fbbf24;margin-top:8px">
        وضع مراقبة فقط: لا ينفذ نقرات أو مشتريات أو تغييرات. تصدير المصدر يحفظ كود JavaScript كما هو دون تنقيح؛ ولا يصدّر الحفظ المحلي أو الكوكيز أو بيانات الحساب.
      </div>`;
    for (const button of panel.querySelectorAll("button")) {
      button.style.cssText = "background:#334155;color:white;border:0;border-radius:8px;padding:7px 9px";
    }
    panel.querySelector("[data-start]").onclick = start;
    panel.querySelector("[data-stop]").onclick = stop;
    panel.querySelector("[data-refresh]").onclick = () => {
      diagnostics.record("observer.manual_refresh", {});
      collect();
    };
    panel.querySelector("[data-source-export]").onclick = async () => {
      const button = panel.querySelector("[data-source-export]");
      button.disabled = true;
      button.textContent = "جارٍ استخراج الملفات...";
      try {
        const result = await diagnostics.exportGameSources();
        diagnostics.record("ui.source_export_button_completed", result);
        button.textContent = (result.isComplete ? "اكتمل " : "استخراج جزئي ") + result.includedCount + "/" + result.resourceCount + " مصدر — " + result.files.length + " ملف";
      } catch (error) {
        diagnostics.record("ui.source_export_button_failed", { message: error?.message || error }, "error");
        button.textContent = "فشل الاستخراج — راجع اللوج";
      } finally {
        button.disabled = false;
      }
    };
    panel.querySelector("[data-log-export]").onclick = () => {
      try { diagnostics.exportLogs(); }
      catch (error) { diagnostics.record("ui.log_export_failed", { message: error?.message || error }, "error"); }
    };
    panel.querySelector("[data-report-export]").onclick = () => {
      try {
        const sourceGuard = state.sourceGuardSnapshot;
        const snapshot = state.lastSnapshot;
        diagnostics.exportReport({ observer: {
          version: VERSION,
          running: state.running,
          lastError: state.lastError,
          capturedAt: snapshot?.capturedAt ?? null,
          sourceAdapterCompatibility: snapshot.sourceAdapterCompatibility ? {
            status: snapshot.sourceAdapterCompatibility.status,
            verifiedCount: snapshot.sourceAdapterCompatibility.verifiedCount,
            totalCount: snapshot.sourceAdapterCompatibility.totalCount,
            adapters: snapshot.sourceAdapterCompatibility.adapters.map(item => ({
              id: item.id, status: item.status, missingResources: item.missingResources,
              missingEconomicSections: item.missingEconomicSections
            }))
          } : null,
          sourceGuard: sourceGuard ? {
            status: sourceGuard.status,
            compatibility: sourceGuard.compatibility,
            baselineVersion: sourceGuard.baselineVersion,
            sourceBaselineProfile: sourceGuard.sourceBaselineProfile ?? null,
            companyCapacity: sourceGuard.companyCapacity ? {
              valid: sourceGuard.companyCapacity.valid,
              standard: sourceGuard.companyCapacity.standard ?? null,
              tycoonVip: sourceGuard.companyCapacity.tycoonVip ?? null,
              trustedByManifest: sourceGuard.companyCapacity.trustedByManifest === true,
              trustedByDynamicRevalidation: sourceGuard.companyCapacity.trustedByDynamicRevalidation === true,
              reason: sourceGuard.companyCapacity.reason ?? null
            } : null,
            baselineVerified: sourceGuard.baselineVerified,
            hookIndexCompatible: sourceGuard.hookIndexCompatible,
            missingBaselineResources: sourceGuard.missingBaselineResources ?? [],
            ignoredInlineDataScriptCount: sourceGuard.ignoredInlineDataScriptCount ?? 0,
            verifiedScriptPathCount: sourceGuard.verifiedScriptPaths?.length ?? 0,
            coverage: sourceGuard.coverage,
            resourceCount: sourceGuard.resourceCount,
            includedCount: sourceGuard.includedCount,
            failedCount: sourceGuard.failedCount,
            dependencyInventory: sourceGuard.dependencyInventory ? {
              detectedCount: sourceGuard.dependencyInventory.detectedCount,
              downloadedCount: sourceGuard.dependencyInventory.downloadedCount,
              missingPaths: sourceGuard.dependencyInventory.missingPaths
            } : null,
            economicParameters: sourceGuard.economicParameters ? {
              valid: sourceGuard.economicParameters.valid,
              partialValid: sourceGuard.economicParameters.partialValid === true,
              parserVersion: sourceGuard.economicParameters.parserVersion ?? null,
              profile: sourceGuard.economicParameters.profile ?? null,
              trustedByManifest: sourceGuard.economicParameters.trustedByManifest === true,
              sourceTrust: sourceGuard.economicParameters.sourceTrust ?? null,
              missing: sourceGuard.economicParameters.missing ?? [],
              sectionsValid: sourceGuard.economicParameters.sectionsValid ?? null
            } : null,
            unknownScriptCount: sourceGuard.unknownScriptCount,
            mismatchedScriptCount: sourceGuard.mismatchedScriptCount,
            changedResourceKeys: sourceGuard.changedResourceKeys,
            resourceRevalidation: sourceGuard.resourceRevalidation ? {
              status: sourceGuard.resourceRevalidation.status,
              counts: sourceGuard.resourceRevalidation.counts,
              addedUnknownResources: sourceGuard.resourceRevalidation.addedUnknownResources,
              adapterImpacts: sourceGuard.resourceRevalidation.adapterImpacts
            } : null,
            formulaProbeImpacts: sourceGuard.formulaProbeImpacts ? {
              status: sourceGuard.formulaProbeImpacts.status,
              changedProbeIds: sourceGuard.formulaProbeImpacts.changedProbeIds,
              unmappedChangedProbeIds: sourceGuard.formulaProbeImpacts.unmappedChangedProbeIds,
              adaptersWithoutProbeCoverage: sourceGuard.formulaProbeImpacts.adaptersWithoutProbeCoverage,
              adapterImpacts: sourceGuard.formulaProbeImpacts.adapterImpacts
            } : null,
            sourceDrift: sourceGuard.sourceDrift ? {
              status: sourceGuard.sourceDrift.status,
              formulaInspection: sourceGuard.sourceDrift.formulaInspection ? {
                status: sourceGuard.sourceDrift.formulaInspection.status,
                changedRegions: sourceGuard.sourceDrift.formulaInspection.changedRegions.map(item => ({
                  id: item.id, label: item.label, status: item.status,
                  missingPatterns: item.missingPatterns, excerpt: item.excerpt
                }))
              } : null,
              structureInspection: sourceGuard.sourceDrift.structureInspection ? {
                status: sourceGuard.sourceDrift.structureInspection.status,
                failedProbeIds: sourceGuard.sourceDrift.structureInspection.failedProbeIds
              } : null,
              semanticRevalidation: sourceGuard.sourceDrift.semanticRevalidation ? {
                valid: sourceGuard.sourceDrift.semanticRevalidation.valid,
                status: sourceGuard.sourceDrift.semanticRevalidation.status,
                note: sourceGuard.sourceDrift.semanticRevalidation.note
              } : null,
              unclassifiedResources: sourceGuard.sourceDrift.unclassifiedResources
            } : null
          } : null,
          sourceAdapterCompatibility: snapshot?.sourceAdapterCompatibility ? {
            status: snapshot.sourceAdapterCompatibility.status,
            verifiedCount: snapshot.sourceAdapterCompatibility.verifiedCount,
            totalCount: snapshot.sourceAdapterCompatibility.totalCount,
            adapters: snapshot.sourceAdapterCompatibility.adapters.map(item => ({
              id: item.id, status: item.status, missingResources: item.missingResources
            }))
          } : null
        } }); 
      }
      catch (error) { diagnostics.record("ui.report_export_failed", { message: error?.message || error }, "error"); }
    };
    panel.querySelector("[data-income-export]").onclick = () => {
      try {
        const snapshot = collect();
        const gameText = document.getElementById("root")?.innerText || "";
        const result = diagnostics.exportIncomeCalibration(snapshot, gameText);
        diagnostics.record("ui.income_calibration_export_completed", result);
        const button = panel.querySelector("[data-income-export]");
        button.textContent = "تم تصدير تقرير الدخل";
      } catch (error) {
        diagnostics.record("ui.income_calibration_export_failed", { message: error?.message || error }, "error");
      }
    };
    panel.querySelector("[data-close]").onclick = () => panel.remove();
    document.body.appendChild(panel);
    state.panel = panel;
  }

  function start() {
    if (state.running) return;
    state.running = true;
    state.startedAt = Date.now();
    diagnostics.record("observer.monitoring_started", { intervalMs: state.intervalMs });
    collect();
    state.timer = window.setInterval(collect, state.intervalMs);
    state.sourceGuardTimer = window.setInterval(refreshSourceGuard, 60_000);
  }

  function stop() {
    state.running = false;
    diagnostics.record("observer.monitoring_stopped", {});
    if (state.timer) window.clearInterval(state.timer);
    state.timer = null;
    if (state.sourceGuardTimer) window.clearInterval(state.sourceGuardTimer);
    state.sourceGuardTimer = null;
    render(state.lastSnapshot);
  }

  function status() {
    return {
      version: VERSION,
      running: state.running,
      mode: "read-only",
      lastSnapshot: state.lastSnapshot,
      lastError: state.lastError,
      diagnostics: diagnostics.getStatus()
    };
  }

  const api = { start, stop, collect, status, diagnostics };
  window[KEY] = api;
  createPanel();
  collect();
  refreshSourceGuard();
  console.info("[EGP Automation] Observer installed. Read-only mode.", api);
  return api;
}