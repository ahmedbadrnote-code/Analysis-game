/**
 * Deterministic, DOM-independent crisis parsing helpers.
 * No eval, network, browser globals or game mutations.
 */
const FAKE_INVOICES = new Set([
  "تحويل ليلي لحساب «هاكر_مجهول»",
  "فاتورة «كوباية شاي بـ 40 مليون»",
  "سحب كاش بدون توقيع أو رقم سري",
  "شراء «أرض على كوكب زحل» وهمية",
  "عمولة «محفظة شبحية» غير مسجلة",
  "فاتورة «هواء معلب» باسم موظف مزور"
]);

const AUDIT_ANSWERS = new Map([
  ["المفتش المالي يطلب إثبات مصدر تدفقاتك النقدية السريعة فوراً:", "تقديم كشوف التداول الموثقة وفواتير الضرائب الإلكترونية"],
  ["اكتشف المراجع فجوة في تقييم أصولك الأجنبية، ما التصرف القانوني الصحيح؟", "إصدار ملحق تسوية محاسبية بسعر الصرف الرسمي للبنك المركزي"],
  ["البنك يطلب تأكيد الامتثال لقواعد مكافحة غسل الأموال (KYC/AML):", "تحديث بيانات السجل التجاري والبطاقة الضريبية ومصدر الأرباح"],
  ["مطلوب تسوية ضريبة الأرباح الرأسمالية على صفقات الأسهم الرابحة:", "سداد النسبة المقررة رسمياً والاحتفاظ بشهادة براءة ذمة مالية"]
]);

const COLOR_WORDS = [
  ["الأزرق", "blue"],
  ["الأخضر", "green"],
  ["الأحمر", "red"],
  ["الأصفر", "yellow"]
];

export function parseSequenceOrder(labels = []) {
  return labels.map(item => {
    const label = String(item?.label ?? item ?? "");
    const match = label.match(/^\s*([1-4])\s*[.．]/);
    return match ? { label, order: Number(match[1]) } : null;
  }).filter(Boolean).sort((a, b) => a.order - b.order);
}

export function parseWireCutOrder(rule) {
  const text = String(rule || "");
  const safeInstruction = text.split(/،\s*(?:ولا|وتجنّب)|\s*[—-]\s*(?:ولا|واترك)/u)[0];
  const matches = [...safeInstruction.matchAll(/(?:السلك\s+)?(الأزرق|الأخضر|الأحمر|الأصفر)/gu)];
  const colors = matches.map(match => COLOR_WORDS.find(([word]) => word === match[1])?.[1]).filter(Boolean);
  return [...new Set(colors)];
}

export function isKnownFakeInvoice(label) {
  const text = String(label || "").trim();
  return FAKE_INVOICES.has(text) || [...FAKE_INVOICES].some(fake => text.includes(fake));
}

export function findAuditAnswer(prompt, choices = []) {
  const answer = AUDIT_ANSWERS.get(String(prompt || "").trim());
  if (!answer) return null;
  const index = choices.findIndex(choice => String(choice?.label ?? choice).trim() === answer);
  return index >= 0 ? index : null;
}

export function solveArithmetic(expression) {
  const source = String(expression || "").replace(/[×x]/giu, "*").replace(/[÷]/gu, "/").replace(/,/gu, "");
  const tokens = source.match(/\d+(?:\.\d+)?|[()+\-*/]/gu);
  if (!tokens || tokens.join("") !== source.replace(/\s+/gu, "")) return null;
  let index = 0;
  function primary() {
    const token = tokens[index++];
    if (token === "(") {
      const value = sum();
      if (tokens[index++] !== ")") throw new Error("unclosed");
      return value;
    }
    if (token === "+") return primary();
    if (token === "-") return -primary();
    const number = Number(token);
    if (!Number.isFinite(number)) throw new Error("number");
    return number;
  }
  function product() {
    let value = primary();
    while (tokens[index] === "*" || tokens[index] === "/") {
      const op = tokens[index++];
      const right = primary();
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }
  function sum() {
    let value = product();
    while (tokens[index] === "+" || tokens[index] === "-") {
      const op = tokens[index++];
      const right = product();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }
  try {
    const value = sum();
    if (index !== tokens.length || !Number.isFinite(value)) return null;
    return Number(value.toFixed(8));
  } catch {
    return null;
  }
}

export function matchNumericChoice(answer, choices = []) {
  const target = Number(answer);
  if (!Number.isFinite(target)) return null;
  const index = choices.findIndex(choice => Number(String(choice).trim()) === target);
  return index >= 0 ? index : null;
}

export function selectVirusLabels(labels = []) {
  return labels.filter(label => /فيروس!/u.test(String(label)));
}


/** A closed modal alone is not proof that a crisis was solved. */
export function hasExplicitCrisisSuccess(text) {
  const value = String(text || "");
  return ["تم إحباط", "اجتياز التفتيش", "فك تجميد السيولة", "إعادة تشغيل السيرفرات", "تثبيت السوق بنجاح"]
    .some(marker => value.includes(marker));
}


/** A solver is complete only after every required action has been performed. */
export function isCrisisSolverComplete(completedSteps, requiredSteps) {
  return Number.isInteger(completedSteps) && Number.isInteger(requiredSteps) &&
    requiredSteps > 0 && completedSteps >= requiredSteps;
}

/** A completed solver may outlive its modal; an open modal still needs explicit success. */
export function verifyCrisisOutcome({ solverSuccess, stillOpen, explicitSuccess, explicitFailure }) {
  if (!solverSuccess || explicitFailure) return false;
  return stillOpen ? Boolean(explicitSuccess) : true;
}

/** The game emits this failure toast when a crisis resolution fails. */
export function hasExplicitCrisisFailure(text) {
  return String(text || "").includes("فشل حل أزمة طارئة");
}


/**
 * The game guarantees at least +6.2 charge per accepted tap. A 95% pre-tap
 * reading leaves a 1.2-point safety margin above the 93.8% mathematical
 * threshold, allowing a closed modal after the final tap to count as success.
 */
export function isDrainChargeCompletionSafe(chargeBeforeTap) {
  return Number.isFinite(chargeBeforeTap) && chargeBeforeTap >= 95 && chargeBeforeTap <= 100;
}
