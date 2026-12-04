import {
  parseSequenceOrder,
  parseWireCutOrder,
  isKnownFakeInvoice,
  findAuditAnswer,
  solveArithmetic,
  matchNumericChoice
} from "./crisis-core.mjs";

const CRISIS_TITLES = [
  "هجمة اختراق مشفّرة للمحفظة",
  "تجميد سيولة طارئ بالخزينة",
  "انهيار لحظي مفاجئ في السوق",
  "انقطاع كهرباء شامل عن السيرفرات",
  "صيد الفواتير المزوّرة والنصب",
  "تفكيك فخ السحب الآلي بالخزينة",
  "عجز طارئ في ميزانية المحاسب",
  "عاصفة فيروسات تضرب جدار الحماية",
  "تفتيش مالي وضريبي مفاجئ"
];

const COLOR_AR = { blue: "الأزرق", green: "الأخضر", red: "الأحمر", yellow: "الأصفر" };

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function visible(element) {
  if (!element || !element.isConnected) return false;
  const rect = element.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return false;
  const style = getComputedStyle(element);
  return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity || 1) > 0;
}

function findCrisisRoot(documentRef) {
  const nodes = [...documentRef.querySelectorAll("h1,h2,h3,div,p,span")]
    .filter(node => visible(node) && CRISIS_TITLES.some(title => (node.textContent || "").includes(title)))
    .sort((a, b) => (a.textContent || "").length - (b.textContent || "").length);
  for (const titleNode of nodes) {
    let current = titleNode;
    for (let depth = 0; depth < 7 && current && current !== documentRef.body; depth++, current = current.parentElement) {
      const buttons = current.querySelectorAll("button");
      const rect = current.getBoundingClientRect();
      if (buttons.length >= 1 && rect.width >= 220 && rect.height >= 180) return current;
    }
  }
  return null;
}

function pointerDown(element) {
  if (!element || !visible(element)) return false;
  const rect = element.getBoundingClientRect();
  const init = {
    bubbles: true,
    cancelable: true,
    pointerId: 1,
    pointerType: "touch",
    isPrimary: true,
    button: 0,
    buttons: 1,
    clientX: rect.left + rect.width / 2,
    clientY: rect.top + rect.height / 2
  };
  let event;
  if (typeof PointerEvent === "function") event = new PointerEvent("pointerdown", init);
  else event = new MouseEvent("pointerdown", init);
  return element.dispatchEvent(event);
}

function clickButton(root, predicate, eventType = "click") {
  const button = [...root.querySelectorAll("button")].find(item => visible(item) && predicate((item.textContent || "").trim(), item));
  if (!button) return false;
  if (eventType === "pointerdown") return pointerDown(button);
  button.click();
  return true;
}

function successVisible(root) {
  return !root?.isConnected || (root.textContent || "").includes("تم إحباط") ||
    (root.textContent || "").includes("اجتياز التفتيش") ||
    (root.textContent || "").includes("فك تجميد السيولة") ||
    (root.textContent || "").includes("إعادة تشغيل السيرفرات") ||
    (root.textContent || "").includes("تثبيت السوق بنجاح");
}

async function solveCodeEntry(root) {
  const label = [...root.querySelectorAll("*")].find(node => visible(node) &&
    node.children.length === 0 && (node.textContent || "").includes("رمز الإلغاء الأمني المطلوب"));
  if (!label?.parentElement) return false;
  const digits = [...label.parentElement.querySelectorAll("span")]
    .map(node => (node.textContent || "").trim())
    .filter(text => /^\d$/.test(text))
    .slice(0, 5);
  if (digits.length !== 5) return false;
  for (const digit of digits) {
    if (!clickButton(root, text => text === digit, "pointerdown")) return false;
    await sleep(90);
    if (!root.isConnected) return true;
  }
  await sleep(220);
  return successVisible(root);
}

async function solveSequence(root) {
  const buttons = [...root.querySelectorAll("button")].filter(visible);
  const steps = parseSequenceOrder(buttons.map(button => ({ label: (button.textContent || "").trim() })));
  if (steps.length !== 4) return false;
  for (const step of steps) {
    if (!clickButton(root, text => text.startsWith(step.label), "click")) return false;
    await sleep(140);
    if (!root.isConnected) return true;
  }
  return successVisible(root);
}

async function solveTimingZone(root) {
  const green = [...root.querySelectorAll("div")].find(node =>
    String(node.className).includes("bg-emerald-500/55") && node.style.left && node.style.width && visible(node));
  const track = green?.parentElement;
  const indicator = track && [...track.querySelectorAll("div")].find(node =>
    String(node.className).includes("bg-amber-300") && visible(node));
  const button = [...root.querySelectorAll("button")].find(node =>
    visible(node) && (node.textContent || "").includes("تثبيت السوق الآن"));
  if (!green || !indicator || !button) return false;

  const initialIndicatorX = indicator.getBoundingClientRect().left;
  await sleep(120);
  const movedIndicatorX = indicator.getBoundingClientRect().left;
  if (Math.abs(movedIndicatorX - initialIndicatorX) < 1) return false;
  const deadline = Date.now() + 10_000;
  let lastHits = -1;
  while (Date.now() < deadline && root.isConnected) {
    const hitText = (root.textContent || "").match(/تثبيتات ناجحة:\s*(\d+)\s*\//u);
    const hits = hitText ? Number(hitText[1]) : 0;
    if (hits >= 3) return successVisible(root);
    if (hits !== lastHits) lastHits = hits;
    const zoneRect = green.getBoundingClientRect();
    const indicatorRect = indicator.getBoundingClientRect();
    const center = indicatorRect.left + indicatorRect.width / 2;
    if (center >= zoneRect.left + 2 && center <= zoneRect.right - 2) {
      pointerDown(button);
      await sleep(180);
      const nextText = (root.textContent || "").match(/تثبيتات ناجحة:\s*(\d+)\s*\//u);
      if (nextText && Number(nextText[1]) > hits) continue;
    }
    await new Promise(resolve => requestAnimationFrame(resolve));
  }
  return successVisible(root);
}

async function solveDrainCharge(root) {
  const buttonText = "اضغط بسرعة لشحن المولّد إلى 100%";
  const button = [...root.querySelectorAll("button")].find(node =>
    visible(node) && (node.textContent || "").includes(buttonText));
  if (!button) return false;
  for (let i = 0; i < 20 && root.isConnected; i++) {
    const match = (root.textContent || "").match(/طاقة المولّد الاحتياطي[\s\S]{0,80}?(\d{1,3})%/u);
    if (match && Number(match[1]) >= 100) break;
    pointerDown(button);
    await sleep(85);
  }
  await sleep(180);
  return successVisible(root);
}

async function solveAudit(root) {
  for (let step = 0; step < 2 && root.isConnected; step++) {
    const prompts = [...root.querySelectorAll("p")].filter(node => visible(node));
    const buttons = [...root.querySelectorAll("button")].filter(visible);
    const labels = buttons.map(button => (button.textContent || "").trim());
    let index = null;
    for (const prompt of prompts) {
      index = findAuditAnswer((prompt.textContent || "").trim(), labels);
      if (index !== null) break;
    }
    if (index === null || !buttons[index]) return false;
    buttons[index].click();
    await sleep(240);
    if (!root.isConnected) return true;
  }
  return successVisible(root);
}

async function solveFakeInvoices(root) {
  const targets = [...root.querySelectorAll("button")].filter(button =>
    visible(button) && isKnownFakeInvoice((button.textContent || "").trim()));
  if (targets.length !== 3) return false;
  for (const button of targets) {
    if (!root.isConnected) return true;
    button.click();
    await sleep(140);
  }
  await sleep(180);
  return successVisible(root);
}

async function solveWireCut(root) {
  const rule = [...root.querySelectorAll("*")].find(node => visible(node) &&
    node.children.length === 0 && (node.textContent || "").includes("اقطع السلك"));
  if (!rule) return false;
  const order = parseWireCutOrder(rule.textContent);
  if (order.length < 2 || order.length > 3) return false;
  for (const color of order) {
    const word = COLOR_AR[color];
    if (!word || !clickButton(root, text => text.includes("السلك " + word), "click")) return false;
    await sleep(140);
    if (!root.isConnected) return true;
  }
  return successVisible(root);
}

async function solveMath(root) {
  for (let step = 0; step < 2 && root.isConnected; step++) {
    const equationNode = [...root.querySelectorAll("div")].find(node =>
      visible(node) && String(node.className).includes("font-num") &&
      String(node.className).includes("text-2xl") &&
      /[+\-×÷*\/]/u.test(node.textContent || ""));
    if (!equationNode) return false;
    const expression = (equationNode.textContent || "").split("=")[0].trim();
    const answer = solveArithmetic(expression);
    if (answer === null) return false;
    const buttons = [...root.querySelectorAll("button")].filter(visible);
    const labels = buttons.map(button => (button.textContent || "").trim());
    const index = matchNumericChoice(answer, labels);
    if (index === null || !buttons[index]) return false;
    buttons[index].click();
    await sleep(220);
    if (!root.isConnected) return true;
  }
  return successVisible(root);
}

async function solveVirusPurge(root) {
  for (let wave = 0; wave < 2 && root.isConnected; wave++) {
    for (let tap = 0; tap < 5 && root.isConnected; tap++) {
      const virus = [...root.querySelectorAll("button")].find(button =>
        visible(button) && (button.textContent || "").includes("فيروس!"));
      if (!virus) break;
      pointerDown(virus);
      await sleep(110);
    }
    await sleep(250);
    if (!root.isConnected) return true;
  }
  return successVisible(root);
}

function detectMode(root) {
  const text = root.textContent || "";
  if (text.includes("رمز الإلغاء الأمني المطلوب")) return "code_entry";
  if (text.includes("الخطوة المطلوبة الآن")) return "sequence";
  if (text.includes("تثبيتات ناجحة")) return "timing_zone";
  if (text.includes("طاقة المولّد الاحتياطي")) return "drain_charge";
  if (text.includes("فواتير مضروبة متبقية")) return "spot_fake";
  if (text.includes("اقطع السلك")) return "wire_cut";
  if (text.includes("المعادلة")) return "math_shield";
  if (text.includes("الموجة") && text.includes("فيروسات باقية")) return "spam_purge";
  if (text.includes("السؤال") && text.includes("من") && text.includes("المفتش المالي")) return "multi_choice";
  return null;
}

export async function runCrisisOnce(documentRef = document) {
  const root = findCrisisRoot(documentRef);
  if (!root) return { detected: false, success: false, reason: "no_crisis" };
  await sleep(1100);
  if (!root.isConnected) return { detected: true, success: true, reason: "closed_before_action" };
  const mode = detectMode(root);
  const solvers = {
    code_entry: solveCodeEntry,
    sequence: solveSequence,
    timing_zone: solveTimingZone,
    drain_charge: solveDrainCharge,
    multi_choice: solveAudit,
    spot_fake: solveFakeInvoices,
    wire_cut: solveWireCut,
    math_shield: solveMath,
    spam_purge: solveVirusPurge
  };
  const solver = solvers[mode];
  if (!solver) return { detected: true, success: false, mode, reason: "unknown_mode" };
  const success = await solver(root);
  return { detected: true, success, mode, reason: success ? "verified_modal_resolution" : "solver_uncertain" };
}

export function installCrisisAdapter({
  documentRef = document,
  intervalMs = 250,
  onResult = () => {}
} = {}) {
  const state = { running: false, busy: false, timer: null, lastResult: null, lastError: null };

  async function tick() {
    if (!state.running || state.busy) return;
    state.busy = true;
    try {
      const result = await runCrisisOnce(documentRef);
      if (result.detected) {
        state.lastResult = result;
        onResult(result);
        if (!result.success) stop();
      }
    } catch (error) {
      state.lastError = String(error?.message || error);
      stop();
    } finally {
      state.busy = false;
    }
  }

  function start() {
    if (state.running) return;
    state.running = true;
    state.timer = setInterval(tick, intervalMs);
    tick();
  }

  function stop() {
    state.running = false;
    if (state.timer) clearInterval(state.timer);
    state.timer = null;
  }

  function status() {
    return { running: state.running, busy: state.busy, lastResult: state.lastResult, lastError: state.lastError };
  }

  return { start, stop, status, runOnce: () => runCrisisOnce(documentRef) };
}
