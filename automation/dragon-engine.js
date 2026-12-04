/* EGP Empire automation — observer-first bootstrap
 * Build: 0.1.0-dev
 * This first runtime milestone is deliberately READ-ONLY.
 * It does not click, mutate game state, call RPCs, or spend currency.
 * Paste into the game's browser console / Eruda after the game loads.
 */
(() => {
  "use strict";
  const KEY = "__EGP_AUTOMATION_V1__";
  const SAVE_KEY = "egp_empire_save_v1";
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
    intervalMs: 2000
  };

  const safeNumber = (value) => {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  };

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
      return null;
    }
  }

  function readSave() {
    try { return decodeSave(localStorage.getItem(SAVE_KEY)); }
    catch (error) {
      state.lastError = "Save read failed: " + String(error?.message || error);
      return null;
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

  function normalizeSnapshot(save, companyCache) {
    if (!save) return null;
    const assets = save.assets || {};
    const gold = assets.GOLD24 || {};
    const companies = companyCache.list.map(company => ({
      companyId: String(company.companyId || ""),
      name: String(company.name || ""),
      ticker: String(company.ticker || ""),
      sectorId: String(company.sectorId || ""),
      employees: safeNumber(company.employees),
      health: safeNumber(company.healthScore),
      revenuePerSec: safeNumber(company.revenuePerSec),
      sharePrice: safeNumber(company.sharePrice),
      isBankrupt: Boolean(company.isBankrupt),
      updatedAtMs: safeNumber(company.updatedAtMs)
    }));
    return {
      capturedAt: Date.now(),
      balance: safeNumber(save.balance),
      totalEarned: safeNumber(save.totalEarned),
      dailyEarned: safeNumber(save.dailyEarned),
      passivePerSec: safeNumber(save.passivePerSec),
      prestigeCount: safeNumber(save.prestigeCount),
      gems: safeNumber(save.gems),
      goldGrams: safeNumber(gold.owned),
      goldPrice: safeNumber(gold.price),
      financialPolicy: String(save.financialPolicy || "unknown"),
      projectsOwned: save.projectsOwned && typeof save.projectsOwned === "object" ? save.projectsOwned : {},
      companyCacheFetchedAt: companyCache.fetchedAt,
      companyCacheAgeMs: companyCache.fetchedAt ? Date.now() - companyCache.fetchedAt : null,
      companies
    };
  }

  function money(value) {
    if (value === null || !Number.isFinite(value)) return "غير متاح";
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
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
    el.querySelector("[data-status]").textContent = state.running ? "المراقبة تعمل — قراءة فقط" : "متوقف";
    el.querySelector("[data-metrics]").innerHTML =
      "<div>الرصيد: <b>" + money(snapshot.balance) + " ج.م</b></div>" +
      "<div>إجمالي المكتسب: <b>" + money(snapshot.totalEarned) + " ج.م</b></div>" +
      "<div>الدخل السلبي/ث: <b>" + money(snapshot.passivePerSec) + "</b></div>" +
      "<div>الجواهر: <b>" + money(snapshot.gems) + "</b></div>" +
      "<div>الذهب: <b>" + money(snapshot.goldGrams) + " جم</b></div>" +
      "<div>الشركات في الكاش: <b>" + snapshot.companies.length + "</b> — عمر الكاش: " + age + "</div>" +
      "<div>السياسة المالية: <b>" + snapshot.financialPolicy + "</b></div>" +
      "<div>آخر قراءة: " + new Date(snapshot.capturedAt).toLocaleTimeString() + "</div>";
    const list = el.querySelector("[data-companies]");
    list.textContent = snapshot.companies.length
      ? snapshot.companies.map(c => c.ticker + " — " + c.name + " | موظفون: " + (c.employees ?? "؟") +
          " | صحة: " + (c.health ?? "؟") + "% | إيراد/ث: " + money(c.revenuePerSec) +
          (c.isBankrupt ? " | مفلسة" : "")).join("\n")
      : "لا توجد شركات في الكاش المحلي.";
  }

  function collect() {
    const snapshot = normalizeSnapshot(readSave(), readCompanyCache());
    state.lastSnapshot = snapshot;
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
        <button data-close>إغلاق اللوحة</button>
      </div>
      <div style="font-size:10px;color:#fbbf24;margin-top:8px">
        وضع مراقبة فقط: لا ينفذ نقرات أو مشتريات أو تغييرات.
      </div>`;
    for (const button of panel.querySelectorAll("button")) {
      button.style.cssText = "background:#334155;color:white;border:0;border-radius:8px;padding:7px 9px";
    }
    panel.querySelector("[data-start]").onclick = start;
    panel.querySelector("[data-stop]").onclick = stop;
    panel.querySelector("[data-refresh]").onclick = collect;
    panel.querySelector("[data-close]").onclick = () => panel.remove();
    document.body.appendChild(panel);
    state.panel = panel;
  }

  function start() {
    if (state.running) return;
    state.running = true;
    state.startedAt = Date.now();
    collect();
    state.timer = window.setInterval(collect, state.intervalMs);
  }

  function stop() {
    state.running = false;
    if (state.timer) window.clearInterval(state.timer);
    state.timer = null;
    render(state.lastSnapshot);
  }

  function status() {
    return {
      version: VERSION,
      running: state.running,
      mode: "read-only",
      lastSnapshot: state.lastSnapshot,
      lastError: state.lastError
    };
  }

  const api = { start, stop, collect, status };
  window[KEY] = api;
  createPanel();
  collect();
  console.info("[EGP Automation] Observer installed. Read-only mode.", api);
  return api;
})();
