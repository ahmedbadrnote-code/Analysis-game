(function() {
    // 1. مسح أي نسخة قديمة بالكامل بدون Refresh (Hot-Swap)
    if (typeof window.__EGP_BOT_STOP__ === "function") {
        try { window.__EGP_BOT_STOP__(); } catch (e) {}
    }
    if (window.__EGP_BOT_TIMERS__) {
        window.__EGP_BOT_TIMERS__.forEach(id => clearInterval(id));
    }
    [
        "egpBotPanel", "egpTargetsModal", "egpXrayV9Box", "egpGpsV10Box",
        "egpDragonV11Btn", "egpCardRanksV12Btn",
        "egpDlBlueprintBtn", "egpDlV2Btn", "egpDlV3Btn", "egpDlV4Btn",
        "egpDlV5Btn", "egpDlV6Btn", "egpDlV7Btn", "egpDlV8Btn", "egpDlV81Btn"
    ].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.remove();
    });

    window.__EGP_BOT_TIMERS__ = [];
    let destroyed = false;
    let tapTimeoutId = null;
    let timingZoneTimer = null;
    let vaultTapTimer = null;

    // أوضاع التنين المجنح V13.7 (أولوية الترقيات المطلقة: حساب + شركات قبل الذهب والبورصة!)
    let isRunning = true;
    let dragonAutopilot = true;
    let arbitrageEnabled = true;
    let stocksEnabled = true;
    let warEnabled = true;
    let isExpanded = true;
    let isBusy = false;
    let currentBotTask = "idle";

    // مؤقتات منع التكرار
    let lastCompanyAttempt = 0;
    let companyCooldownMs = 45000;
    let lastAutoUpgradeAt = 0;
    let lastLuxuryCheckAt = 0;
    let lastPolicyCheckAt = 0;
    let lastCompBuildAt = 0;
    let lastAuctionCheckAt = 0;
    let lastTaxPay = 0;
    let lastMissionClaim = 0;
    let lastQuizAction = 0;
    let lastVipAction = 0;
    let lastCrisisAction = 0;
    let lastCallAction = 0;
    let lastVaultAction = 0;
    let lastVaultTriggerAt = 0;
    let lastArbitrageAt = 0;
    let lastGoldDipBuyAt = 0;
    let lastStockTradeAt = 0;
    let lastDailyAttemptAt = 0;
    let lastClanVaultAttemptAt = 0;
    let lastWarActionAt = 0;
    let lastFortifyAt = 0;
    let manualCashHoldUntil = 0;
    let forceShieldNow = false;
    let forceDailyNow = false;
    let forceClanNow = false;
    let manualRaidCompanyId = null;
    let clanStage25Donated = false;
    let warned50TCap = false;
    let cachedLiveStage = null;
    let loggedCompPropsOnce = false;
    let detectedUpgKeyStyle = null; // "short" ("product") أو "lv" ("productLv")
    const failedRaidBlacklist = new Map();

    // الصندوق الأسود (Black Box Telemetry V13.7)
    const sessionStartMs = Date.now();
    let startSnap = null;
    let prevTickSnap = null;
    let lastTimelineAt = 0;
    const bbEvents = [];
    const bbTimeline = [];
    const MAX_BB_EVENTS = 1600;
    const MAX_BB_TIMELINE = 400;

    let startEarned = null;
    let startGoldGrams = null;
    let startGameClicks = null;
    let wasInFever = false;
    let tapsSinceBreath = 0;

    // عدادات الإثبات الفعلي
    let verifiedGoldBuys = 0;
    let verifiedArbCycles = 0;
    let verifiedStockBuys = 0;
    let verifiedStockSells = 0;
    let verifiedContracts = 0;
    let verifiedCampaigns = 0;
    let verifiedKicks = 0;
    let verifiedFortifies = 0;
    let verifiedRaids = 0;
    let verifiedVaults = 0;
    let verifiedClanVaults = 0;
    let verifiedAutoUpgrades = 0;
    let verifiedLuxBuys = 0;
    let verifiedCompUpgrades = 0;
    let verifiedAuctionBids = 0;
    let taxesPaid = 0;
    let missionsClaimed = 0;
    let smartEventsHandled = 0;
    let feverHits = 0;
    let lastKnownCompDivPerSec = 0;

    let liveEvents = { flashType: null, flashLabel: "", blackSwan: false };
    const actionHistory = [];

    const PHASE_AR = { boom: "صعود🚀", accumulation: "تجميع⏳", correction: "تصحيح⚠️", dip: "هبوط📉" };
    const SUPER_VOL_STOCKS = new Set(["OIA", "SPXO", "TSLO", "NVDO"]);

    const STOCK_UNLOCK_EARNED = {
        APLX: 9e4, MCRS: 19e4, GOGL: 45e4, AMZNX: 12e5, METO: 35e5,
        TSLO: 13e6, NVDO: 5e7, TSMX: 19e7, ARMK: 65e7, LVX: 23e8,
        OIA: 8e9, SPXO: 22e9, BRKX: 48e9, BLRK: 105e9
    };

    // ==========================================
    // 2. الجداول الكاملة من شيفرة اللعبة
    // ==========================================
    const SECTORS_BY_POWER = [
        { id: "green_energy", name: "الطاقة الشمسية والصناعة", cost: 1e7 },
        { id: "fintech", name: "التكنولوجيا المالية والبنوك", cost: 48e5 },
        { id: "real_estate", name: "التطوير العقاري والمنتجعات", cost: 22e5 },
        { id: "tech_ai", name: "الذكاء الاصطناعي والبرمجيات", cost: 9e5 },
        { id: "food_retail", name: "سلاسل المطاعم والأغذية", cost: 4e5 }
    ];
    const SECTOR_COST_MAP = Object.fromEntries(SECTORS_BY_POWER.map(s => [s.id, s.cost]));

    const ALL_EXEC_ROLES = [
        { role: "cfo", mult: 1.9 },
        { role: "cmo", mult: 2.1 },
        { role: "cto", mult: 2.3 }
    ];

    const ALL_BRANCHES = [
        { id: "new_cairo", mult: 1.4, city: "القاهرة الجديدة" },
        { id: "alexandria", mult: 2.8, city: "الإسكندرية" },
        { id: "new_alamein", mult: 5.8, city: "العلمين الجديدة" },
        { id: "new_capital", mult: 12, city: "العاصمة الإدارية" },
        { id: "dubai", mult: 28, city: "دبي الإقليمي" },
        { id: "riyadh", mult: 60, city: "الرياض المالي" }
    ];

    const HQ_MULTS = { 1: 2, 2: 6.2, 3: 18, 4: 52 };

    const STAGES_MAP = [
        { s: 1, t: 0, n: "البداية" },
        { s: 2, t: 1e3, n: "خطوة أولى" },
        { s: 3, t: 5e3, n: "بداية التداول" },
        { s: 4, t: 2e4, n: "تاجر نشط" },
        { s: 5, t: 85e3, n: "البطاقة البرونزية" },
        { s: 6, t: 35e4, n: "رجل أعمال" },
        { s: 7, t: 15e5, n: "البطاقة الذهبية" },
        { s: 8, t: 6e6, n: "مليونير عصامي" },
        { s: 9, t: 25e6, n: "البلاتينية" },
        { s: 10, t: 1e8, n: "حوت البورصة" },
        { s: 11, t: 45e7, n: "تيتانيوم" },
        { s: 12, t: 2e9, n: "قطب الشركات" },
        { s: 13, t: 8e9, n: "صانع الأسواق" },
        { s: 14, t: 25e9, n: "إمبراطور الجنيه" },
        { s: 15, t: 1e11, n: "سندات السيادة" },
        { s: 16, t: 45e10, n: "بنك النيل" },
        { s: 17, t: 2e12, n: "عاصمة المال" },
        { s: 18, t: 18e12, n: "إمبراطور التريليونات" },
        { s: 19, t: 75e12, n: "سيد الاحتياطي" },
        { s: 20, t: 250e12, n: "الأسطورة الخالدة", tr: 5, lx: 2 },
        { s: 21, t: 2.5e15, n: "بوابة الكوادريليون", tr: 8, lx: 3 },
        { s: 22, t: 40e15, n: "إمبراطور الكوادريليون", tr: 10, lx: 4 },
        { s: 23, t: 800e15, n: "سيد الكوينتيليون", tr: 12, lx: 5 },
        { s: 24, t: 20e18, n: "حارس الخزائن الكونية", tr: 15, lx: 6 },
        { s: 25, t: 1e21, n: "عاهل السكستيليون", tr: 18, lx: 6, clanDon: 1e6 },
        { s: 26, t: 5e23, n: "حاكم السبتيليون", tr: 22, lx: 7 },
        { s: 27, t: 5e26, n: "إمبراطور الأوكتيليون", tr: 25, lx: 8 },
        { s: 28, t: 1e30, n: "سلطان النونيليون", tr: 30, lx: 9 },
        { s: 29, t: 1e34, n: "قيصر الديسيليون", tr: 35, lx: 10 },
        { s: 30, t: 1e40, n: "سيد الدوديسيليون", tr: 40, lx: 10 },
        { s: 31, t: 1e48, n: "ملك الكوينديسيليون", tr: 45, lx: 11 },
        { s: 32, t: 1e56, n: "طليعة الفيجينتيليون", tr: 50, lx: 12 },
        { s: 33, t: 1e63, n: "كاسر الفيجينتيليون", tr: 55, lx: 12 },
        { s: 34, t: 1e75, n: "ما بعد الفيجينتيليون", tr: 65, lx: 14 },
        { s: 35, t: 1e93, n: "سيد التريجينتيليون ♾️", tr: 75, lx: 15 }
    ];

    const PROJECTS_META = [
        { id: "click_boost", name: "تطوير قوة الضغطة", cat: "click", baseCost: 85, mult: 1.92, clickBonus: 1.3, unlock: 0 },
        { id: "click_broker_terminal", name: "منصة تنفيذ الوسطاء", cat: "click", baseCost: 6500, mult: 1.98, clickBonus: 12, unlock: 2500 },
        { id: "click_quant_algo", name: "مكتب التداول الفائق", cat: "click", baseCost: 48e3, mult: 2.04, clickBonus: 65, unlock: 22e3 },
        { id: "click_ai_execution", name: "محرك الصفقات الخوارزمي", cat: "click", baseCost: 42e5, mult: 2.10, clickBonus: 1850, unlock: 18e5 },
        { id: "click_central_ops", name: "غرفة عمليات السيولة السيادية", cat: "click", baseCost: 115e6, mult: 2.14, clickBonus: 36e3, unlock: 42e6 },
        { id: "click_imperial_desk", name: "مكتب الإمبراطورية للسيولة الفائقة", cat: "click", baseCost: 34e10, mult: 2.22, clickBonus: 26e6, unlock: 13e10 },
        { id: "special_auto_clicker", name: "بوت النقر الذكي", cat: "special", baseCost: 5500, mult: 6.2, maxLv: 5, unlock: 2500 },
        { id: "special_crit_clicks", name: "ضربات الحظ الذهبية", cat: "special", baseCost: 24e3, mult: 6.2, maxLv: 5, unlock: 11e3 },
        { id: "special_hype_stabilizer", name: "مُبرّد حماس الضغط", cat: "special", baseCost: 75e3, mult: 6.4, maxLv: 4, unlock: 35e3 },
        { id: "special_tax_accountant", name: "مكتب المحاسبة القانوني", cat: "special", baseCost: 14e4, mult: 6.2, maxLv: 5, unlock: 6e4 },
        { id: "special_fee_reducer", name: "عضوية سمسار VIP", cat: "special", baseCost: 26e4, mult: 6.5, maxLv: 5, unlock: 12e4 },
        { id: "special_passive_synergy", name: "إدارة التكتل القابض", cat: "special", baseCost: 12e5, mult: 6.6, maxLv: 5, unlock: 48e4 },
        { id: "special_insider_radar", name: "مظلة التأمين السيادي وإدارة الأزمات", cat: "special", baseCost: 24e5, mult: 6.8, maxLv: 4, unlock: 95e4 },
        { id: "special_crit_multiplier", name: "حدس الصفقات الذهبية", cat: "special", baseCost: 45e5, mult: 7.0, maxLv: 4, unlock: 16e5 },
        { id: "cd_27", name: "شهادات عائد 27%", cat: "project", baseCost: 260, mult: 1.56, inc: 0.75, unlock: 90 },
        { id: "freelance_agency", name: "وكالة تسويق وبرمجة رقمية", cat: "project", baseCost: 2200, mult: 1.58, inc: 2.6, unlock: 750 },
        { id: "dropshipping", name: "متاجر الدروبشيبينج والمحتوى", cat: "project", baseCost: 16500, mult: 1.59, inc: 11, unlock: 5500 },
        { id: "logistics_fleet", name: "أسطول شحن وتوزيع ذكي", cat: "project", baseCost: 135e3, mult: 1.61, inc: 58, unlock: 45e3 },
        { id: "real_estate_towers", name: "صندوق أبراج العاصمة والساحل", cat: "project", baseCost: 78e4, mult: 1.62, inc: 260, unlock: 22e4 },
        { id: "global_hedge_fund", name: "صندوق التحوط والموانئ العالمية", cat: "project", baseCost: 55e6, mult: 1.66, inc: 7200, unlock: 15e6 },
        { id: "pharma_biotech", name: "مجمع الصناعات الدوائية والتقنية", cat: "project", baseCost: 65e7, mult: 1.68, inc: 56e3, unlock: 18e7 },
        { id: "green_hydrogen", name: "محطات الطاقة والبنك الرقمي", cat: "project", baseCost: 85e8, mult: 1.70, inc: 52e4, unlock: 22e8 },
        { id: "sovereign_wealth_fund", name: "صندوق الثروة السيادي الخاص", cat: "project", baseCost: 24e10, mult: 1.73, inc: 98e5, unlock: 65e9 },
        { id: "nile_mega_corridor", name: "ممر النيل اللوجستي القاري", cat: "project", baseCost: 175e10, mult: 1.76, inc: 58e6, unlock: 5e11 },
        { id: "global_central_reserve", name: "بنك الاحتياط الإمبراطوري", cat: "project", baseCost: 12e12, mult: 1.80, inc: 32e7, unlock: 32e11 }
    ];

    const projectCost = (item, lv) => Math.floor(item.baseCost * Math.pow(item.mult, lv));

    function requiredCardGoldGrams(earned) {
        if (earned >= 15e12) return 18000;
        if (earned >= 32e11) return 7500;
        if (earned >= 75e10) return 3200;
        if (earned >= 11e10) return 1200;
        if (earned >= 1e10) return 400;
        if (earned >= 45e7) return 120;
        if (earned >= 18e6) return 30;
        if (earned >= 75e4) return 10;
        if (earned >= 85e3) return 3;
        return 0;
    }

    const timeStr = (ts = Date.now()) => {
        const d = new Date(ts);
        return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}:${String(d.getSeconds()).padStart(2,"0")}`;
    };
    const cairoDayKey = () => {
        try {
            const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
            const g = t => parts.find(p => p.type === t)?.value || "00";
            return `${g("year")}-${g("month")}-${g("day")}`;
        } catch (e) {
            const d = new Date();
            return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
        }
    };
    const cairoHourNow = () => {
        try {
            const h = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", hour12: false }).format(new Date());
            return parseInt(h, 10) || 0;
        } catch (e) { return new Date().getHours(); }
    };
    const fmtMoney = n => {
        if (!Number.isFinite(n)) return "0";
        const s = n < 0 ? "-" : "", a = Math.abs(n);
        if (a >= 1e33) return `${s}${a.toExponential(2)}`;
        if (a >= 1e30) return `${s}${(a/1e30).toFixed(2)}No`;
        if (a >= 1e27) return `${s}${(a/1e27).toFixed(2)}Oc`;
        if (a >= 1e24) return `${s}${(a/1e24).toFixed(2)}Sp`;
        if (a >= 1e21) return `${s}${(a/1e21).toFixed(2)}Sx`;
        if (a >= 1e18) return `${s}${(a/1e18).toFixed(2)}Qi`;
        if (a >= 1e15) return `${s}${(a/1e15).toFixed(2)}Q`;
        if (a >= 1e12) return `${s}${(a/1e12).toFixed(2)}T`;
        if (a >= 1e9) return `${s}${(a/1e9).toFixed(2)}B`;
        if (a >= 1e6) return `${s}${(a/1e6).toFixed(1)}M`;
        if (a >= 1e3) return `${s}${(a/1e3).toFixed(0)}K`;
        return `${s}${Math.round(a)}`;
    };
    const fmtSignedMoney = n => `${n >= 0 ? "+" : ""}${fmtMoney(n)}`;
    const fmtGrams = g => {
        if (!Number.isFinite(g)) return "0";
        const s = g < 0 ? "-" : "", a = Math.abs(g);
        if (a >= 1e12) return `${s}${(a/1e12).toFixed(2)}T`;
        if (a >= 1e9) return `${s}${(a/1e9).toFixed(2)}B`;
        if (a >= 1e6) return `${s}${(a/1e6).toFixed(2)}M`;
        if (a >= 1e3) return `${s}${(a/1e3).toFixed(1)}K`;
        return `${s}${a.toFixed(0)}`;
    };
    const fmtShares = n => {
        if (!Number.isFinite(n)) return "0";
        const s = n < 0 ? "-" : "", a = Math.abs(n);
        if (a >= 1e6) return `${s}${(a/1e6).toFixed(2)}M`;
        if (a >= 1e3) return `${s}${(a/1e3).toFixed(1)}K`;
        if (a >= 10) return `${s}${a.toFixed(0)}`;
        if (a >= 0.001) return `${s}${a.toFixed(3)}`;
        return `${s}${a.toFixed(5)}`;
    };
    const fmtLeft = (t, now) => {
        if (!t || now >= t) return "جاهز⚡";
        const sec = Math.ceil((t - now)/1000);
        return `${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}`;
    };
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const isOnlineNow = () => (typeof navigator === "undefined" || navigator.onLine !== false);
    const shouldAbort = () => destroyed || !isRunning;

    function detectLiveGameStage() {
        const els = Array.from(document.querySelectorAll("button, div, span, p"));
        for (const el of els) {
            if (isInsideOverlay(el) || el.childElementCount > 4) continue;
            const t = (el.innerText || "").trim();
            if (!t || t.length > 100 || !t.includes("مرحلة")) continue;
            const m = t.match(/(?:ال)?مرحلة\s*(\d+)\s*(?:\/|من)\s*(\d+)/);
            if (m) {
                const s = parseInt(m[1], 10), tot = parseInt(m[2], 10) || 35;
                if (s >= 1 && s <= tot) return { stage: s, total: tot };
            }
        }
        return null;
    }

    function computeCurrentStageInfo(st) {
        const earned = st?.totalEarned || 0;
        const trades = st?.stats?.profitableTradesCount || 0;
        const lux = Object.values(st?.luxuryAssets || {}).filter(x => x && x.owned > 0).length;

        if (cachedLiveStage && earned < cachedLiveStage.earnedAtCache * 0.5) cachedLiveStage = null;
        const liveDet = detectLiveGameStage();
        if (liveDet) cachedLiveStage = { stage: liveDet.stage, total: liveDet.total, earnedAtCache: earned };

        let cur = STAGES_MAP[0], next = STAGES_MAP[1];
        for (let i = 0; i < STAGES_MAP.length; i++) {
            const m = STAGES_MAP[i];
            const ok = earned >= m.t && (!m.tr || trades >= m.tr) && (!m.lx || lux >= m.lx);
            if (ok) { cur = m; next = STAGES_MAP[i + 1] || null; }
            else { next = m; break; }
        }

        if (cachedLiveStage) {
            const matched = STAGES_MAP.find(m => m.s === cachedLiveStage.stage);
            const nextMatched = STAGES_MAP.find(m => m.s === cachedLiveStage.stage + 1) || null;
            return {
                cur: matched || { s: cachedLiveStage.stage, t: cur.t, n: `مرحلة ${cachedLiveStage.stage}` },
                next: nextMatched,
                total: cachedLiveStage.total,
                trades,
                lux
            };
        }
        return { cur, next, total: 35, trades, lux };
    }

    function recordBBEvent(tag, message, extra = "") {
        const line = `[${timeStr()}] [${tag}] ${message}${extra ? " | " + extra : ""}`;
        bbEvents.push(line);
        if (bbEvents.length > MAX_BB_EVENTS) bbEvents.shift();
    }

    // ==========================================
    // 3. رسم كابينة «التنين المجنح V13.7 — أولوية الترقيات المطلقة»
    // ==========================================
    const panel = document.createElement("div");
    panel.id = "egpBotPanel";
    panel.style.cssText = `
        position: fixed; top: 44px; left: 5px; right: 5px; z-index: 99999;
        background: linear-gradient(145deg, rgba(16,8,28,0.97), rgba(50,12,24,0.96));
        color: #f8fafc; border: 1.5px solid #f97316; border-radius: 12px;
        padding: 6px 7px; font-family: sans-serif; font-size: 9.2px;
        direction: rtl; box-shadow: 0 10px 34px rgba(249,115,22,0.36);
        line-height: 1.35;
    `;
    panel.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:2.5px; margin-bottom:4px;">
            <span style="color:#fb923c; white-space:nowrap; font-size:9.8px;">🐉 <b>التنين V13.7</b> <span id="v137StageTag" style="color:#fde047; font-size:8.4px; font-weight:bold;"></span> <span id="v137NetTag" style="font-size:8.3px; color:#4ade80;"></span></span>
            <div style="display:flex; gap:2.5px; align-items:center; flex-wrap:nowrap;">
                <button id="v137ReportBtn" style="background:linear-gradient(135deg,#0891b2,#0d9488); color:#fff; border:1px solid #5eead4; border-radius:5px; padding:2px 5px; font-size:8.1px; font-weight:bold;">تقرير📥</button>
                <button id="v137DragonBtn" style="background:linear-gradient(135deg,#d97706,#ea580c); color:#fff; border:1px solid #fde047; border-radius:5px; padding:2px 5px; font-size:8.1px; font-weight:bold;">طيارآلي🐉</button>
                <button id="v137DailyBtn" style="background:#9333ea; color:#fff; border:none; border-radius:5px; padding:2px 4.5px; font-size:8.1px; font-weight:bold;">هدايا🎁</button>
                <button id="v137ToggleBtn" style="background:#10b981; color:#fff; border:none; border-radius:5px; padding:2px 6px; font-size:8.2px; font-weight:bold;">شغال✅</button>
                <button id="v137ExpandBtn" style="background:#334155; color:#e2e8f0; border:1px solid #64748b; border-radius:5px; padding:1.5px 4.5px; font-size:8.2px;">🔼</button>
            </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(6,1fr); gap:3px; margin-bottom:4px;">
            <button id="v137WarBtn" style="background:#e11d48; color:#fff; border:none; border-radius:5px; padding:2.5px 2px; font-size:8.1px; font-weight:bold;">حرب⚔️</button>
            <button id="v137TargetsBtn" style="background:#be185d; color:#fff; border:none; border-radius:5px; padding:2.5px 2px; font-size:8.1px; font-weight:bold;">فرائس🎯</button>
            <button id="v137StockBtn" style="background:#0ea5e9; color:#fff; border:none; border-radius:5px; padding:2.5px 2px; font-size:8.1px; font-weight:bold;">بورصة📈</button>
            <button id="v137ArbBtn" style="background:#059669; color:#fff; border:none; border-radius:5px; padding:2.5px 2px; font-size:8.1px; font-weight:bold;">قناص🔄</button>
            <button id="v137ShieldBtn" style="background:#d97706; color:#fff; border:none; border-radius:5px; padding:2.5px 2px; font-size:8.1px; font-weight:bold;">ذهب🪙</button>
            <button id="v137CompBtn" style="background:#0284c7; color:#fff; border:none; border-radius:5px; padding:2.5px 2px; font-size:8.1px; font-weight:bold;">عقود🏢</button>
        </div>
        <div id="v137MainRow" style="background:rgba(0,0,0,0.45); border-radius:7px; padding:2.5px 6px; margin-bottom:3px; color:#fde68a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ⏳ جاري إطلاق التنين المجنح V13.7 (أولوية الترقيات المطلقة: حساب + شركات أولاً)...
        </div>
        <div id="v137Details" style="display:flex; flex-direction:column; gap:2.2px;">
            <div id="v137DragonRow" style="background:rgba(245,158,11,0.18); border:1px solid rgba(251,191,36,0.48); border-radius:7px; padding:2.2px 6px; color:#fef3c7;">🐉 الطيار الآلي: ...</div>
            <div id="v137VaultRow" style="background:rgba(168,85,247,0.16); border:1px solid rgba(192,132,252,0.42); border-radius:7px; padding:2.2px 6px; color:#f3e8ff;">🧰 الخزائن: ...</div>
            <div id="v137WarRow" style="background:rgba(244,63,94,0.14); border:1px solid rgba(244,63,94,0.36); border-radius:7px; padding:2.2px 6px; color:#ffe4e6;">⚔️ الحروب: ...</div>
            <div id="v137GoldRow" style="background:rgba(234,179,8,0.12); border:1px solid rgba(234,179,8,0.32); border-radius:7px; padding:2.2px 6px; color:#fef9c3;">🪙 ذهب 24: ...</div>
            <div id="v137StockRow" style="background:rgba(56,189,248,0.13); border:1px solid rgba(56,189,248,0.35); border-radius:7px; padding:2.2px 6px; color:#e0f2fe;">📈 وول ستريت: ...</div>
            <div id="v137CompRow" style="background:rgba(14,165,233,0.11); border:1px solid rgba(14,165,233,0.28); border-radius:7px; padding:2.2px 6px; color:#e0f2fe; display:flex; flex-wrap:wrap; gap:2px 6px; font-size:8.3px;">🏢 الشركات: ...</div>
            <div id="v137ProofRow" style="background:rgba(16,185,129,0.13); border:1px solid rgba(16,185,129,0.35); border-radius:7px; padding:2.2px 6px; color:#d1fae5;">📊 إثبات: ...</div>
            <div id="v137HistBox" style="background:rgba(2,6,23,0.75); border-radius:7px; padding:2.2px 6px; color:#cbd5e1; font-size:8.2px;">
                <div>▶ [${timeStr()}] 🐉 V13.7 انطلق! كل الترقيات (الحساب + الـ3 شركات) أولوية مطلقة قبل الذهب والبورصة!</div>
            </div>
        </div>
    `;
    document.body.appendChild(panel);

    const stageTagEl = document.getElementById("v137StageTag");
    const netTagEl = document.getElementById("v137NetTag");
    const mainRowEl = document.getElementById("v137MainRow");
    const dragonRowEl = document.getElementById("v137DragonRow");
    const vaultRowEl = document.getElementById("v137VaultRow");
    const warRowEl = document.getElementById("v137WarRow");
    const goldRowEl = document.getElementById("v137GoldRow");
    const stockRowEl = document.getElementById("v137StockRow");
    const compRowEl = document.getElementById("v137CompRow");
    const proofRowEl = document.getElementById("v137ProofRow");
    const histBoxEl = document.getElementById("v137HistBox");
    const detailsEl = document.getElementById("v137Details");

    function pushLog(msg) {
        const cleanMsg = String(msg || "");
        actionHistory.unshift(`[${timeStr()}] ${cleanMsg}`);
        if (actionHistory.length > 3) actionHistory.pop();
        histBoxEl.innerHTML = actionHistory
            .map((l, i) => `<div style="${i===0?'color:#f8fafc;font-weight:bold;':'color:#94a3b8;'} white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${i===0?'▶ ':'• '}${l}</div>`)
            .join("");

        const st = readState();
        if (st) {
            const info = calcPortfolio(st);
            const gP = Math.round(st.assets?.GOLD24?.price || 0);
            recordBBEvent("BOT", cleanMsg, `Bal=${fmtMoney(info.balance)}, NW=${fmtMoney(info.estNetWorth)}, GoldP=${gP}`);
        } else {
            recordBBEvent("BOT", cleanMsg);
        }
    }

    document.getElementById("v137ReportBtn").onclick = () => downloadBlackBoxTxt();
    document.getElementById("v137ToggleBtn").onclick = function() {
        isRunning = !isRunning;
        this.innerText = isRunning ? "شغال✅" : "واقف⏸️";
        this.style.background = isRunning ? "#10b981" : "#ef4444";
        pushLog(isRunning ? "🐉 تم استئناف التنين المجنح V13.7!" : "🛑 فرامل فورية! تم التوقف التام في 0ms.");
    };
    document.getElementById("v137DragonBtn").onclick = function() {
        dragonAutopilot = !dragonAutopilot;
        this.innerText = dragonAutopilot ? "طيارآلي🐉" : "يدوي⏸️";
        this.style.background = dragonAutopilot ? "linear-gradient(135deg,#d97706,#ea580c)" : "#475569";
        pushLog(dragonAutopilot ? "🐉 تفعيل الطيار الآلي الكامل!" : "⏸️ إيقاف الصرف التلقائي (تحويش فقط).");
    };
    document.getElementById("v137WarBtn").onclick = function() {
        warEnabled = !warEnabled;
        this.innerText = warEnabled ? "حرب⚔️" : "حرب⏸️";
        this.style.background = warEnabled ? "#e11d48" : "#475569";
        pushLog(warEnabled ? "⚔️ تفعيل حروب الشركات!" : "⏸️ إيقاف حروب الشركات.");
    };
    document.getElementById("v137TargetsBtn").onclick = () => openTargetsRadarModal();
    document.getElementById("v137StockBtn").onclick = function() {
        stocksEnabled = !stocksEnabled;
        this.innerText = stocksEnabled ? "بورصة📈" : "بورصة⏸️";
        this.style.background = stocksEnabled ? "#0ea5e9" : "#475569";
        pushLog(stocksEnabled ? "📈 قناص البورصة العالمية شغال!" : "⏸️ إيقاف شراء الأسهم.");
    };
    document.getElementById("v137ArbBtn").onclick = function() {
        arbitrageEnabled = !arbitrageEnabled;
        this.innerText = arbitrageEnabled ? "قناص🔄" : "قناص⏸️";
        this.style.background = arbitrageEnabled ? "#059669" : "#475569";
        pushLog(arbitrageEnabled ? "🔄 قناص قاع الدهب ومضاربة الريال شغال!" : "⏸️ إيقاف مضاربة الدهب (طوارئ الدرع فقط).");
    };
    document.getElementById("v137ShieldBtn").onclick = () => { manualCashHoldUntil = 0; forceShieldNow = true; pushLog("🪙 أمر يدوي: شراء ذهب 24 حالاً!"); };
    document.getElementById("v137CompBtn").onclick = () => { lastCompanyAttempt = 0; lastCompBuildAt = 0; companyCooldownMs = 35000; pushLog("🏢 أمر يدوي: ترقية وتطوير شركاتي فوراً!"); };
    document.getElementById("v137DailyBtn").onclick = () => { forceDailyNow = true; forceClanNow = true; pushLog("🎁 أمر يدوي: الهدايا والعجلة + خزنة وتبرع الكلان!"); };
    document.getElementById("v137ExpandBtn").onclick = function() {
        isExpanded = !isExpanded;
        detailsEl.style.display = isExpanded ? "flex" : "none";
        this.innerText = isExpanded ? "🔼" : "🔽";
    };

    // ==========================================
    // 4. مُصدّر الصندوق الأسود V13.7
    // ==========================================
    function downloadBlackBoxTxt() {
        const now = Date.now();
        const st = readState();
        const lines = [];
        const durSec = Math.max(1, Math.round((now - sessionStartMs) / 1000));
        const durMin = (durSec / 60).toFixed(1);

        lines.push("======================================================================");
        lines.push("   EGP EMPIRE — WINGED DRAGON V13.7 UPGRADES-FIRST AUDIT REPORT       ");
        lines.push("======================================================================");
        lines.push(`Session Start : ${new Date(sessionStartMs).toLocaleString("en-GB")} (${timeStr(sessionStartMs)})`);
        lines.push(`Export Time   : ${new Date(now).toLocaleString("en-GB")} (${timeStr(now)})`);
        lines.push(`Duration      : ${durMin} min (${durSec} sec) | Online=${isOnlineNow()}`);
        lines.push(`Dragon Modes  : Running=${isRunning} | Autopilot=${dragonAutopilot} | War=${warEnabled} | Stocks=${stocksEnabled} | GoldArb=${arbitrageEnabled}`);
        lines.push("");

        if (st) {
            const info = calcPortfolio(st);
            const war = analyzeCorporateWar(st);
            const stg = computeCurrentStageInfo(st);
            const g = st.assets?.GOLD24 || {};
            const bs = st.behaviorState || {};
            const s = startSnap || {
                bal: info.balance, nw: info.estNetWorth, earned: st.totalEarned || 0,
                goldG: g.owned || 0, goldP: g.price || 0, sarVal: info.sarVal,
                stocksVal: info.stocksVal, compVal: info.compPortVal,
                gems: st.gems || 0, clicks: st.stats?.totalClicks || 0,
                profTrades: st.stats?.profitableTradesCount || 0
            };

            const earnedDelta = (st.totalEarned || 0) - s.earned;
            const avgEarnedPerSec = earnedDelta / durSec;

            lines.push("================ [1. SESSION FINANCIAL SUMMARY] ================");
            lines.push(`Current Stage      : Stage ${stg.cur.s}/${stg.total} (${stg.cur.n}) -> Next: ${stg.next ? `Stage ${stg.next.s} @ ${fmtMoney(stg.next.t)}` : "MAX INFINITY"}`);
            lines.push(`Cash Balance       : Start ${fmtMoney(s.bal)}  ->  Now ${fmtMoney(info.balance)}  (Delta: ${fmtSignedMoney(info.balance - s.bal)})`);
            lines.push(`True Net Worth     : Start ${fmtMoney(s.nw)}  ->  Now ${fmtMoney(info.estNetWorth)}  (Delta: ${fmtSignedMoney(info.estNetWorth - s.nw)}) ${info.estNetWorth >= 45e12 ? "[⚠️ NEAR 50T ADMIN CAP!]" : ""}`);
            lines.push(`Liquid (Cash+Gold) : ${fmtMoney(info.balance + info.goldVal + info.sarVal)}`);
            lines.push(`Total Earned       : Start ${fmtMoney(s.earned)}  ->  Now ${fmtMoney(st.totalEarned || 0)}  (Delta: ${fmtSignedMoney(earnedDelta)})`);
            lines.push(`Avg Real Income    : ${fmtMoney(avgEarnedPerSec)} / sec  (${fmtMoney(avgEarnedPerSec * 60)} / min)`);
            lines.push(`Investment Shield  : ${info.investPct.toFixed(1)}%  |  Active Policy: ${st.financialPolicy || "balanced"}`);
            lines.push(`Gold24 Grams       : Start ${fmtGrams(s.goldG)}  ->  Now ${fmtGrams(g.owned || 0)}  (Delta: ${(g.owned || 0) - s.goldG >= 0 ? "+" : ""}${fmtGrams((g.owned || 0) - s.goldG)})`);
            lines.push(`Gold24 Price / Avg : Start ${Math.round(s.goldP)}  ->  Now ${Math.round(g.price || 0)}  (AvgBuy: ${Math.round(g.avgBuyPrice || 0)}, Phase: ${g.phase || "?"}[${g.phaseTicksLeft || 0}])`);
            lines.push(`Gold24 Value EGP   : ${fmtMoney(info.goldVal)}  |  SAR Parked: ${fmtMoney(info.sarVal)}`);
            lines.push(`Global Stocks Val  : Start ${fmtMoney(s.stocksVal)}  ->  Now ${fmtMoney(info.stocksVal)}  (Delta: ${fmtSignedMoney(info.stocksVal - s.stocksVal)})`);
            lines.push(`Player Comps Val   : Start ${fmtMoney(s.compVal)}  ->  Now ${fmtMoney(info.compPortVal)} (Founded: ${fmtMoney(info.foundedVal)} + Raids/Holdings: ${fmtMoney(info.raidedHoldingsVal)})`);
            lines.push(`Last Comp Div/sec  : ${lastKnownCompDivPerSec > 0 ? fmtMoney(lastKnownCompDivPerSec) + "/sec (Cap: 60M/sec)" : "Unknown until Companies tab visited"}`);
            lines.push(`Gems               : Start ${s.gems}  ->  Now ${st.gems || 0}  (Delta: ${(st.gems || 0) - s.gems >= 0 ? "+" : ""}${(st.gems || 0) - s.gems})`);
            lines.push(`Total Clicks       : Start ${s.clicks}  ->  Now ${st.stats?.totalClicks || 0}  (Delta: +${(st.stats?.totalClicks || 0) - s.clicks})`);
            lines.push(`Profitable Trades  : Start ${s.profTrades}  ->  Now ${stg.trades} / 75`);
            lines.push(`Vaults & DDA       : Progress=${bs.vaultClickProgress || 0}/500 | Pending=${(bs.pendingVaults || []).length}/6 | Slots=${(bs.vaultSlots || []).length}/3 | TotalOpened=${bs.dda?.totalVaultsOpened || 0} | ClanDaily=${bs.clanDailyBonusClaimedDayKey || "none"}`);
            lines.push(`Luxury Owned Count : ${stg.lux}/15 regular + ${(st.royalLuxuryIds || []).length} royal | AuctionBuff: ${st.activeAuctionBuff?.title || "None"}`);
            lines.push("");

            lines.push("================ [2. DRAGON AUTOPILOT VERIFIED COUNTERS] ================");
            lines.push(`Auto Upgrades: ${verifiedAutoUpgrades} | Luxuries: ${verifiedLuxBuys} | Comp Builds: ${verifiedCompUpgrades} | Auction Bids: ${verifiedAuctionBids}`);
            lines.push(`Gold Buys: ${verifiedGoldBuys} | Gold<->SAR Arb: ${verifiedArbCycles} | Stock Buys/Sells: ${verifiedStockBuys}/${verifiedStockSells}`);
            lines.push(`Contracts/Campaigns: ${verifiedContracts}/${verifiedCampaigns} | Kicks: ${verifiedKicks} | Fortifies: ${verifiedFortifies} | Raids: ${verifiedRaids}`);
            lines.push(`Vaults: ${verifiedVaults} | Clan Vaults: ${verifiedClanVaults} | Taxes: ${taxesPaid} | Missions: ${missionsClaimed} | Smart Events: ${smartEventsHandled} | Fevers: ${feverHits}`);
            lines.push("");

            lines.push("================ [3. ASSETS & GLOBAL STOCKS SNAPSHOT] ================");
            Object.entries(st.assets || {}).forEach(([id, a]) => {
                if (!a) return;
                const val = (a.owned || 0) * (a.price || 0);
                const pnl = a.avgBuyPrice > 0 ? (((a.price - a.avgBuyPrice) / a.avgBuyPrice) * 100).toFixed(1) + "%" : "N/A";
                lines.push(`ASSET  ${id.padEnd(7)} | Owned: ${fmtGrams(a.owned || 0).padEnd(9)} | Price: ${String(a.price || 0).padEnd(10)} | Avg: ${String(Math.round(a.avgBuyPrice || 0)).padEnd(8)} | Val: ${fmtMoney(val).padEnd(9)} | PnL: ${pnl.padEnd(7)} | Phase: ${a.phase || "?"}(${a.phaseTicksLeft || 0})`);
            });
            lines.push("----------------------------------------------------------------------");
            Object.values(st.companyStocks || {}).forEach(sk => {
                if (!sk) return;
                const val = (sk.ownedShares || 0) * (sk.price || 0);
                const pctBase = sk.basePrice > 0 ? Math.round((sk.price / sk.basePrice) * 100) + "%" : "?";
                const pnl = (sk.ownedShares > 0 && sk.avgBuyPrice > 0) ? (((sk.price - sk.avgBuyPrice) / sk.avgBuyPrice) * 100).toFixed(1) + "%" : "-";
                const lockedTag = (st.totalEarned || 0) < (STOCK_UNLOCK_EARNED[sk.ticker] || 0) && !(sk.ownedShares > 0) ? " [LOCKED]" : "";
                lines.push(`STOCK  ${(sk.ticker || sk.id).padEnd(7)} | Shares: ${fmtShares(sk.ownedShares || 0).padEnd(8)} | Price: ${fmtMoney(sk.price || 0).padEnd(8)} (${pctBase.padEnd(4)} base) | Val: ${fmtMoney(val).padEnd(9)} | PnL: ${pnl.padEnd(7)} | Phase: ${sk.phase || "?"}(${sk.phaseTicksLeft || 0})${lockedTag}`);
            });
            lines.push("");

            lines.push("================ [4. PLAYER COMPANIES & WARFARE SNAPSHOT] ================");
            const cache = readCachedCompanies();
            const myUid = cache?.ownerUid || localStorage.getItem("egp_empire_save_owner_uid_v1") || "";
            const myEnh = st.companyEnhancements || {};
            if (cache && Array.isArray(cache.list)) {
                lines.push("-- MY FOUNDED COMPANIES --");
                cache.list.filter(c => (myUid && c.founderId === myUid) || myEnh[c.companyId]).forEach(c => {
                    const thr = hostileThreshold(c.totalShares || 10000);
                    const enh = myEnh[c.companyId] || {};
                    const atk = c.hostileHolderId ? `UNDER ATTACK by ${c.hostileHolderName} (${c.hostileShares} sh, Kick=${fmtMoney(kickHostileCost(c))})` : "SAFE";
                    lines.push(`MY_COMP ${c.ticker.padEnd(6)} | ${c.name} | Price=${fmtMoney(c.sharePrice)} | Emp=${c.employees} | Prod=${c.productLv} Mkt=${c.marketingLv} Eff=${c.efficiencyLv} Leg=${c.legalLv} | HQ=${enh.hqLevel || 1} Br=${(enh.branches || []).length}/6 Ex=${(enh.executives || []).length}/3 | Rev/s=${fmtMoney(c.revenuePerSec)} | Avail=${c.availableShares}/${thr} | ${atk}`);
                });
                lines.push("-- TOP 5 AVAILABLE RAID TARGETS --");
                war.raidTargets.slice(0, 5).forEach((t, idx) => {
                    const bl = (failedRaidBlacklist.get(t.companyId) || 0) > now ? " [BLACKLISTED]" : "";
                    lines.push(`TARGET #${idx+1} ${t.ticker.padEnd(6)} | ${t.name} | Need=${t.neededShares} sh | Cost=${fmtMoney(t.estCost)} | Gain=${fmtMoney(t.estGainPerSec)}/s | Payback=${t.paybackMin.toFixed(1)}m${bl}`);
                });
            }
            lines.push("");
            lines.push("================ [5. PROJECTS OWNED] ================");
            lines.push(JSON.stringify(st.projectsOwned || {}));
            lines.push("");
        }

        lines.push(`================ [6. PERIODIC TIMELINE (EVERY 30s) - ${bbTimeline.length} ROWS] ================`);
        lines.push("TIME     | BAL      | NW       | EARN/S  | GOLD_G   | GOLD_P(PHASE) | SAR      | STOCKS   | COMPS    | SHLD | GEMS | EV");
        lines.push(...bbTimeline);
        lines.push("");
        lines.push(`================ [7. CHRONOLOGICAL EVENT & CASH-FLOW LOG - ${bbEvents.length} ENTRIES] ================`);
        lines.push(...bbEvents);

        const content = lines.join("\n");
        const sizeKB = (content.length / 1024).toFixed(1);
        const d = new Date(now);
        const stamp = `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}_${String(d.getHours()).padStart(2,"0")}${String(d.getMinutes()).padStart(2,"0")}${String(d.getSeconds()).padStart(2,"0")}`;
        const fname = `egp_dragon_v137_${stamp}.txt`;

        try {
            const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url; a.download = fname;
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) {} }, 10000);
            pushLog(`📥 تم تحميل تقرير التنين (${fname} · ${sizeKB} KB)!`);
        } catch (err) {
            pushLog(`⚠️ تعذّر تحميل الملف: ${err?.message || err}`);
        }
    }

    // ==========================================
    // 5. أدوات التحكم المعزولة + قفل الأمان الحديدي + فرامل 0ms
    // ==========================================
    const FORBIDDEN_KEYWORDS = [
        "💎", "تهرب", "توسع خطر", "إفلاس", "بيع للجنيه", "بيع الكل", "بيع الشركة",
        "تسجيل الخروج", "حذف", "إعادة ضبط", "إصدار أسهم",
        "ضخ خزينة", "استحواذ كامل", "تثبيت بالبورصة", "إنعاش", "يفتح المناقصات", "تخطي"
    ];

    function isInsideOverlay(el) {
        if (!el) return true;
        return Boolean(el.closest("#egpBotPanel") || el.closest("#egpTargetsModal") || el.closest("#eruda") || el.closest(".eruda-container") || el.closest("[class*='eruda']"));
    }
    function isForbiddenButton(btn) { const t = (btn.innerText || "").trim(); return FORBIDDEN_KEYWORDS.some(bad => t.includes(bad)); }
    function goToNavTab(tabName) {
        const b = Array.from(document.querySelectorAll("nav button")).find(x => !isInsideOverlay(x) && (x.innerText || "").trim().includes(tabName));
        if (b) { b.click(); return true; } return false;
    }
    function findInnerButtons(keyword, exact = false, allowSafeOnly = true) {
        return Array.from(document.querySelectorAll("button")).filter(b => {
            if (isInsideOverlay(b) || b.closest("nav") || b.disabled) return false;
            if (allowSafeOnly && isForbiddenButton(b)) return false;
            const r = b.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return false;
            const t = (b.innerText || "").replace(/\s+/g, " ").trim();
            return exact ? t === keyword : t.includes(keyword);
        });
    }
    function clickInnerButton(keyword, all = false, exact = false, allowSafeOnly = true) {
        const bs = findInnerButtons(keyword, exact, allowSafeOnly); if (!bs.length) return 0;
        if (all) { bs.forEach(b => b.click()); return bs.length; }
        bs[0].click(); return 1;
    }
    async function clickInnerButtonSeq(keyword, delayMs = 360, exact = false, auditLog = false) {
        const bs = findInnerButtons(keyword, exact); let count = 0;
        for (const b of bs) {
            if (shouldAbort()) break;
            if (b && !b.disabled && b.isConnected) {
                if (auditLog) recordBBEvent("BTN_CLICK", `(${currentBotTask}) "${(b.innerText || "").replace(/\s+/g, " ").trim().slice(0, 65)}"`);
                b.click(); count++;
                if (bs.length > 1) await sleep(delayMs);
            }
        }
        return count;
    }
    async function clickCompanySubTabsExact(exactLabels, delayMs = 180) {
        const labelSet = new Set(exactLabels);
        const bs = Array.from(document.querySelectorAll("button")).filter(b => {
            if (isInsideOverlay(b) || b.closest("nav") || b.disabled || isForbiddenButton(b)) return false;
            const r = b.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return false;
            const t = (b.innerText || "").replace(/\s+/g, " ").trim();
            if (t.length > 18 || t.includes("ج.م") || t.includes("Lv.") || t.includes("إيراد")) return false;
            return labelSet.has(t);
        });
        let count = 0;
        for (const b of bs) {
            if (shouldAbort()) break;
            if (b && !b.disabled && b.isConnected) { b.click(); count++; if (bs.length > 1) await sleep(delayMs); }
        }
        return count;
    }
    async function clickCardOrButtonSeq(titleKeyword, actionHints = ["بدء", "توقيع", "تنفيذ", "تفعيل", "إطلاق", "تمويل", "تشغيل"], delayMs = 380) {
        const direct = findInnerButtons(titleKeyword);
        if (direct.length > 0) {
            let cnt = 0;
            for (const b of direct) {
                if (shouldAbort()) break;
                if (b && !b.disabled && b.isConnected) {
                    const txt = (b.innerText || "").replace(/\s+/g, " ").trim();
                    if (txt.includes("موظف") || txt.includes("Lv.") || txt.includes("كفاءة") || txt.includes("المنتج") || txt.includes("يفتح المناقصات")) continue;
                    recordBBEvent("BTN_CLICK", `(${currentBotTask}/direct) "${txt.slice(0, 70)}"`);
                    b.click(); cnt++;
                    if (direct.length > 1) await sleep(delayMs);
                }
            }
            return cnt;
        }
        let clicked = 0; const clickedSet = new Set();
        const nodes = Array.from(document.querySelectorAll("div, span, h3, h4, p")).filter(el =>
            !isInsideOverlay(el) && !el.closest("nav") && el.childElementCount === 0 && (el.textContent || "").includes(titleKeyword)
        );
        for (const node of nodes) {
            if (shouldAbort()) break;
            let box = node.parentElement;
            for (let depth = 0; depth < 3 && box; depth++) {
                if (box.getBoundingClientRect().height > 240) break;
                const btns = Array.from(box.querySelectorAll("button")).filter(b =>
                    !isInsideOverlay(b) && !b.closest("nav") && !b.disabled && !isForbiddenButton(b) && !clickedSet.has(b)
                );
                const preferred = btns.find(b => {
                    const t = (b.innerText || "").replace(/\s+/g, " ").trim();
                    return actionHints.some(h => t.includes(h)) && !t.includes("موظف") && !t.includes("Lv.") && !t.includes("المنتج");
                });
                if (preferred && !preferred.disabled && preferred.isConnected) {
                    recordBBEvent("BTN_CLICK", `(${currentBotTask}/card:${titleKeyword}) "${(preferred.innerText || "").replace(/\s+/g, " ").trim().slice(0, 70)}"`);
                    preferred.click(); clickedSet.add(preferred); clicked++;
                    await sleep(delayMs); break;
                }
                box = box.parentElement;
            }
        }
        return clicked;
    }

    function findMainTapButton() {
        return Array.from(document.querySelectorAll("button")).find(b => {
            if (isInsideOverlay(b) || b.closest("nav") || b.disabled) return false;
            const r = b.getBoundingClientRect(); if (r.width < 120 || r.height < 40) return false;
            const t = (b.innerText || "").trim();
            return t.includes("اضغط للربح") || t.includes("اضغط بأقصى سرعة") || t.includes("للضغطة");
        }) || null;
    }
    function fireSmartTap(btn) {
        const r = btn.getBoundingClientRect();
        const cx = r.left + r.width * (0.25 + Math.random() * 0.5), cy = r.top + r.height * (0.25 + Math.random() * 0.5);
        const pk = Object.keys(btn).find(k => k.startsWith("__reactProps$")), props = pk ? btn[pk] : null;
        if (props && typeof props.onPointerDown === "function") {
            const ev = {
                type: "pointerdown", isTrusted: true, bubbles: true, cancelable: true, pointerId: 1, pointerType: "touch", isPrimary: true, button: 0, buttons: 1,
                clientX: cx, clientY: cy, pageX: cx, pageY: cy, screenX: cx, screenY: cy, target: btn, currentTarget: btn, timeStamp: performance.now(),
                preventDefault() {}, stopPropagation() {}, persist() {},
                nativeEvent: { isTrusted: true, pointerId: 1, pointerType: "touch", isPrimary: true, clientX: cx, clientY: cy, button: 0, buttons: 1 }
            };
            try {
                props.onPointerDown(ev);
                if (typeof props.onPointerUp === "function") setTimeout(() => { try { props.onPointerUp({ ...ev, type: "pointerup", buttons: 0 }); } catch (e) {} }, 16 + Math.floor(Math.random() * 14));
                return;
            } catch (e) {}
        }
        btn.click();
    }
    function readState() {
        try { const raw = JSON.parse(localStorage.getItem("egp_empire_save_v1")); return JSON.parse(decodeURIComponent(escape(atob(raw.p)))); } catch (e) { return null; }
    }
    function findInReactFiber(el, predicate, maxSteps = 75) {
        if (!el) return null;
        const fk = Object.keys(el).find(k => k.startsWith("__reactFiber$")); if (!fk) return null;
        let cur = el[fk], steps = 0;
        while (cur && steps < maxSteps) {
            const props = cur.memoizedProps;
            if (props && typeof props === "object") { const res = predicate(props); if (res !== null && res !== undefined) return res; }
            cur = cur.return; steps++;
        }
        return null;
    }

    // ==========================================
    // 6. 🐉 عقل التنين المجنح V13.7 (ترقيات الحساب + رادار ترقيات الشركات ذات الأولوية!)
    // ==========================================
    function pickBestDragonUpgrade(st, infoOpt = null) {
        const owned = st.projectsOwned || {};
        const earned = st.totalEarned || 0;
        if (earned < 150) return null;

        const critChance = 0.05 * (owned.special_crit_clicks || 0);
        const critMult = 3 + 0.5 * (owned.special_crit_multiplier || 0);
        const autoClicks = 0.45 * (owned.special_auto_clicker || 0);
        const passiveSyn = 1 + 0.05 * (owned.special_passive_synergy || 0);
        const policyClickMult = st.financialPolicy === "aggressive" ? 1.2 : (st.financialPolicy === "tax_shelter" ? 0.85 : 1.0);
        const avgClickRate = (10 + autoClicks) * (1 + critChance * (critMult - 1)) * 1.45 * policyClickMult;

        let curBaseClick = 1, curPassive = 0, passiveLevelsTotal = 0;
        for (const item of PROJECTS_META) {
            const lv = owned[item.id] || 0;
            if (lv <= 0) continue;
            if (item.cat === "click") curBaseClick += item.clickBonus * lv;
            if (item.cat === "project") { curPassive += item.inc * lv * passiveSyn; passiveLevelsTotal += lv; }
        }
        const estCurIncomePerSec = Math.max(10, curBaseClick * avgClickRate + curPassive);
        const info = infoOpt || calcPortfolio(st);
        const liquidNow = info.balance + info.goldVal + info.sarVal;

        const normalCands = [];
        for (const item of PROJECTS_META) {
            if (item.cat === "special") continue;
            const lv = owned[item.id] || 0;
            const unlocked = (earned >= item.unlock) || lv > 0 || item.id === "click_boost";
            if (!unlocked) continue;
            const cost = projectCost(item, lv);
            if (!Number.isFinite(cost) || cost <= 0) continue;

            const addedPerSec = item.cat === "click" ? (item.clickBonus * avgClickRate) : (item.inc * passiveSyn);
            if (item.id !== "click_imperial_desk" && addedPerSec < estCurIncomePerSec * 0.004) continue;

            const paybackSec = cost / Math.max(1e-6, addedPerSec);
            normalCands.push({ ...item, lv, cost, addedPerSec, paybackSec });
        }
        normalCands.sort((a, b) => a.paybackSec - b.paybackSec);
        let bestNormal = normalCands[0] || null;

        if (bestNormal && (bestNormal.cost - liquidNow) / estCurIncomePerSec > 300) {
            const stepping = normalCands.find(c =>
                c.id !== bestNormal.id &&
                c.cat === "click" &&
                c.cost <= bestNormal.cost * 0.18 &&
                c.addedPerSec >= estCurIncomePerSec * 0.12 &&
                c.paybackSec <= 240
            );
            if (stepping) bestNormal = stepping;
        }

        let bestSpecial = null;
        for (const item of PROJECTS_META) {
            if (item.cat !== "special") continue;
            if (item.id === "special_passive_synergy" && passiveLevelsTotal < 3 && earned < 50e9) continue;
            const lv = owned[item.id] || 0;
            if (lv >= item.maxLv) continue;
            if (earned < item.unlock && lv === 0) continue;
            const cost = projectCost(item, lv);
            if (!bestSpecial || cost < bestSpecial.cost) {
                bestSpecial = { ...item, lv, cost, paybackSec: cost / Math.max(1, estCurIncomePerSec * 0.35) };
            }
        }

        let chosen = bestNormal;
        const isBrandNewClickTier = Boolean(bestNormal && bestNormal.cat === "click" && bestNormal.lv === 0);
        if (bestSpecial) {
            const newTierTooFar = isBrandNewClickTier && ((bestNormal.cost - liquidNow) / estCurIncomePerSec > 300) && (bestSpecial.cost <= bestNormal.cost * 0.22);
            const cheapEnough = !bestNormal
                || (!isBrandNewClickTier && (bestSpecial.cost <= bestNormal.cost * 1.15 || (bestNormal.paybackSec > 90 && bestSpecial.cost <= estCurIncomePerSec * 75)))
                || newTierTooFar;
            if (cheapEnough) chosen = bestSpecial;
        }
        if (!chosen) return null;

        const earlyGoldTrapped = earned < 5e6 && info.goldVal >= Math.max(30e3, chosen.cost * 0.5);
        const needsLiquidate = chosen.id === "click_imperial_desk" || earlyGoldTrapped || chosen.cost >= Math.max(1e6, info.estNetWorth * 0.25);
        return { ...chosen, needsLiquidate };
    }

    // 🏢 رادار ترقيات الشركات الحي (يحسب أرخص وأهم ترقية شركات قادمة لإعطائها الأولوية قبل الذهب والبورصة!)
    function computeNextCompanyUpgradePlan(st) {
        const earned = st?.totalEarned || 0;
        if (earned < 15e6) return { needed: false, cost: Infinity, label: "" };

        const myEnh = st?.companyEnhancements || {};
        const cache = readCachedCompanies();
        const myUid = cache?.ownerUid || localStorage.getItem("egp_empire_save_owner_uid_v1") || "";
        const myComps = (cache && Array.isArray(cache.list))
            ? cache.list.filter(c => c && !c.isBankrupt && ((myUid && c.founderId === myUid) || myEnh[c.companyId]))
            : [];

        // 1. لو عندنا أقل من 3 شركات -> تأسيس شركة طاقة شمسية جديدة أولوية!
        const knownCount = Math.max(myComps.length, Object.keys(myEnh).length);
        if (knownCount < 3) {
            return { needed: true, cost: 11e6, label: `تأسيس شركة #${knownCount + 1}`, isFastTrack: true };
        }
        if (myComps.length === 0) return { needed: false, cost: Infinity, label: "" };

        let best = null;
        const consider = (cost, label, isFastTrack = false) => {
            if (!Number.isFinite(cost) || cost <= 0) return;
            if (!best || (isFastTrack && !best.isFastTrack) || (isFastTrack === best.isFastTrack && cost < best.cost)) {
                best = { needed: true, cost, label, isFastTrack };
            }
        };

        for (const c of myComps) {
            const enh = myEnh[c.companyId] || {};
            const secBase = SECTOR_COST_MAP[c.sectorId] || 1e7;

            // Fast-Track فوري: 28 موظف + Prod Lv.5 لفتح المناقصات السيادية الكبرى!
            if ((c.employees || 1) < 28) consider(Math.max(150e3, (c.employees || 1) * 120e3), `موظفين ${c.ticker}`, true);
            if ((c.productLv || 1) < 5) consider(Math.max(150e3, (c.sharePrice || 1000) * 80 * Math.pow(1.3, c.productLv || 1)), `منتج ${c.ticker}`, true);

            // الـ 3 مديرين تنفيذيين (CFO / CMO / CTO)
            const execs = enh.executives || [];
            for (const ex of ALL_EXEC_ROLES) {
                if (!execs.includes(ex.role)) { consider(secBase * ex.mult, `${ex.role.toUpperCase()} ${c.ticker}`, false); break; }
            }

            // الـ 6 فروع إقليمية
            const branches = enh.branches || [];
            const nextBr = ALL_BRANCHES.find(b => !branches.includes(b.id));
            if (nextBr) consider(secBase * nextBr.mult, `فرع ${nextBr.city}`, false);

            // المقر HQ حتى Lv.5
            const hqLv = enh.hqLevel || 1;
            if (hqLv < 5) consider(secBase * (HQ_MULTS[hqLv] || 52), `مقر Lv.${hqLv + 1} ${c.ticker}`, false);

            // الأقسام المفيدة فقط: كفاءة<=10 | قانون<=10 | منتج<=50 | تسويق<=50
            const depChecks = [
                { k: "efficiencyLv", max: 10, n: "كفاءة" },
                { k: "legalLv", max: 10, n: "قانون" },
                { k: "productLv", max: 50, n: "منتج" },
                { k: "marketingLv", max: 50, n: "تسويق" }
            ];
            for (const d of depChecks) {
                const lv = c[d.k] || 1;
                if (lv < d.max) {
                    const estC = Math.max(80e3, (c.sharePrice || 1000) * 80 * Math.pow(1.22, lv));
                    consider(estC, `${d.n} ${c.ticker}`, false);
                }
            }

            // موظفين حتى 500
            if ((c.employees || 1) < 500) {
                consider(Math.max(250e3, (c.employees || 1) * 350e3), `توسع موظفين ${c.ticker}`, false);
            }
        }
        return best || { needed: false, cost: Infinity, label: "" };
    }

    async function executeDragonAutoUpgrade(initialTarget, liquidateGoldFirst = false) {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "dragon_upgrade";
        try {
            if (liquidateGoldFirst) {
                pushLog(`🐉💰 تسييل ذكي للدهب لفتح ${initialTarget.name} Lv.${initialTarget.lv + 1} (${fmtMoney(initialTarget.cost)})!`);
                if (!goToNavTab("الأسواق")) return;
                await sleep(650); if (shouldAbort()) return;
                clickInnerButton("الذهب والعملات"); await sleep(340); if (shouldAbort()) return;
                clickInnerButton("ذهب 24"); await sleep(340); if (shouldAbort()) return;
                if (!clickInnerButton("بيع للجنيه", false, false, false)) { goToNavTab("الضغط"); return; }
                await sleep(750); if (shouldAbort()) return;
            }

            if (!goToNavTab("الترقيات")) return;
            await sleep(700); if (shouldAbort()) return;

            let boughtInTrip = 0;
            for (let burst = 0; burst < 5; burst++) {
                if (shouldAbort()) break;
                const stLive = readState(); if (!stLive) break;
                const target = burst === 0 ? initialTarget : pickBestDragonUpgrade(stLive);
                if (!target) break;

                const earned = stLive.totalEarned || 0;
                const safeReserve = (burst === 0 || earned < 5e6) ? 0 : Math.min((stLive.balance || 0) * 0.08, 5e9);
                if ((stLive.balance || 0) < target.cost + safeReserve) {
                    if (burst === 0) pushLog(`⚠️ الكاش (${fmtMoney(stLive.balance || 0)}) لم يكفِ ${fmtMoney(target.cost)} — هدنة 60ث!`);
                    break;
                }

                const lvBefore = stLive.projectsOwned?.[target.id] || 0;
                if (burst === 0) pushLog(`🐉⚡ شراء آلي: ${target.name} Lv.${lvBefore + 1} (${fmtMoney(target.cost)})...`);

                let fired = false;
                const upgNodes = Array.from(document.querySelectorAll("main button, section button")).filter(b => !isInsideOverlay(b) && !b.closest("nav"));
                for (let i = 0; i < Math.min(upgNodes.length, 30); i++) {
                    const props = findInReactFiber(upgNodes[i], p => (typeof p.onBuyProject === "function") ? p : null, 30);
                    if (props) { try { props.onBuyProject(target.id); fired = true; } catch (e) {} break; }
                }
                if (!fired && !shouldAbort()) {
                    const titleNode = Array.from(document.querySelectorAll("div, span, h3, h4, p")).find(el =>
                        !isInsideOverlay(el) && !el.closest("nav") && el.childElementCount === 0 && (el.textContent || "").includes(target.name)
                    );
                    if (titleNode) {
                        let box = titleNode.parentElement;
                        for (let d = 0; d < 4 && box; d++) {
                            const btn = Array.from(box.querySelectorAll("button")).find(b => !b.disabled && !isForbiddenButton(b) && (b.innerText || "").includes("ج.م"));
                            if (btn) { btn.click(); fired = true; break; }
                            box = box.parentElement;
                        }
                    }
                }
                if (!fired) break;

                await sleep(500);
                const lvAfter = readState()?.projectsOwned?.[target.id] || lvBefore;
                if (lvAfter > lvBefore) {
                    boughtInTrip++;
                    verifiedAutoUpgrades++;
                    pushLog(`🔥🐉 ترقية مؤكدة #${verifiedAutoUpgrades}: ${target.name} -> Lv.${lvAfter}!`);
                } else {
                    break;
                }
            }

            lastAutoUpgradeAt = boughtInTrip > 0 ? Date.now() : (Date.now() + 50000);
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(320); }
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function executeDragonAutoLuxury() {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "dragon_luxury"; lastLuxuryCheckAt = Date.now();
        try {
            const profBtn = document.querySelector('button[aria-label="بروفايلي وسوق الممتلكات"]');
            if (!profBtn) return;
            profBtn.click(); await sleep(800); if (shouldAbort()) return;
            clickInnerButton("سوق الفخامة"); await sleep(550); if (shouldAbort()) return;

            const dlg = Array.from(document.querySelectorAll(".fixed")).filter(d => !isInsideOverlay(d)).find(d => (d.innerText || "").includes("سوق الفخامة") || (d.innerText || "").includes("ممتلكات الملوك"));
            if (dlg) {
                const props = findInReactFiber(dlg.querySelector("button") || dlg, p => (typeof p.onBuyLuxury === "function" && p.myLuxuryAssets) ? p : null, 45);
                if (props) {
                    const stNow = readState(), bal = stNow?.balance || 0;
                    const assets = Object.values(stNow?.luxuryAssets || props.myLuxuryAssets || {}).filter(a => a && a.id && (a.price || a.basePrice) > 0);
                    const ownedCount = assets.filter(a => (a.owned || 0) > 0).length;
                    const unowned = assets.filter(a => !(a.owned > 0)).sort((a, b) => (a.price || a.basePrice) - (b.price || b.basePrice));
                    let boughtHere = 0, budget = bal * 0.04;
                    for (const item of unowned) {
                        if (shouldAbort() || (ownedCount + boughtHere) >= 15) break;
                        const p = item.price || item.basePrice;
                        if (p <= budget) {
                            props.onBuyLuxury(item.id);
                            budget -= p; boughtHere++; verifiedLuxBuys++;
                            await sleep(320);
                        } else break;
                    }
                    if (boughtHere > 0) pushLog(`🏎️🐉 اشترينا +${boughtHere} أصل كماليات آلياً (${ownedCount + boughtHere}/15)!`);
                }
                const closeBtn = Array.from(dlg.querySelectorAll("button")).find(b => b.getAttribute("aria-label") === "إغلاق" || (b.innerText || "").trim() === "إغلاق");
                if (closeBtn) closeBtn.click(); else dlg.click();
            }
            await sleep(350);
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function executeDragonAutoPolicy(desiredPolicy) {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "dragon_policy"; lastPolicyCheckAt = Date.now();
        try {
            const stageTrigger = Array.from(document.querySelectorAll("button")).find(b => {
                if (isInsideOverlay(b) || b.closest("nav") || b.disabled) return false;
                const t = (b.innerText || "").trim();
                return t.includes("مرحلة ") || t.includes("الضرائب") || t.includes("شريحة");
            });
            if (!stageTrigger) return;
            stageTrigger.click(); await sleep(750); if (shouldAbort()) return;
            const dlg = Array.from(document.querySelectorAll(".fixed")).filter(d => !isInsideOverlay(d)).find(d => (d.innerText || "").includes("مراحل اللعبة والضرائب الذكية"));
            if (dlg) {
                const props = findInReactFiber(dlg.querySelector("button") || dlg, p => (typeof p.onSelectPolicy === "function") ? p : null, 45);
                if (props) {
                    const res = props.onSelectPolicy(desiredPolicy);
                    if (res && res.ok) pushLog(`⚖️🐉 ضبط السياسة المالية آلياً على «${desiredPolicy}»!`);
                }
                await sleep(350);
                const closeBtn = Array.from(dlg.querySelectorAll("button")).find(b => b.getAttribute("aria-label") === "إغلاق");
                if (closeBtn) closeBtn.click();
            }
            await sleep(300);
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function executeDragonAuctionSniper() {
        if (!isOnlineNow() || shouldAbort()) return;
        isBusy = true; currentBotTask = "dragon_auction"; lastAuctionCheckAt = Date.now();
        try {
            if (!goToNavTab("الضغط")) return;
            await sleep(450); if (shouldAbort()) return;
            const enterBtn = Array.from(document.querySelectorAll("button")).find(b => {
                if (isInsideOverlay(b) || b.closest("nav") || b.disabled) return false;
                if ((b.innerText || "").trim() !== "دخول") return false;
                let p = b.parentElement;
                for (let i = 0; i < 4 && p; i++) { if ((p.innerText || "").includes("المزاد الإمبراطوري")) return true; p = p.parentElement; }
                return false;
            });
            if (!enterBtn) return;
            enterBtn.click(); await sleep(950); if (shouldAbort()) return;
            const dlg = document.querySelector('[aria-label="دار المزادات"]');
            if (dlg) {
                const props = findInReactFiber(dlg.querySelector("button") || dlg, p => (typeof p.onPlaceBid === "function" && p.eligibleTier && p.auctionsByTier) ? p : null, 45);
                if (props && props.schedule?.isLive) {
                    const tier = props.eligibleTier, auc = props.auctionsByTier?.[tier], minBid = props.minNextBidByTier?.[tier] || 0;
                    const isAlreadyLeader = props.userId && auc?.highestBidderId === props.userId;
                    const maxSafeBid = Math.min((readState()?.balance || 0) * 0.03, 5e9);
                    if (!isAlreadyLeader && minBid > 0 && minBid <= maxSafeBid && !shouldAbort()) {
                        if (await props.onPlaceBid(tier, minBid)) {
                            verifiedAuctionBids++; smartEventsHandled++;
                            pushLog(`🔨👑 قناص المزاد زايد بنجاح على تحفة النخبة (${fmtMoney(minBid)})!`);
                        }
                        await sleep(600);
                    }
                }
                const closeBtn = Array.from(dlg.querySelectorAll("button")).find(b => b.getAttribute("aria-label") === "إغلاق" || (b.innerText || "").trim() === "إغلاق");
                if (closeBtn) closeBtn.click();
            }
            await sleep(350);
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    // ==========================================
    // 7. 🧰 محطّم ومدير خزائن الكنز عبر React Fiber المباشر
    // ==========================================
    function isVaultModalOpen() {
        return Boolean(
            document.querySelector('[aria-label="اضغط على الخزنة لفتحها"]') ||
            findInnerButtons("استلام الجائزة والمتابعة").some(b => !(b.closest(".fixed")?.innerText || "").includes("عجلة الحظ"))
        );
    }

    function findVaultTrayFiberProps() {
        const nodes = Array.from(document.querySelectorAll("main button, section button, main > div > div")).filter(el => !isInsideOverlay(el) && !el.closest("nav"));
        for (let i = 0; i < Math.min(nodes.length, 45); i++) {
            const props = findInReactFiber(nodes[i], p => (
                typeof p.onOpenNextPendingVault === "function" &&
                typeof p.onStartVaultSlot === "function" &&
                typeof p.onClaimReadyVaultSlot === "function"
            ) ? p : null, 30);
            if (props) return props;
        }
        return null;
    }

    function handleVaultModalIfVisible() {
        const vaultEl = document.querySelector('[aria-label="اضغط على الخزنة لفتحها"]');
        const claimBtn = findInnerButtons("استلام الجائزة والمتابعة").find(b => !(b.closest(".fixed")?.innerText || "").includes("عجلة الحظ")) || null;
        if (!vaultEl && !claimBtn) {
            if (vaultTapTimer) { clearInterval(vaultTapTimer); vaultTapTimer = null; }
            return false;
        }
        if (claimBtn && Date.now() - lastVaultAction > 850) {
            const overlay = claimBtn.closest(".fixed"), txt = (overlay?.innerText || "").replace(/\s+/g, " ");
            const gemMatch = txt.match(/جواهر نادرة\s*\+?(\d+)/), goldMatch = txt.match(/سبائك ذهب 24\s*\+?([\d.,]+)/), multMatch = txt.match(/×([\d.]+)/);
            claimBtn.click(); lastVaultAction = Date.now(); verifiedVaults++; smartEventsHandled++;
            pushLog(`🧰💥 خزنة كنز (#${verifiedVaults})${gemMatch ? ` +${gemMatch[1]}💎` : ""}${goldMatch ? ` +${goldMatch[1]}جم` : ""}${multMatch ? ` ×${multMatch[1]}` : ""}!`);
            if (vaultTapTimer) { clearInterval(vaultTapTimer); vaultTapTimer = null; }
            return true;
        }
        if (vaultEl && !vaultTapTimer) {
            vaultTapTimer = setInterval(() => {
                if (destroyed || !isRunning) { clearInterval(vaultTapTimer); vaultTapTimer = null; return; }
                const liveClaim = findInnerButtons("استلام الجائزة والمتابعة").find(b => !(b.closest(".fixed")?.innerText || "").includes("عجلة الحظ"));
                if (liveClaim) { handleVaultModalIfVisible(); return; }
                const liveVault = document.querySelector('[aria-label="اضغط على الخزنة لفتحها"]');
                if (!liveVault) { clearInterval(vaultTapTimer); vaultTapTimer = null; return; }
                const pk = Object.keys(liveVault).find(k => k.startsWith("__reactProps$")), props = pk ? liveVault[pk] : null;
                if (props && typeof props.onKeyDown === "function") { try { props.onKeyDown({ key: "Enter", preventDefault() {}, stopPropagation() {} }); return; } catch (e) {} }
                const overlay = liveVault.closest(".fixed");
                if (overlay) {
                    const opk = Object.keys(overlay).find(k => k.startsWith("__reactProps$")), oprops = opk ? overlay[opk] : null;
                    if (oprops && typeof oprops.onPointerDown === "function") { try { oprops.onPointerDown({ isPrimary: true, preventDefault() {}, stopPropagation() {} }); return; } catch (e) {} }
                }
                liveVault.click();
            }, 160);
        }
        return true;
    }

    function manageFreeVaultsAndSlots(st, now) {
        if (!st || now - lastVaultTriggerAt < 4500 || isVaultModalOpen()) return false;
        const bs = st.behaviorState || {}, pending = Array.isArray(bs.pendingVaults) ? bs.pendingVaults : [], slots = Array.isArray(bs.vaultSlots) ? bs.vaultSlots : [];
        const readySlot = slots.find(sl => sl && sl.unlockAtMs > 0 && now >= sl.unlockAtMs);
        const activeCountdown = slots.some(sl => sl && sl.unlockAtMs > now);
        const idleSlot = !activeCountdown ? slots.find(sl => sl && (!sl.unlockAtMs || sl.unlockAtMs === 0)) : null;
        if (pending.length === 0 && !readySlot && !idleSlot) return false;
        const vp = findVaultTrayFiberProps();
        if (vp) {
            if (pending.length > 0) { vp.onOpenNextPendingVault(); lastVaultTriggerAt = now; pushLog(`🧰⚡ فتح مباشر لخزنة حظ جاهزة (${pending.length})!`); return true; }
            if (readySlot) { vp.onClaimReadyVaultSlot(readySlot.id); lastVaultTriggerAt = now; pushLog(`🧰🏆 استلام خانة خزنة مكتملة (${readySlot.tier})!`); return true; }
            if (idleSlot) { vp.onStartVaultSlot(idleSlot.id); lastVaultTriggerAt = now; pushLog(`⏳ تشغيل عداد خانة خزنة (${idleSlot.tier}) مجاناً!`); return true; }
        }
        return false;
    }

    // ==========================================
    // 8. محرك حروب وتأسيس وتطوير الشركات الكامل (رشاش 15 تطوير + ميزانية 85% + كاشف دوال ذكي!)
    // ==========================================
    function readCachedCompanies() {
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!k || k.includes("save") || k.includes("auction")) continue;
                const raw = localStorage.getItem(k);
                if (!raw || raw.length < 30 || raw[0] !== "{") continue;
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.list) && parsed.list.length > 0 && parsed.list[0].companyId) {
                    return { ownerUid: parsed.ownerUid || "", fetchedAt: parsed.fetchedAt || 0, list: parsed.list };
                }
            }
        } catch (e) {}
        return null;
    }
    function getCompaniesFiberProps() {
        const anchors = Array.from(document.querySelectorAll("button")).filter(b => !isInsideOverlay(b) && !b.closest("nav") && ((b.innerText||"").includes("شركاتي") || (b.innerText||"").includes("بورصة اللاعبين") || (b.innerText||"").includes("المقر والأسهم") || (b.innerText||"").includes("العمليات")));
        for (const el of anchors) {
            const found = findInReactFiber(el, props => (props && Array.isArray(props.companies) && typeof props.onBuyShares === "function" && typeof props.onBuybackHostile === "function") ? props : null);
            if (found) {
                if (typeof found.dividendPerSec === "number") lastKnownCompDivPerSec = found.dividendPerSec;
                if (!loggedCompPropsOnce) {
                    loggedCompPropsOnce = true;
                    const fnKeys = Object.keys(found).filter(k => typeof found[k] === "function");
                    recordBBEvent("COMP_PROPS", `Handlers: ${fnKeys.join(", ")}`);
                }
                return found;
            }
        }
        return null;
    }

    const hostileThreshold = totalShares => Math.ceil(Math.max(100, Math.floor(Math.max(100, totalShares) * 0.4)) * 0.51);
    const kickHostileCost = c => Math.max(15e4, Math.round(Math.max(1, Math.floor(c.hostileShares || hostileThreshold(c.totalShares))) * (c.sharePrice || 100) * 1.15));
    function estimateBuySharesCost(sharePrice, qty, totalShares) {
        const i = Math.max(10, Math.round(sharePrice || 10)), o = Math.max(100, totalShares || 10000), d = Math.max(1, Math.floor(qty));
        const u = (0.75 / o) * d, p = Math.exp(u), execPrice = i * (u > 1e-6 ? (p - 1) / u : 1);
        return Math.max(10, Math.round(d * execPrice * 1.025));
    }

    function analyzeCorporateWar(st) {
        const cache = readCachedCompanies();
        if (!cache || !cache.list.length) return { ready: false, underAttack: [], needsFortify: [], raidTargets: [], myUid: "" };
        const myUid = cache.ownerUid || localStorage.getItem("egp_empire_save_owner_uid_v1") || "";
        const holdings = st?.playerCompanyHoldings || {}, myEnhIds = new Set(Object.keys(st?.companyEnhancements || {}));
        const underAttack = [], needsFortify = [], raidTargets = [];

        for (const c of cache.list) {
            if (!c || c.isBankrupt) continue;
            const isMine = (myUid && c.founderId === myUid) || myEnhIds.has(c.companyId);
            const thr = hostileThreshold(c.totalShares || 10000);
            if (isMine) {
                if (c.hostileHolderId && c.hostileHolderId !== c.founderId && (c.hostileShares || 0) >= thr) {
                    underAttack.push({ ...c, kickCost: kickHostileCost(c), threshold: thr });
                } else if ((c.availableShares || 0) >= thr && (c.totalShares || 0) > 2000) {
                    const estStepCost = Math.round(Math.min(250, c.availableShares) * (c.sharePrice || 100) * 1.15);
                    needsFortify.push({ ...c, threshold: thr, sharesToCancel: (c.availableShares - thr) + 1, estStepCost });
                }
            } else {
                const myShares = Math.max(0, Math.floor(holdings[c.companyId]?.shares || 0));
                if (myUid && c.hostileHolderId === myUid && myShares >= thr) continue;
                const targetShares = Math.max(thr, (c.hostileShares || 0) + 1);
                const neededShares = Math.max(0, targetShares - myShares);
                if (neededShares <= 0 || (c.availableShares || 0) < neededShares) continue;
                const rev = Math.min(25e6, Math.max(0, c.revenuePerSec || 0));
                if (rev < 5e5) continue;
                const estCost = estimateBuySharesCost(c.sharePrice, neededShares, c.totalShares);
                const finalShareRatio = Math.min(0.4, (myShares + neededShares) / Math.max(100, c.totalShares));
                const estGainPerSec = rev * ((c.dividendRate || 0.25) * finalShareRatio + 0.105);
                if (estGainPerSec <= 0) continue;
                raidTargets.push({ ...c, neededShares, estCost, estGainPerSec, paybackMin: estCost / (estGainPerSec * 60), threshold: thr });
            }
        }
        underAttack.sort((a, b) => a.kickCost - b.kickCost);
        needsFortify.sort((a, b) => a.estStepCost - b.estStepCost);
        raidTargets.sort((a, b) => {
            const aOne = (a.neededShares <= 5000 && a.paybackMin <= 25 && a.estGainPerSec >= 1e6) ? 0 : 1;
            const bOne = (b.neededShares <= 5000 && b.paybackMin <= 25 && b.estGainPerSec >= 1e6) ? 0 : 1;
            if (aOne !== bOne) return aOne - bOne;
            return a.paybackMin - b.paybackMin;
        });
        return { ready: true, myUid, underAttack, needsFortify, raidTargets };
    }

    function openTargetsRadarModal() {
        const old = document.getElementById("egpTargetsModal"); if (old) { old.remove(); return; }
        const st = readState(), war = analyzeCorporateWar(st), bal = st?.balance || 0, now = Date.now();
        const modal = document.createElement("div"); modal.id = "egpTargetsModal";
        modal.style.cssText = `position:fixed; top:135px; left:8px; right:8px; max-height:68vh; overflow-y:auto; z-index:100001; background:rgba(9,13,28,0.98); color:#f8fafc; border:2px solid #f97316; border-radius:14px; padding:10px; font-family:sans-serif; font-size:10px; direction:rtl; box-shadow:0 15px 40px rgba(0,0,0,0.95);`;

        const rowsHtml = (!war.ready || war.raidTargets.length === 0)
            ? `<div style="padding:12px; text-align:center; color:#cbd5e1;">لا توجد فرائس متاحة حالياً. دوس <b>عقود🏢</b> لتحديث القائمة!</div>`
            : war.raidTargets.slice(0, 8).map((t, idx) => {
                const isBl = (failedRaidBlacklist.get(t.companyId) || 0) > now;
                const oneBadge = t.neededShares <= 5000 ? `<span style="color:#4ade80;">⚡ضغطة</span>` : `<span style="color:#fbbf24;">(${Math.ceil(t.neededShares/5000)}×)</span>`;
                return `<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; background:rgba(255,255,255,0.05); border:1px solid ${isBl?'#64748b':'rgba(249,115,22,0.32)'}; border-radius:9px; padding:6px 7px; margin-bottom:5px; opacity:${isBl?0.6:1};">
                    <div style="min-width:0; flex:1;">
                        <div style="font-weight:bold; color:#fde047; font-size:10.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">#${idx+1} ${t.name} (${t.ticker}) ${oneBadge} ${isBl?'⛔مستبعد':''}</div>
                        <div style="color:#cbd5e1; font-size:9px; margin-top:2px;">تكلفة: <b style="color:#fff;">${fmtMoney(t.estCost)}</b> (${t.neededShares} سهم) · عائد: <b style="color:#4ade80;">+${fmtMoney(t.estGainPerSec)}/ث</b> · استرداد: <b style="color:#38bdf8;">${t.paybackMin.toFixed(1)}د</b></div>
                    </div>
                    <button data-raid-id="${t.companyId}" style="background:${bal>=t.estCost?'#e11d48':'#475569'}; color:#fff; border:none; border-radius:7px; padding:5px 8px; font-size:9.5px; font-weight:bold; white-space:nowrap; cursor:pointer;">⚔️ اقتحام</button>
                </div>`;
            }).join("");

        modal.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:7px;">
                <span style="color:#fb923c; font-size:12px; font-weight:bold;">🎯 رادار صيد الفرائس — التنين V13.7</span>
                <button id="v137CloseRadar" style="background:#334155; color:#fff; border:none; border-radius:6px; padding:3px 9px; font-size:10px; font-weight:bold;">إغلاق ✖</button>
            </div>
            <div style="color:#94a3b8; font-size:9px; margin-bottom:6px;">كاشك: <b style="color:#fff;">${fmtMoney(bal)}</b> | دخل الشركات: <b style="color:#4ade80;">${lastKnownCompDivPerSec>0?fmtMoney(lastKnownCompDivPerSec)+"/ث":"يتحدث بالزيارة"}</b> (سقف 60M/ث)</div>
            ${rowsHtml}
        `;
        document.body.appendChild(modal);
        document.getElementById("v137CloseRadar").onclick = () => modal.remove();
        modal.querySelectorAll("button[data-raid-id]").forEach(btn => {
            btn.onclick = () => {
                const cid = btn.getAttribute("data-raid-id");
                failedRaidBlacklist.delete(cid);
                manualRaidCompanyId = cid;
                pushLog("⚔️ أمر اقتحام فوري!");
                modal.remove();
            };
        });
    }

    async function executeKickHostile(targetComp) {
        if (!isOnlineNow() || shouldAbort()) return;
        isBusy = true; currentBotTask = "kick_hostile";
        try {
            pushLog(`🛡️⚔️ طرد «${targetComp.hostileHolderName || "منافس"}» من ${targetComp.ticker} (${fmtMoney(targetComp.kickCost)})...`);
            if (!goToNavTab("الشركات")) return;
            await sleep(750); if (shouldAbort()) return;
            clickInnerButton("شركات اللاعبين"); await sleep(850); if (shouldAbort()) return;
            clickInnerButton("شركاتي"); await sleep(700); if (shouldAbort()) return;
            let ok = false; const props = getCompaniesFiberProps();
            if (props && typeof props.onBuybackHostile === "function") {
                const live = (props.myCompanies || props.companies || []).find(c => c.companyId === targetComp.companyId);
                if (live && live.hostileHolderId) { ok = Boolean(await props.onBuybackHostile(live)); await sleep(850); }
            }
            if (!ok && !shouldAbort() && clickInnerButton("استرداد السيطرة") > 0) { ok = true; await sleep(950); }
            lastWarActionAt = Date.now();
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(350); }
            if (ok) { verifiedKicks++; pushLog(`🔥 تم طرد «${targetComp.hostileHolderName || "المنافس"}» واسترداد ${targetComp.ticker}!`); }
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function executeFortifyCompany(targetComp) {
        if (!isOnlineNow() || shouldAbort()) return;
        isBusy = true; currentBotTask = "fortify_company";
        try {
            pushLog(`🔒 تحصين ${targetComp.ticker}: إلغاء الأسهم المتاحة...`);
            if (!goToNavTab("الشركات")) return;
            await sleep(750); if (shouldAbort()) return;
            clickInnerButton("شركات اللاعبين"); await sleep(850); if (shouldAbort()) return;
            clickInnerButton("شركاتي"); await sleep(680); if (shouldAbort()) return;
            const props = getCompaniesFiberProps(); let doneCount = 0;
            const stepsLimit = (targetComp.sharePrice || 1000) < 5e4 ? 5 : 3;
            if (props && typeof props.onBuybackPublicShares === "function") {
                for (let step = 0; step < stepsLimit; step++) {
                    if (shouldAbort()) break;
                    const liveProps = getCompaniesFiberProps() || props;
                    const live = (liveProps.myCompanies || liveProps.companies || []).find(c => c.companyId === targetComp.companyId);
                    const stNow = readState();
                    if (!live || live.isBankrupt || live.hostileHolderId) break;
                    const thr = hostileThreshold(live.totalShares);
                    if ((live.availableShares || 0) < thr || (live.totalShares || 0) <= 2000) break;
                    const estStep = Math.round(Math.min(250, live.availableShares) * live.sharePrice * 1.15);
                    if ((stNow?.balance || 0) < estStep * 1.2) break;
                    if (await liveProps.onBuybackPublicShares(live, 250)) { doneCount++; verifiedFortifies++; await sleep(680); } else break;
                }
            }
            lastFortifyAt = Date.now(); lastWarActionAt = Date.now();
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(350); }
            if (doneCount > 0) pushLog(`🏰 تحصين مؤكد لـ ${targetComp.ticker} (${doneCount}×)!`);
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function executeHostileRaid(targetCompId, isManual = false) {
        if (!isOnlineNow() || shouldAbort()) { manualRaidCompanyId = null; return; }
        isBusy = true; currentBotTask = "hostile_raid"; manualRaidCompanyId = null;
        try {
            pushLog("🦈⚔️ تجهيز استحواذ عدائي في بورصة اللاعبين...");
            if (!goToNavTab("الشركات")) return;
            await sleep(750); if (shouldAbort()) return;
            clickInnerButton("شركات اللاعبين"); await sleep(850); if (shouldAbort()) return;
            const props = getCompaniesFiberProps();
            if (!props || typeof props.onBuyShares !== "function") { if (!shouldAbort()) goToNavTab("الضغط"); return; }
            if (!isManual && (props.dividendPerSec || 0) >= 58.5e6) {
                pushLog("🏆 وصلنا لسقف أرباح شركات اللاعبين (60M/ث)!");
                lastWarActionAt = Date.now(); if (!shouldAbort()) goToNavTab("الضغط"); return;
            }

            let bitesDone = 0, totalBought = 0, targetName = "", targetTicker = "";
            for (let bite = 0; bite < 4; bite++) {
                if (shouldAbort()) break;
                const liveProps = getCompaniesFiberProps() || props;
                const st = readState();
                const myUid = liveProps.userId || st?.ownerUid || "";
                const holdings = st?.playerCompanyHoldings || {};
                const live = (liveProps.companies || []).find(c => c.companyId === targetCompId);
                if (!live || live.isBankrupt || live.founderId === myUid) {
                    if (bite === 0) failedRaidBlacklist.set(targetCompId, Date.now() + 900000);
                    break;
                }
                targetName = live.name; targetTicker = live.ticker;
                const thr = hostileThreshold(live.totalShares);
                const myShares = Math.max(0, Math.floor(holdings[live.companyId]?.shares || 0));
                if (live.hostileHolderId === myUid && myShares >= thr) break;

                const remaining = Math.max(0, Math.max(thr, (live.hostileShares || 0) + 1) - myShares);
                if (remaining <= 0 || (live.availableShares || 0) < remaining) {
                    if (bite === 0) {
                        failedRaidBlacklist.set(targetCompId, Date.now() + 900000);
                        pushLog(`⛔ استبعاد ${live.ticker} 15د (الأسهم المتاحة لا تكفي)`);
                    }
                    break;
                }

                const qty = Math.min(5000, remaining, live.availableShares);
                const estCost = estimateBuySharesCost(live.sharePrice, qty, live.totalShares);
                if ((st?.balance || 0) < estCost * (isManual ? 1 : 1.15)) break;

                if (bite === 0) pushLog(`⚔️ اقتحام ${live.ticker}: شراء ${remaining <= 5000 ? remaining : `${qty} من ${remaining}`} سهم (${fmtMoney(estCost)})!`);
                const ok = await liveProps.onBuyShares(live, qty);
                if (ok) {
                    bitesDone++; totalBought += qty;
                    await sleep(700);
                    if (remaining <= 5000) break;
                } else {
                    if (bite === 0) {
                        failedRaidBlacklist.set(targetCompId, Date.now() + 900000);
                        pushLog(`⛔ فشل اقتحام ${live.ticker} — استبعاد 15 دقيقة!`);
                    }
                    break;
                }
            }

            lastWarActionAt = Date.now();
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(350); }
            if (bitesDone > 0) {
                verifiedRaids++;
                pushLog(`🔥🦈 اقتحام مؤكد #${verifiedRaids} على «${targetName || targetTicker}» (+${totalBought} سهم)!`);
            }
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    // ✅ استدعاء ذكي لدالة تطوير الأقسام (يجرّب productLv و product تلقائياً ويثبّت الصيغة الناجحة!)
    async function tryCompanyDeptUpgrade(upgFn, company, lvKey) {
        if (typeof upgFn !== "function") return false;
        const shortKey = lvKey.replace(/Lv$/, "");
        const tryOrder = detectedUpgKeyStyle === "short" ? [shortKey, lvKey]
            : (detectedUpgKeyStyle === "lv" ? [lvKey, shortKey] : [shortKey, lvKey]);

        for (const k of tryOrder) {
            const balBefore = readState()?.balance || 0;
            let res = false;
            try { res = Boolean(await upgFn(company, k)); } catch (e) { res = false; }
            await sleep(360);
            const balAfter = readState()?.balance || balBefore;
            if (res || balAfter < balBefore - 1000) {
                detectedUpgKeyStyle = (k === shortKey) ? "short" : "lv";
                return true;
            }
        }
        return false;
    }

    // 🐉 V13.7: تطوير شركات عنيف بأولوية مطلقة (حتى 85% من الكاش + رشاش 15 ترقية + بدون هروب بعد التأسيس!)
    async function smartBuildAndUpgradeMyCompanies(props) {
        if (!dragonAutopilot || !props || shouldAbort()) return;

        // 1. تأسيس شركة جديدة لو عندنا أقل من 3 شركات (بدون return! يكمل فوراً لتطويرها!)
        let liveProps = getCompaniesFiberProps() || props;
        let myComps = Array.isArray(liveProps.myCompanies) ? liveProps.myCompanies.filter(c => !c.isBankrupt) : [];
        const maxComps = liveProps.maxOwnedCompanies || 3;

        if (myComps.length < maxComps && typeof liveProps.onFound === "function" && (readState()?.balance || 0) >= 11e6) {
            const idx = myComps.length + 1;
            const names = ["التنين للطاقة الشمسية", "التنين للصناعة الإمبراطورية", "مجموعة التنين للطاقة", "تنين الشرق للطاقة"];
            const tickers = ["DRGN", "DRGT", "DRGF", "DRGX"];
            const ok = await liveProps.onFound(names[(idx - 1) % names.length], tickers[(idx - 1) % tickers.length], "green_energy");
            if (ok) {
                verifiedCompUpgrades++;
                pushLog(`🏗️🐉 التنين أسّسلك شركة #${idx} في أغلى قطاع (الطاقة الشمسية والصناعة)!`);
                await sleep(850);
                liveProps = getCompaniesFiberProps() || liveProps;
                myComps = Array.isArray(liveProps.myCompanies) ? liveProps.myCompanies.filter(c => !c.isBankrupt) : [];
            }
        }

        if (myComps.length === 0) { lastCompBuildAt = Date.now(); return; }

        // مطابقة دوال التطوير بذكاء
        const hireFn = liveProps.onHire || liveProps.onHireEmployees;
        const upgFn = liveProps.onUpgrade || liveProps.onUpgradeDepartment || liveProps.onUpgradeDivision;
        const execFn = liveProps.onHireExecutive || liveProps.onHireExec;
        const branchFn = liveProps.onOpenBranch || liveProps.onOpenCompanyBranch;
        const hqFn = liveProps.onUpgradeHq || liveProps.onUpgradeHQ;

        // ✅ سحق قانون الـ 6% البخيل! نسمح بصرف حتى 85% من الكاش لترقية الشركات بأقصى سرعة!
        const balStart = readState()?.balance || 0;
        const minBalFloor = Math.min(balStart * 0.15, 2e9);
        let didUpg = 0;
        const MAX_UPG_BURST = 15;

        // جولة 1: مسار سريع (Fast-Track) لكل الشركات: توصل 28 موظف + منتج Lv.5 لفتح المناقصات السيادية الكبرى فوراً!
        for (const c of myComps) {
            if (shouldAbort() || didUpg >= MAX_UPG_BURST) break;
            let curComp = c;

            // تعيين +5 موظفين متتالي حتى 28 موظف
            for (let h = 0; h < 5; h++) {
                if (shouldAbort() || didUpg >= MAX_UPG_BURST) break;
                if ((curComp.employees || 1) >= 28 || typeof hireFn !== "function") break;
                if ((readState()?.balance || 0) <= minBalFloor) break;
                const balB = readState()?.balance || 0;
                const ok = Boolean(await hireFn(curComp, 5));
                await sleep(380);
                const balA = readState()?.balance || balB;
                if (ok || balA < balB - 1000) {
                    didUpg++; verifiedCompUpgrades++;
                    liveProps = getCompaniesFiberProps() || liveProps;
                    curComp = (liveProps.myCompanies || []).find(x => x.companyId === c.companyId) || { ...curComp, employees: (curComp.employees || 1) + 5 };
                } else break;
            }

            // رفع المنتج والبحث حتى Lv.5
            for (let p = 0; p < 4; p++) {
                if (shouldAbort() || didUpg >= MAX_UPG_BURST) break;
                if ((curComp.productLv || 1) >= 5 || typeof upgFn !== "function") break;
                if ((readState()?.balance || 0) <= minBalFloor) break;
                if (await tryCompanyDeptUpgrade(upgFn, curComp, "productLv")) {
                    didUpg++; verifiedCompUpgrades++;
                    liveProps = getCompaniesFiberProps() || liveProps;
                    curComp = (liveProps.myCompanies || []).find(x => x.companyId === c.companyId) || { ...curComp, productLv: (curComp.productLv || 1) + 1 };
                } else break;
            }
        }

        // جولة 2: المديرين الـ 3 (CFO + CMO + CTO) + الـ 6 فروع + المقر HQ Lv.5 + الأقسام المفيدة (Eff/Leg <=10, Prod/Mkt <=50)!
        liveProps = getCompaniesFiberProps() || liveProps;
        myComps = Array.isArray(liveProps.myCompanies) ? liveProps.myCompanies.filter(c => !c.isBankrupt) : myComps;

        for (const c of myComps) {
            if (shouldAbort() || didUpg >= MAX_UPG_BURST) break;
            if ((readState()?.balance || 0) <= minBalFloor) break;

            const enh = readState()?.companyEnhancements?.[c.companyId] || {};
            const secBase = SECTOR_COST_MAP[c.sectorId] || 1e7;

            // أ) تعيين المديرين الـ 3 (CFO / CMO / CTO)
            if (typeof execFn === "function" && didUpg < MAX_UPG_BURST && !shouldAbort()) {
                const execs = enh.executives || [];
                for (const ex of ALL_EXEC_ROLES) {
                    if (execs.includes(ex.role) || didUpg >= MAX_UPG_BURST) continue;
                    const estCost = secBase * ex.mult;
                    if ((readState()?.balance || 0) >= estCost * 1.02) {
                        if (await execFn(c, ex.role)) {
                            didUpg++; verifiedCompUpgrades++;
                            pushLog(`👔🐉 عيّنا ${ex.role.toUpperCase()} في ${c.ticker}!`);
                            await sleep(450);
                        }
                    }
                }
            }

            // ب) فتح الـ 6 فروع إقليمية (القاهرة الجديدة -> الرياض المالي)
            if (typeof branchFn === "function" && didUpg < MAX_UPG_BURST && !shouldAbort()) {
                const opened = readState()?.companyEnhancements?.[c.companyId]?.branches || enh.branches || [];
                for (const br of ALL_BRANCHES) {
                    if (opened.includes(br.id) || didUpg >= MAX_UPG_BURST) continue;
                    const estCost = secBase * br.mult;
                    if ((readState()?.balance || 0) >= estCost * 1.02) {
                        if (await branchFn(c, br.id)) {
                            didUpg++; verifiedCompUpgrades++;
                            pushLog(`🌍🐉 فتحنا فرع «${br.city}» لشركة ${c.ticker}!`);
                            await sleep(480);
                        } else break;
                    } else break;
                }
            }

            // ج) ترقية المقر HQ حتى ناطحة سحاب Lv.5
            let hqLv = readState()?.companyEnhancements?.[c.companyId]?.hqLevel || enh.hqLevel || 1;
            if (typeof hqFn === "function" && hqLv < 5 && didUpg < MAX_UPG_BURST && !shouldAbort()) {
                const estCost = secBase * (HQ_MULTS[hqLv] || 52);
                if ((readState()?.balance || 0) >= estCost * 1.02) {
                    if (await hqFn(c)) {
                        didUpg++; verifiedCompUpgrades++;
                        pushLog(`🏛️🐉 ترقية مقر ${c.ticker} إلى Lv.${hqLv + 1}!`);
                        await sleep(480);
                    }
                }
            }

            // د) تطوير الأقسام المفيدة فقط: كفاءة <= 10 | قانون <= 10 | منتج <= 50 | تسويق <= 50
            if (typeof upgFn === "function" && didUpg < MAX_UPG_BURST && !shouldAbort()) {
                const depList = [];
                if ((c.efficiencyLv || 1) < 10) depList.push("efficiencyLv");
                if ((c.legalLv || 1) < 10) depList.push("legalLv");
                if ((c.productLv || 1) < 50) depList.push("productLv");
                if ((c.marketingLv || 1) < 50) depList.push("marketingLv");

                for (const depKey of depList) {
                    if (shouldAbort() || didUpg >= MAX_UPG_BURST) break;
                    if ((readState()?.balance || 0) <= minBalFloor) break;
                    if (await tryCompanyDeptUpgrade(upgFn, c, depKey)) {
                        didUpg++; verifiedCompUpgrades++;
                    }
                }
            }

            // هـ) تعيين +5 موظفين إضافيين حتى 500 موظف
            if (typeof hireFn === "function" && (c.employees || 1) < 500 && didUpg < MAX_UPG_BURST && !shouldAbort()) {
                if ((readState()?.balance || 0) > minBalFloor) {
                    const balB = readState()?.balance || 0;
                    const ok = Boolean(await hireFn(c, 5));
                    await sleep(360);
                    if (ok || (readState()?.balance || balB) < balB - 1000) {
                        didUpg++; verifiedCompUpgrades++;
                    }
                }
            }
        }

        lastCompBuildAt = Date.now();
        if (didUpg > 0) {
            pushLog(`🔥🏢 التنين طوّر شركاتك بـ +${didUpg} ترقية مؤكدة في زيارة واحدة!`);
        } else {
            recordBBEvent("COMP_BUILD_ZERO", `لم يُنفَّذ تطوير (Bal=${fmtMoney(balStart)}, hire=${typeof hireFn}, upg=${typeof upgFn}, exec=${typeof execFn}, br=${typeof branchFn}, hq=${typeof hqFn})`);
        }
    }

    // ==========================================
    // 9. حساب الثروة + الأحداث + الـ 9 أزمات + المكالمات + المسابقات + VIP
    // ==========================================
    function calcPortfolio(st) {
        let p = 0, goldVal = 0, fx = 0, sarVal = 0, stocksVal = 0, luxVal = 0;
        Object.entries(st.assets || {}).forEach(([id, a]) => {
            const v = (a.owned || 0) * (a.price || 0); p += v;
            if (id === "GOLD24") goldVal = v;
            if (id === "USD" || id === "EUR" || id === "SAR") fx += v;
            if (id === "SAR") sarVal = v;
        });
        Object.values(st.companyStocks || {}).forEach(s => { const v = (s.ownedShares || 0) * (s.price || 0); p += v; stocksVal += v; });
        Object.values(st.luxuryAssets || {}).forEach(l => { const v = (l.owned || 0) * (l.price || 0); p += v; luxVal += v; });

        let foundedVal = 0, raidedHoldingsVal = 0;
        const cache = readCachedCompanies();
        if (cache && Array.isArray(cache.list) && cache.list.length > 0) {
            const myUid = cache.ownerUid || localStorage.getItem("egp_empire_save_owner_uid_v1") || "";
            const myEnhIds = new Set(Object.keys(st.companyEnhancements || {}));
            const holdings = st.playerCompanyHoldings || {};
            for (const c of cache.list) {
                if (!c || c.isBankrupt) continue;
                const h = holdings[c.companyId];
                if (h && h.shares > 0) raidedHoldingsVal += h.shares * (c.sharePrice || 0);
                if ((myUid && c.founderId === myUid) || myEnhIds.has(c.companyId)) {
                    foundedVal += Math.floor((c.totalShares || 0) * 0.6) * (c.sharePrice || 0);
                }
            }
        }

        const compPortVal = foundedVal + raidedHoldingsVal, bal = st.balance || 0, nw = bal + p + compPortVal, investedTotal = p + compPortVal;
        return { balance: bal, portfolioVal: investedTotal, goldVal, luxVal, compPortVal, foundedVal, raidedHoldingsVal, fxVal: fx, sarVal, stocksVal, estNetWorth: nw, investPct: Math.min(100, (investedTotal / Math.max(1, nw)) * 100) };
    }

    function detectLiveFlashAndBlackSwan() {
        const bodyTxt = (document.body.innerText || "").slice(0, 6000);
        const blackSwan = bodyTxt.includes("انهيار سوق قادم") || bodyTxt.includes("إنذار رادار الأزمات");
        let flashType = null, flashLabel = "";
        if (bodyTxt.includes("ساعة الهيجان الذهبي") || bodyTxt.includes("الضغطات x2")) { flashType = "click_happy_hour"; flashLabel = "⚡ضغط×2"; }
        else if (bodyTxt.includes("الذهب & BYTC") || bodyTxt.includes("طفرة قوية في الأسواق")) { flashType = "gold_btc_boom"; flashLabel = "🚀طفرة ذهب"; }
        else if (bodyTxt.includes("تخفيض البورصة") || bodyTxt.includes("موجة بيع مفاجئة في البورصة")) { flashType = "stock_crash_sale"; flashLabel = "📉تخفيض أسهم"; }
        else if (bodyTxt.includes("الدخل السلبي x1.6") || bodyTxt.includes("طفرة سيولة")) { flashType = "income_surge"; flashLabel = "💰دخل×1.6"; }
        else if (bodyTxt.includes("تخفيض الفخامة")) { flashType = "luxury_crash"; flashLabel = "🏷️فخامة"; }
        const prevSw = liveEvents.blackSwan, prevFl = liveEvents.flashType;
        liveEvents = { flashType, flashLabel, blackSwan };
        if (blackSwan && !prevSw) pushLog("🦢 إنذار بجعة سوداء! إخلاء الأسهم والهروب للذهب!");
        if (flashType && flashType !== prevFl) pushLog(`⚡ حدث خاطف جديد: ${flashLabel}!`);
    }

    function payWealthTaxIfVisible() {
        const now = Date.now(); if (now - lastTaxPay < 3000) return false;
        for (const btn of findInnerButtons("سداد", true)) {
            let p = btn.parentElement, ok = false;
            for (let i = 0; i < 4 && p; i++) { const t = p.innerText || ""; if (t.includes("ضريبة") || t.includes("إخطار")) { ok = true; break; } p = p.parentElement; }
            if (ok) { btn.click(); lastTaxPay = now; taxesPaid++; pushLog(`💸 سداد ضريبة ثروة (#${taxesPaid})!`); return true; }
        }
        return false;
    }

    function handleIncomingCallIfVisible() {
        const now = Date.now(); if (now - lastCallAction < 1200) return false;
        const dialogs = Array.from(document.querySelectorAll('[role="dialog"], .fixed')).filter(d => !isInsideOverlay(d));
        for (const dlg of dialogs) {
            const callObj = findInReactFiber(dlg, props => { for (const v of Object.values(props)) { if (v && typeof v === "object" && (v.callerId || v.outcomeType || v.isDeveloper !== undefined) && v.callerName) return v; } return null; });
            if (!callObj) continue;
            if (callObj.startedAt && (now - callObj.startedAt < 1150)) return true;
            const btns = Array.from(dlg.querySelectorAll("button")).filter(b => !b.disabled && !isForbiddenButton(b));
            if (callObj.status === "answered" || callObj.status === "dev_refuse_hangup") {
                if (callObj.answeredAt && (now - callObj.answeredAt < 650)) return true;
                const supportBtn = btns.find(b => (b.innerText || "").includes("دعم") || (b.innerText || "").includes("اشكر") || (b.innerText || "").includes("قبول"));
                const closeBtn = btns.find(b => (b.innerText || "").includes("إنهاء") || (b.innerText || "").includes("إغلاق") || (b.innerText || "").includes("متابعة"));
                if (callObj.isDeveloper && supportBtn && !(supportBtn.innerText || "").includes("فودافون")) { supportBtn.click(); lastCallAction = now; smartEventsHandled++; pushLog("📞 دعمنا المطور (+8% كاش و +50% حماس)!"); return true; }
                if (closeBtn) { closeBtn.click(); lastCallAction = now; return true; }
                return true;
            }
            const isPrank = callObj.outcomeType === "roast_prank" || callObj.callerId === "bahgat_saber" || callObj.callerId === "mortada_mansour";
            if (isPrank) {
                const rejectBtn = btns.find(b => { const t = b.innerText || ""; return t.includes("رفض") || t.includes("إغلاق") || t.includes("اقفل") || b.className.includes("red") || b.className.includes("rose"); });
                if (rejectBtn) { rejectBtn.click(); lastCallAction = now; smartEventsHandled++; pushLog(`📵 قفلنا السكة في وش ${callObj.callerName}!`); return true; }
            } else {
                const answerBtn = btns.find(b => { const t = b.innerText || ""; return t.includes("رد") || t.includes("قبول") || t.includes("فتح") || b.className.includes("emerald") || b.className.includes("green"); });
                if (answerBtn) { answerBtn.click(); lastCallAction = now; smartEventsHandled++; pushLog(`📞 ردينا على مكالمة مربحة (${callObj.callerName})!`); return true; }
            }
        }
        return false;
    }

    function handleCrisisModalIfVisible() {
        const now = Date.now();
        const dialogs = Array.from(document.querySelectorAll('[role="dialog"], .fixed')).filter(d => !isInsideOverlay(d));
        let foundTimingZone = false;
        for (const dlg of dialogs) {
            const crisisObj = findInReactFiber(dlg, props => { for (const v of Object.values(props)) { if (v && typeof v === "object" && v.actionMode && v.startedAt && v.expiresAt) return v; } return null; });
            if (!crisisObj) continue;
            if (crisisObj.startedAt && (now - crisisObj.startedAt < 1100)) return true;
            const btns = Array.from(dlg.querySelectorAll("button")).filter(b => !b.disabled && !isForbiddenButton(b));
            if (crisisObj.actionMode === "timing_zone") {
                foundTimingZone = true;
                if (!timingZoneTimer) {
                    timingZoneTimer = setInterval(() => {
                        if (destroyed || !dlg.isConnected) { clearInterval(timingZoneTimer); timingZoneTimer = null; return; }
                        const liveObj = findInReactFiber(dlg, props => { for (const v of Object.values(props)) { if (v && typeof v === "object" && v.actionMode === "timing_zone") return v; } return null; });
                        if (!liveObj) { clearInterval(timingZoneTimer); timingZoneTimer = null; return; }
                        const zStart = liveObj.zoneStart || 35, zEnd = zStart + (liveObj.zoneWidth || 15);
                        const cursorEl = Array.from(dlg.querySelectorAll("div, span")).find(el => {
                            const l = el.style?.left; if (!l || !l.endsWith("%")) return false;
                            const val = parseFloat(l); return Number.isFinite(val) && Math.abs(val - zStart) > 0.05 && el.getBoundingClientRect().width <= 24;
                        });
                        if (cursorEl) {
                            const pos = parseFloat(cursorEl.style.left);
                            if (pos >= zStart + 1.5 && pos <= zEnd - 1.5 && (Date.now() - lastCrisisAction > 320)) {
                                const hitBtn = Array.from(dlg.querySelectorAll("button")).find(b => !b.disabled && !isForbiddenButton(b) && b.getBoundingClientRect().width > 80);
                                if (hitBtn) { hitBtn.click(); lastCrisisAction = Date.now(); if ((liveObj.timingHits || 0) + 1 >= (liveObj.timingHitsRequired || 3)) { smartEventsHandled++; pushLog("🛡️ قنصنا Timing Zone 3/3!"); } }
                            }
                        }
                    }, 35);
                }
                return true;
            }
            if (now - lastCrisisAction < 220) return true;
            if (crisisObj.actionMode === "code_entry" && crisisObj.targetCode) {
                const entered = crisisObj.enteredCode || "";
                const btn = btns.find(b => (b.innerText || "").trim() === String(crisisObj.targetCode[entered.length]));
                if (btn) { btn.click(); lastCrisisAction = now; if (entered.length + 1 >= crisisObj.targetCode.length) { smartEventsHandled++; pushLog("🛡️ إحباط اختراق مشفّر!"); } return true; }
            }
            if (crisisObj.actionMode === "sequence" && Array.isArray(crisisObj.sequenceItems)) {
                const targetOrder = crisisObj.nextSequenceOrder || 1, item = crisisObj.sequenceItems.find(it => it.order === targetOrder);
                if (item) {
                    const btn = btns.find(b => (b.innerText || "").includes(item.label) || (b.innerText || "").trim().startsWith(`${targetOrder}.`));
                    if (btn) { btn.click(); lastCrisisAction = now; if (targetOrder >= 4) { smartEventsHandled++; pushLog("🛡️ حل تجميد السيولة!"); } return true; }
                }
            }
            if (crisisObj.actionMode === "drain_charge") {
                const chargeBtn = btns.find(b => { const t = b.innerText || ""; return t.includes("شحن") || t.includes("اضغط") || t.includes("طاقة") || t.includes("مولد"); }) || btns[0];
                if (chargeBtn) { for (let k = 0; k < 5; k++) chargeBtn.click(); lastCrisisAction = now; return true; }
            }
            if (crisisObj.actionMode === "spot_fake" && Array.isArray(crisisObj.fakeItems)) {
                const nextFake = crisisObj.fakeItems.find(it => it.isFake && !it.cleared);
                if (nextFake) {
                    const btn = btns.find(b => (b.innerText || "").includes(nextFake.label));
                    if (btn) { btn.click(); lastCrisisAction = now; if (crisisObj.fakeItems.filter(it => it.isFake && !it.cleared).length <= 1) { smartEventsHandled++; pushLog("🛡️ حذف الفواتير المزورة!"); } return true; }
                }
            }
            if (crisisObj.actionMode === "virus_firewall" || crisisObj.type === "virus_firewall_purge" || Array.isArray(crisisObj.virusNodes)) {
                const nodes = crisisObj.virusNodes || [], idx = nodes.findIndex(n => n.isVirus && !n.purged);
                if (idx !== -1 && btns[idx]) { btns[idx].click(); lastCrisisAction = now; if (nodes.filter(n => n.isVirus && !n.purged).length <= 1) { smartEventsHandled++; pushLog("🛡️ تطهير الفيروسات!"); } return true; }
            }
            if ((crisisObj.actionMode === "wire_cut" || crisisObj.type === "vault_wire_defuse") && Array.isArray(crisisObj.wires)) {
                const nextOrd = crisisObj.nextWireOrder || 1, nextWire = crisisObj.wires.find(w => !w.isCut && (w.order === nextOrd || w.cutOrder === nextOrd || w.step === nextOrd));
                if (nextWire) {
                    const lbl = nextWire.label || nextWire.name || nextWire.colorLabel || "";
                    const btn = (lbl ? btns.find(b => (b.innerText || "").includes(lbl)) : null) || btns[crisisObj.wires.indexOf(nextWire)];
                    if (btn) { btn.click(); lastCrisisAction = now; if (crisisObj.wires.filter(w => !w.isCut && (w.order > 0 && w.order < 90)).length <= 1) { smartEventsHandled++; pushLog("🛡️ تفكيك فخ الأسلاك!"); } return true; }
                }
            }
            if (crisisObj.type === "quick_math_ledger" || crisisObj.actionMode === "quick_math" || crisisObj.actionMode === "math") {
                let ans = crisisObj.correctAnswer ?? crisisObj.answer ?? crisisObj.expectedAnswer ?? crisisObj.currentProblem?.answer ?? crisisObj.currentProblem?.correctAnswer;
                if (ans === undefined) {
                    const m = (dlg.innerText || "").match(/(\d+)\s*([+\-×x*÷/])\s*(\d+)/);
                    if (m) {
                        const a = Number(m[1]), op = m[2], b = Number(m[3]);
                        if (op === "+") ans = a + b; else if (op === "-") ans = a - b;
                        else if (op === "×" || op === "x" || op === "*") ans = a * b; else if ((op === "÷" || op === "/") && b !== 0) ans = Math.round(a / b);
                    }
                }
                if (ans !== undefined) {
                    const ansStr = String(ans), btn = btns.find(b => { const cl = (b.innerText || "").replace(/[,،\s]/g, ""); return cl === ansStr || cl.includes(`=${ansStr}`); });
                    if (btn) { btn.click(); lastCrisisAction = now; smartEventsHandled++; pushLog(`🛡️ حل معادلة المحاسب (${ansStr})!`); return true; }
                }
            }
            if (crisisObj.type === "regulatory_audit" || crisisObj.actionMode === "audit" || typeof crisisObj.correctIndex === "number") {
                const cIdx = crisisObj.correctIndex ?? crisisObj.question?.correctIndex;
                if (typeof cIdx === "number") {
                    const optBtns = btns.filter(b => b.getBoundingClientRect().width > 80);
                    if (optBtns[cIdx]) { optBtns[cIdx].click(); lastCrisisAction = now; smartEventsHandled++; pushLog("🛡️ تجاوز التدقيق المالي 100%!"); return true; }
                }
            }
        }
        if (!foundTimingZone && timingZoneTimer) { clearInterval(timingZoneTimer); timingZoneTimer = null; }
        return false;
    }

    function handleQuizModalIfVisible() {
        const now = Date.now(); if (now - lastQuizAction < 1400) return false;
        const dialogs = Array.from(document.querySelectorAll('[role="dialog"], .fixed')).filter(d => !isInsideOverlay(d));
        const quizDlg = dialogs.find(d => { const t = d.innerText || ""; return t.includes("سؤال التحدي") || t.includes("مضاعف x1.35") || t.includes("اختر الإجابة"); });
        if (!quizDlg) return false;
        const quizObj = findInReactFiber(quizDlg, props => { for (const v of Object.values(props)) { if (v && typeof v === "object" && v.question && typeof v.question.correctIndex === "number") return v; } if (props.question && typeof props.question.correctIndex === "number") return props; return null; });
        if (!quizObj) return false;
        if (quizObj.answeredIndex !== null && quizObj.answeredIndex !== undefined) {
            const closeBtn = Array.from(quizDlg.querySelectorAll("button")).find(b => !b.disabled && ((b.innerText || "").includes("متابعة") || (b.innerText || "").includes("إغلاق") || b.getAttribute("aria-label") === "إغلاق"));
            if (closeBtn) { closeBtn.click(); lastQuizAction = now; } return true;
        }
        if (quizObj.startedAt && (now - quizObj.startedAt < 1250)) return true;
        const cIdx = quizObj.question.correctIndex, cTxt = Array.isArray(quizObj.question.options) ? quizObj.question.options[cIdx] : null;
        const optBtns = Array.from(quizDlg.querySelectorAll("button")).filter(b => !b.disabled && !isForbiddenButton(b) && !(b.innerText || "").includes("إغلاق") && b.getBoundingClientRect().width > 80);
        const target = (cTxt ? optBtns.find(b => (b.innerText || "").includes(cTxt)) : null) || optBtns[cIdx];
        if (target) { target.click(); lastQuizAction = now; smartEventsHandled++; pushLog("🧠 حل مسابقة التحدي صح 100% + x1.35!"); return true; }
        return false;
    }

    function handleVipDealsIfVisible() {
        const now = Date.now(); if (now - lastVipAction < 2500) return false;
        const dialogs = Array.from(document.querySelectorAll('[role="dialog"], .fixed')).filter(d => !isInsideOverlay(d));
        const vipDlg = dialogs.find(d => { const t = d.innerText || ""; return t.includes("صفقة VIP") || t.includes("سبائك VIP") || t.includes("مضاعف VIP"); });
        if (!vipDlg) return false;
        const txt = vipDlg.innerText || "", isSafe = txt.includes("سبائك") || txt.includes("ذهب") || txt.includes("x1.35") || txt.includes("مضاعف VIP");
        const isGamble = txt.includes("ناشئة") || txt.includes("الحوت") || txt.includes("رافعة") || txt.includes("الساحل") || txt.includes("فيلم") || txt.includes("BYTC");
        const btns = Array.from(vipDlg.querySelectorAll("button")).filter(b => !b.disabled && !isForbiddenButton(b));
        if (isSafe && !isGamble) {
            const okBtn = btns.find(b => { const t = b.innerText || ""; return t.includes("قبول") || t.includes("شراء") || t.includes("تنفيذ") || t.includes("اقتناص"); });
            if (okBtn) { okBtn.click(); lastVipAction = now; smartEventsHandled++; pushLog("👑 اقتناص صفقة VIP مضمونة!"); return true; }
        } else if (isGamble) {
            const noBtn = btns.find(b => { const t = b.innerText || ""; return t.includes("رفض") || t.includes("لاحقاً") || t.includes("تجاهل") || b.getAttribute("aria-label") === "إغلاق"; });
            if (noBtn) { noBtn.click(); lastVipAction = now; pushLog("🚫 طردنا صفقة VIP قمار!"); return true; }
        }
        return false;
    }

    function claimDailyMissionsIfVisible() {
        const now = Date.now(); if (now - lastMissionClaim < 2200) return false;
        for (const btn of findInnerButtons("استلم", true)) {
            let p = btn.parentElement, ok = false;
            for (let i = 0; i < 5 && p; i++) { const t = p.innerText || ""; if (t.includes("المهام") || t.includes("مليون") || t.includes("مليار") || t.includes("صندوق")) { ok = true; break; } p = p.parentElement; }
            if (ok) { btn.click(); lastMissionClaim = now; missionsClaimed++; pushLog(`🎁 استلام مهمة يومية (#${missionsClaimed})!`); return true; }
        }
        return false;
    }

    // ==========================================
    // 10. وول ستريت + الهدايا وعجلة 5.85ث + خزنة الكلان + الذهب + الشركات
    // ==========================================
    function isGlobalExchangeVisible() {
        const txt = (document.body.innerText || "").slice(0, 5000);
        return txt.includes("بورصة الشركات العالمية") || txt.includes("سقف التمركز في سهم واحد");
    }
    function findStockCardButton(stock) {
        const ticker = (stock.ticker || "").trim(), name = (stock.name || "").trim();
        const candidates = Array.from(document.querySelectorAll("button")).filter(b => {
            if (isInsideOverlay(b) || b.closest("nav") || b.disabled) return false;
            const t = (b.innerText || "").replace(/\s+/g, " ").trim();
            if (t.includes("شراء ") || t.includes("بيع ") || t.includes("البورصة العالمية") || t.includes("شركات اللاعبين")) return false;
            return (ticker && t.includes(ticker)) || (name && t.includes(name));
        });
        return candidates.find(b => (b.innerText || "").includes("عمولة") || b.getBoundingClientRect().width > 160) || candidates[0] || null;
    }
    async function selectGlobalStock(stock) {
        if (shouldAbort() || !goToNavTab("الشركات")) return false;
        await sleep(660); if (shouldAbort()) return false;
        clickInnerButton("البورصة العالمية"); await sleep(560); if (shouldAbort()) return false;
        if (!isGlobalExchangeVisible()) return false;
        const cardBtn = findStockCardButton(stock); if (!cardBtn) return false;
        try { cardBtn.scrollIntoView({ behavior: "instant", block: "center" }); } catch (e) {}
        await sleep(160); if (shouldAbort()) return false;
        cardBtn.click(); await sleep(400);
        return !shouldAbort();
    }

    async function snipeGlobalStockBuy(stock, reasonText) {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "buy_stock";
        try {
            const pctOfBase = Math.round((stock.price / Math.max(1, stock.basePrice)) * 100);
            pushLog(reasonText || `📈 قناص وول ستريت! سهم ${stock.ticker} عند ${pctOfBase}%!`);
            if (!(await selectGlobalStock(stock))) { lastStockTradeAt = Date.now(); if (!shouldAbort()) goToNavTab("الضغط"); return; }
            const stB = readState(), beforeShares = stB?.companyStocks?.[stock.id]?.ownedShares || 0;
            let clicked = clickInnerButton("شراء 25%");
            if (!clicked) clicked = clickInnerButton("شراء 10%");
            await sleep(700);
            const afterShares = readState()?.companyStocks?.[stock.id]?.ownedShares || beforeShares;
            lastStockTradeAt = Date.now();
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(340); }
            if (afterShares > beforeShares) { verifiedStockBuys++; pushLog(`✅ قنص مؤكد: +${fmtShares(afterShares - beforeShares)} سهم ${stock.ticker}!`); }
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function sellGlobalStockForProfit(stock, reasonText) {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "sell_stock";
        try {
            const gainPct = stock.avgBuyPrice > 0 ? (((stock.price - stock.avgBuyPrice) / stock.avgBuyPrice) * 100).toFixed(1) : "0";
            pushLog(reasonText || `💰 جني أرباح ${stock.ticker} (+${gainPct}%)!`);
            if (!(await selectGlobalStock(stock))) { lastStockTradeAt = Date.now(); if (!shouldAbort()) goToNavTab("الضغط"); return; }
            if (!isGlobalExchangeVisible()) { if (!shouldAbort()) goToNavTab("الضغط"); return; }
            const beforeShares = readState()?.companyStocks?.[stock.id]?.ownedShares || 0;
            const sellBtn = findInnerButtons("بيع الكل", false, false).find(b => { const t = (b.innerText || "").trim(); return t.startsWith("بيع الكل") && !t.includes("(0 ج.م)"); });
            if (sellBtn && !shouldAbort()) { try { sellBtn.scrollIntoView({ behavior: "instant", block: "center" }); } catch (e) {} await sleep(140); if (!shouldAbort()) { sellBtn.click(); await sleep(700); } }
            const afterShares = readState()?.companyStocks?.[stock.id]?.ownedShares || 0;
            lastStockTradeAt = Date.now();
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(340); }
            if (afterShares < beforeShares) { verifiedStockSells++; pushLog(`🔥 بيع مؤكد لـ ${stock.ticker} (+${gainPct}%)! صفقة رابحة!`); }
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function evacuateAllStocksForBlackSwan(ownedStocks) {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "blackswan_evac";
        try {
            pushLog(`🦢🚨 إخلاء البجعة السوداء: بيع ${ownedStocks.length} أسهم قبل الانهيار!`);
            if (!goToNavTab("الشركات")) return;
            await sleep(680); if (shouldAbort()) return;
            clickInnerButton("البورصة العالمية"); await sleep(580); if (shouldAbort()) return;
            if (!isGlobalExchangeVisible()) { goToNavTab("الضغط"); return; }
            let soldCount = 0;
            for (const s of ownedStocks) {
                if (shouldAbort()) break;
                const cardBtn = findStockCardButton(s); if (!cardBtn) continue;
                try { cardBtn.scrollIntoView({ behavior: "instant", block: "center" }); } catch (e) {}
                await sleep(160); if (shouldAbort()) break;
                cardBtn.click(); await sleep(420); if (shouldAbort()) break;
                const sellBtn = findInnerButtons("بيع الكل", false, false).find(b => { const t = (b.innerText || "").trim(); return t.startsWith("بيع الكل") && !t.includes("(0 ج.م)"); });
                if (sellBtn) { sellBtn.click(); soldCount++; await sleep(620); }
            }
            lastStockTradeAt = Date.now();
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(380); }
            if (soldCount > 0) { verifiedStockSells += soldCount; pushLog(`🛡️ أنقذنا فلوسك من البجعة السوداء (${soldCount} أسهم)!`); }
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function runDailyAndWheelTask() {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "daily_wheel"; forceDailyNow = false; lastDailyAttemptAt = Date.now();
        try {
            pushLog("🎁 فتح خزنة الهدايا وعجلة الحظ (بالتوقيت الدقيق 5.85ث)...");
            if (!goToNavTab("الضغط")) return;
            await sleep(480); if (shouldAbort() || !clickInnerButton("الهدايا والعجلة")) return;
            await sleep(800); if (shouldAbort()) return;

            const findDailyDlg = () => Array.from(document.querySelectorAll('[role="dialog"], .fixed'))
                .filter(d => !isInsideOverlay(d))
                .find(d => (d.innerText || "").includes("خزنة الهدايا") || (d.innerText || "").includes("عجلة الحظ") || (d.innerText || "").includes("مكافأة 7 أيام"));

            const dlg = findDailyDlg();
            if (dlg) {
                const getBtns = () => Array.from(dlg.querySelectorAll("button")).filter(b => !b.disabled && !isForbiddenButton(b));
                const streakTab = getBtns().find(b => (b.innerText || "").includes("مكافأة 7 أيام"));
                if (streakTab) { streakTab.click(); await sleep(420); }
                const claimBtn = getBtns().find(b => {
                    const t = (b.innerText || "").trim();
                    return (t.includes("استلام") || t.includes("استلم") || t.includes("جاهز اليوم")) && !t.includes("استلام الجائزة والمتابعة");
                });
                if (claimBtn && !shouldAbort()) {
                    claimBtn.click(); smartEventsHandled++; pushLog("💎 استلمنا هدية السلسلة اليومية!"); await sleep(950);
                    const okContinue = getBtns().find(b => (b.innerText || "").includes("استلام الجائزة والمتابعة"));
                    if (okContinue) { okContinue.click(); await sleep(450); }
                }
                if (!shouldAbort()) {
                    const wheelTab = getBtns().find(b => { const t = (b.innerText || "").trim(); return t === "عجلة الحظ" || t.includes("لديك لفة مجانية") || t.includes("عجلة الحظ"); });
                    if (wheelTab) { wheelTab.click(); await sleep(500); }
                    const spinBtn = getBtns().find(b => { const t = (b.innerText || "").trim(); return t.includes("لف عجلة الحظ") || t.includes("لف العجلة") || t.includes("تدوير"); });
                    if (spinBtn && !shouldAbort()) {
                        spinBtn.click(); smartEventsHandled++; pushLog("🎡 العجلة بتلف... انتظار 5.85 ثانية كاملة!");
                        await sleep(5850);
                        const okWheel = getBtns().find(b => (b.innerText || "").includes("استلام الجائزة والمتابعة"));
                        if (okWheel) { okWheel.click(); pushLog("👑 استلمنا جائزة عجلة الحظ بنجاح!"); await sleep(500); }
                    }
                }
                const closeBtn = Array.from(dlg.querySelectorAll("button")).find(b => !b.disabled && (b.getAttribute("aria-label") === "إغلاق" || (b.innerText || "").trim() === "إغلاق"));
                if (closeBtn) closeBtn.click();
            }
            await sleep(360);
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function runClanDailyHarvestTask() {
        if (!isOnlineNow() || shouldAbort()) { forceClanNow = false; return; }
        isBusy = true; currentBotTask = "clan_vault"; forceClanNow = false; lastClanVaultAttemptAt = Date.now();
        try {
            pushLog("🏰 دخلنا الكلان: خزنة التضامن اليومية + الصناديق + تأمين شرط تبرع المرحلة 25...");
            if (!goToNavTab("المجتمع")) return;
            await sleep(720); if (shouldAbort()) return;
            const clanTab = Array.from(document.querySelectorAll("button")).find(b => {
                if (isInsideOverlay(b) || b.closest("nav") || b.disabled) return false;
                const t = (b.innerText || "").trim();
                return (t.startsWith("[") && t.includes("]")) || t === "الكلانات";
            });
            if (!clanTab) { goToNavTab("الضغط"); return; }
            clanTab.click(); await sleep(950); if (shouldAbort()) return;

            let hits = 0;
            hits += await clickInnerButtonSeq("استلام خزنة تضامن الكلان", 500, false, true);
            hits += await clickInnerButtonSeq("افتح الصندوق", 500, false, true);

            if (!shouldAbort() && !isVaultModalOpen()) {
                const treasTab = findInnerButtons("الخزينة", true)[0];
                if (treasTab) {
                    treasTab.click(); await sleep(780);
                    if (!shouldAbort()) {
                        hits += await clickInnerButtonSeq("استلام خزنة تضامن الكلان", 500, false, true);
                        hits += await clickInnerButtonSeq("افتح الصندوق", 500, false, true);

                        if (dragonAutopilot && !clanStage25Donated && !shouldAbort()) {
                            const cProps = findInReactFiber(treasTab, p => (typeof p.onDonate === "function" && p.myClan) ? p : null, 45);
                            if (cProps && cProps.myClan) {
                                const myDon = Number(cProps.myClan.memberDonations?.[cProps.userId] || 0);
                                if (myDon >= 1e6) {
                                    clanStage25Donated = true;
                                } else if ((readState()?.balance || 0) >= 25e6) {
                                    if (await cProps.onDonate(15e5)) {
                                        clanStage25Donated = true;
                                        pushLog("🏰🐉 تبرعنا بـ 1.5M للكلان أوتوماتيك لتأمين شرط المرحلة 25 للأبد!");
                                        await sleep(500);
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (hits > 0) { verifiedClanVaults += hits; smartEventsHandled += hits; pushLog(`🏰🎁 حصدنا خزنة تضامن/صندوق الكلان (${hits}×)!`); await sleep(500); }
            if (!shouldAbort() && !isVaultModalOpen()) { goToNavTab("الضغط"); await sleep(360); }
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function executeGoldPeakToSar() {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "gold_to_sar";
        try {
            pushLog("🚀 قمة ذهب! جاري البيع والركن في الريال السعودي...");
            if (!goToNavTab("الأسواق")) return;
            await sleep(720); if (shouldAbort()) return;
            clickInnerButton("الذهب والعملات"); await sleep(420); if (shouldAbort()) return;
            clickInnerButton("ذهب 24"); await sleep(420); if (shouldAbort()) return;
            if (!clickInnerButton("بيع للجنيه", false, false, false)) { goToNavTab("الضغط"); return; }
            await sleep(620); if (shouldAbort()) return;
            clickInnerButton("SAR") || clickInnerButton("الريال السعودي"); await sleep(480); if (shouldAbort()) return;
            const parked = clickInnerButton("شراء الكل", false, false, true); await sleep(780); if (shouldAbort()) return;
            clickInnerButton("ذهب 24"); await sleep(1050); if (shouldAbort()) return;
            clickInnerButton("شراء 25%"); await sleep(480);
            lastArbitrageAt = Date.now(); verifiedArbCycles++;
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(400); }
            pushLog(parked ? `✅ قفشنا القمة وركنّا الثروة في الريال (#${verifiedArbCycles})!` : "⚠️ راجع شاشة الريال!");
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function executeSarToGoldBottom(reasonText = "") {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "sar_to_gold";
        try {
            pushLog(reasonText || "🪙 قاع ذهب لقطة! تحويل الريال السعودي لذهب 24...");
            if (!goToNavTab("الأسواق")) return;
            await sleep(720); if (shouldAbort()) return;
            clickInnerButton("الذهب والعملات"); await sleep(420); if (shouldAbort()) return;
            clickInnerButton("ذهب 24"); await sleep(420); if (shouldAbort()) return;
            const gBefore = readState()?.assets?.GOLD24?.owned || 0;
            const conv = clickInnerButton("تحويل لذهب"); await sleep(820);
            const gAfter = readState()?.assets?.GOLD24?.owned || gBefore;
            lastArbitrageAt = Date.now();
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(400); }
            if (conv && gAfter - gBefore > 1) { verifiedGoldBuys++; pushLog(`🔥 حوّلنا الريال لـ +${fmtGrams(gAfter - gBefore)} جم ذهب!`); }
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    async function buyGoldRoutine(mode = "DIP", reasonText = "") {
        if (shouldAbort()) return;
        isBusy = true; currentBotTask = "buy_gold"; if (mode === "MANUAL") forceShieldNow = false;
        try {
            pushLog(reasonText || "🪙 دخلنا الأسواق لشراء ذهب 24...");
            if (!goToNavTab("الأسواق")) return;
            await sleep(620); if (shouldAbort()) return;
            clickInnerButton("الذهب والعملات"); await sleep(320); if (shouldAbort()) return;
            clickInnerButton("ذهب 24"); await sleep(320); if (shouldAbort()) return;

            const st0 = readState();
            if (st0 && !shouldAbort()) {
                const info0 = calcPortfolio(st0);
                if (info0.sarVal < Math.max(5e7, info0.estNetWorth * 0.1) && info0.fxVal >= 10) {
                    if (clickInnerButton("تحويل لذهب")) await sleep(450);
                }
            }

            let buys = 0, addedTot = 0, misses = 0;
            const infoInit = st0 ? calcPortfolio(st0) : { balance: 0, estNetWorth: 1 };
            const isTurboSweep = (mode === "SHIELD" || infoInit.balance >= Math.max(40e9, infoInit.estNetWorth * 0.12));
            const maxLoops = (mode === "MANUAL" || mode === "CARD_GOLD") ? 2 : (isTurboSweep ? 8 : 4);
            const minReserve = Math.max(25000, Math.min(infoInit.estNetWorth * 0.03, 15e9));
            const stepDelay = isTurboSweep ? 470 : 620;
            const reqCardGrams = requiredCardGoldGrams(st0?.totalEarned || 0);

            for (let i = 0; i < maxLoops; i++) {
                if (shouldAbort() || (mode !== "MANUAL" && Date.now() < manualCashHoldUntil)) {
                    pushLog("🛑 تم قطع شراء الدهب فوراً!");
                    break;
                }
                const stB = readState(); if (!stB) break;
                const info = calcPortfolio(stB);
                const gB = stB.assets?.GOLD24?.owned || 0;

                if (mode === "CARD_GOLD" && gB >= reqCardGrams) break;
                if (mode === "SHIELD" && info.investPct >= 91 && info.balance < Math.max(20e9, info.estNetWorth * 0.06)) break;
                if (mode === "DIP" && info.balance < minReserve) break;
                if (info.balance < 5000) break;

                let clicked = (info.balance >= 25e9 && mode !== "CARD_GOLD") ? clickInnerButton("شراء 50%") : 0;
                if (!clicked) clicked = clickInnerButton("شراء 25%");
                if (!clicked) {
                    clickInnerButton("ذهب 24"); await sleep(280);
                    if (shouldAbort()) break;
                    clicked = clickInnerButton("شراء 25%");
                    if (!clicked) break;
                }
                await sleep(stepDelay);
                const gA = readState()?.assets?.GOLD24?.owned || gB;
                if (gA - gB > 0.001) {
                    buys++; verifiedGoldBuys++; addedTot += (gA - gB); misses = 0;
                    pushLog(`🪙 شراء ذهب #${verifiedGoldBuys}: +${fmtGrams(gA - gB)} جم!`);
                } else {
                    misses++; if (misses >= 2) break;
                    await sleep(250);
                }
            }
            lastGoldDipBuyAt = Date.now();
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(320); }
            if (buys > 0) pushLog(`✅ شراء دهب مؤكد: +${fmtGrams(addedTot)} جم (${buys}×)!`);
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    function hasAnyIdleContract(now) {
        const enh = Object.values(readState()?.companyEnhancements || {});
        return enh.some(c => !c.activeContract || now >= (c.activeContract.completesAtMs || 0));
    }

    async function runCompaniesTask(upgradeFocus = false) {
        if (!isOnlineNow() || shouldAbort()) return;
        isBusy = true; currentBotTask = "companies_ops";
        try {
            pushLog(upgradeFocus ? "🏢⚡ أولوية ترقية الشركات: فتح شركاتي للترقية الفورية..." : "🏢 دخلنا شركات اللاعبين -> شركاتي (ترقية + فروع + مديرين + عقود)...");
            if (!goToNavTab("الشركات")) return;
            await sleep(720); if (shouldAbort()) return;
            clickInnerButton("شركات اللاعبين"); await sleep(780); if (shouldAbort()) return;
            clickInnerButton("شركاتي"); await sleep(680); if (shouldAbort()) return;

            const props = getCompaniesFiberProps();
            if (warEnabled && !shouldAbort()) {
                const kickHits = await clickInnerButtonSeq("استرداد السيطرة", 620, false, true);
                if (kickHits > 0) { verifiedKicks += kickHits; lastWarActionAt = Date.now(); pushLog(`🛡️🔥 طردنا استحواذ عدائي فوراً (${kickHits}×)!`); await sleep(650); }
            }
            if (shouldAbort()) return;

            // 🐉 أولاً وقبل كل شيء: رشاش التأسيس وتطوير الشركات (حتى 15 ترقية بـ 85% من الكاش!)
            if (dragonAutopilot && props) {
                await smartBuildAndUpgradeMyCompanies(props);
                if (shouldAbort()) return;
            }

            await clickCompanySubTabsExact(["المناقصات •", "المناقصات", "الإدارة والعقود"], 180);
            await sleep(620); if (shouldAbort()) return;

            const bEnh = readState()?.companyEnhancements || {};
            const claimed = (await clickInnerButtonSeq("تسليم العقد", 340, false, true))
                + (await clickInnerButtonSeq("استلام", 340, false, true))
                + (await clickInnerButtonSeq("تحصيل", 340, false, true))
                + (await clickInnerButtonSeq("جني", 340, false, true));
            if (claimed > 0) await sleep(760);
            if (shouldAbort()) return;

            for (let pass = 0; pass < 2; pass++) {
                if (shouldAbort()) break;
                await clickCardOrButtonSeq("مناقصة سيادية كبرى", ["بدء", "توقيع", "تنفيذ", "تفعيل", "إطلاق", "تمويل", "تشغيل"], 360);
                await sleep(580);
                if (!hasAnyIdleContract(Date.now()) || shouldAbort()) break;
                if (pass === 1) {
                    await clickCardOrButtonSeq("مشروع شراكة إقليمية", ["بدء", "توقيع", "تنفيذ", "تفعيل", "إطلاق", "تمويل", "تشغيل"], 340);
                    await sleep(380);
                    if (hasAnyIdleContract(Date.now()) && !shouldAbort()) { await clickCardOrButtonSeq("عقد توريد محلي معتمد", ["بدء", "توقيع", "تنفيذ", "تفعيل", "إطلاق", "تمويل", "تشغيل"], 340); await sleep(380); }
                }
            }
            if (shouldAbort()) return;

            const cViral = await clickCardOrButtonSeq("حملة تسويق فيروسية", ["بدء", "توقيع", "تنفيذ", "تفعيل", "إطلاق", "تمويل", "تشغيل"], 340);
            if (cViral === 0 && !shouldAbort()) await clickCardOrButtonSeq("شراكة توسع إقليمي", ["بدء", "توقيع", "تنفيذ", "تفعيل", "إطلاق", "تمويل", "تشغيل"], 340);
            await sleep(520);

            const stAfter = readState();
            const aEnh = stAfter?.companyEnhancements || {};
            let newC = 0, newD = 0;
            Object.keys(aEnh).forEach(id => {
                const b = bEnh[id] || {}, a = aEnh[id] || {};
                if ((a.activeContract?.completesAtMs || 0) > (b.activeContract?.completesAtMs || 0) || (a.completedContractsCount || 0) > (b.completedContractsCount || 0)) newC++;
                if ((a.decisionCooldownUntilMs || 0) > (b.decisionCooldownUntilMs || 0)) newD++;
            });
            verifiedContracts += newC; verifiedCampaigns += newD;

            if (newC > 0 && !shouldAbort()) {
                await clickCompanySubTabsExact(["العمليات"], 180); await sleep(480);
                await clickInnerButtonSeq("صيانة دورية", 260, false, true); await sleep(240);
            }

            const deskLv = stAfter?.projectsOwned?.click_imperial_desk || 0;
            lastCompanyAttempt = Date.now();
            const stillIdle = hasAnyIdleContract(Date.now());
            if (deskLv >= 3) {
                companyCooldownMs = (newC > 0 && stillIdle) ? 30000 : ((newC > 0 || newD > 0) ? 90000 : 135000);
            } else {
                companyCooldownMs = (newC > 0 && stillIdle) ? 18000 : ((newC > 0 || newD > 0) ? 35000 : 75000);
            }
            if (!shouldAbort()) { goToNavTab("الضغط"); await sleep(340); }
            if (newC > 0 || newD > 0) pushLog(`✅ تجديد شركات مؤكد! مناقصات(+${newC}) حملات(+${newD})`);
        } finally { isBusy = false; currentBotTask = "idle"; }
    }

    // ==========================================
    // 11. مراقب الصندوق الأسود V13.7
    // ==========================================
    function monitorBlackBoxTelemetry(st, info, war, now) {
        const g = st.assets?.GOLD24 || {}, gO = g.owned || 0, gP = g.price || 0, gPhase = g.phase || "";
        const gems = st.gems || 0, earned = st.totalEarned || 0, procCount = (st.socialState?.processedInteractionIds || []).length;
        const atkKey = war.underAttack.map(c => `${c.ticker}:${c.hostileHolderName || "?"}`).join(",");
        const deskLv = st.projectsOwned?.click_imperial_desk || 0;

        if (!startSnap) {
            startSnap = { bal: info.balance, nw: info.estNetWorth, earned, goldG: gO, goldP: gP, sarVal: info.sarVal, stocksVal: info.stocksVal, compVal: info.compPortVal, gems, clicks: st.stats?.totalClicks || 0, profTrades: st.stats?.profitableTradesCount || 0 };
            recordBBEvent("INIT", `بدء جلسة التنين V13.7 (DeskLv=${deskLv}, Policy=${st.financialPolicy || "balanced"})`, `Bal=${fmtMoney(info.balance)}, NW=${fmtMoney(info.estNetWorth)}, Gold=${fmtGrams(gO)}g@${Math.round(gP)}, Comps=${fmtMoney(info.compPortVal)}, Shield=${info.investPct.toFixed(0)}%`);
        }

        if (info.estNetWorth >= 45e12 && !warned50TCap) {
            warned50TCap = true;
            pushLog("🚨 تحذير مقصلة الأدمن! ثروتك قربت من 50 تريليون (فلتر السجل الشاذ في لوحة المطور)!");
        }

        if (prevTickSnap) {
            const dBal = info.balance - prevTickSnap.bal, dNW = info.estNetWorth - prevTickSnap.nw;
            const dGoldG = gO - prevTickSnap.goldG;
            const dGoldP = gP - prevTickSnap.goldP, dStocks = info.stocksVal - prevTickSnap.stocksVal, dComps = info.compPortVal - prevTickSnap.compVal;

            if (!isBusy && dBal >= Math.max(200e9, info.estNetWorth * 0.25) && dGoldG <= -5e6) {
                manualCashHoldUntil = now + 90000;
                pushLog(`✋ رصدنا بيع دهب يدوي (${fmtMoney(dBal)}) — هُدنة شراء دهب 90ث!`);
            }
            if (!isBusy && dBal <= -250e9 && manualCashHoldUntil > now) {
                manualCashHoldUntil = 0;
                pushLog("🎉 مبروك الترقية! إنهاء الهُدنة والعودة للدهب!");
            }

            const baseJump = deskLv >= 3 ? 35e9 : (deskLv >= 2 ? 18e9 : 6e9);
            const jumpThr = Math.max(Math.min(baseJump, Math.max(5e5, info.estNetWorth * 0.05)), info.estNetWorth * 0.03);
            const dropThr = Math.max(5e4, info.estNetWorth * 0.0025);
            const nwThr = Math.max(2e5, info.estNetWorth * 0.03);

            if (dBal <= -dropThr) {
                const ctx = isBusy ? `أثناء (${currentBotTask})` : "خصم خارجي مفاجئ (ضريبة/سرقة/شراء يدوي!)";
                recordBBEvent("CASH_DROP", `${fmtSignedMoney(dBal)} (${ctx})`, `Bal=${fmtMoney(info.balance)}, NW=${fmtMoney(info.estNetWorth)}`);
            } else if (dBal >= jumpThr) {
                const ctx = isBusy ? `أثناء (${currentBotTask})` : "قفزة كاش كبيرة (بيع سهم/ذروة!)";
                recordBBEvent("CASH_JUMP", `${fmtSignedMoney(dBal)} (${ctx})`, `Bal=${fmtMoney(info.balance)}, NW=${fmtMoney(info.estNetWorth)}`);
            }
            if (Math.abs(dNW) >= nwThr) {
                const goldPriceImpact = prevTickSnap.goldG * dGoldP;
                recordBBEvent("NW_SHIFT", `تغير الثروة ${fmtSignedMoney(dNW)} (دهب_سعر: ${fmtSignedMoney(goldPriceImpact)} | كاش: ${fmtSignedMoney(dBal)} | أسهم: ${fmtSignedMoney(dStocks)} | شركات: ${fmtSignedMoney(dComps)})`, `NW=${fmtMoney(info.estNetWorth)}, GoldP=${Math.round(prevTickSnap.goldP)}->${Math.round(gP)}`);
            }
            if (gPhase && prevTickSnap.goldPhase && gPhase !== prevTickSnap.goldPhase) {
                recordBBEvent("GOLD_PHASE", `موجة الذهب: ${prevTickSnap.goldPhase} -> ${gPhase} @ ${Math.round(gP)}`, `Ticks=${g.phaseTicksLeft || 0}`);
            }
            if (gems < prevTickSnap.gems) {
                recordBBEvent("GEMS_SERVER_WIPE", `⚠️ السيرفر أعاد الجواهر من ${prevTickSnap.gems} إلى ${gems} (${gems - prevTickSnap.gems}) عند المزامنة السحابية`);
            } else if (gems > prevTickSnap.gems) {
                recordBBEvent("GEMS", `الجواهر: ${prevTickSnap.gems} -> ${gems} (+${gems - prevTickSnap.gems})`);
            }
            if (procCount > prevTickSnap.procCount) recordBBEvent("SOCIAL_EVENT", `تفاعل اجتماعي جديد! تغير الكاش: ${fmtSignedMoney(dBal)}`, `Processed=${procCount}`);
            if (atkKey !== prevTickSnap.atkKey) recordBBEvent("WAR_ALERT", atkKey ? `🚨 استحواذ عدائي: ${atkKey}` : "✅ شركاتك آمنة بالكامل!");
        }

        if (now - lastTimelineAt >= 30000) {
            const dt = lastTimelineAt > 0 ? Math.max(1, (now - lastTimelineAt) / 1000) : 1;
            const prevE = prevTickSnap ? prevTickSnap.timelineEarned ?? earned : earned;
            const ePerSec = lastTimelineAt > 0 ? (earned - prevE) / dt : 0;
            const evTxt = liveEvents.blackSwan ? "SWAN!" : (liveEvents.flashType || (now < (st.feverUntil || 0) ? "FEVER" : "-"));
            const row = `${timeStr(now)} | ${fmtMoney(info.balance).padEnd(8)} | ${fmtMoney(info.estNetWorth).padEnd(8)} | ${fmtMoney(ePerSec).padEnd(7)} | ${fmtGrams(gO).padEnd(8)} | ${String(Math.round(gP)).padEnd(4)}(${(gPhase||"?").slice(0,4).padEnd(4)}) | ${fmtMoney(info.sarVal).padEnd(8)} | ${fmtMoney(info.stocksVal).padEnd(8)} | ${fmtMoney(info.compPortVal).padEnd(8)} | ${String(Math.round(info.investPct)).padStart(3)}% | ${String(gems).padEnd(4)} | ${evTxt}`;
            bbTimeline.push(row); if (bbTimeline.length > MAX_BB_TIMELINE) bbTimeline.shift();
            lastTimelineAt = now;
            prevTickSnap = { bal: info.balance, nw: info.estNetWorth, earned, timelineEarned: earned, goldG: gO, goldP: gP, goldPhase: gPhase, stocksVal: info.stocksVal, compVal: info.compPortVal, gems, procCount, atkKey };
        } else {
            prevTickSnap = { bal: info.balance, nw: info.estNetWorth, earned, timelineEarned: prevTickSnap?.timelineEarned ?? earned, goldG: gO, goldP: gP, goldPhase: gPhase, stocksVal: info.stocksVal, compVal: info.compPortVal, gems, procCount, atkKey };
        }
    }

    // ==========================================
    // 12. المايسترو ولوحة قيادة «التنين المجنح V13.7 — أولوية الترقيات المطلقة» (كل 1 ثانية)
    // ==========================================
    const brainLoop = setInterval(async () => {
        if (destroyed) return;
        const st = readState(), now = Date.now(), online = isOnlineNow();

        detectLiveFlashAndBlackSwan();
        const war = st ? analyzeCorporateWar(st) : { ready: false, underAttack: [], needsFortify: [], raidTargets: [] };
        const holdingCashForKick = online && warEnabled && war.underAttack.length > 0 && (st?.balance || 0) < war.underAttack[0].kickCost;

        if (st) {
            const isFev = now < (st.feverUntil || 0);
            if (isFev && !wasInFever) { feverHits++; pushLog(`💎 وضع الانفجار الماسي ×2.1 (مرة #${feverHits})!`); }
            wasInFever = isFev;

            if (startEarned === null) startEarned = st.totalEarned || 0;
            const info = calcPortfolio(st), { balance, goldVal, compPortVal, sarVal, stocksVal, estNetWorth, investPct } = info;
            monitorBlackBoxTelemetry(st, info, war, now);

            const stg = computeCurrentStageInfo(st);
            const earnedNow = st.totalEarned || 0;
            const deskLv = st.projectsOwned?.click_imperial_desk || 0;
            const bestUpg = pickBestDragonUpgrade(st, info);
            const compPlan = computeNextCompanyUpgradePlan(st);
            const liquidNow = balance + goldVal + sarVal;

            stageTagEl.innerText = `م${stg.cur.s}/${stg.total}`;
            if (!online) { netTagEl.style.color = "#f87171"; netTagEl.innerText = "📡أوفلاين!"; }
            else if (now < manualCashHoldUntil) { netTagEl.style.color = "#fbbf24"; netTagEl.innerText = `✋هُدنة ${Math.ceil((manualCashHoldUntil-now)/1000)}ث`; }
            else if (estNetWorth >= 45e12) { netTagEl.style.color = "#f87171"; netTagEl.innerText = "🚨قرب50T!"; }
            else if (earnedNow < 5e6) { netTagEl.style.color = "#4ade80"; netTagEl.innerText = "🚀نمو سريع"; }
            else if (compPlan.needed && balance >= compPlan.cost) { netTagEl.style.color = "#4ade80"; netTagEl.innerText = "🏢ترقيةش!"; }
            else netTagEl.innerText = "";

            mainRowEl.innerHTML =
                `💰 ربح:<b style="color:#4ade80;">+${fmtMoney(earnedNow - startEarned)}</b> | ` +
                `كاش:<b>${fmtMoney(balance)}</b> | ثروة:<b style="color:#fde047;">${fmtMoney(estNetWorth)}</b> | ` +
                `درع:<b style="color:${investPct>=81?'#34d399':investPct>=70?'#fbbf24':'#f87171'};">${investPct.toFixed(0)}%</b>`;

            if (bestUpg) {
                const needSafe = Math.round(bestUpg.cost * (bestUpg.needsLiquidate ? 1.03 : 1.0));
                const baseFunds = bestUpg.needsLiquidate ? liquidNow : balance;
                const pct = Math.min(999, Math.round((baseFunds / Math.max(1, needSafe)) * 100));
                const shortName = bestUpg.name.split(" ").slice(0, 3).join(" ");
                const compTag = compPlan.needed ? ` | 🏢<b>${compPlan.label}</b>(${fmtMoney(compPlan.cost)})` : ` | فخامة:<b>${stg.lux}/15</b>`;
                dragonRowEl.innerHTML =
                    `🐉 <b>ترقية:</b> ${shortName} Lv.${bestUpg.lv + 1} (<b style="color:${pct>=100?'#4ade80':'#fde047'};">${pct}%</b>·${fmtMoney(bestUpg.cost)})${compTag}`;
            } else {
                dragonRowEl.innerHTML = `🐉 <b>الطيار الآلي:</b> تجميع بداية اللعبة (أول 150 ج.م)... | فخامة:<b>${stg.lux}/15</b>`;
            }

            const bs = st.behaviorState || {};
            const vProg = bs.vaultClickProgress || 0, vPend = (bs.pendingVaults || []).length, vSlots = Array.isArray(bs.vaultSlots) ? bs.vaultSlots : [];
            const vBoostTxt = now < (bs.vaultBoostUntilMs || 0) ? ` | <b style="color:#f472b6;">⚡×${bs.vaultBoostMultiplier || 1.5} (${Math.ceil((bs.vaultBoostUntilMs - now)/1000)}ث)</b>` : "";
            vaultRowEl.innerHTML = `🧰 <b>خزائن:</b> ${vProg}/500 | جاهز:<b style="color:${vPend>0?'#4ade80':'#e2e8f0'};">${vPend}/6</b> | خانات:<b>${vSlots.length}/3</b> | مفتوح:<b>${verifiedVaults}</b> | كلان:<b>${verifiedClanVaults}</b>${vBoostTxt}`;

            const minRaidGain = deskLv >= 3 ? 1.5e6 : (estNetWorth >= 1e9 ? 4e5 : 1e5);
            const eligiblePrey = war.raidTargets.find(t => (failedRaidBlacklist.get(t.companyId) || 0) <= now && t.paybackMin <= 45 && t.estGainPerSec >= minRaidGain);
            if (war.underAttack.length > 0) {
                const c0 = war.underAttack[0];
                const readyTxt = balance >= c0.kickCost ? `<b style="color:#4ade80;">جاهز للطرد⚡</b>` : `<b style="color:#fde047;">تجميع (${fmtMoney(balance)}/${fmtMoney(c0.kickCost)})</b>`;
                warRowEl.innerHTML = `🚨 <b>استحواذ على ${c0.ticker}</b> · ${readyTxt} | شركات:<b>${fmtMoney(compPortVal)}</b> | غزو:${verifiedRaids}`;
            } else if (war.needsFortify.length > 0) {
                const f0 = war.needsFortify[0];
                warRowEl.innerHTML = `🔒 <b>تحصين ${f0.ticker}</b> (متاح ${f0.availableShares}) | شركات:<b>${fmtMoney(compPortVal)}</b> | غزو:${verifiedRaids}`;
            } else {
                const capTxt = lastKnownCompDivPerSec >= 58.5e6
                    ? `<b style="color:#4ade80;">سقف 60M✅</b>`
                    : (eligiblePrey ? `فريسة:<b>${eligiblePrey.ticker}</b>${eligiblePrey.neededShares<=5000?'⚡':''}(${fmtMoney(eligiblePrey.estCost)}·${eligiblePrey.paybackMin.toFixed(0)}د)` : `مراقبة الكبار👁️`);
                warRowEl.innerHTML = `⚔️ <b>آمنة✅</b> | شركات:<b>${fmtMoney(compPortVal)}</b> | ${capTxt} | غزو:${verifiedRaids}`;
            }

            const g = st.assets?.GOLD24 || {}, gO = g.owned || 0, gP = g.price || 0, gAvg = g.avgBuyPrice || 0;
            const gPhase = PHASE_AR[g.phase] || g.phase || "", gTicks = g.phaseTicksLeft || 0;
            if (startGoldGrams === null) startGoldGrams = gO;
            const gD = gO - startGoldGrams, gPct = gAvg > 0 ? ((gP - gAvg) / gAvg) * 100 : 0;
            const floorTag = gP > 0 && gP <= 3650 ? ` <b style="color:#4ade80;">🔥قاع!</b>` : "";
            const sarTag = sarVal >= 1e7 ? ` | 🇸🇦ريال:<b>${fmtMoney(sarVal)}</b>` : "";
            const evTag = liveEvents.blackSwan ? ` | <b style="color:#f472b6;">🦢بجعة!</b>` : (liveEvents.flashLabel ? ` | <b style="color:#38bdf8;">${liveEvents.flashLabel}</b>` : "");
            goldRowEl.innerHTML = `🪙 <b>ذهب:</b>${fmtGrams(gO)}جم(<b style="color:${gD>0.5?'#4ade80':'#fbbf24'};">${gD>=0?'+':''}${fmtGrams(gD)}</b>) | سعر:<b>${Math.round(gP)}</b>(<span style="color:${gPct>=0?'#4ade80':'#f87171'};">${gPct>=0?'+':''}${gPct.toFixed(1)}%</span>)${floorTag} ${gPhase}(${gTicks})${sarTag}${evTag}`;

            const unlockedStocks = Object.values(st.companyStocks || {}).filter(s => s && s.price > 0 && s.basePrice > 0 && (earnedNow >= (STOCK_UNLOCK_EARNED[s.ticker] || 0) || (s.ownedShares || 0) > 0));
            const ownedStocks = unlockedStocks.filter(s => (s.ownedShares || 0) > 0);
            if (ownedStocks.length > 0) {
                let costTot = 0; ownedStocks.forEach(s => { costTot += (s.ownedShares || 0) * (s.avgBuyPrice || s.price); });
                const pnlPct = costTot > 0 ? ((stocksVal - costTot) / costTot) * 100 : 0;
                stockRowEl.innerHTML = `📈 <b>وول ستريت (${ownedStocks.map(s=>s.ticker).slice(0,3).join(",")}):</b> ${fmtMoney(stocksVal)} (<b style="color:${pnlPct>=0?'#4ade80':'#f87171'};">${pnlPct>=0?'+':''}${pnlPct.toFixed(1)}%</b>) | ش/ب:<b>${verifiedStockBuys}/${verifiedStockSells}</b> | رابحة:<b>${stg.trades}/75</b>`;
            } else if (unlockedStocks.length > 0) {
                const ch = unlockedStocks.slice().sort((a, b) => (a.price / a.basePrice) - (b.price / b.basePrice))[0];
                const cp = Math.round((ch.price / ch.basePrice) * 100);
                stockRowEl.innerHTML = `📈 <b>وول ستريت:</b> أرخص مفتوح <b>${ch.ticker}</b> (<b style="color:${cp<=58?'#4ade80':'#fbbf24'};">${cp}%</b> ${PHASE_AR[ch.phase]||""}) · هدف&lt;58% | رابحة:<b>${stg.trades}/75</b>`;
            }

            const enh = Object.values(st.companyEnhancements || {});
            compRowEl.innerHTML = enh.length
                ? `🏢 ` + enh.map((c, i) => `<span style="white-space:nowrap;"><b>ش${i+1}:</b>عقد[${fmtLeft(c.activeContract?.completesAtMs, now)}]حملة[${fmtLeft(c.decisionCooldownUntilMs, now)}]</span>`).join(" • ")
                : "🏢 لا توجد شركات بعد (سيؤسس «الطاقة الشمسية 10M» تلقائياً)";

            const gc = st.stats?.totalClicks || 0; if (startGameClicks === null) startGameClicks = gc;
            const hypeB = isFev ? `<b style="color:#f472b6;">💎انفجار ${Math.ceil((st.feverUntil - now) / 1000)}ث</b>` : `حماس ${Math.round(st.hype || 0)}%`;
            proofRowEl.innerHTML = `📊 ضغط:<b>+${Math.max(0, gc - startGameClicks)}</b> | ${hypeB}(×${feverHits}) | ترقيات:<b>${verifiedAutoUpgrades}</b> | تطويرش:<b>${verifiedCompUpgrades}</b> | سجل:<b>${bbEvents.length}</b>`;
        }

        if (!isRunning) return;

        // 🧰 0. أولوية مطلقة: تحطيم أي خزنة مفتوحة بملء الشاشة فوراً!
        if (handleVaultModalIfVisible()) return;

        payWealthTaxIfVisible();
        handleCrisisModalIfVisible();
        handleIncomingCallIfVisible();
        handleQuizModalIfVisible();
        handleVipDealsIfVisible();

        if (!isBusy) {
            claimDailyMissionsIfVisible();
            if (manageFreeVaultsAndSlots(st, now)) return;
        }
        if (isBusy || !st || isVaultModalOpen()) return;

        clickInnerButton("لاحقاً");

        const info = calcPortfolio(st);
        const { balance, goldVal, sarVal, stocksVal, estNetWorth, investPct } = info;
        const earned = st.totalEarned || 0;
        const isEarlyGrowth = earned < 5e6;
        const deskLv = st.projectsOwned?.click_imperial_desk || 0;
        const g = st.assets?.GOLD24 || {};
        const gOwned = g.owned || 0, gPrice = g.price || 0, gAvg = g.avgBuyPrice || 4250;
        const gPhase = g.phase || "", gTicks = g.phaseTicksLeft || 0;

        const unlockedStocks = Object.values(st.companyStocks || {}).filter(s =>
            s && s.price > 0 && s.basePrice > 0 &&
            (earned >= (STOCK_UNLOCK_EARNED[s.ticker] || 0) || (s.ownedShares || 0) > 0)
        );
        const ownedStocks = unlockedStocks.filter(s => (s.ownedShares || 0) > 0 && (s.ownedShares * s.price) >= Math.max(5e4, estNetWorth * 0.001));
        const isHappyClick = liveEvents.flashType === "click_happy_hour";
        const isGoldSurge = liveEvents.blackSwan || liveEvents.flashType === "gold_btc_boom";
        const manualHoldActive = now < manualCashHoldUntil;

        // ✅ حساب أولوية الترقيات الشاملة (ترقيات الحساب + ترقيات الشركات!)
        const bestUpgNow = dragonAutopilot ? pickBestDragonUpgrade(st, info) : null;
        const liquidForUpg = balance + goldVal;
        const canBuyUpgCash = Boolean(bestUpgNow && balance >= bestUpgNow.cost);
        const canBuyUpgLiq = Boolean(bestUpgNow && bestUpgNow.needsLiquidate && goldVal > 0 && liquidForUpg >= bestUpgNow.cost * 1.03 && (isEarlyGrowth || bestUpgNow.cat === "special" || bestUpgNow.paybackSec <= 24000));

        const compPlanNow = (online && dragonAutopilot) ? computeNextCompanyUpgradePlan(st) : { needed: false, cost: Infinity };
        const canBuyCompNow = Boolean(compPlanNow.needed && balance >= compPlanNow.cost);

        // حجز الكاش لأي ترقية (حساب أو شركات!) — يمنع مكنسة الذهب والأسهم والغزو من سرقة الكاش قبل الترقية!
        const upgradeImminent = Boolean(
            dragonAutopilot && bestUpgNow && !holdingCashForKick && !manualHoldActive && (
                canBuyUpgCash ||
                canBuyUpgLiq ||
                (bestUpgNow.needsLiquidate && liquidForUpg >= bestUpgNow.cost * 0.92 && (isEarlyGrowth || bestUpgNow.cat === "special" || bestUpgNow.paybackSec <= 24000)) ||
                (!bestUpgNow.needsLiquidate && balance >= bestUpgNow.cost * 0.40 && investPct >= 65)
            )
        );
        const savingForCompUpgrade = Boolean(
            online && dragonAutopilot && compPlanNow.needed && !holdingCashForKick && !manualHoldActive &&
            (canBuyCompNow || (compPlanNow.cost <= estNetWorth * 0.40 && investPct >= 65 && balance >= compPlanNow.cost * 0.25))
        );
        const holdCashForAnyUpgrade = upgradeImminent || savingForCompUpgrade;

        // 🦢 1. طوارئ البجعة السوداء
        if (liveEvents.blackSwan && ownedStocks.length > 0 && (now - lastStockTradeAt > 12000)) { await evacuateAllStocksForBlackSwan(ownedStocks); return; }
        if (!isEarlyGrowth && arbitrageEnabled && !manualHoldActive && isGoldSurge && sarVal >= Math.max(5e7, estNetWorth * 0.1) && (now - lastArbitrageAt > 15000)) {
            await executeSarToGoldBottom("🦢🔥 البجعة السوداء! هروب فوري للذهب!"); return;
        }

        if ((now < (st.feverUntil || 0) || isHappyClick) && !forceShieldNow && !forceDailyNow && !forceClanNow && !manualRaidCompanyId) return;

        // 2. أوامر يدوية فورية
        if (manualRaidCompanyId && online) { await executeHostileRaid(manualRaidCompanyId, true); return; }
        if (forceShieldNow) { await buyGoldRoutine("MANUAL", "🪙 تنفيذ أمرك اليدوي بشراء ذهب 24..."); return; }
        if (forceDailyNow) { await runDailyAndWheelTask(); return; }
        if (forceClanNow && online) { await runClanDailyHarvestTask(); return; }

        // 3. 🛡️ طرد أي استحواذ عدائي فوراً
        if (online && warEnabled && war.underAttack.length > 0 && (now - lastWarActionAt > 15000)) {
            const kickTarget = war.underAttack.find(c => balance >= c.kickCost);
            if (kickTarget) { await executeKickHostile(kickTarget); return; }
        }

        // 4. 🎁 الهدايا اليومية والعجلة + خزنة وتبرع الكلان اليومي
        const todayKey = cairoDayKey(), dr = st.dailyReward || {};
        if (earned >= 2500 && ((dr.lastClaimDayKey !== todayKey) || (dr.lastWheelSpinDayKey !== todayKey)) && (now - lastDailyAttemptAt > 600000)) {
            await runDailyAndWheelTask(); return;
        }
        const clanDailyKey = st.behaviorState?.clanDailyBonusClaimedDayKey || "";
        if (online && earned >= 22e5 && (clanDailyKey !== todayKey || (!clanStage25Donated && balance >= 25e6)) && (now - lastClanVaultAttemptAt > 600000)) {
            await runClanDailyHarvestTask(); return;
        }

        // 5. 🔨 قناص المزاد الإمبراطوري اليومي (9 - 10 مساءً بتوقيت القاهرة)
        const hasActiveRelic = Boolean(st.activeAuctionBuff && st.activeAuctionBuff.expiresAtMs > now);
        if (online && dragonAutopilot && !hasActiveRelic && cairoHourNow() === 21 && balance >= 2e8 && (now - lastAuctionCheckAt > 180000)) {
            await executeDragonAuctionSniper(); return;
        }

        // 6. 🐉 [الأولوية المطلقة #1] ترقيات الحساب الأساسية (الضغط + المهارات الذكية + المشاريع)!
        const upgCooldown = (canBuyUpgCash || canBuyUpgLiq) ? 2500 : (isEarlyGrowth ? 3500 : 8000);
        if (dragonAutopilot && bestUpgNow && !holdingCashForKick && !manualHoldActive && (now - lastAutoUpgradeAt > upgCooldown)) {
            if (canBuyUpgCash) { await executeDragonAutoUpgrade(bestUpgNow, false); return; }
            if (canBuyUpgLiq) { await executeDragonAutoUpgrade(bestUpgNow, true); return; }
        }

        // 7. 🏢⚡ [الأولوية المطلقة #2] تأسيس وترقية وتطوير الشركات (موظفين + منتج + 3 مديرين + 6 فروع + HQ Lv.5) قبل الذهب والبورصة!
        if (online && dragonAutopilot && canBuyCompNow && !holdingCashForKick && !manualHoldActive && !upgradeImminent && (now - lastCompBuildAt > 18000)) {
            await runCompaniesTask(true); return;
        }

        // 8. ⚖️ الطيار الآلي لتبديل السياسة المالية
        if (dragonAutopilot && earned >= 1e9 && now >= (st.policyCooldownUntilMs || 0) && (now - lastPolicyCheckAt > 90000)) {
            const canAggressive = investPct >= 75 && (deskLv >= 1 || (st.projectsOwned?.special_tax_accountant || 0) >= 4);
            const desiredPolicy = canAggressive ? "aggressive" : "balanced";
            if ((st.financialPolicy || "balanced") !== desiredPolicy) { await executeDragonAutoPolicy(desiredPolicy); return; }
        }

        // 9. 🏎️ الطيار الآلي للكماليات العادية حتى 15/15
        const luxOwnedCount = Object.values(st.luxuryAssets || {}).filter(x => x && x.owned > 0).length;
        if (dragonAutopilot && !holdingCashForKick && !holdCashForAnyUpgrade && estNetWorth >= 5e9 && luxOwnedCount < 15 && balance >= 1e9 && (now - lastLuxuryCheckAt > 120000)) {
            await executeDragonAutoLuxury(); return;
        }

        // 10. 📈 جني أرباح وول ستريت (البيع دائماً مسموح لأنه يضخ كاش للترقيات!)
        if (ownedStocks.length > 0 && (now - lastStockTradeAt > 14000)) {
            const readyToSell = ownedStocks.find(s => {
                const avg = s.avgBuyPrice || s.price, gain = avg > 0 ? (s.price - avg) / avg : 0, ratio = s.price / s.basePrice;
                const turning = (s.phase === "correction" || s.phase === "dip" || (s.phase === "boom" && (s.phaseTicksLeft || 0) <= 1));
                return (gain >= 0.34) || (gain >= 0.22 && (turning || ratio >= 1.18)) || (ratio >= 1.29 && gain >= 0.12);
            });
            if (readyToSell) { await sellGlobalStockForProfit(readyToSell); return; }
        }

        // 11. 🪙 تأمين جرامات الكاش باك للكارت في مرحلة النمو السريع (< 5M)
        const reqGrams = requiredCardGoldGrams(earned);
        if (isEarlyGrowth && !holdCashForAnyUpgrade && reqGrams > 0 && gOwned < reqGrams && gPrice > 0 && balance >= reqGrams * gPrice * 1.6 && (now - lastGoldDipBuyAt > 25000)) {
            await buyGoldRoutine("CARD_GOLD", `💳 تأمين ${reqGrams} جم ذهب لتفعيل كاش باك البطاقة!`);
            return;
        }

        // 12. 🪙 مضاربة القمم والقيعان + 🛡️ مكنسة الدرع (محظورة عند حجز الكاش لأي ترقية، إلا في طوارئ الدرع < 65%!)
        if (!isEarlyGrowth && !holdCashForAnyUpgrade && arbitrageEnabled && !manualHoldActive && (now - lastArbitrageAt > 20000)) {
            const sarMin = Math.max(5e7, estNetWorth * 0.12);
            const isGoldBuyZone = gPrice <= 4550 || (gPhase === "boom" && gPrice <= 5150 && gTicks >= 6);
            if (sarVal >= sarMin && isGoldBuyZone) { await executeSarToGoldBottom(); return; }
            const isGoldPeakTurn = (gPhase === "correction" || gPhase === "dip" || gPrice >= 6180 || (gPhase === "boom" && gTicks <= 1));
            if (!isGoldSurge && goldVal >= Math.max(5e8, estNetWorth * 0.35) && gPrice >= 5750 && gPrice >= gAvg * 1.14 && isGoldPeakTurn) {
                await executeGoldPeakToSar(); return;
            }
        }

        const emergencyShieldNeeded = investPct < 65 && balance > Math.max(5e5, estNetWorth * 0.10);
        if (!isEarlyGrowth && !holdingCashForKick && !manualHoldActive && (!holdCashForAnyUpgrade || emergencyShieldNeeded)) {
            const highCashTrigger = Math.max(5e5, estNetWorth * 0.14);
            if ((investPct < 81 && balance > Math.max(2e5, estNetWorth * 0.04)) || balance >= highCashTrigger) {
                await buyGoldRoutine("SHIELD", `🛡️ مكنسة الدرع (${investPct.toFixed(0)}%)! تحويل ${fmtMoney(balance)} لذهب 24...`);
                return;
            }
        }

        // 13. 🏢 عقود وحملات شركات اللاعبين القائمة
        const myEnhArr = Object.values(st.companyEnhancements || {});
        if (online && earned >= 12e5 && !manualHoldActive && myEnhArr.length > 0 && (now - lastCompanyAttempt > companyCooldownMs) && balance >= 5e5) {
            const needsComp = myEnhArr.some(c => (!c.activeContract || now >= (c.activeContract.completesAtMs || 0)) || now >= (c.decisionCooldownUntilMs || 0));
            if (needsComp) { await runCompaniesTask(false); return; }
        }

        // 14. 🔒 تحصين شركاتك
        if (online && warEnabled && !holdingCashForKick && !manualHoldActive && war.underAttack.length === 0 && war.needsFortify.length > 0 && (now - lastFortifyAt > 35000)) {
            const fortTarget = war.needsFortify.find(c => balance >= c.estStepCost * 1.3);
            if (fortTarget) { await executeFortifyCompany(fortTarget); return; }
        }

        // 15. ⚔️ غزو بورصة اللاعبين حتى سقف 60M/ث
        const minRaidGain = deskLv >= 3 ? 1.5e6 : (estNetWorth >= 1e9 ? 4e5 : 1e5);
        if (online && earned >= 5e6 && warEnabled && !holdingCashForKick && !manualHoldActive && !holdCashForAnyUpgrade && war.underAttack.length === 0 && lastKnownCompDivPerSec < 58.5e6 && (now - lastWarActionAt > 45000)) {
            const bestPrey = war.raidTargets.find(t =>
                (failedRaidBlacklist.get(t.companyId) || 0) <= now &&
                t.paybackMin <= 45 &&
                t.estCost <= balance * 0.5 &&
                t.estGainPerSec >= minRaidGain
            );
            if (bestPrey) { await executeHostileRaid(bestPrey.companyId, false); return; }
        }

        // 16. 📈 قناص وول ستريت (الأسهم المفتوحة فقط!)
        if (earned >= 2e6 && !holdingCashForKick && !manualHoldActive && !holdCashForAnyUpgrade && stocksEnabled && !liveEvents.blackSwan && (now - lastStockTradeAt > 18000)) {
            const minCashForStock = Math.max(2e5, estNetWorth * 0.02);
            if (balance >= minCashForStock && stocksVal < estNetWorth * 0.35 && unlockedStocks.length > 0) {
                const isSale = liveEvents.flashType === "stock_crash_sale";
                const cands = unlockedStocks.filter(s => {
                    const ratio = s.price / s.basePrice;
                    if ((s.ownedShares || 0) * s.price >= estNetWorth * 0.20) return false;
                    return (ratio <= 0.58) || (isSale && ratio <= 0.68) || (ratio <= 0.64 && s.phase === "boom" && (s.phaseTicksLeft || 0) >= 5);
                }).sort((a, b) => {
                    const aScore = (a.price / a.basePrice) - (SUPER_VOL_STOCKS.has(a.ticker) ? 0.05 : 0);
                    const bScore = (b.price / b.basePrice) - (SUPER_VOL_STOCKS.has(b.ticker) ? 0.05 : 0);
                    return aScore - bScore;
                });
                if (cands.length > 0) {
                    const tg = cands[0], pb = Math.round((tg.price / tg.basePrice) * 100);
                    await snipeGlobalStockBuy(tg, `${pb<=48?'🔥🚀 زنبرك نووي!':'🎯 قناص وول ستريت!'} سهم ${tg.ticker} عند ${pb}%!`);
                    return;
                }
            }
        }

        // 17. 🪙 كنس قاع الدهب الديناميكي (>= 5M)
        if (!isEarlyGrowth && !holdingCashForKick && !manualHoldActive && !holdCashForAnyUpgrade && arbitrageEnabled && sarVal < Math.max(5e7, estNetWorth * 0.1) && (now - lastGoldDipBuyAt > (deskLv >= 3 ? 25000 : 18000))) {
            const dipCashMin = Math.max(2e5, estNetWorth * 0.05);
            const surplusCashMin = Math.max(5e5, estNetWorth * 0.09);
            if (isGoldSurge && balance >= dipCashMin) { await buyGoldRoutine("DIP", "🦢🚀 شراء ذهب فوري قبل البجعة السوداء!"); return; }
            if (gPrice > 0 && (gPrice <= 4400 || (gAvg > 0 && gPrice <= gAvg * 0.95)) && balance >= dipCashMin) { await buyGoldRoutine("DIP", `🎯 قناص القاع! الذهب لقطة عند ${Math.round(gPrice)} ج.م!`); return; }
            if (balance >= surplusCashMin && gPrice <= 5350) { await buyGoldRoutine("DIP", `🧹 كنس الكاش الفائض (${fmtMoney(balance)}) لذهب 24!`); return; }
        }
    }, 1000);

    // ==========================================
    // 13. محرك الضغط البشري التوربو
    // ==========================================
    function scheduleNextTap() {
        if (destroyed) return;
        const btn = (!isRunning || isBusy || isVaultModalOpen()) ? null : findMainTapButton();
        const isTurbo = (btn && (btn.innerText || "").includes("أقصى سرعة")) || liveEvents.flashType === "click_happy_hour";
        let delay;
        if (isTurbo) { delay = 60 + Math.floor(Math.random() * 35); }
        else {
            tapsSinceBreath++;
            if (tapsSinceBreath >= 48 + Math.floor(Math.random() * 18)) { tapsSinceBreath = 0; delay = 220 + Math.floor(Math.random() * 140); }
            else { delay = 100 + Math.floor(Math.random() * 52); }
        }
        tapTimeoutId = setTimeout(() => {
            if (!destroyed && isRunning && !isBusy && !isVaultModalOpen()) { const live = findMainTapButton(); if (live) fireSmartTap(live); }
            scheduleNextTap();
        }, delay);
    }
    scheduleNextTap();

    window.__EGP_BOT_TIMERS__.push(brainLoop);
    window.__EGP_BOT_STOP__ = () => {
        destroyed = true;
        clearInterval(brainLoop);
        if (tapTimeoutId) clearTimeout(tapTimeoutId);
        if (timingZoneTimer) clearInterval(timingZoneTimer);
        if (vaultTapTimer) clearInterval(vaultTapTimer);
        const m = document.getElementById("egpTargetsModal"); if (m) m.remove();
    };
})();
