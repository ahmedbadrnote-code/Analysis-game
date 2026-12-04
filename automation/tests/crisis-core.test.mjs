import test from "node:test";
import assert from "node:assert/strict";
import {
  parseSequenceOrder,
  parseWireCutOrder,
  isKnownFakeInvoice,
  findAuditAnswer,
  solveArithmetic,
  matchNumericChoice,
  selectVirusLabels,
  isDrainChargeCompletionSafe
} from "../crisis-core.mjs";

test("sequence parser returns only numbered safe steps in order", () => {
  const result = parseSequenceOrder([
    { label: "إلغاء الحماية مؤقتاً" },
    { label: "3. تأمين احتياطي الذهب" },
    { label: "1. تجميد السحب المشبوه" },
    { label: "4. فتح القنوات الآمنة" },
    { label: "2. توثيق الهوية الرقمية" }
  ]);
  assert.deepEqual(result.map(x => x.order), [1, 2, 3, 4]);
});

test("wire parser extracts only ordered cut colors before exclusions", () => {
  assert.deepEqual(parseWireCutOrder("اقطع السلك الأزرق أولاً ثم الأخضر، ولا تلمس الأحمر أو الأصفر أبداً!"), ["blue", "green"]);
  assert.deepEqual(parseWireCutOrder("اقطع السلك الأخضر أولاً، ثم الأصفر، ثم الأزرق — واترك الأحمر سليماً!"), ["green", "yellow", "blue"]);
});

test("fake invoice classifier matches exact known suspicious labels", () => {
  assert.equal(isKnownFakeInvoice("فاتورة «كوباية شاي بـ 40 مليون» 40,000,000 ج.م"), true);
  assert.equal(isKnownFakeInvoice("رواتب الموظفين الشهرية المعتمدة"), false);
});

test("audit answer lookup selects the exact correct visible option", () => {
  const choices = [
    "حذف سجل العمليات وإغلاق منصة التداول مؤقتاً",
    "تقديم كشوف التداول الموثقة وفواتير الضرائب الإلكترونية",
    "تحويل كامل الرصيد لحسابات عشوائية غير مسجلة"
  ];
  assert.equal(findAuditAnswer("المفتش المالي يطلب إثبات مصدر تدفقاتك النقدية السريعة فوراً:", choices), 1);
  assert.equal(findAuditAnswer("سؤال غير معروف", choices), null);
});

test("arithmetic parser handles precedence, parentheses and rejects unsafe syntax", () => {
  assert.equal(solveArithmetic("12 + 3 * 4"), 24);
  assert.equal(solveArithmetic("(12 + 3) * 4"), 60);
  assert.equal(solveArithmetic("20 ÷ 4 - 2"), 3);
  assert.equal(solveArithmetic("2 ** 8"), null);
  assert.equal(solveArithmetic("alert(1)"), null);
});

test("numeric choice matcher finds exact arithmetic answer", () => {
  assert.equal(matchNumericChoice(24, ["18", "24", "28"]), 1);
  assert.equal(matchNumericChoice(5, ["1", "2"]), null);
});

test("virus selector clicks only visibly labeled virus nodes", () => {
  assert.deepEqual(selectVirusLabels(["فيروس!", "خزينة", "مُطهَّر", "فيروس!"]), ["فيروس!", "فيروس!"]);
});


test("crisis outcome accepts a closed modal only after solver completion", async () => {
  const {
    hasExplicitCrisisSuccess,
    hasExplicitCrisisFailure,
    isCrisisSolverComplete,
    verifyCrisisOutcome
  } = await import("../crisis-core.mjs");

  assert.equal(hasExplicitCrisisSuccess("تم إحباط الهجوم بنجاح"), true);
  assert.equal(hasExplicitCrisisSuccess(""), false);
  assert.equal(hasExplicitCrisisSuccess("تم إغلاق النافذة"), false);
  assert.equal(hasExplicitCrisisFailure("فشل حل أزمة طارئة"), true);
  assert.equal(hasExplicitCrisisFailure(""), false);
  assert.equal(isCrisisSolverComplete(3, 3), true);
  assert.equal(isCrisisSolverComplete(2, 3), false);
  assert.equal(isCrisisSolverComplete(0, 3), false);
  assert.equal(verifyCrisisOutcome({solverSuccess:true,stillOpen:false,explicitSuccess:false,explicitFailure:false}), true);
  assert.equal(verifyCrisisOutcome({solverSuccess:false,stillOpen:false,explicitSuccess:false,explicitFailure:false}), false);
  assert.equal(verifyCrisisOutcome({solverSuccess:true,stillOpen:true,explicitSuccess:false,explicitFailure:false}), false);
  assert.equal(verifyCrisisOutcome({solverSuccess:true,stillOpen:false,explicitSuccess:false,explicitFailure:true}), false);
});


test("drain-charge close threshold is grounded in the game's minimum 6.2-point tap gain", () => {
  assert.equal(isDrainChargeCompletionSafe(95), true);
  assert.equal(isDrainChargeCompletionSafe(100), true);
  assert.equal(isDrainChargeCompletionSafe(94.9), false);
  assert.equal(isDrainChargeCompletionSafe(0), false);
  assert.equal(isDrainChargeCompletionSafe(Number.NaN), false);
});
