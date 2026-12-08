(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // automation/project-catalogue.mjs
  var PROJECT_CATALOGUE = Object.freeze([{ id: "click_boost", name: "\u062A\u0637\u0648\u064A\u0631 \u0642\u0648\u0629 \u0627\u0644\u0636\u063A\u0637\u0629", subtitle: "\u0631\u0641\u0639 \u0627\u0644\u0639\u0627\u0626\u062F \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0644\u0643\u0644 \u0636\u063A\u0637\u0629 \u0628\u0645\u0647\u0627\u0631\u0629 \u062A\u0646\u0641\u064A\u0630 \u0623\u0639\u0644\u0649", category: "click", baseCost: 85, costMultiplier: 1.92, clickBonus: 1.3, unlockAtEarned: 0 }, { id: "click_broker_terminal", name: "\u0645\u0646\u0635\u0629 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u0648\u0633\u0637\u0627\u0621", subtitle: "\u0623\u0648\u0627\u0645\u0631 \u0634\u0631\u0627\u0621 \u0641\u0648\u0631\u064A\u0629 \u062A\u0636\u0627\u0639\u0641 \u0639\u0627\u0626\u062F \u0636\u063A\u0637\u062A\u0643 \u0641\u064A \u0628\u062F\u0627\u064A\u0627\u062A \u0627\u0644\u062A\u0648\u0633\u0651\u0639", category: "click", baseCost: 6500, costMultiplier: 1.98, clickBonus: 12, unlockAtEarned: 2500 }, { id: "click_quant_algo", name: "\u0645\u0643\u062A\u0628 \u0627\u0644\u062A\u062F\u0627\u0648\u0644 \u0627\u0644\u0641\u0627\u0626\u0642", subtitle: "\u0623\u0631\u0628\u0627\u062D \u0645\u062F\u0631\u0648\u0633\u0629 \u0628\u0643\u0644 \u0646\u0642\u0631\u0629 \u062E\u0644\u0627\u0644 \u0645\u0648\u062C\u0627\u062A \u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0633\u0631\u064A\u0639\u0629", category: "click", baseCost: 48e3, costMultiplier: 2.04, clickBonus: 65, unlockAtEarned: 22e3 }, { id: "click_ai_execution", name: "\u0645\u062D\u0631\u0643 \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0627\u0644\u062E\u0648\u0627\u0631\u0632\u0645\u064A", subtitle: "\u062A\u0646\u0641\u064A\u0630 \u0639\u0627\u0644\u064A \u0627\u0644\u0633\u0631\u0639\u0629 \u064A\u0646\u0627\u0633\u0628 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0646\u0634\u0637\u064A\u0646 \u0644\u0628\u0646\u0627\u0621 \u0642\u0641\u0632\u0629 \u0633\u064A\u0648\u0644\u0629", category: "click", baseCost: 35e5, costMultiplier: 2.1, clickBonus: 1600, unlockAtEarned: 15e5 }, { id: "click_central_ops", name: "\u063A\u0631\u0641\u0629 \u0639\u0645\u0644\u064A\u0627\u062A \u0627\u0644\u0633\u064A\u0648\u0644\u0629 \u0627\u0644\u0633\u064A\u0627\u062F\u064A\u0629", subtitle: "\u0623\u0639\u0644\u0649 \u0642\u0648\u0629 \u062A\u0646\u0641\u064A\u0630 \u0636\u063A\u0637 \u0644\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0627\u0644\u0643\u0628\u0627\u0631", category: "click", baseCost: 85e6, costMultiplier: 2.14, clickBonus: 24e3, unlockAtEarned: 35e6 }, { id: "click_imperial_desk", name: "\u0645\u0643\u062A\u0628 \u0627\u0644\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064A\u0629 \u0644\u0644\u0633\u064A\u0648\u0644\u0629 \u0627\u0644\u0641\u0627\u0626\u0642\u0629", subtitle: "\u0642\u0641\u0632\u0629 \u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u0641\u064A \u0642\u0648\u0629 \u0627\u0644\u0636\u063A\u0637\u0629 \u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u0645\u0644\u064A\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u062A\u0631\u064A\u0644\u064A\u0648\u0646\u0627\u062A", category: "click", baseCost: 25e8, costMultiplier: 2.22, clickBonus: 42e4, unlockAtEarned: 1e9 }, { id: "special_auto_clicker", name: "\u0628\u0648\u062A \u0627\u0644\u0646\u0642\u0631 \u0627\u0644\u0630\u0643\u064A", subtitle: "\u064A\u0646\u0641\u0651\u0630 \u0636\u063A\u0637\u0627\u062A \u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0645\u0633\u062A\u0645\u0631\u0629 \u0643\u0644 \u062B\u0627\u0646\u064A\u0629 \u0628\u0646\u0627\u0621\u064B \u0639\u0644\u0649 \u0642\u0648\u0629 \u0636\u063A\u0637\u062A\u0643 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629", category: "special", baseCost: 5500, costMultiplier: 6.2, maxLevel: 5, effectLabel: "+0.45 \u0636\u063A\u0637\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0629 / \u062B \u0644\u0643\u0644 \u0645\u0633\u062A\u0648\u0649", unlockAtEarned: 2500 }, { id: "special_crit_clicks", name: "\u0636\u0631\u0628\u0627\u062A \u0627\u0644\u062D\u0638 \u0627\u0644\u0630\u0647\u0628\u064A\u0629", subtitle: "\u0641\u0631\u0635\u0629 \u062A\u062D\u0648\u0651\u0644 \u0636\u063A\u0637\u062A\u0643 \u0625\u0644\u0649 \u0636\u0631\u0628\u0629 \u0630\u0647\u0628\u064A\u0629 \u0645\u0636\u0627\u0639\u0641\u0629 \u0628\u0648\u0645\u064A\u0636 \u062E\u0627\u0635", category: "special", baseCost: 24e3, costMultiplier: 6.2, maxLevel: 5, effectLabel: "+5% \u0641\u0631\u0635\u0629 \u0636\u063A\u0637\u0629 \u0630\u0647\u0628\u064A\u0629 (\u062D\u062A\u0649 25%)", unlockAtEarned: 11e3 }, { id: "special_hype_stabilizer", name: "\u0645\u064F\u0628\u0631\u0651\u062F \u062D\u0645\u0627\u0633 \u0627\u0644\u0636\u063A\u0637", subtitle: "\u064A\u0628\u0637\u0651\u0626 \u0647\u0628\u0648\u0637 \u0645\u0624\u0634\u0631 \u0627\u0644\u062D\u0645\u0627\u0633 \u0648\u064A\u062C\u0639\u0644 \u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0644\u0627\u0646\u0641\u062C\u0627\u0631 \u0627\u0644\u0645\u0627\u0633\u064A \u0623\u0633\u0647\u0644 \u0648\u0623\u0637\u0648\u0644", category: "special", baseCost: 75e3, costMultiplier: 6.4, maxLevel: 4, effectLabel: "-14% \u0647\u0628\u0648\u0637 \u0627\u0644\u062D\u0645\u0627\u0633 \u0648 +2\u062B \u0644\u0644\u0630\u0631\u0648\u0629", unlockAtEarned: 35e3 }, { id: "special_tax_accountant", name: "\u0645\u0643\u062A\u0628 \u0627\u0644\u0645\u062D\u0627\u0633\u0628\u0629 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064A", subtitle: "\u064A\u0642\u0644\u0651\u0635 \u0627\u0644\u0636\u0631\u0627\u0626\u0628 \u0648\u0645\u0635\u0627\u0631\u064A\u0641 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0628\u0634\u0643\u0644 \u062F\u0627\u0626\u0645 \u0644\u062D\u0645\u0627\u064A\u0629 \u0623\u0631\u0628\u0627\u062D\u0643 \u0627\u0644\u0635\u0627\u0641\u064A\u0629", category: "special", baseCost: 14e4, costMultiplier: 6.2, maxLevel: 5, effectLabel: "-6% \u062E\u0635\u0645 \u062F\u0627\u0626\u0645 \u0639\u0644\u0649 \u0627\u0644\u0636\u0631\u0627\u0626\u0628 (\u062D\u062A\u0649 30%)", unlockAtEarned: 6e4 }, { id: "special_fee_reducer", name: "\u0639\u0636\u0648\u064A\u0629 \u0633\u0645\u0633\u0627\u0631 VIP", subtitle: "\u062A\u062E\u0641\u0636 \u0639\u0645\u0648\u0644\u0627\u062A \u0627\u0644\u062A\u062F\u0627\u0648\u0644 \u0641\u064A \u0627\u0644\u0630\u0647\u0628 \u0648\u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0648\u0628\u0648\u0631\u0635\u0629 \u0627\u0644\u0634\u0631\u0643\u0627\u062A", category: "special", baseCost: 26e4, costMultiplier: 6.5, maxLevel: 5, effectLabel: "\u062E\u0635\u0645 -10% \u0639\u0644\u0649 \u0643\u0644 \u0627\u0644\u0639\u0645\u0648\u0644\u0627\u062A (\u062D\u062A\u0649 50%)", unlockAtEarned: 12e4 }, { id: "special_passive_synergy", name: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u062A\u0643\u062A\u0644 \u0627\u0644\u0642\u0627\u0628\u0636", subtitle: "\u064A\u0631\u0628\u0637 \u0645\u0634\u0627\u0631\u064A\u0639\u0643 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0628\u0625\u062F\u0627\u0631\u0629 \u0645\u0631\u0643\u0632\u064A\u0629 \u062A\u0631\u0641\u0639 \u0625\u0646\u062A\u0627\u062C\u064A\u062A\u0647\u0627 \u062C\u0645\u064A\u0639\u0627\u064B", category: "special", baseCost: 12e5, costMultiplier: 6.6, maxLevel: 5, effectLabel: "+5% \u0643\u0641\u0627\u0621\u0629 \u0625\u0636\u0627\u0641\u064A\u0629 \u0644\u0643\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 (\u062D\u062A\u0649 +25%)", unlockAtEarned: 48e4 }, { id: "special_insider_radar", name: "\u0645\u0638\u0644\u0629 \u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0633\u064A\u0627\u062F\u064A \u0648\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0632\u0645\u0627\u062A", subtitle: "\u062A\u0645\u0646\u062D\u0643 \u0648\u0642\u062A\u0627\u064B \u0625\u0636\u0627\u0641\u064A\u0627\u064B \u0644\u0644\u062A\u0639\u0627\u0645\u0644 \u0645\u0639 \u0627\u0644\u0623\u0632\u0645\u0627\u062A \u0648\u062A\u0631\u0641\u0639 \u062C\u0648\u0627\u0626\u0632 \u0627\u0644\u062A\u062D\u062F\u064A\u0627\u062A \u0627\u0644\u0630\u0647\u0646\u064A\u0629", category: "special", baseCost: 24e5, costMultiplier: 6.8, maxLevel: 4, effectLabel: "+15% \u062C\u0648\u0627\u0626\u0632 \u0627\u0644\u062A\u062D\u062F\u064A\u0627\u062A +3\u062B \u062D\u0645\u0627\u064A\u0629 \u0628\u0627\u0644\u0623\u0632\u0645\u0627\u062A", unlockAtEarned: 95e4 }, { id: "special_crit_multiplier", name: "\u062D\u062F\u0633 \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0627\u0644\u0630\u0647\u0628\u064A\u0629", subtitle: "\u064A\u0636\u0627\u0639\u0641 \u0639\u0627\u0626\u062F \u0627\u0644\u0636\u0631\u0628\u0627\u062A \u0627\u0644\u0630\u0647\u0628\u064A\u0629 \u0639\u0646\u062F \u062A\u0641\u0639\u064A\u0644\u0647\u0627 \u0644\u0623\u0642\u0635\u0649 \u0645\u0643\u0633\u0628 \u0641\u064A \u0644\u062D\u0638\u0629 \u0648\u0627\u062D\u062F\u0629", category: "special", baseCost: 45e5, costMultiplier: 7, maxLevel: 4, effectLabel: "+0.5\xD7 \u0642\u0648\u0629 \u0627\u0644\u0636\u063A\u0637\u0629 \u0627\u0644\u0630\u0647\u0628\u064A\u0629 (\u062D\u062A\u0649 x5)", unlockAtEarned: 16e5 }, { id: "cd_27", name: "\u0634\u0647\u0627\u062F\u0627\u062A \u0639\u0627\u0626\u062F 27%", subtitle: "\u062F\u062E\u0644 \u0628\u0646\u0643\u064A \u062B\u0627\u0628\u062A \u0648\u0645\u0646\u062A\u0638\u0645 \u0628\u0627\u0644\u062C\u0646\u064A\u0647 \u0627\u0644\u0645\u0635\u0631\u064A", category: "project", baseCost: 260, costMultiplier: 1.56, incomePerSec: 0.75, unlockAtEarned: 90 }, { id: "freelance_agency", name: "\u0648\u0643\u0627\u0644\u0629 \u062A\u0633\u0648\u064A\u0642 \u0648\u0628\u0631\u0645\u062C\u0629 \u0631\u0642\u0645\u064A\u0629", subtitle: "\u0641\u0631\u064A\u0642 \u0631\u0642\u0645\u064A \u064A\u0639\u0645\u0644 \u0639\u0644\u0649 \u0645\u062F\u0627\u0631 \u0627\u0644\u0633\u0627\u0639\u0629 \u0628\u0639\u0642\u0648\u062F \u0634\u0647\u0631\u064A\u0629 \u0645\u062A\u0643\u0631\u0631\u0629", category: "project", baseCost: 2200, costMultiplier: 1.58, incomePerSec: 2.6, unlockAtEarned: 750 }, { id: "dropshipping", name: "\u0645\u062A\u0627\u062C\u0631 \u0627\u0644\u062F\u0631\u0648\u0628\u0634\u064A\u0628\u064A\u0646\u062C \u0648\u0627\u0644\u0645\u062D\u062A\u0648\u0649", subtitle: "\u0645\u062A\u0627\u062C\u0631 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0648\u0634\u0628\u0643\u0629 \u0642\u0646\u0648\u0627\u062A \u062A\u0628\u064A\u0639 \u0639\u0627\u0644\u0645\u064A\u0627\u064B \u0637\u0648\u0627\u0644 \u0627\u0644\u064A\u0648\u0645", category: "project", baseCost: 16500, costMultiplier: 1.59, incomePerSec: 11, unlockAtEarned: 5500 }, { id: "logistics_fleet", name: "\u0623\u0633\u0637\u0648\u0644 \u0634\u062D\u0646 \u0648\u062A\u0648\u0632\u064A\u0639 \u0630\u0643\u064A", subtitle: "\u0645\u062E\u0627\u0632\u0646 \u0648\u0634\u0627\u062D\u0646\u0627\u062A \u062A\u0648\u0632\u064A\u0639 \u062A\u063A\u0637\u064A \u0645\u062D\u0627\u0641\u0638\u0627\u062A \u0645\u0635\u0631 \u0628\u0639\u0648\u0627\u0626\u062F \u0645\u062A\u0635\u0627\u0639\u062F\u0629", category: "project", baseCost: 135e3, costMultiplier: 1.61, incomePerSec: 58, unlockAtEarned: 45e3 }, { id: "real_estate_towers", name: "\u0635\u0646\u062F\u0648\u0642 \u0623\u0628\u0631\u0627\u062C \u0627\u0644\u0639\u0627\u0635\u0645\u0629 \u0648\u0627\u0644\u0633\u0627\u062D\u0644", subtitle: "\u0639\u0648\u0627\u0626\u062F \u0625\u064A\u062C\u0627\u0631\u064A\u0629 \u0648\u062A\u062C\u0627\u0631\u064A\u0629 \u0636\u062E\u0645\u0629 \u0641\u064A \u0623\u0631\u0642\u0649 \u0627\u0644\u0645\u062F\u0646 \u0627\u0644\u062C\u062F\u064A\u062F\u0629", category: "project", baseCost: 78e4, costMultiplier: 1.62, incomePerSec: 260, unlockAtEarned: 22e4 }, { id: "global_hedge_fund", name: "\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u062A\u062D\u0648\u0637 \u0648\u0627\u0644\u0645\u0648\u0627\u0646\u0626 \u0627\u0644\u0639\u0627\u0644\u0645\u064A\u0629", subtitle: "\u0625\u062F\u0627\u0631\u0629 \u0623\u0635\u0648\u0644 \u062F\u0648\u0644\u064A\u0629 \u0648\u062E\u0637\u0648\u0637 \u0644\u0648\u062C\u0633\u062A\u064A\u0629 \u0639\u0644\u0649 \u0642\u0646\u0627\u0629 \u0627\u0644\u0633\u0648\u064A\u0633", category: "project", baseCost: 55e6, costMultiplier: 1.66, incomePerSec: 7200, unlockAtEarned: 15e6 }, { id: "pharma_biotech", name: "\u0645\u062C\u0645\u0639 \u0627\u0644\u0635\u0646\u0627\u0639\u0627\u062A \u0627\u0644\u062F\u0648\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u062A\u0642\u0646\u064A\u0629", subtitle: "\u0645\u0635\u0627\u0646\u0639 \u0648\u0645\u062E\u062A\u0628\u0631\u0627\u062A \u062A\u0635\u062F\u064A\u0631 \u0625\u0642\u0644\u064A\u0645\u064A\u0629 \u0628\u0647\u0648\u0627\u0645\u0634 \u0631\u0628\u062D \u0645\u0631\u062A\u0641\u0639\u0629 \u0648\u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u0639\u0627\u0644\u064D", category: "project", baseCost: 65e7, costMultiplier: 1.68, incomePerSec: 56e3, unlockAtEarned: 18e7 }, { id: "green_hydrogen", name: "\u0645\u062D\u0637\u0627\u062A \u0627\u0644\u0637\u0627\u0642\u0629 \u0648\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0631\u0642\u0645\u064A", subtitle: "\u062A\u0635\u062F\u064A\u0631 \u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0646\u0638\u064A\u0641\u0629 \u0648\u062E\u062F\u0645\u0627\u062A \u0645\u0627\u0644\u064A\u0629 \u0639\u0627\u0628\u0631\u0629 \u0644\u0644\u062D\u062F\u0648\u062F", category: "project", baseCost: 85e8, costMultiplier: 1.7, incomePerSec: 52e4, unlockAtEarned: 22e8 }, { id: "sovereign_wealth_fund", name: "\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u062B\u0631\u0648\u0629 \u0627\u0644\u0633\u064A\u0627\u062F\u064A \u0627\u0644\u062E\u0627\u0635", subtitle: "\u0627\u0644\u0630\u0631\u0627\u0639 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u064A \u0627\u0644\u0623\u0636\u062E\u0645 \u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u0645\u0644\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649", category: "project", baseCost: 24e10, costMultiplier: 1.73, incomePerSec: 98e5, unlockAtEarned: 65e9 }, { id: "nile_mega_corridor", name: "\u0645\u0645\u0631 \u0627\u0644\u0646\u064A\u0644 \u0627\u0644\u0644\u0648\u062C\u0633\u062A\u064A \u0627\u0644\u0642\u0627\u0631\u064A", subtitle: "\u0634\u0628\u0643\u0629 \u0645\u0648\u0627\u0646\u0626 \u0648\u0633\u0643\u0643 \u062D\u062F\u064A\u062F\u064A\u0629 \u062A\u0631\u0628\u0637 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 \u0628\u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0648\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0623\u062D\u0645\u0631", category: "project", baseCost: 175e10, costMultiplier: 1.76, incomePerSec: 58e6, unlockAtEarned: 5e11 }, { id: "global_central_reserve", name: "\u0628\u0646\u0643 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637 \u0627\u0644\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064A", subtitle: "\u0623\u0636\u062E\u0645 \u0645\u0624\u0633\u0633\u0629 \u0645\u0627\u0644\u064A\u0629 \u0639\u0627\u0628\u0631\u0629 \u0644\u0644\u0642\u0627\u0631\u0627\u062A \u0644\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u064A\u0644\u064A\u0648\u0646\u0627\u062A", category: "project", baseCost: 12e12, costMultiplier: 1.8, incomePerSec: 32e7, unlockAtEarned: 32e11 }].map((item) => Object.freeze(item)));
  var PROJECT_CATALOGUE_SOURCE = "EGP_EMPIRE_VERIFIED_EXTRACTION.txt / var Ft";

  // automation/economy-core.mjs
  var economy_core_exports = {};
  __export(economy_core_exports, {
    FINANCIAL_POLICIES: () => FINANCIAL_POLICIES,
    applyStockDividendDiminishingReturns: () => applyStockDividendDiminishingReturns,
    calculateAuctionRelicValue: () => calculateAuctionRelicValue,
    calculateClickUpgradeMarginalValue: () => calculateClickUpgradeMarginalValue,
    calculateCriticalClickMarginalValue: () => calculateCriticalClickMarginalValue,
    calculateEffectiveClickIncome: () => calculateEffectiveClickIncome,
    calculateEffectivePassiveIncome: () => calculateEffectivePassiveIncome,
    calculateFeeReducerMarginalValue: () => calculateFeeReducerMarginalValue,
    calculateGlobalIncomeMultiplier: () => calculateGlobalIncomeMultiplier,
    calculateHypeStabilizerMarginalValue: () => calculateHypeStabilizerMarginalValue,
    calculatePassiveSynergyMarginalValue: () => calculatePassiveSynergyMarginalValue,
    calculatePassiveWealthMultiplier: () => calculatePassiveWealthMultiplier,
    calculateProjectMarginalNetIncome: () => calculateProjectMarginalNetIncome,
    calculateStarterBoost: () => calculateStarterBoost,
    calculateTaxAccountantMarginalValue: () => calculateTaxAccountantMarginalValue,
    calculateTaxProfile: () => calculateTaxProfile,
    calculateVerifiedTaxProfile: () => calculateVerifiedTaxProfile,
    computeAutoClickerGrossPerSecond: () => computeAutoClickerGrossPerSecond,
    computeBaseClickPower: () => computeBaseClickPower,
    computeBasePassiveIncome: () => computeBasePassiveIncome,
    dailyGrandChestReward: () => dailyGrandChestReward,
    dailyMissionBase: () => dailyMissionBase,
    dailyMissionReward: () => dailyMissionReward,
    evaluateProjectPurchase: () => evaluateProjectPurchase,
    paybackSeconds: () => paybackSeconds,
    projectCost: () => projectCost,
    rankInvestmentCandidates: () => rankInvestmentCandidates,
    roundTripBreakEvenRise: () => roundTripBreakEvenRise,
    stockDividendPaybackSeconds: () => stockDividendPaybackSeconds
  });
  function projectCost(baseCost, costMultiplier, currentLevel) {
    const base = Number(baseCost);
    const multiplier = Number(costMultiplier);
    const level = Number(currentLevel);
    if (!Number.isFinite(base) || base < 0) return Infinity;
    if (!Number.isFinite(multiplier) || multiplier < 0) return Infinity;
    if (!Number.isFinite(level) || level < 0) return Infinity;
    const result = base * Math.pow(multiplier, Math.floor(level));
    if (!Number.isFinite(result) || result >= 1e300) return Infinity;
    return Math.floor(result);
  }
  function computeBaseClickPower(projectsOwned = {}, catalogue = []) {
    let value = 1;
    for (const item of catalogue) {
      if (item?.category !== "click" || !Number.isFinite(item.clickBonus)) continue;
      const level = Math.max(0, Math.floor(Number(projectsOwned[item.id] || 0)));
      value += level * item.clickBonus;
    }
    return value;
  }
  function applyStockDividendDiminishingReturns(value, parameters = void 0) {
    const amount = Number(value);
    if (!Number.isFinite(amount) || amount <= 0) return 0;
    const threshold = Number(parameters?.linearThreshold ?? 2e5);
    const cap = Number(parameters?.cap ?? 25e5);
    if (!Number.isFinite(threshold) || threshold <= 0 || !Number.isFinite(cap) || cap <= 0) return null;
    if (amount <= threshold) return amount;
    return Math.min(cap, threshold + Math.sqrt((amount - threshold) * threshold));
  }
  function computeBasePassiveIncome({
    projectsOwned = {},
    catalogue = [],
    companyStockDividends = 0,
    companyDividends = 0,
    passiveSynergyLevel = 0,
    stockDividendParameters = void 0,
    sourceParameters = void 0
  } = {}) {
    let projectIncome = 0;
    for (const item of catalogue) {
      if (item?.category !== "project" || !Number.isFinite(item.incomePerSec)) continue;
      const level = Math.max(0, Math.floor(Number(projectsOwned[item.id] || 0)));
      projectIncome += level * item.incomePerSec;
    }
    const synergy = 1 + 0.05 * Math.max(0, Number(passiveSynergyLevel) || 0);
    const sourceStockDividendParameters = stockDividendParameters ?? (sourceParameters?.valid === true ? sourceParameters.parameters?.stockDividendDiminishingReturns : void 0);
    const cappedStockDividends = applyStockDividendDiminishingReturns(
      companyStockDividends,
      sourceStockDividendParameters
    );
    if (cappedStockDividends === null) return null;
    return projectIncome * synergy + cappedStockDividends + Math.max(0, Number(companyDividends) || 0);
  }
  function calculateGlobalIncomeMultiplier({
    cashbackRate = 0,
    hasBlackCardVip = false,
    hasStarterCrownVip = false,
    hasWhalePass = false,
    clanIncomePct = 0,
    quizBoostActive = false,
    vipBoostActive = false,
    callBoostActive = false,
    wheelBoostActive = false,
    penalized = false
  } = {}) {
    const cashback = Number(cashbackRate);
    const clan = Number(clanIncomePct);
    if (cashbackRate === null || cashbackRate === void 0 || !Number.isFinite(cashback) || cashback < 0) {
      return { valid: false, reason: "invalid_cashbackRate" };
    }
    if (clanIncomePct === null || clanIncomePct === void 0 || !Number.isFinite(clan)) {
      return { valid: false, reason: "invalid_clanIncomePct" };
    }
    const vipFactor = 1 + (hasBlackCardVip ? 0.3 : 0) + (hasStarterCrownVip ? 0.15 : 0) + (hasWhalePass ? 0.2 : 0);
    const clanFactor = 1 + Math.min(20, Math.max(0, clan)) / 100;
    const temporaryFactor = Math.min(
      1.65,
      (quizBoostActive ? 1.18 : 1) * (vipBoostActive ? 1.28 : 1) * (callBoostActive ? 1.18 : 1) * (wheelBoostActive ? 1.24 : 1)
    );
    const penaltyFactor = penalized ? 0.55 : 1;
    const baseFactor = 1 + cashback + (vipFactor - 1) + (clanFactor - 1);
    const multiplier = baseFactor * temporaryFactor * penaltyFactor;
    return Number.isFinite(multiplier) ? { valid: true, multiplier, vipFactor, clanFactor, baseFactor, temporaryFactor, penaltyFactor } : { valid: false, reason: "multiplier_overflow" };
  }
  function calculateStarterBoost(startedAtMs, nowMs) {
    if (startedAtMs === null || startedAtMs === void 0 || nowMs === null || nowMs === void 0 || !Number.isFinite(Number(startedAtMs)) || !Number.isFinite(Number(nowMs)) || Number(startedAtMs) <= 0) {
      return { valid: false, active: null, clickMultiplier: null, passiveMultiplier: null, remainingSec: null };
    }
    const elapsed = Number(nowMs) - Number(startedAtMs);
    if (elapsed < 0 || elapsed >= 18e4) {
      return { valid: true, active: false, clickMultiplier: 1, passiveMultiplier: 1, remainingSec: 0 };
    }
    return {
      valid: true,
      active: true,
      clickMultiplier: 1.5,
      passiveMultiplier: 1.35,
      remainingSec: Math.max(1, Math.ceil((18e4 - elapsed) / 1e3))
    };
  }
  function calculatePassiveWealthMultiplier(netWorth, parameters) {
    const worth = Number(netWorth);
    if (netWorth === null || netWorth === void 0 || !Number.isFinite(worth) || worth < 0 || !parameters || typeof parameters !== "object") return null;
    const {
      threshold1,
      threshold2,
      firstFloor,
      firstSlope,
      secondFloor,
      secondBase,
      secondSlope,
      excessLogStart,
      excessLogPower,
      excessLogSlope
    } = parameters;
    const values = [threshold1, threshold2, firstFloor, firstSlope, secondFloor, secondBase, secondSlope].map(Number);
    const hasExtendedFirstBand = excessLogStart !== void 0 || excessLogPower !== void 0 || excessLogSlope !== void 0;
    const extendedValuesValid = !hasExtendedFirstBand || [excessLogStart, excessLogPower, excessLogSlope].every((value) => value !== null && value !== void 0 && Number.isFinite(Number(value)) && Number(value) >= 0);
    if (!values.every(Number.isFinite) || !extendedValuesValid || threshold1 <= 0 || threshold2 <= threshold1 || firstFloor < 0 || firstFloor > 1 || firstSlope < 0 || secondFloor < 0 || secondFloor > 1 || secondBase < 0 || secondSlope < 0) return null;
    if (worth <= threshold1) return 1;
    if (worth <= threshold2) {
      const log2 = Math.log10(worth / threshold1);
      const extendedPenalty = hasExtendedFirstBand ? Math.max(0, log2 - Number(excessLogStart)) ** Number(excessLogPower) * Number(excessLogSlope) : 0;
      return Math.max(firstFloor, 1 / (1 + log2 * firstSlope + extendedPenalty));
    }
    const log = Math.log10(worth / threshold2);
    return Math.max(secondFloor, secondBase / (1 + log * secondSlope));
  }
  function calculateEffectivePassiveIncome({
    basePassivePerSec,
    globalIncomeMultiplier = 1,
    whalePassPassiveMultiplier = 1,
    luxuryPassiveFactor = 1,
    policyPassiveMultiplier = 1,
    activeInvestorBonusPct = 0,
    starterPassiveMultiplier = 1,
    vaultBoostMultiplier = 1,
    autoClickerGrossPerSec = 0,
    operatingCostPerSec = 0,
    idleCashTaxPerSec = 0,
    loanDragPerSec = 0,
    bankFrozen = false,
    globalPassiveMultiplierCap = Number.POSITIVE_INFINITY,
    passiveWealthMultiplier = 1
  } = {}) {
    const required = Number(basePassivePerSec);
    if (basePassivePerSec === null || basePassivePerSec === void 0 || typeof basePassivePerSec === "string" && basePassivePerSec.trim() === "" || !Number.isFinite(required) || required < 0) {
      return { valid: false, reason: "base_passive_missing_or_invalid" };
    }
    const factors = {
      globalIncomeMultiplier,
      whalePassPassiveMultiplier,
      luxuryPassiveFactor,
      policyPassiveMultiplier,
      starterPassiveMultiplier,
      vaultBoostMultiplier,
      passiveWealthMultiplier
    };
    for (const [name, raw] of Object.entries(factors)) {
      if (raw === null || raw === void 0 || !Number.isFinite(Number(raw)) || Number(raw) < 0) {
        return { valid: false, reason: "invalid_" + name };
      }
    }
    const amounts = { autoClickerGrossPerSec, operatingCostPerSec, idleCashTaxPerSec, loanDragPerSec };
    for (const [name, raw] of Object.entries(amounts)) {
      if (raw === null || raw === void 0 || !Number.isFinite(Number(raw)) || Number(raw) < 0) {
        return { valid: false, reason: "invalid_" + name };
      }
    }
    const prePolicyPassivePerSec = required * Number(globalIncomeMultiplier) * Number(whalePassPassiveMultiplier) * Number(luxuryPassiveFactor);
    const cap = Number(globalPassiveMultiplierCap);
    if (globalPassiveMultiplierCap === null || globalPassiveMultiplierCap === void 0 || Number.isNaN(cap) || cap <= 0) return { valid: false, reason: "invalid_globalPassiveMultiplierCap" };
    if (activeInvestorBonusPct === null || activeInvestorBonusPct === void 0 || typeof activeInvestorBonusPct === "string" && activeInvestorBonusPct.trim() === "" || !Number.isFinite(Number(activeInvestorBonusPct))) {
      return { valid: false, reason: "invalid_activeInvestorBonusPct" };
    }
    const investorMultiplier = 1 + Number(activeInvestorBonusPct) / 100;
    if (!Number.isFinite(investorMultiplier) || investorMultiplier < 0) {
      return { valid: false, reason: "invalid_activeInvestorBonusPct" };
    }
    const rawPassiveMultiplier = Number(globalIncomeMultiplier) * Number(whalePassPassiveMultiplier) * Number(luxuryPassiveFactor) * Number(policyPassiveMultiplier) * investorMultiplier * Number(starterPassiveMultiplier) * Number(vaultBoostMultiplier);
    const cappedPassiveMultiplier = Math.min(cap, rawPassiveMultiplier);
    const boostedPassivePerSec = bankFrozen ? 0 : required * cappedPassiveMultiplier * Number(passiveWealthMultiplier);
    const autoClick = bankFrozen ? 0 : Number(autoClickerGrossPerSec);
    const grossPassivePerSec = boostedPassivePerSec + autoClick;
    const operatingCost = bankFrozen ? 0 : Number(operatingCostPerSec);
    const idleTax = Number(idleCashTaxPerSec);
    const loanDrag = Number(loanDragPerSec);
    const incomeTaxPerSec = Math.min(grossPassivePerSec * 0.45, operatingCost);
    const effectivePassivePerSec = Math.max(0, grossPassivePerSec - incomeTaxPerSec);
    return {
      valid: Number.isFinite(grossPassivePerSec) && Number.isFinite(effectivePassivePerSec),
      prePolicyPassivePerSec,
      rawPassiveMultiplier,
      cappedPassiveMultiplier,
      globalPassiveMultiplierCap: cap,
      passiveWealthMultiplier: Number(passiveWealthMultiplier),
      boostedPassivePerSec,
      autoClickerGrossPerSec: autoClick,
      grossPassivePerSec,
      operatingCostPerSec: operatingCost,
      incomeTaxPerSec,
      effectivePassivePerSec,
      idleCashTaxPerSec: idleTax,
      loanDragPerSec: loanDrag,
      estimatedCashNetPerSec: effectivePassivePerSec - idleTax - loanDrag,
      bankFrozen: !!bankFrozen
    };
  }
  function computeAutoClickerGrossPerSecond(level, effectiveClickBase, perLevelMultiplier = 0.45) {
    const safeLevel = Math.max(0, Math.floor(Number(level) || 0));
    const clickValue = Math.max(1, Number(effectiveClickBase) || 1);
    if (perLevelMultiplier === null || perLevelMultiplier === void 0 || typeof perLevelMultiplier === "string" && perLevelMultiplier.trim() === "") return NaN;
    const multiplier = Number(perLevelMultiplier);
    if (!Number.isFinite(multiplier) || multiplier < 0) return NaN;
    return safeLevel * multiplier * clickValue;
  }
  function paybackSeconds(cost, marginalNetPerSec) {
    const c = Number(cost);
    const income = Number(marginalNetPerSec);
    if (!Number.isFinite(c) || c < 0 || !Number.isFinite(income) || income <= 0) return Infinity;
    return c / income;
  }
  function rankInvestmentCandidates(candidates, {
    balance = 0,
    reserve = 0,
    horizonSeconds = 86400
  } = {}) {
    const spendable = Math.max(0, Number(balance) - Math.max(0, Number(reserve)));
    return (Array.isArray(candidates) ? candidates : []).filter((candidate) => candidate && candidate.unlocked !== false).map((candidate) => {
      const cost = Number(candidate.cost);
      const marginalNetPerSec = Number(candidate.marginalNetPerSec);
      const payback = paybackSeconds(cost, marginalNetPerSec);
      return { ...candidate, cost, marginalNetPerSec, paybackSeconds: payback };
    }).filter(
      (candidate) => Number.isFinite(candidate.cost) && candidate.cost > 0 && candidate.cost <= spendable && Number.isFinite(candidate.marginalNetPerSec) && candidate.marginalNetPerSec > 0 && candidate.paybackSeconds <= horizonSeconds
    ).sort(
      (a, b) => a.paybackSeconds - b.paybackSeconds || b.marginalNetPerSec - a.marginalNetPerSec
    );
  }
  var TAX_BRACKETS = [
    { index: 0, name: "\u0625\u0639\u0641\u0627\u0621 \u0631\u0648\u0651\u0627\u062F \u0627\u0644\u0628\u062F\u0627\u064A\u0629", minNetWorth: 0, idleCashAllowance: 5e5, idleCashRatePerMin: 0, operatingOverheadRate: 0 },
    { index: 1, name: "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 (\u062A\u0627\u062C\u0631 \u0635\u0627\u0639\u062F)", minNetWorth: 35e4, idleCashAllowance: 1e6, idleCashRatePerMin: 3e-4, operatingOverheadRate: 0.04 },
    { index: 2, name: "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 (\u0645\u0633\u062A\u062B\u0645\u0631)", minNetWorth: 35e5, idleCashAllowance: 4e6, idleCashRatePerMin: 5e-4, operatingOverheadRate: 0.07 },
    { index: 3, name: "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629 (\u062D\u0648\u062A \u0633\u0648\u0642)", minNetWorth: 35e6, idleCashAllowance: 2e7, idleCashRatePerMin: 8e-4, operatingOverheadRate: 0.11 },
    { index: 4, name: "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u0631\u0627\u0628\u0639\u0629 (\u0642\u0637\u0628 \u0623\u0639\u0645\u0627\u0644)", minNetWorth: 25e7, idleCashAllowance: 8e7, idleCashRatePerMin: 12e-4, operatingOverheadRate: 0.15 },
    { index: 5, name: "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u062E\u0627\u0645\u0633\u0629 (\u0645\u0644\u064A\u0627\u0631\u062F\u064A\u0631)", minNetWorth: 15e8, idleCashAllowance: 35e7, idleCashRatePerMin: 16e-4, operatingOverheadRate: 0.19 },
    { index: 6, name: "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u0633\u0627\u062F\u0633\u0629 (\u0642\u0637\u0628 \u0625\u0642\u0644\u064A\u0645\u064A)", minNetWorth: 8e9, idleCashAllowance: 15e8, idleCashRatePerMin: 2e-3, operatingOverheadRate: 0.23 },
    { index: 7, name: "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0639\u0629 (\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631 \u0627\u0644\u062C\u0646\u064A\u0647)", minNetWorth: 35e9, idleCashAllowance: 5e9, idleCashRatePerMin: 25e-4, operatingOverheadRate: 0.27 },
    { index: 8, name: "\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u0646\u062E\u0628\u0629 (\u0646\u0627\u062F\u064A \u0627\u0644\u0640 100 \u0645\u0644\u064A\u0627\u0631)", minNetWorth: 1e11, idleCashAllowance: 15e9, idleCashRatePerMin: 3e-3, operatingOverheadRate: 0.31 },
    { index: 9, name: "\u0627\u0644\u0634\u0631\u064A\u062D\u0629 \u0627\u0644\u0633\u064A\u0627\u062F\u064A\u0629 \u0627\u0644\u0639\u0644\u064A\u0627", minNetWorth: 25e10, idleCashAllowance: 3e10, idleCashRatePerMin: 36e-4, operatingOverheadRate: 0.35 }
  ];
  var FINANCIAL_POLICIES = {
    balanced: { clickMult: 1, passiveMult: 1, taxMult: 1 },
    aggressive: { clickMult: 1.15, passiveMult: 1.12, taxMult: 1.32 },
    tax_shelter: { clickMult: 0.85, passiveMult: 0.98, taxMult: 0.8 }
  };
  function calculateTaxProfile({
    balance = 0,
    netWorth = 0,
    portfolioValue = 0,
    goldValueEgp = 0,
    grossPassivePerSec = 0,
    policyId = "balanced",
    hasTycoonVip = false,
    extraTaxDiscountPct = 0,
    sourceParameters = void 0
  } = {}) {
    const source = sourceParameters === void 0 ? null : sourceParameters?.valid === true ? sourceParameters.parameters : null;
    if (sourceParameters !== void 0 && (!source?.taxBrackets?.length || !source?.financialPolicies?.length || !source?.taxModel)) {
      return { valid: false, reason: "source_tax_parameters_unavailable" };
    }
    const brackets = source?.taxBrackets || TAX_BRACKETS;
    const policies = source?.financialPolicies ? Object.fromEntries(source.financialPolicies.map((item) => [item.id, item])) : FINANCIAL_POLICIES;
    const model = source?.taxModel || {
      investmentShieldThresholds: [
        { minPct: 75, discountPct: 38 },
        { minPct: 55, discountPct: 28 },
        { minPct: 35, discountPct: 18 },
        { minPct: 18, discountPct: 8 }
      ],
      activeInvestorThresholds: [
        { minPct: 70, bonusPct: 12 },
        { minPct: 50, bonusPct: 8 },
        { minPct: 30, bonusPct: 4 }
      ],
      goldExemptionMultiplier: 0.45,
      extraTaxDiscountCapPct: 45,
      minimumTaxMultiplier: 0.28,
      secondsPerMinute: 60,
      operatingOverheadCap: 0.55,
      idleCashTaxPassiveCapPct: 35
    };
    const worth = Math.max(1, Number(netWorth) || 0);
    const investedValue = Math.max(0, Number(portfolioValue) || 0);
    const investedRatioPct = Math.min(100, Math.max(0, Math.round(investedValue / worth * 100)));
    let bracket = brackets[0];
    for (let i = brackets.length - 1; i >= 0; i--) {
      if (worth >= brackets[i].minNetWorth) {
        bracket = brackets[i];
        break;
      }
    }
    const investmentShieldDiscountPct = model.investmentShieldThresholds.find((item) => investedRatioPct >= item.minPct)?.discountPct ?? 0;
    const activeInvestorBonusPct = model.activeInvestorThresholds.find((item) => investedRatioPct >= item.minPct)?.bonusPct ?? 0;
    const goldExemptionBonus = Math.round(Math.max(0, Number(goldValueEgp) || 0) * model.goldExemptionMultiplier);
    const idleCashAllowance = bracket.idleCashAllowance + goldExemptionBonus;
    const taxableIdleCash = Math.max(0, (Number(balance) || 0) - idleCashAllowance);
    const policy = policies[policyId] || policies.balanced;
    const extraDiscount = Math.min(model.extraTaxDiscountCapPct, Math.max(0, Number(extraTaxDiscountPct) || 0));
    const effectiveTaxMultiplier = Math.max(
      model.minimumTaxMultiplier,
      (1 - investmentShieldDiscountPct / 100) * policy.taxMult * (hasTycoonVip ? 0.85 : 1) * (1 - extraDiscount / 100)
    );
    const effectiveIdleRatePerMin = bracket.idleCashRatePerMin * effectiveTaxMultiplier;
    const rawIdleCashTaxPerSec = taxableIdleCash * effectiveIdleRatePerMin / model.secondsPerMinute;
    const grossPassive = Math.max(0, Number(grossPassivePerSec) || 0);
    const effectiveOverheadRate = Math.min(model.operatingOverheadCap, bracket.operatingOverheadRate * effectiveTaxMultiplier);
    const operatingCostPerSec = grossPassive * effectiveOverheadRate;
    const idleCashTaxPassiveCapPct = Number.isFinite(Number(model.idleCashTaxPassiveCapPct)) ? Number(model.idleCashTaxPassiveCapPct) : 35;
    const idleCashTaxPerSec = Math.max(0, Math.min(
      rawIdleCashTaxPerSec,
      grossPassive * idleCashTaxPassiveCapPct / 100,
      Math.max(0, grossPassive - operatingCostPerSec)
    ));
    return {
      valid: true,
      bracket,
      policy,
      investedRatioPct,
      investmentShieldDiscountPct,
      activeInvestorBonusPct,
      goldExemptionBonus,
      idleCashAllowance,
      taxableIdleCash,
      effectiveTaxMultiplier,
      effectiveIdleRatePerMin,
      rawIdleCashTaxPerSec,
      idleCashTaxPerSec,
      effectiveOverheadRate,
      operatingCostPerSec,
      totalDrainPerSec: idleCashTaxPerSec + operatingCostPerSec
    };
  }
  function stockDividendPaybackSeconds(price, dividendPerSharePerSec, feeRate = 0, feeMultiplier = 1) {
    const p = Number(price);
    const dividend = Number(dividendPerSharePerSec);
    const effectiveFee = Number(feeRate) * Number(feeMultiplier);
    if (!Number.isFinite(p) || p <= 0 || !Number.isFinite(dividend) || dividend <= 0) return Infinity;
    if (!Number.isFinite(effectiveFee) || effectiveFee < 0 || effectiveFee >= 1) return Infinity;
    const effectiveCostPerShare = p / (1 - effectiveFee);
    return effectiveCostPerShare / dividend;
  }
  function roundTripBreakEvenRise(feeRate, feeMultiplier = 1) {
    const effectiveFee = Number(feeRate) * Number(feeMultiplier);
    if (!Number.isFinite(effectiveFee) || effectiveFee < 0 || effectiveFee >= 1) return Infinity;
    return 1 / (1 - effectiveFee) ** 2 - 1;
  }
  var DAILY_MISSION_FACTORS = {
    click_sprint: 0.75,
    buy_upgrade: 0.9,
    market_trade: 1.05,
    rival_action: 1.1,
    community_action: 1.25
  };
  function dailyMissionBase(netWorth) {
    const worth = Math.max(0, Number(netWorth) || 0);
    return Math.max(700, Math.min(8e8, Math.round(worth * 0.018)));
  }
  function dailyMissionReward(netWorth, missionId) {
    const factor = DAILY_MISSION_FACTORS[missionId];
    if (!Number.isFinite(factor)) return 0;
    return Math.round(dailyMissionBase(netWorth) * factor);
  }
  function dailyGrandChestReward(netWorth) {
    return {
      cash: Math.max(2500, Math.round(dailyMissionBase(netWorth) * 2.4)),
      gems: 3,
      boostMultiplier: 1.65,
      boostDurationSec: 45
    };
  }
  function calculateAuctionRelicValue({
    basePassiveBeforeRelicPerSec = 0,
    currentPassiveFactor = 1,
    passiveBonusPct = 0,
    policyPassiveMultiplier = 1,
    activeInvestorBonusPct = 0,
    otherIncomeMultiplier = 1,
    taxInputs = {},
    currentTaxDiscountPct = 0,
    relicTaxDiscountPct = 0,
    currentMarketDiscountPct = 0,
    relicMarketFeeDiscountPct = 0,
    expectedBaseMarketFeesEgp = 0,
    durationDays = 0,
    bidAmount = 0,
    sourceParameters = void 0
  } = {}) {
    if (sourceParameters !== void 0 && sourceParameters?.valid !== true) {
      return { valid: false, reason: "source_auction_formula_parameters_unavailable" };
    }
    const sourceValues = sourceParameters?.parameters;
    const basePassive = Math.max(0, Number(basePassiveBeforeRelicPerSec) || 0);
    const passiveFactor = Math.max(0, Number(currentPassiveFactor) || 0);
    const addedPassive = Math.max(0, Number(passiveBonusPct) || 0) / 100;
    const grossBefore = basePassive * passiveFactor;
    const grossAfter = basePassive * (passiveFactor + addedPassive);
    const beforeTax = calculateTaxProfile({
      ...taxInputs,
      grossPassivePerSec: grossBefore,
      extraTaxDiscountPct: currentTaxDiscountPct,
      sourceParameters
    });
    const afterTax = calculateTaxProfile({
      ...taxInputs,
      grossPassivePerSec: grossAfter,
      extraTaxDiscountPct: Math.min(
        sourceValues?.taxModel?.extraTaxDiscountCapPct ?? 45,
        Math.max(0, Number(currentTaxDiscountPct) || 0) + Math.max(0, Number(relicTaxDiscountPct) || 0)
      ),
      sourceParameters
    });
    const policyFactor = Math.max(0, Number(policyPassiveMultiplier) || 0);
    const investorFactor = 1 + Math.max(0, Number(activeInvestorBonusPct) || 0) / 100;
    const otherFactor = Math.max(0, Number(otherIncomeMultiplier) || 0);
    const netBefore = grossBefore * policyFactor * investorFactor * otherFactor - beforeTax.operatingCostPerSec - beforeTax.idleCashTaxPerSec;
    const netAfter = grossAfter * policyFactor * investorFactor * otherFactor - afterTax.operatingCostPerSec - afterTax.idleCashTaxPerSec;
    const incrementalNetPerSec = netAfter - netBefore;
    const days = Math.max(0, Number(durationDays) || 0);
    const passiveBenefit = incrementalNetPerSec * days * 86400;
    const marketFeeFloor = sourceValues?.luxuryCaps?.marketFeeFloor ?? 0.4;
    const marketFeeDiscountCap = sourceValues?.luxuryCaps?.marketFeeDiscountPct ?? 60;
    const beforeFeeFactor = Math.max(
      marketFeeFloor,
      1 - Math.min(marketFeeDiscountCap, Math.max(0, Number(currentMarketDiscountPct) || 0)) / 100
    );
    const afterFeeFactor = Math.max(marketFeeFloor, 1 - Math.min(
      marketFeeDiscountCap,
      Math.max(0, Number(currentMarketDiscountPct) || 0) + Math.max(0, Number(relicMarketFeeDiscountPct) || 0)
    ) / 100);
    const feeSavings = Math.max(0, Number(expectedBaseMarketFeesEgp) || 0) * (beforeFeeFactor - afterFeeFactor);
    const totalBenefit = passiveBenefit + feeSavings;
    const bid = Math.max(0, Number(bidAmount) || 0);
    return {
      grossBefore,
      grossAfter,
      netBeforePerSec: netBefore,
      netAfterPerSec: netAfter,
      incrementalNetPerSec,
      passiveBenefit,
      feeSavings,
      totalBenefit,
      bidAmount: bid,
      netValue: totalBenefit - bid
    };
  }
  function evaluateProjectPurchase({
    id,
    balance,
    totalEarned,
    prestigeCount,
    projectsOwned,
    catalogue = []
  } = {}) {
    if (typeof id !== "string" || !id || !projectsOwned || typeof projectsOwned !== "object" || Array.isArray(projectsOwned) || !Array.isArray(catalogue)) {
      return { valid: false, canBuy: false, reason: "invalid_purchase_context", cost: null };
    }
    const item = catalogue.find((entry) => entry?.id === id);
    if (!item || !Number.isFinite(item.baseCost) || item.baseCost < 0 || !Number.isFinite(item.costMultiplier) || item.costMultiplier < 0 || !Number.isFinite(item.unlockAtEarned) || !Number.isFinite(balance) || balance < 0 || !Number.isFinite(totalEarned) || totalEarned < 0 || !Number.isInteger(prestigeCount) || prestigeCount < 0) {
      return { valid: false, canBuy: false, reason: "missing_or_invalid_purchase_inputs", cost: null };
    }
    const rawLevel = projectsOwned[id] ?? 0;
    if (!Number.isInteger(rawLevel) || rawLevel < 0) {
      return { valid: false, canBuy: false, reason: "invalid_owned_level", cost: null };
    }
    const level = rawLevel;
    if (prestigeCount === 0 && level === 0 && totalEarned < item.unlockAtEarned) {
      return { valid: true, canBuy: false, reason: "locked_by_total_earned", cost: null, level };
    }
    if (item.maxLevel && level >= item.maxLevel) {
      return { valid: true, canBuy: false, reason: "max_level_reached", cost: null, level };
    }
    const cost = projectCost(item.baseCost, item.costMultiplier, level);
    if (!Number.isFinite(cost) || cost < 0) {
      return { valid: true, canBuy: false, reason: "invalid_or_overflowing_cost", cost, level };
    }
    if (balance < cost) {
      return { valid: true, canBuy: false, reason: "insufficient_balance", cost, level };
    }
    return { valid: true, canBuy: true, reason: "eligible", cost, level, nextLevel: level + 1 };
  }
  function calculateEffectiveClickIncome({
    baseClickPower,
    basePassivePerSec,
    globalIncomeMultiplier = 1,
    hypeMultiplier = 1,
    luxuryClickFactor = 1,
    flashEventClickMultiplier = 1,
    policyClickMultiplier = 1,
    starterClickMultiplier = 1,
    vaultBoostMultiplier = 1,
    autoClickerLevel = 0,
    bankFrozen = false
  } = {}) {
    const required = { baseClickPower, basePassivePerSec, autoClickerLevel };
    for (const [name, value] of Object.entries(required)) {
      if (value === null || value === void 0 || typeof value === "string" && value.trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "invalid_" + name };
      }
    }
    if (!Number.isInteger(Number(autoClickerLevel))) {
      return { valid: false, reason: "invalid_autoClickerLevel" };
    }
    const factors = {
      globalIncomeMultiplier,
      hypeMultiplier,
      luxuryClickFactor,
      flashEventClickMultiplier,
      policyClickMultiplier,
      starterClickMultiplier,
      vaultBoostMultiplier
    };
    for (const [name, value] of Object.entries(factors)) {
      if (value === null || value === void 0 || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "invalid_" + name };
      }
    }
    const clickFactors = Number(globalIncomeMultiplier) * Number(luxuryClickFactor) * Number(flashEventClickMultiplier) * Number(policyClickMultiplier) * Number(starterClickMultiplier) * Number(vaultBoostMultiplier);
    const clickValue = bankFrozen ? 0 : Math.max(
      1,
      (Number(baseClickPower) + Number(basePassivePerSec) * 12e-4) * clickFactors * Number(hypeMultiplier)
    );
    const autoClickerFactor = Math.max(1, Number(baseClickPower) * clickFactors);
    const autoClickerGrossPerSec = bankFrozen ? 0 : Number(autoClickerLevel) * 0.45 * autoClickerFactor;
    if (!Number.isFinite(clickValue) || !Number.isFinite(autoClickerGrossPerSec)) {
      return { valid: false, reason: "click_income_overflow" };
    }
    return {
      valid: true,
      clickValue,
      autoClickerGrossPerSec,
      clickFactors,
      autoClickerFactor,
      bankFrozen: !!bankFrozen
    };
  }
  function calculateVerifiedTaxProfile(input = {}) {
    const required = ["balance", "netWorth", "portfolioValue", "goldValueEgp", "grossPassivePerSec", "policyId", "hasTycoonVip", "extraTaxDiscountPct"];
    for (const key of required) {
      if (!(key in input) || input[key] === null || input[key] === void 0 || typeof input[key] === "string" && input[key].trim() === "") {
        return { valid: false, reason: "missing_" + key };
      }
    }
    for (const key of ["balance", "netWorth", "portfolioValue", "goldValueEgp", "grossPassivePerSec", "extraTaxDiscountPct"]) {
      if (!Number.isFinite(Number(input[key])) || Number(input[key]) < 0) {
        return { valid: false, reason: "invalid_" + key };
      }
    }
    if (!["balanced", "aggressive", "tax_shelter"].includes(input.policyId)) {
      return { valid: false, reason: "invalid_policyId" };
    }
    if (typeof input.hasTycoonVip !== "boolean") {
      return { valid: false, reason: "invalid_hasTycoonVip" };
    }
    const profile = calculateTaxProfile(input);
    const numericFields = ["effectiveTaxMultiplier", "effectiveIdleRatePerMin", "idleCashTaxPerSec", "effectiveOverheadRate", "operatingCostPerSec", "totalDrainPerSec"];
    if (numericFields.some((key) => !Number.isFinite(profile[key]))) {
      return { valid: false, reason: "tax_profile_overflow" };
    }
    return { valid: true, ...profile };
  }
  function calculateProjectMarginalNetIncome({
    cost,
    projectIncomePerSec,
    currentBasePassivePerSec,
    passiveSynergyLevel,
    balance,
    netWorth,
    portfolioValue,
    goldValueEgp,
    globalIncomeMultiplier,
    whalePassPassiveMultiplier,
    luxuryPassiveFactor,
    policyPassiveMultiplier,
    activeInvestorBonusPct,
    starterPassiveMultiplier,
    vaultBoostMultiplier,
    policyId,
    hasTycoonVip,
    extraTaxDiscountPct,
    bankFrozen = false
  } = {}) {
    const numeric = {
      cost,
      projectIncomePerSec,
      currentBasePassivePerSec,
      passiveSynergyLevel,
      balance,
      netWorth,
      portfolioValue,
      goldValueEgp,
      globalIncomeMultiplier,
      whalePassPassiveMultiplier,
      luxuryPassiveFactor,
      policyPassiveMultiplier,
      activeInvestorBonusPct,
      starterPassiveMultiplier,
      vaultBoostMultiplier,
      extraTaxDiscountPct
    };
    for (const [key, value] of Object.entries(numeric)) {
      if (value === null || value === void 0 || typeof value === "string" && value.trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "missing_or_invalid_" + key };
      }
    }
    if (typeof bankFrozen !== "boolean" || typeof hasTycoonVip !== "boolean") {
      return { valid: false, reason: "invalid_boolean_state" };
    }
    if (!["balanced", "aggressive", "tax_shelter"].includes(policyId)) {
      return { valid: false, reason: "invalid_policyId" };
    }
    if (Number(cost) <= 0 || Number(cost) > Number(balance) || Number(cost) > Number(netWorth)) {
      return { valid: false, reason: "unaffordable_or_invalid_cost" };
    }
    const synergyMultiplier = 1 + Number(passiveSynergyLevel) * 0.05;
    const addedBasePassive = Number(projectIncomePerSec) * synergyMultiplier;
    const preTaxFactor = Number(globalIncomeMultiplier) * Number(whalePassPassiveMultiplier) * Number(luxuryPassiveFactor);
    const finalFactor = preTaxFactor * Number(policyPassiveMultiplier) * (1 + Number(activeInvestorBonusPct) / 100) * Number(starterPassiveMultiplier) * Number(vaultBoostMultiplier);
    const beforeTaxGross = Number(currentBasePassivePerSec) * preTaxFactor;
    const afterTaxGross = (Number(currentBasePassivePerSec) + addedBasePassive) * preTaxFactor;
    const commonTax = {
      portfolioValue: Number(portfolioValue),
      goldValueEgp: Number(goldValueEgp),
      policyId,
      hasTycoonVip,
      extraTaxDiscountPct: Number(extraTaxDiscountPct)
    };
    const beforeTax = calculateVerifiedTaxProfile({
      ...commonTax,
      balance: Number(balance),
      netWorth: Number(netWorth),
      grossPassivePerSec: beforeTaxGross
    });
    const afterTax = calculateVerifiedTaxProfile({
      ...commonTax,
      balance: Number(balance) - Number(cost),
      netWorth: Number(netWorth) - Number(cost),
      grossPassivePerSec: afterTaxGross
    });
    if (!beforeTax.valid || !afterTax.valid) {
      return { valid: false, reason: "tax_profile_unavailable", beforeTax, afterTax };
    }
    if (bankFrozen) {
      return {
        valid: true,
        cost: Number(cost),
        addedBasePassive,
        beforeTax,
        afterTax,
        netBeforePerSec: 0,
        netAfterPerSec: 0,
        marginalNetPerSec: 0,
        paybackSeconds: Infinity,
        bankFrozen: true
      };
    }
    const netBeforePerSec = Number(currentBasePassivePerSec) * finalFactor - beforeTax.operatingCostPerSec - beforeTax.idleCashTaxPerSec;
    const netAfterPerSec = (Number(currentBasePassivePerSec) + addedBasePassive) * finalFactor - afterTax.operatingCostPerSec - afterTax.idleCashTaxPerSec;
    const marginalNetPerSec = netAfterPerSec - netBeforePerSec;
    return {
      valid: Number.isFinite(marginalNetPerSec),
      cost: Number(cost),
      addedBasePassive,
      beforeTax,
      afterTax,
      netBeforePerSec,
      netAfterPerSec,
      marginalNetPerSec,
      paybackSeconds: marginalNetPerSec > 0 ? Number(cost) / marginalNetPerSec : Infinity,
      bankFrozen: false
    };
  }
  function calculateClickUpgradeMarginalValue({
    baseClickPower,
    basePassivePerSec,
    clickBonus,
    manualClicksPerSec,
    autoClickerLevel = 0,
    globalIncomeMultiplier = 1,
    hypeMultiplier = 1,
    luxuryClickFactor = 1,
    flashEventClickMultiplier = 1,
    policyClickMultiplier = 1,
    starterClickMultiplier = 1,
    vaultBoostMultiplier = 1,
    sessionSeconds,
    bankFrozen = false
  } = {}) {
    const required = { baseClickPower, basePassivePerSec, clickBonus, manualClicksPerSec, autoClickerLevel, sessionSeconds };
    for (const [key, value] of Object.entries(required)) {
      if (value === null || value === void 0 || typeof value === "string" && value.trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "missing_or_invalid_" + key };
      }
    }
    if (Number(clickBonus) <= 0 || !Number.isInteger(Number(autoClickerLevel))) {
      return { valid: false, reason: "invalid_upgrade_or_auto_clicker_level" };
    }
    const factors = {
      globalIncomeMultiplier,
      hypeMultiplier,
      luxuryClickFactor,
      flashEventClickMultiplier,
      policyClickMultiplier,
      starterClickMultiplier,
      vaultBoostMultiplier
    };
    for (const [key, value] of Object.entries(factors)) {
      if (value === null || value === void 0 || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "invalid_" + key };
      }
    }
    const clickFactors = Number(globalIncomeMultiplier) * Number(luxuryClickFactor) * Number(flashEventClickMultiplier) * Number(policyClickMultiplier) * Number(starterClickMultiplier) * Number(vaultBoostMultiplier);
    const currentClick = bankFrozen ? 0 : Math.max(
      1,
      (Number(baseClickPower) + Number(basePassivePerSec) * 12e-4) * clickFactors * Number(hypeMultiplier)
    );
    const nextClick = bankFrozen ? 0 : Math.max(
      1,
      (Number(baseClickPower) + Number(clickBonus) + Number(basePassivePerSec) * 12e-4) * clickFactors * Number(hypeMultiplier)
    );
    const currentAutoFactor = Math.max(1, Number(baseClickPower) * clickFactors);
    const nextAutoFactor = Math.max(1, (Number(baseClickPower) + Number(clickBonus)) * clickFactors);
    const marginalClickValue = nextClick - currentClick;
    const marginalAutoClickPerSec = bankFrozen ? 0 : Number(autoClickerLevel) * 0.45 * (nextAutoFactor - currentAutoFactor);
    const manualGrossPerSec = bankFrozen ? 0 : marginalClickValue * Number(manualClicksPerSec);
    const marginalGrossPerSec = manualGrossPerSec + marginalAutoClickPerSec;
    const sessionValue = marginalGrossPerSec * Number(sessionSeconds);
    if (![marginalClickValue, marginalAutoClickPerSec, marginalGrossPerSec, sessionValue].every(Number.isFinite)) {
      return { valid: false, reason: "click_upgrade_value_overflow" };
    }
    return {
      valid: true,
      marginalClickValue,
      marginalAutoClickPerSec,
      manualGrossPerSec,
      marginalGrossPerSec,
      sessionSeconds: Number(sessionSeconds),
      sessionValue,
      bankFrozen: !!bankFrozen,
      note: "gross active-session estimate; idle-cash tax and future boost expiry are not forecast"
    };
  }
  function calculateCriticalClickMarginalValue({
    upgradeType,
    baseClickValue,
    manualClicksPerSec,
    critClicksLevel,
    critMultiplierLevel,
    bankFrozen = false
  } = {}) {
    if (!["crit_clicks", "crit_multiplier"].includes(upgradeType)) {
      return { valid: false, reason: "invalid_upgradeType" };
    }
    for (const [key, value] of Object.entries({ baseClickValue, manualClicksPerSec, critClicksLevel, critMultiplierLevel })) {
      if (value === null || value === void 0 || typeof value === "string" && value.trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "missing_or_invalid_" + key };
      }
    }
    if (!Number.isInteger(Number(critClicksLevel)) || Number(critClicksLevel) > 5 || !Number.isInteger(Number(critMultiplierLevel)) || Number(critMultiplierLevel) > 4 || typeof bankFrozen !== "boolean") {
      return { valid: false, reason: "invalid_special_upgrade_state" };
    }
    if (upgradeType === "crit_clicks" && Number(critClicksLevel) >= 5 || upgradeType === "crit_multiplier" && Number(critMultiplierLevel) >= 4) {
      return { valid: true, canUpgrade: false, reason: "max_level_reached", marginalPerClick: 0, marginalGrossPerSec: 0 };
    }
    const chanceAt = (level) => Math.min(0.35, 0.045 + level * 0.045);
    const meanCritMultiplierAt = (level) => 7.5 + Math.floor(level * 0.75);
    const expectedMultiplier = (chanceLevel, multiplierLevel) => 1 + chanceAt(chanceLevel) * (meanCritMultiplierAt(multiplierLevel) - 1);
    const current = expectedMultiplier(Number(critClicksLevel), Number(critMultiplierLevel));
    const next = upgradeType === "crit_clicks" ? expectedMultiplier(Number(critClicksLevel) + 1, Number(critMultiplierLevel)) : expectedMultiplier(Number(critClicksLevel), Number(critMultiplierLevel) + 1);
    const marginalPerClick = Number(baseClickValue) * (next - current);
    const marginalGrossPerSec = bankFrozen ? 0 : marginalPerClick * Number(manualClicksPerSec);
    if (!Number.isFinite(marginalGrossPerSec)) return { valid: false, reason: "critical_value_overflow" };
    return {
      valid: true,
      canUpgrade: true,
      currentExpectedMultiplier: current,
      nextExpectedMultiplier: next,
      marginalPerClick: bankFrozen ? 0 : marginalPerClick,
      marginalGrossPerSec,
      bankFrozen: !!bankFrozen,
      note: "expected manual-click value only; accepted click rate must exclude anti-bot rejected attempts"
    };
  }
  function calculatePassiveSynergyMarginalValue({
    currentProjectIncomePerSec,
    currentBasePassivePerSec,
    passiveSynergyLevel,
    ...purchaseContext
  } = {}) {
    for (const [key, value] of Object.entries({
      currentProjectIncomePerSec,
      currentBasePassivePerSec,
      passiveSynergyLevel
    })) {
      if (value === null || value === void 0 || typeof value === "string" && value.trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "missing_or_invalid_" + key };
      }
    }
    const level = Number(passiveSynergyLevel);
    if (!Number.isInteger(level) || level > 5) {
      return { valid: false, reason: "invalid_passiveSynergyLevel" };
    }
    if (level >= 5) {
      return {
        valid: true,
        canUpgrade: false,
        reason: "max_level_reached",
        addedBasePassive: 0,
        marginalNetPerSec: 0,
        paybackSeconds: Infinity
      };
    }
    const currentSynergyMultiplier = 1 + level * 0.05;
    const equivalentProjectIncome = Number(currentProjectIncomePerSec) * 0.05 / currentSynergyMultiplier;
    const result = calculateProjectMarginalNetIncome({
      ...purchaseContext,
      projectIncomePerSec: equivalentProjectIncome,
      currentBasePassivePerSec: Number(currentBasePassivePerSec),
      passiveSynergyLevel: level
    });
    return {
      ...result,
      canUpgrade: result.valid === true,
      upgradeType: "special_passive_synergy",
      currentProjectIncomePerSec: Number(currentProjectIncomePerSec),
      nextLevel: level + 1
    };
  }
  function calculateHypeStabilizerMarginalValue({
    cost,
    currentLevel,
    feverActivationsPerHour,
    acceptedClicksPerSecDuringFever,
    baseClickValue,
    feverClickMultiplier,
    measuredExtraFeverSecondsPerActivationFromDecay = 0,
    bankFrozen = false
  } = {}) {
    const required = {
      cost,
      currentLevel,
      feverActivationsPerHour,
      acceptedClicksPerSecDuringFever,
      baseClickValue,
      feverClickMultiplier,
      measuredExtraFeverSecondsPerActivationFromDecay
    };
    for (const [key, value] of Object.entries(required)) {
      if (value === null || value === void 0 || typeof value === "string" && value.trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "missing_or_invalid_" + key };
      }
    }
    const level = Number(currentLevel);
    if (!Number.isInteger(level) || level > 4 || typeof bankFrozen !== "boolean") {
      return { valid: false, reason: "invalid_hype_stabilizer_state" };
    }
    if (Number(feverClickMultiplier) < 1) {
      return { valid: false, reason: "invalid_feverClickMultiplier" };
    }
    if (level >= 4) {
      return {
        valid: true,
        canUpgrade: false,
        reason: "max_level_reached",
        additionalFeverSecondsPerHour: 0,
        marginalGrossPerHour: 0,
        paybackHours: Infinity
      };
    }
    const extraSecondsPerActivation = 2 + Number(measuredExtraFeverSecondsPerActivationFromDecay);
    const additionalFeverSecondsPerHour = Number(feverActivationsPerHour) * extraSecondsPerActivation;
    const incrementalClickValue = Number(baseClickValue) * (Number(feverClickMultiplier) - 1);
    const marginalGrossPerHour = bankFrozen ? 0 : additionalFeverSecondsPerHour * Number(acceptedClicksPerSecDuringFever) * incrementalClickValue;
    if (![additionalFeverSecondsPerHour, incrementalClickValue, marginalGrossPerHour].every(Number.isFinite)) {
      return { valid: false, reason: "hype_stabilizer_value_overflow" };
    }
    return {
      valid: true,
      canUpgrade: true,
      upgradeType: "special_hype_stabilizer",
      currentLevel: level,
      nextLevel: level + 1,
      cost: Number(cost),
      additionalFeverSecondsPerActivation: extraSecondsPerActivation,
      additionalFeverSecondsPerHour,
      incrementalClickValue,
      marginalGrossPerHour,
      paybackHours: marginalGrossPerHour > 0 ? Number(cost) / marginalGrossPerHour : Infinity,
      bankFrozen: !!bankFrozen,
      note: "baseClickValue must be the pre-fever click value; gross active-click estimate only; decay benefit requires measured comparable-session input; excludes passive income and taxes"
    };
  }
  function calculateTaxAccountantMarginalValue({
    cost,
    currentLevel,
    balance,
    netWorth,
    portfolioValue,
    goldValueEgp,
    grossPassivePerSec,
    policyId,
    hasTycoonVip,
    currentExtraTaxDiscountPct
  } = {}) {
    const required = {
      cost,
      currentLevel,
      balance,
      netWorth,
      portfolioValue,
      goldValueEgp,
      grossPassivePerSec,
      currentExtraTaxDiscountPct
    };
    for (const [key, value] of Object.entries(required)) {
      if (value === null || value === void 0 || typeof value === "string" && value.trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "missing_or_invalid_" + key };
      }
    }
    const level = Number(currentLevel);
    if (!Number.isInteger(level) || level > 5 || typeof hasTycoonVip !== "boolean" || !["balanced", "aggressive", "tax_shelter"].includes(policyId) || Number(currentExtraTaxDiscountPct) > 45) {
      return { valid: false, reason: "invalid_tax_accountant_state" };
    }
    if (level >= 5) {
      return {
        valid: true,
        canUpgrade: false,
        reason: "max_level_reached",
        marginalDrainReductionPerSec: 0,
        paybackSeconds: Infinity
      };
    }
    const currentDiscount = Number(currentExtraTaxDiscountPct);
    const nextDiscount = Math.min(45, currentDiscount + 6);
    if (nextDiscount <= currentDiscount) {
      return {
        valid: true,
        canUpgrade: false,
        reason: "discount_cap_reached",
        currentDiscount,
        nextDiscount,
        marginalDrainReductionPerSec: 0,
        paybackSeconds: Infinity
      };
    }
    if (Number(cost) <= 0 || Number(cost) > Number(balance) || Number(cost) > Number(netWorth)) {
      return { valid: false, reason: "unaffordable_or_invalid_cost" };
    }
    const common = {
      portfolioValue: Number(portfolioValue),
      goldValueEgp: Number(goldValueEgp),
      grossPassivePerSec: Number(grossPassivePerSec),
      policyId,
      hasTycoonVip
    };
    const beforeTax = calculateVerifiedTaxProfile({
      ...common,
      balance: Number(balance),
      netWorth: Number(netWorth),
      extraTaxDiscountPct: currentDiscount
    });
    const afterTax = calculateVerifiedTaxProfile({
      ...common,
      balance: Number(balance) - Number(cost),
      netWorth: Number(netWorth) - Number(cost),
      extraTaxDiscountPct: nextDiscount
    });
    if (!beforeTax.valid || !afterTax.valid) {
      return { valid: false, reason: "tax_profile_unavailable", beforeTax, afterTax };
    }
    const marginalDrainReductionPerSec = beforeTax.totalDrainPerSec - afterTax.totalDrainPerSec;
    if (!Number.isFinite(marginalDrainReductionPerSec)) {
      return { valid: false, reason: "tax_accountant_value_overflow" };
    }
    return {
      valid: true,
      canUpgrade: true,
      upgradeType: "special_tax_accountant",
      currentLevel: level,
      nextLevel: level + 1,
      cost: Number(cost),
      currentDiscount,
      nextDiscount,
      beforeTax,
      afterTax,
      marginalDrainReductionPerSec,
      paybackSeconds: marginalDrainReductionPerSec > 0 ? Number(cost) / marginalDrainReductionPerSec : Infinity,
      note: "snapshot-based tax and operating-overhead reduction; purchase reduces balance/net worth; future bracket and cash changes are not forecast"
    };
  }
  function calculateFeeReducerMarginalValue({
    cost,
    spendableBalance,
    currentLevel,
    crisisRadarVip,
    expectedBaseTradingFeesPerHour,
    luxuryMarketFeeFactor = 1
  } = {}) {
    const required = { cost, spendableBalance, currentLevel, expectedBaseTradingFeesPerHour, luxuryMarketFeeFactor };
    for (const [key, value] of Object.entries(required)) {
      if (value === null || value === void 0 || typeof value === "string" && value.trim() === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        return { valid: false, reason: "missing_or_invalid_" + key };
      }
    }
    const level = Number(currentLevel);
    if (!Number.isInteger(level) || level > 5 || typeof crisisRadarVip !== "boolean" || Number(luxuryMarketFeeFactor) > 1) {
      return { valid: false, reason: "invalid_fee_reducer_state" };
    }
    if (level >= 5) {
      return {
        valid: true,
        canUpgrade: false,
        reason: "max_level_reached",
        marginalFeeSavingsPerHour: 0,
        paybackHours: Infinity
      };
    }
    if (Number(cost) <= 0 || Number(cost) > Number(spendableBalance)) {
      return { valid: false, reason: "unaffordable_or_invalid_cost" };
    }
    const factorAt = (ownedLevel) => Math.max(
      0.3,
      1 - ownedLevel * 0.1 - (crisisRadarVip ? 0.2 : 0)
    );
    const currentFeeMultiplier = factorAt(level);
    const nextFeeMultiplier = factorAt(level + 1);
    const marginalFeeSavingsPerHour = Number(expectedBaseTradingFeesPerHour) * Number(luxuryMarketFeeFactor) * (currentFeeMultiplier - nextFeeMultiplier);
    if (!Number.isFinite(marginalFeeSavingsPerHour)) {
      return { valid: false, reason: "fee_reducer_value_overflow" };
    }
    if (nextFeeMultiplier >= currentFeeMultiplier || marginalFeeSavingsPerHour <= 0) {
      return {
        valid: true,
        canUpgrade: false,
        reason: "fee_floor_or_no_trading_volume",
        currentFeeMultiplier,
        nextFeeMultiplier,
        marginalFeeSavingsPerHour: 0,
        paybackHours: Infinity
      };
    }
    return {
      valid: true,
      canUpgrade: true,
      upgradeType: "special_fee_reducer",
      currentLevel: level,
      nextLevel: level + 1,
      cost: Number(cost),
      currentFeeMultiplier,
      nextFeeMultiplier,
      expectedBaseTradingFeesPerHour: Number(expectedBaseTradingFeesPerHour),
      luxuryMarketFeeFactor: Number(luxuryMarketFeeFactor),
      marginalFeeSavingsPerHour,
      paybackHours: marginalFeeSavingsPerHour > 0 ? Number(cost) / marginalFeeSavingsPerHour : Infinity,
      note: "savings apply only to explicitly expected trading fees; no assumed market volume or price gains"
    };
  }

  // automation/candidate-assembly-core.mjs
  function finiteNonNegative(value) {
    if (value === null || value === void 0 || typeof value === "boolean" || typeof value === "string" && value.trim() === "") return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }
  function assemblePassiveProjectCandidates(snapshot, catalogue, options = {}) {
    const now = finiteNonNegative(options.nowMs ?? snapshot?.capturedAt);
    const invalid = (reason) => ({
      valid: false,
      reason,
      capturedAtMs: now,
      candidates: [],
      ranked: [],
      rankingBasis: "incremental_net_recurring_egp_per_hour",
      actionMode: "advisory_only",
      executionEnabled: false
    });
    const sourceCompatibilityVerified = snapshot?.sourceGuard?.compatibility === "verified" || snapshot?.sourceGuard?.compatibility === "verified_dynamic" && snapshot?.sourceGuard?.semanticRevalidation?.valid === true;
    if (!snapshot || typeof snapshot !== "object" || !Array.isArray(catalogue) || now === null || snapshot.localSaveVerified !== true || !sourceCompatibilityVerified || snapshot.sourceGuard?.economicParameters?.valid !== true || snapshot.sourceGuard?.economicParameters?.trustedByManifest !== true) {
      return invalid("source_or_local_snapshot_not_verified");
    }
    const purchase = snapshot.projectPurchasePreview;
    const base = snapshot.basePassiveIncomeSnapshot;
    const effective = snapshot.effectivePassiveIncomeSnapshot;
    const external = snapshot.externalIncomeRuntime;
    const policy = snapshot.financialPolicySnapshot;
    const timed = snapshot.timedGameEffects;
    const projects = snapshot.projectsOwned;
    if (purchase?.valid !== true || !Array.isArray(purchase.candidates) || base?.valid !== true || effective?.valid !== true || external?.valid !== true || policy?.valid !== true || timed?.valid !== true || !projects || typeof projects !== "object" || Array.isArray(projects) || snapshot.projectsOwnedState?.valid !== true || !Number.isInteger(snapshot.projectsOwnedState.count) || snapshot.projectsOwnedState.count !== Object.keys(projects).length) {
      return invalid("required_economic_snapshot_incomplete");
    }
    const balance = finiteNonNegative(snapshot.balance);
    const goldGrams = finiteNonNegative(snapshot.goldGrams);
    const goldPrice = finiteNonNegative(snapshot.goldPrice);
    const synergyLevel = finiteNonNegative(projects.special_passive_synergy ?? 0);
    const bankFreeze = timed.effects?.bankFreezeUntil;
    if (balance === null || goldGrams === null || goldPrice === null || synergyLevel === null || !Number.isInteger(synergyLevel) || bankFreeze?.valid !== true || typeof bankFreeze.active !== "boolean" || !Array.isArray(external.vipItems) || typeof effective.hasTycoonVip === "boolean" && effective.hasTycoonVip !== external.vipItems.includes("vip_tycoon_license")) {
      return invalid("required_project_valuation_inputs_invalid");
    }
    const byId = new Map(catalogue.filter((item) => item && typeof item.id === "string").map((item) => [item.id, item]));
    const candidates = [];
    const rejected = [];
    for (const preview of purchase.candidates) {
      if (preview?.category !== "project") continue;
      const item = byId.get(preview.id);
      if (!item || !Number.isFinite(item.incomePerSec) || item.incomePerSec <= 0) {
        rejected.push({ id: preview.id ?? null, reason: "project_catalogue_invalid" });
        continue;
      }
      if (preview.valid !== true || preview.canBuy !== true) {
        rejected.push({ id: preview.id, reason: preview.reason || "not_currently_purchase_eligible" });
        continue;
      }
      if (!Number.isFinite(preview.cost) || preview.cost <= 0) {
        rejected.push({ id: preview.id, reason: "project_cost_invalid" });
        continue;
      }
      const value = calculateProjectMarginalNetIncome({
        cost: preview.cost,
        projectIncomePerSec: item.incomePerSec,
        currentBasePassivePerSec: base.basePassivePerSec,
        passiveSynergyLevel: synergyLevel,
        balance,
        netWorth: effective.netWorth,
        portfolioValue: effective.portfolioValue,
        goldValueEgp: goldGrams * goldPrice,
        globalIncomeMultiplier: effective.globalIncomeMultiplier,
        whalePassPassiveMultiplier: 1,
        luxuryPassiveFactor: effective.luxuryPassiveFactor,
        policyPassiveMultiplier: effective.policyPassiveMultiplier,
        activeInvestorBonusPct: effective.activeInvestorBonusPct,
        starterPassiveMultiplier: effective.starterPassiveMultiplier,
        vaultBoostMultiplier: effective.vaultMultiplier,
        policyId: policy.policyId,
        hasTycoonVip: external.vipItems.includes("vip_tycoon_license"),
        extraTaxDiscountPct: effective.extraTaxDiscountPct,
        bankFrozen: bankFreeze.active
      });
      if (!value.valid || !Number.isFinite(value.marginalNetPerSec) || value.marginalNetPerSec <= 0) {
        rejected.push({ id: preview.id, reason: value.reason || (bankFreeze.active ? "bank_frozen_no_recurring_cashflow" : "non_positive_or_invalid_marginal_net_income") });
        continue;
      }
      const netPerHour = value.marginalNetPerSec * 3600;
      const paybackHours = preview.cost / netPerHour;
      if (!Number.isFinite(netPerHour) || netPerHour <= 0 || !Number.isFinite(paybackHours)) {
        rejected.push({ id: preview.id, reason: "project_hourly_value_overflow" });
        continue;
      }
      candidates.push({
        id: item.id,
        name: item.name,
        category: "project",
        cost: preview.cost,
        currentLevel: preview.level,
        addedBasePassivePerSec: value.addedBasePassive,
        marginalNetPerSec: value.marginalNetPerSec,
        expectedNetValuePerHour: netPerHour,
        paybackHours,
        metricBasis: "incremental_after_tax_recurring_cashflow",
        capturedAtMs: now,
        source: "verified_game_formula + source_manifest + one_local_observer_snapshot",
        confidence: null,
        reserveChecked: false,
        automationEligible: false
      });
    }
    candidates.sort((a, b) => b.expectedNetValuePerHour - a.expectedNetValuePerHour || a.paybackHours - b.paybackHours || a.cost - b.cost);
    return {
      valid: true,
      reason: null,
      capturedAtMs: now,
      candidateCount: candidates.length,
      rejectedCount: rejected.length,
      candidates,
      ranked: candidates,
      rejected,
      rankingBasis: "incremental_net_recurring_egp_per_hour",
      confidenceAdjusted: false,
      reserveChecked: false,
      actionMode: "advisory_only",
      executionEnabled: false
    };
  }

  // automation/social-core.mjs
  var social_core_exports = {};
  __export(social_core_exports, {
    buildIncomingSocialCashPreview: () => buildIncomingSocialCashPreview,
    estimateStealOutcome: () => estimateStealOutcome,
    evaluateCashGift: () => evaluateCashGift,
    summarizeIncomingSocialCash: () => summarizeIncomingSocialCash
  });
  var finite = (value) => value !== null && value !== void 0 && value !== "" && Number.isFinite(Number(value)) ? Number(value) : null;
  var nonNegative = (value) => {
    const n = finite(value);
    return n !== null && n >= 0 ? n : null;
  };
  var MAX_GIFT_AMOUNT = 5e8;
  var STEAL_COOLDOWN_MS = 6e5;
  var GIFT_COOLDOWN_MS = 6e5;
  var STEAL_SHIELD_MS = 18e5;
  var GIFT_SHIELD_MS = 12e5;
  var SOCIAL_INBOX_MAX_AGE_MS = 18 * 60 * 1e3;
  function estimateStealOutcome({
    ownNetWorth,
    ownBalance,
    targetNetWorth,
    targetCashVisible,
    ownLuxuryCount,
    targetLuxuryCount,
    targetHasRoyalVault,
    attackerHasScoutedTarget,
    // Backward-compatible alias; the +6% bonus belongs to the attacker who scouted.
    targetHasActiveScout = false,
    targetClanDefensePct,
    stealLosses,
    targetShieldUntilMs,
    targetCooldownUntilMs,
    nowMs = Date.now(),
    revenge = false,
    revengeTickets = 0,
    revengeTicketShadowCost = null
  } = {}) {
    const ownWorth = nonNegative(ownNetWorth);
    const balance = nonNegative(ownBalance);
    const targetWorth = nonNegative(targetNetWorth);
    const targetCash = nonNegative(targetCashVisible);
    const ownLux = nonNegative(ownLuxuryCount);
    const targetLux = nonNegative(targetLuxuryCount);
    const clanDefense = nonNegative(targetClanDefensePct);
    const losses = nonNegative(stealLosses);
    const now = finite(nowMs);
    const shield = nonNegative(targetShieldUntilMs);
    const cooldown = nonNegative(targetCooldownUntilMs);
    const tickets = nonNegative(revengeTickets);
    const ticketCost = nonNegative(revengeTicketShadowCost);
    if ([
      ownWorth,
      balance,
      targetWorth,
      targetCash,
      ownLux,
      targetLux,
      clanDefense,
      losses,
      now,
      shield,
      cooldown,
      tickets
    ].some((v) => v === null) || typeof targetHasRoyalVault !== "boolean" || typeof attackerHasScoutedTarget !== "boolean" || typeof targetHasActiveScout !== "boolean" || typeof revenge !== "boolean" || revenge && (tickets < 1 || ticketCost === null)) return null;
    const ownDefenseLuxury = Math.min(0.14, ownLux * 0.015);
    const targetDefenseLuxury = Math.min(0.24, targetLux * 0.025);
    const scoutBonus = attackerHasScoutedTarget || targetHasActiveScout ? 0.06 : 0;
    const targetRoyalVaultReduction = targetHasRoyalVault ? 0.16 : 0;
    const defense = Math.min(0.14, clanDefense);
    const rawChance = 0.38 + ownDefenseLuxury + scoutBonus - targetDefenseLuxury - targetRoyalVaultReduction - defense;
    const baseChance = Math.max(0.12, Math.min(0.62, Math.round(rawChance * 100) / 100));
    const dda = losses <= 0 ? 0 : losses === 1 ? 0.05 : losses === 2 ? 0.16 : losses === 3 ? 0.26 : 0.32;
    const chance = Math.min(0.88, (revenge ? baseChance + 0.25 : baseChance) + dda);
    const targetCashBase = Math.max(1e4, targetCash || Math.round(targetWorth * 0.22));
    const ownWorthCap = Math.max(5e4, ownWorth * 0.18);
    const ownLootCap = 12e7;
    const lootCeiling = Math.min(
      ownLootCap,
      Math.floor(Math.min(targetCashBase * 0.15, ownWorthCap))
    );
    const minLoot = Math.min(Math.max(2e3, Math.floor(lootCeiling * 0.35)), lootCeiling);
    const maxLoot = Math.max(2e3, lootCeiling);
    const failFine = Math.min(
      Math.floor(balance * 0.1),
      Math.max(2500, Math.floor(minLoot * 0.5))
    );
    const expectedLootOnWin = minLoot + Math.max(0, maxLoot - minLoot - 1) / 2;
    const expectedGrossLoot = chance * expectedLootOnWin;
    const expectedFailureFine = (1 - chance) * failFine;
    const expectedNetCash = expectedGrossLoot - expectedFailureFine - (revenge ? ticketCost : 0);
    const blockedByShield = !revenge && shield > now;
    const blockedByCooldown = !revenge && cooldown > now;
    return {
      successChance: chance,
      baseSuccessChance: baseChance,
      minLoot,
      maxLoot,
      ownLootCap,
      expectedLootOnWin,
      failFine,
      expectedGrossLoot,
      expectedFailureFine,
      revengeTicketShadowCost: revenge ? ticketCost : 0,
      expectedNetCash,
      blockedByShield,
      blockedByCooldown,
      cooldownMs: STEAL_COOLDOWN_MS,
      targetShieldAfterSuccessfulStealMs: STEAL_SHIELD_MS,
      eligible: !blockedByShield && !blockedByCooldown && expectedNetCash > 0,
      requiresInternet: true,
      requiresAuthenticatedAccount: true,
      automationEligible: false
    };
  }
  function evaluateCashGift({
    amount,
    balance,
    shieldUntilMs,
    targetCooldownUntilMs,
    nowMs = Date.now()
  } = {}) {
    const requested = nonNegative(amount);
    const cash = nonNegative(balance);
    const shield = nonNegative(shieldUntilMs);
    const cooldown = nonNegative(targetCooldownUntilMs);
    const now = finite(nowMs);
    if (requested === null || cash === null || shield === null || cooldown === null || now === null) return null;
    const gift = Math.min(MAX_GIFT_AMOUNT, Math.floor(requested));
    const validMinimum = gift >= 1e3;
    const affordable = gift <= cash;
    const blockedByCooldown = cooldown > now;
    return {
      amount: gift,
      requestedAmount: requested,
      wasClampedToMaximum: requested > MAX_GIFT_AMOUNT,
      minimumAmount: 1e3,
      maximumAmount: MAX_GIFT_AMOUNT,
      cooldownMs: GIFT_COOLDOWN_MS,
      shieldDurationMs: GIFT_SHIELD_MS,
      shieldAlreadyActive: shield > now,
      blockedByCooldown,
      affordable,
      validMinimum,
      directCashDelta: -gift,
      directIncome: 0,
      eligible: validMinimum && affordable && !blockedByCooldown,
      requiresInternet: true,
      requiresAuthenticatedAccount: true,
      automationEligible: false
    };
  }
  function summarizeIncomingSocialCash(interactions, processedIds, {
    currentBalance = null,
    hasRoyalVault,
    currentShieldUntilMs,
    nowMs = Date.now()
  } = {}) {
    if (!Array.isArray(interactions) || !Array.isArray(processedIds) || typeof hasRoyalVault !== "boolean") return null;
    const balance = nonNegative(currentBalance);
    const currentShield = nonNegative(currentShieldUntilMs);
    const now = finite(nowMs);
    if (currentShield === null || now === null || processedIds.some((id) => typeof id !== "string" || id.length === 0)) return null;
    const seenIds = /* @__PURE__ */ new Set();
    for (const item of interactions) {
      if (!item || typeof item !== "object" || Array.isArray(item) || typeof item.interactionId !== "string" || item.interactionId.length === 0 || seenIds.has(item.interactionId) || item.type !== "gift" && item.type !== "steal" || nonNegative(item.amount) === null || item.type === "gift" && nonNegative(item.amount) <= 0 || item.type === "steal" && typeof item.success !== "boolean" || item.type === "steal" && item.success === true && nonNegative(item.amount) <= 0) return null;
      seenIds.add(item.interactionId);
    }
    const processed = new Set(processedIds);
    const fresh = interactions.filter((item) => !processed.has(item.interactionId));
    if (fresh.some((item) => item.type === "steal" && item.success === true) && balance === null) return null;
    let gifts = 0;
    let blockedStealCompensation = 0;
    let successfulStealLosses = 0;
    let giftsReceived = 0;
    let newlyProcessed = 0;
    let cash = balance;
    let successfulSteal = false;
    const newProcessedIds = [];
    for (const item of [...fresh].reverse()) {
      const amount = nonNegative(item.amount);
      if (amount === null) return null;
      newlyProcessed++;
      newProcessedIds.push(item.interactionId);
      if (item.type === "gift" && amount > 0) {
        gifts += amount;
        giftsReceived++;
        if (cash !== null) cash += amount;
      } else if (item.type === "steal" && item.success === true && amount > 0) {
        const cappedLoss = Math.min(amount, Math.floor(cash * 0.05));
        const actualLoss = hasRoyalVault ? Math.floor(cappedLoss * 0.25) : cappedLoss;
        successfulStealLosses += actualLoss;
        successfulSteal = true;
        cash = Math.max(0, cash - actualLoss);
      } else if (item.type === "steal" && item.success === false && amount > 0) {
        blockedStealCompensation += amount;
        if (cash !== null) cash += amount;
      }
    }
    const grossIncomingCash = gifts + blockedStealCompensation;
    const shieldDurationMs = successfulSteal ? hasRoyalVault ? Math.round(STEAL_SHIELD_MS * 1.5) : STEAL_SHIELD_MS : 0;
    const shieldUntilMs = successfulSteal ? Math.max(currentShield, now + shieldDurationMs) : currentShield;
    return {
      giftsReceived,
      blockedStealCompensation,
      successfulStealLosses,
      grossIncomingCash,
      netCashDelta: grossIncomingCash - successfulStealLosses,
      totalEarnedIncrease: grossIncomingCash,
      endingBalance: cash,
      shieldDurationMs,
      shieldUntilMs,
      newlyProcessedInteractions: newlyProcessed,
      newProcessedIds: fresh.map((item) => item.interactionId).slice(-60),
      processedIdWindow: 60
    };
  }
  function buildIncomingSocialCashPreview({
    inboxCache,
    socialState,
    currentBalance,
    hasRoyalVault,
    nowMs
  } = {}) {
    const now = finite(nowMs);
    const fetchedAt = finite(inboxCache?.fetchedAt);
    if (!inboxCache || !Array.isArray(inboxCache.events) || fetchedAt === null || now === null || fetchedAt > now) {
      return { valid: false, reason: "social_inbox_cache_unavailable", executionEnabled: false };
    }
    const ageMs = now - fetchedAt;
    if (ageMs > SOCIAL_INBOX_MAX_AGE_MS) {
      return { valid: false, reason: "social_inbox_cache_stale", ageMs, executionEnabled: false };
    }
    if (!socialState || typeof socialState !== "object" || !Array.isArray(socialState.processedInteractionIds) || typeof hasRoyalVault !== "boolean" || nonNegative(socialState.shieldUntil) === null || nonNegative(currentBalance) === null) {
      return { valid: false, reason: "social_account_state_unverified", ageMs, executionEnabled: false };
    }
    const summary = summarizeIncomingSocialCash(
      inboxCache.events,
      socialState.processedInteractionIds,
      {
        currentBalance,
        hasRoyalVault,
        currentShieldUntilMs: socialState.shieldUntil,
        nowMs: now
      }
    );
    if (!summary) {
      return { valid: false, reason: "social_inbox_events_unverified", ageMs, executionEnabled: false };
    }
    return {
      valid: true,
      reason: summary.newlyProcessedInteractions > 0 ? "pending_incoming_social_events" : "no_unprocessed_incoming_social_events",
      fetchedAtMs: fetchedAt,
      ageMs,
      pendingInteractionCount: summary.newlyProcessedInteractions,
      pendingCashDelta: summary.netCashDelta,
      pendingGrossIncomingCash: summary.grossIncomingCash,
      pendingSuccessfulStealLosses: summary.successfulStealLosses,
      pendingGiftCount: summary.giftsReceived,
      pendingBlockedStealCompensationCount: summary.blockedStealCompensation > 0 ? inboxCache.events.filter((item) => item?.type === "steal" && item?.success === false && nonNegative(item.amount) > 0 && !socialState.processedInteractionIds.includes(item.interactionId)).length : 0,
      pendingEndingBalanceEstimate: summary.endingBalance,
      reconciliation: "pending_local_save_confirmation",
      realizedIncome: false,
      growthCandidateEligible: false,
      executionEnabled: false
    };
  }

  // automation/source-drift-inspector.mjs
  var PROBES = Object.freeze([
    {
      id: "global_income_multiplier",
      label: "Global income multiplier",
      anchor: "Tt=(0,R.useMemo)(()=>",
      windowChars: 1400,
      required: [
        "Math.min(20,Math.max(0,T.clanIncomePct))/100",
        "Math.min(1.85,r*i*a*o)",
        "ut?1.2:1",
        "dt?1.35:1",
        "ft?1.22:1",
        "pt?1.3:1",
        "st?.55:1"
      ]
    },
    {
      id: "passive_income_base",
      label: "Passive-income base",
      anchor: "Nt=(0,R.useMemo)(()=>",
      windowChars: 1100,
      required: [
        "(t.projectsOwned.special_passive_synergy??0)*.05",
        "e.ownedShares*e.dividendPerSharePerSec",
        "Math.max(0,T.companyDividendPerSec)"
      ]
    },
    {
      id: "luxury_effect_caps",
      label: "Luxury and auction multipliers",
      anchor: "yt=(0,R.useMemo)(()=>",
      windowChars: 1900,
      required: [
        "Math.min(120,e)/100",
        "Math.min(140,n)/100",
        "Math.min(75,r)",
        "Math.min(45,i)",
        "Math.max(.4,1-Math.min(60,a)/100)"
      ]
    },
    {
      id: "effective_passive_income",
      label: "Effective passive income",
      anchor: "tn=(0,R.useMemo)(()=>",
      windowChars: 950,
      required: [
        "Nt*Tt*_t*yt.passiveFactor*Kt.policyPassiveMult*e*Yt.passiveMultiplier*Qt+en"
      ]
    },
    {
      id: "auto_clicker_income",
      label: "Auto-clicker income",
      anchor: "en=(0,R.useMemo)(()=>",
      windowChars: 650,
      required: ["He*.45*e", "if(He<=0||lt)return 0"]
    },
    {
      id: "operating_cost_and_bank_freeze",
      label: "Operating costs and bank freeze",
      anchor: "nn=(0,R.useMemo)(()=>",
      windowChars: 420,
      required: ["lt?0:Math.max(0,tn-Kt.operatingCostPerSec)"]
    },
    {
      id: "external_income_state",
      label: "External VIP/clan/company runtime state",
      anchor: "vipItems:[],clanIncomePct:0,companyDividendPerSec:0,companyPortfolioValue:0",
      windowChars: 180,
      required: ["vipItems:[]", "clanIncomePct:0", "companyDividendPerSec:0", "companyPortfolioValue:0"]
    },
    {
      id: "flash_event_export",
      label: "Active Flash event state export",
      anchor: "activeFlashEvent:_",
      windowChars: 220,
      required: ["activeFlashEvent:_"]
    },
    {
      id: "royal_luxury_scaling",
      label: "Royal luxury level scaling",
      anchor: "function En(e,t){",
      windowChars: 700,
      required: [
        "r=1+(n-1)*.45",
        "Math.min(18,Math.round(e.taxDiscountPct*(1+(n-1)*.35)))",
        "Math.round(e.defenseBonusPct*(1+(n-1)*.25))"
      ]
    },
    {
      id: "royal_luxury_catalogue",
      label: "Royal luxury source catalogue",
      anchor: "wn=[{id:`royal_gold_jet`",
      windowChars: 1700,
      required: [
        "clickBoostPct:15,passiveBoostPct:12,taxDiscountPct:3,defenseBonusPct:6",
        "clickBoostPct:25,passiveBoostPct:20,taxDiscountPct:5,defenseBonusPct:9",
        "clickBoostPct:40,passiveBoostPct:32,taxDiscountPct:8,defenseBonusPct:12"
      ]
    },
    {
      id: "financial_policy_table",
      label: "Financial policy multipliers",
      anchor: "St=[{id:`balanced`",
      windowChars: 1500,
      required: [
        "clickMult:1,passiveMult:1,taxMult:1",
        "clickMult:1.15,passiveMult:1.12,taxMult:1.32",
        "clickMult:.85,passiveMult:.98,taxMult:.8"
      ]
    },
    {
      id: "tax_bracket_table",
      label: "Tax brackets and operating overhead",
      anchor: "xt=[{index:0",
      windowChars: 2600,
      required: [
        "minNetWorth:35e4,idleCashAllowance:65e4,idleCashRatePerMin:8e-4,operatingOverheadRate:.04",
        "minNetWorth:0x38d7ea4c68000,idleCashAllowance:0xc816bdd9c000,idleCashRatePerMin:.007,operatingOverheadRate:.25",
        "minNetWorth:1e63,idleCashAllowance:15e61,idleCashRatePerMin:.0095,operatingOverheadRate:.29"
      ]
    },
    {
      id: "tax_formula",
      label: "Tax shield and tax drain formula",
      anchor: "function Ct(e){let{balance:",
      windowChars: 1900,
      required: [
        "h>=75?g=38:h>=55?g=28:h>=35?g=18:h>=18&&(g=8)",
        "h>=70?_=12:h>=50?_=8:h>=30&&(_=4)",
        "Math.max(0,i)*.45",
        "Math.min(45,Math.max(0,c))",
        "Math.max(.28,x*f.taxMult*S*C)",
        "Math.min(.58,u.operatingOverheadRate*w)"
      ]
    },
    {
      id: "cashback_tier_table",
      label: "Meeza cashback tier table",
      anchor: "Mt=[{level:0",
      windowChars: 3200,
      required: [
        "englishLabel:`Classic Meeza`,threshold:0,cashbackRate:0",
        "englishLabel:`World Elite`,threshold:1e10,cashbackRate:.1",
        "englishLabel:`Nile Imperial`,threshold:32e11,cashbackRate:.19",
        "englishLabel:`Imperial Black 12T`,threshold:0xda475abf000,cashbackRate:.22"
      ]
    },
    {
      id: "upgrade_project_catalogue",
      label: "Upgrade and passive-project catalogue",
      anchor: "Ft=[{id:`click_boost`",
      windowChars: 1e4,
      required: [
        "id:`special_passive_synergy`",
        "id:`cd_27`",
        "id:`green_hydrogen`",
        "id:`global_central_reserve`"
      ]
    },
    {
      id: "auction_relic_catalogue",
      label: "Auction relic catalogue",
      anchor: "Ih=[{relicId:`",
      windowChars: 6500,
      required: [
        "relic_starter_kiosk_permit",
        "relic_mid_industrial_zone",
        "relic_central_bank_fee",
        "relic_sovereign_exchange",
        "passiveBonusPct:",
        "taxDiscountPct:",
        "marketFeeDiscountPct:"
      ]
    },
    {
      id: "company_cashflow_payout",
      label: "Founder cashflow, dividends and hostile-holder payout",
      anchor: "p=Math.min(t_,Math.round(Math.max(u.netProfitPerSec,a.revenuePerSec*f*u.macro.revenueMult)))",
      windowChars: 1100,
      required: [
        "founderPayoutRate",
        "a.hostileShares||0)>=m",
        "Math.min(.4,c/Math.max(100,a.totalShares))",
        "g&&(t+=p*.35*c_)",
        "return Math.min(n_,Math.floor(t))"
      ]
    },
    {
      id: "crisis_solver_generation",
      label: "Crisis puzzle generation and drain mechanics",
      anchor: "actionMode:`timing_zone`",
      windowChars: 6500,
      required: [
        "timingHitsRequired:3",
        "chargePerTap:Math.max(6.2,7.2-t*.1)",
        "chargeDrainPerTick:Math.min(2.15,1.45+t*.08)",
        "wireRule:t.rule",
        "mathSteps:up(2)",
        "virusWavesTotal:2",
        "auditSteps:u"
      ]
    }
  ]);
  function extractViteDependencyPaths(sourceText) {
    if (typeof sourceText !== "string" || sourceText.length === 0) return [];
    const paths = /* @__PURE__ */ new Set();
    const add = (raw) => {
      if (typeof raw !== "string" || !raw || raw.startsWith("/") || raw.includes("..") || !/^assets\/[A-Za-z0-9._-]+\.m?js$/.test(raw)) return;
      paths.add("/" + raw);
    };
    const mapMatch = sourceText.match(/m\.f\|\|\(m\.f=\[([\s\S]*?)\]\)/);
    if (mapMatch) {
      for (const match of mapMatch[1].matchAll(/["']([^"']+)["']/g)) add(match[1]);
    }
    for (const match of sourceText.matchAll(/(?:from|import)\s*["'](\.\/[^"']+\.m?js)["']/g)) {
      try {
        add(new URL(match[1], "https://local.invalid/assets/index.js").pathname.replace(/^\//, ""));
      } catch {
      }
    }
    return [...paths].sort();
  }
  function inspectCurrentBuildIncome(sourceText, sourcePath) {
    const globalStart = sourceText.indexOf("wt=(0,z.useMemo)(()=>");
    const passiveStart = sourceText.indexOf("Mt=(0,z.useMemo)(()=>");
    if (globalStart < 0 || passiveStart < 0) return null;
    const globalRegion = sourceText.slice(globalStart, globalStart + 1800);
    const passiveRegion = sourceText.slice(passiveStart, passiveStart + 3e3);
    const probes = [
      {
        id: "global_income_multiplier",
        label: "Global income multiplier",
        region: globalRegion,
        required: ["tt.cashbackRate", "clanIncomePct"]
      },
      {
        id: "passive_income_base",
        label: "Passive-income base",
        region: passiveRegion,
        required: ["special_passive_synergy", "ownedShares", "dividendPerSharePerSec", "companyDividendPerSec"]
      }
    ].map((item) => {
      const missingPatterns = item.required.filter((pattern) => !item.region.includes(pattern));
      return {
        id: item.id,
        label: item.label,
        status: missingPatterns.length ? "signature_changed" : "known_signature_matches",
        missingPatterns,
        excerpt: missingPatterns.length ? item.region.slice(0, 500) : ""
      };
    });
    const changedRegions = probes.filter((item) => item.status !== "known_signature_matches");
    return {
      sourcePath,
      status: changedRegions.length ? "formula_or_state_drift_detected" : "known_income_signatures_match",
      compatibility: "needs_revalidation",
      profile: "vite-current-income-v4",
      coverage: "2_income_regions_only",
      probes,
      changedRegions,
      note: "Only global multiplier and passive-base expressions were inspected. The exact current-build parser separately validates additive bonuses, boost constants, stock-dividend diminishing returns, and tax parameters; other adapters and lazy-resource logic remain unverified."
    };
  }
  function inspectKnownSourceDrift(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
    if (typeof sourceText !== "string" || sourceText.length === 0) {
      return {
        sourcePath,
        status: "source_unavailable",
        compatibility: "needs_revalidation",
        probes: [],
        changedRegions: [],
        note: "A source hash mismatch cannot be semantically checked without readable source text."
      };
    }
    const currentBuildInspection = inspectCurrentBuildIncome(sourceText, sourcePath);
    if (currentBuildInspection) return currentBuildInspection;
    const probes = PROBES.map((probe) => {
      const anchorIndex = sourceText.indexOf(probe.anchor);
      if (anchorIndex < 0) {
        return {
          id: probe.id,
          label: probe.label,
          status: "anchor_missing",
          missingPatterns: [...probe.required],
          excerpt: ""
        };
      }
      const region = sourceText.slice(anchorIndex, anchorIndex + probe.windowChars);
      const missingPatterns = probe.required.filter((pattern) => !region.includes(pattern));
      return {
        id: probe.id,
        label: probe.label,
        status: missingPatterns.length ? "signature_changed" : "known_signature_matches",
        missingPatterns,
        excerpt: missingPatterns.length ? region.slice(0, 700) : ""
      };
    });
    const changedRegions = probes.filter((probe) => probe.status !== "known_signature_matches");
    return {
      sourcePath,
      status: changedRegions.length ? "formula_or_state_drift_detected" : "known_probes_match",
      compatibility: "needs_revalidation",
      probes,
      changedRegions,
      note: "Probe matches are not proof of full source compatibility. Any changed bundle remains blocked until re-analysis and a new trusted baseline."
    };
  }
  function extractSourceEconomicParameters(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
    const december8Build = typeof sourceText === "string" && [
      "Ft=(0,G.useMemo)(()=>",
      "Rt=(0,G.useMemo)(()=>",
      "function Ko(e)",
      "function qo(e)",
      "function ms(){let e=(0,G.useRef)(null);",
      "var Jo=3.8,Yo=3.2"
    ].every((token) => sourceText.includes(token));
    if (december8Build) {
      const capture2 = (region, pattern, group = 1) => {
        const match = region.match(pattern);
        if (!match) return null;
        const value = Number(match[group]);
        return Number.isFinite(value) ? value : null;
      };
      const sliceFrom = (token, length = 1800) => {
        const at = sourceText.indexOf(token);
        return at < 0 ? "" : sourceText.slice(at, at + length);
      };
      const section = (startToken, endToken) => {
        const start = sourceText.indexOf(startToken);
        const end = start < 0 ? -1 : sourceText.indexOf(endToken, start);
        return start < 0 || end < 0 ? "" : sourceText.slice(start, end);
      };
      const globalRegion2 = sliceFrom("Ft=(0,G.useMemo)(()=>", 900);
      const passiveRegion2 = sliceFrom("Rt=(0,G.useMemo)(()=>", 800);
      const effectiveRegion = sliceFrom("sn=(0,G.useMemo)(()=>", 1100);
      const netRegion = sliceFrom("cn=(0,G.useMemo)(()=>", 350);
      const globalBaseFormulaObserved = globalRegion2.includes(
        "e=1+(mt.cashbackRate+(it?.3:0)+(rt?.15:0)+(Dt?.2:0)+Math.min(20,Math.max(0,M.clanIncomePct))/100)"
      );
      const globalIncome = {
        baseFormulaAdditive: globalBaseFormulaObserved,
        blackVipBonus: capture2(globalRegion2, /\(it\?([0-9.]+):0\)/),
        starterCrownBonus: capture2(globalRegion2, /\(rt\?([0-9.]+):0\)/),
        whalePassBonus: capture2(globalRegion2, /\(Dt\?([0-9.]+):0\)/),
        clanCapPct: capture2(globalRegion2, /Math\.min\(([0-9.]+),Math\.max\(0,M\.clanIncomePct\)\)\/100/),
        quizBoost: capture2(globalRegion2, /t=St\?([0-9.]+):1/),
        vipBoost: capture2(globalRegion2, /n=Ct\?([0-9.]+):1/),
        callBoost: capture2(globalRegion2, /r=wt\?([0-9.]+):1/),
        wheelBoost: capture2(globalRegion2, /i=Tt\?([0-9.]+):1/),
        temporaryBoostCap: capture2(globalRegion2, /Math\.min\(([0-9.]+),t\*n\*r\*i\)/),
        penaltyMultiplier: capture2(globalRegion2, /o=yt\?([0-9.]+):1/)
      };
      const stockMatch = sourceText.match(/function Ko\(e\)\{if\(!Number\.isFinite\(e\)\|\|e<=0\)return 0;let t=([0-9.e+-]+);if\(e<=t\)return e;let n=t\+Math\.sqrt\(\(e-t\)\*t\);return Math\.min\(([0-9.e+-]+),n\)\}/);
      const stockDividendDiminishingReturns = stockMatch ? { linearThreshold: Number(stockMatch[1]), cap: Number(stockMatch[2]) } : null;
      const capsMatch = sourceText.match(/var Jo=([0-9.]+),Yo=([0-9.]+),Xo=([0-9.e+-]+),Zo=([0-9.e+-]+)/);
      const wealthMatch = sourceText.match(/function qo\(e\)\{let t=([0-9.e+-]+),n=(0x[0-9a-f]+);if\(!Number\.isFinite\(e\)\|\|e<=t\)return 1;if\(e<=n\)\{let n=Math\.log10\(e\/t\);return Math\.max\(([0-9.]+),1\/\(1\+n\*([0-9.]+)\+Math\.max\(0,n-([0-9.]+)\)\*\*([0-9.]+)\*([0-9.]+)\)\)\}let r=Math\.log10\(e\/n\);return Math\.max\(([0-9.]+),([0-9.]+)\/\(1\+r\*([0-9.]+)\)\)\}/);
      const passive = {
        synergyPerLevel: capture2(passiveRegion2, /special_passive_synergy\?\?0\)\*([0-9.]+)/),
        autoClickerPerLevel: capture2(sourceText, /et\*([0-9.]+)\*t\},\[et,xt/),
        globalMultiplierCap: capsMatch ? Number(capsMatch[1]) : null,
        autoClickerMultiplierCap: capsMatch ? Number(capsMatch[2]) : null,
        clickMultiplierCap: capsMatch ? Number(capsMatch[3]) : null,
        wealthPenalty: wealthMatch ? {
          threshold1: Number(wealthMatch[1]),
          threshold2: Number(wealthMatch[2]),
          firstFloor: Number(wealthMatch[3]),
          firstSlope: Number(wealthMatch[4]),
          excessLogStart: Number(wealthMatch[5]),
          excessLogPower: Number(wealthMatch[6]),
          excessLogSlope: Number(wealthMatch[7]),
          secondFloor: Number(wealthMatch[8]),
          secondBase: Number(wealthMatch[9]),
          secondSlope: Number(wealthMatch[10])
        } : null
      };
      const parseArray = (start, end) => section(start, end);
      const cashbackRegion2 = parseArray("yn=[", "];function bn");
      const cashbackTiers2 = [...cashbackRegion2.matchAll(/\{level:(\d+),name:[\x60]([^\x60]+)[\x60],englishLabel:[\x60]([^\x60]+)[\x60],threshold:([^,]+),cashbackRate:([^,]+),requiredGoldGrams:([^,]+)/g)].map((m) => ({
        level: Number(m[1]),
        name: m[2],
        englishLabel: m[3],
        threshold: Number(m[4]),
        cashbackRate: Number(m[5]),
        requiredGoldGrams: Number(m[6])
      }));
      const taxRegion2 = parseArray("un=[", "],dn=[");
      const taxBrackets2 = [...taxRegion2.matchAll(/\{index:(\d+),name:[\x60]([^\x60]+)[\x60],minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+)/g)].map((m) => ({
        index: Number(m[1]),
        name: m[2],
        minNetWorth: Number(m[3]),
        idleCashAllowance: Number(m[4]),
        idleCashRatePerMin: Number(m[5]),
        operatingOverheadRate: Number(m[6])
      }));
      const policyRegion2 = parseArray("dn=[", "];function fn");
      const financialPolicies2 = [...policyRegion2.matchAll(/\{id:[\x60]([^\x60]+)[\x60][^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)].map((m) => ({ id: m[1], clickMult: Number(m[2]), passiveMult: Number(m[3]), taxMult: Number(m[4]) }));
      const projectRegion2 = parseArray("xn=[", "];function Sn");
      const projectCatalogue2 = [...projectRegion2.matchAll(/\{id:[\x60]([^\x60]+)[\x60],name:[\x60]([^\x60]+)[\x60],subtitle:[\x60]([^\x60]+)[\x60],category:[\x60]([^\x60]+)[\x60],([^}]+)\}/g)].map((m) => {
        const body = m[5];
        const read = (key) => {
          const found = body.match(new RegExp("(?:^|,)" + key + ":([^,]+)"));
          return found ? Number(found[1]) : null;
        };
        const item = {
          id: m[1],
          name: m[2],
          subtitle: m[3],
          category: m[4],
          baseCost: read("baseCost"),
          costMultiplier: read("costMultiplier"),
          unlockAtEarned: read("unlockAtEarned")
        };
        for (const key of ["clickBonus", "incomePerSec", "maxLevel"]) {
          const value = read(key);
          if (value !== null) item[key] = value;
        }
        return item;
      });
      const royalRegion = parseArray("lr=[", "];function ur");
      const royalCatalogue2 = [...royalRegion.matchAll(/\{id:[\x60](royal_[^\x60]+)[\x60][^}]*?clickBoostPct:([0-9.]+),passiveBoostPct:([0-9.]+),taxDiscountPct:([0-9.]+),defenseBonusPct:([0-9.]+)/g)].map((m) => ({
        id: m[1],
        clickBoostPct: Number(m[2]),
        passiveBoostPct: Number(m[3]),
        taxDiscountPct: Number(m[4]),
        defenseBonusPct: Number(m[5])
      }));
      const scalingMatch = sourceText.match(/function dr\(e,t\)\{let n=Math\.max\(1,Math\.min\((\d+),Math\.floor\(t\|\|1\)\)\),r=1\+\(n-1\)\*([0-9.]+);return\{level:n,clickBoostPct:Math\.round\(e\.clickBoostPct\*r\),passiveBoostPct:Math\.round\(e\.passiveBoostPct\*r\),taxDiscountPct:Math\.min\(([0-9.]+),Math\.round\(e\.taxDiscountPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\),defenseBonusPct:Math\.round\(e\.defenseBonusPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\}/);
      const luxuryStart2 = sourceText.indexOf("clickFactor:1+Math.min(75,e)/100");
      const luxuryRegion2 = luxuryStart2 < 0 ? "" : sourceText.slice(luxuryStart2, luxuryStart2 + 350);
      const luxuryCaps = {
        clickPct: capture2(luxuryRegion2, /clickFactor:1\+Math\.min\(([0-9.]+),e\)\/100/),
        passivePct: capture2(luxuryRegion2, /passiveFactor:1\+Math\.min\(([0-9.]+),n\)\/100/),
        defensePct: capture2(luxuryRegion2, /defenseBonusPct:Math\.min\(([0-9.]+),r\)/),
        taxPct: capture2(luxuryRegion2, /taxDiscountPct:Math\.min\(([0-9.]+),i\)/),
        marketFeeFloor: capture2(luxuryRegion2, /marketFeeFactor:Math\.max\(([0-9.]+),1-Math\.min\([0-9.]+,a\)\/100/),
        marketFeeDiscountPct: capture2(luxuryRegion2, /marketFeeFactor:Math\.max\([0-9.]+,1-Math\.min\(([0-9.]+),a\)\/100/)
      };
      const taxStart2 = sourceText.indexOf("function fn(e){let{balance:");
      const taxEnd2 = taxStart2 < 0 ? -1 : sourceText.indexOf("}var pn=", taxStart2);
      const taxFunction2 = taxStart2 < 0 || taxEnd2 < 0 ? "" : sourceText.slice(taxStart2, taxEnd2 + 1);
      const shieldMatch2 = taxFunction2.match(/h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)&&\(g=(\d+)\)/);
      const investorMatch2 = taxFunction2.match(/h>=(\d+)\?_=([0-9]+):h>=(\d+)\?_=([0-9]+):h>=(\d+)&&\(_=([0-9]+)\)/);
      const starterMatch2 = sourceText.match(/function ba\(e,t\)\{if\(!e\|\|e<=0\)return\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\};let n=t-e;return n<0\|\|n>=([0-9.e+-]+)\?\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\}:\{active:!0,remainingSec:Math\.max\(1,Math\.ceil\(\(va-n\)\/1e3\)\),clickMultiplier:([0-9.]+),passiveMultiplier:([0-9.]+)\}/);
      const taxModel = {
        investmentShieldThresholds: shieldMatch2 ? [
          { minPct: Number(shieldMatch2[1]), discountPct: Number(shieldMatch2[2]) },
          { minPct: Number(shieldMatch2[3]), discountPct: Number(shieldMatch2[4]) },
          { minPct: Number(shieldMatch2[5]), discountPct: Number(shieldMatch2[6]) },
          { minPct: Number(shieldMatch2[7]), discountPct: Number(shieldMatch2[8]) }
        ] : null,
        activeInvestorThresholds: investorMatch2 ? [
          { minPct: Number(investorMatch2[1]), bonusPct: Number(investorMatch2[2]) },
          { minPct: Number(investorMatch2[3]), bonusPct: Number(investorMatch2[4]) },
          { minPct: Number(investorMatch2[5]), bonusPct: Number(investorMatch2[6]) }
        ] : null,
        goldExemptionMultiplier: capture2(taxFunction2, /Math\.round\(Math\.max\(0,i\)\*([0-9.]+)\)/),
        extraTaxDiscountCapPct: capture2(taxFunction2, /Math\.min\(([0-9.]+),Math\.max\(0,c\)\)/),
        minimumTaxMultiplier: capture2(taxFunction2, /Math\.max\(([0-9.]+),x\*f\.taxMult\*S\*C\)/),
        secondsPerMinute: capture2(taxFunction2, /O=b\*D\/([0-9.]+)/),
        operatingOverheadCap: capture2(taxFunction2, /Math\.min\(([0-9.]+),u\.operatingOverheadRate\*w\)/),
        idleCashTaxPassiveCapPct: capture2(taxFunction2, /k=T\*([0-9.]+)/) * 100
      };
      const starterBoost = starterMatch2 ? {
        durationMs: Number(starterMatch2[1]),
        clickMultiplier: Number(starterMatch2[2]),
        passiveMultiplier: Number(starterMatch2[3])
      } : null;
      const effectiveIncomeShapeObserved = effectiveRegion.includes("Math.min(Jo,Ft*kt*jt.passiveFactor*qt.policyPassiveMult*e*Yt.passiveMultiplier*Zt)") && effectiveRegion.includes("return Rt*n+nn") && netRegion.includes("Math.max(0,sn-Math.min(sn*.45,qt.operatingCostPerSec))");
      const effectiveIncomeFormula = {
        shapeObserved: effectiveIncomeShapeObserved,
        valid: effectiveIncomeShapeObserved,
        reason: effectiveIncomeShapeObserved ? null : "december8_effective_income_formula_unverified"
      };
      const sectionsValid = {
        globalIncome: globalIncome.baseFormulaAdditive === true && Object.entries(globalIncome).filter(([key]) => key !== "baseFormulaAdditive").every(([, value]) => Number.isFinite(value) && value >= 0),
        passive: Number.isFinite(passive.synergyPerLevel) && passive.synergyPerLevel >= 0 && Number.isFinite(passive.autoClickerPerLevel) && passive.autoClickerPerLevel >= 0,
        stockDividendDiminishingReturns: !!stockMatch && [stockDividendDiminishingReturns?.linearThreshold, stockDividendDiminishingReturns?.cap].every(Number.isFinite),
        cashbackTiers: cashbackTiers2.length === 10 && cashbackTiers2.every((item) => [item.threshold, item.cashbackRate, item.requiredGoldGrams].every(Number.isFinite)),
        taxBrackets: taxBrackets2.length === 10 && taxBrackets2.every((item) => [item.minNetWorth, item.idleCashAllowance, item.idleCashRatePerMin, item.operatingOverheadRate].every(Number.isFinite)),
        financialPolicies: financialPolicies2.length === 3 && financialPolicies2.every((item) => [item.clickMult, item.passiveMult, item.taxMult].every(Number.isFinite)),
        projectCatalogue: projectCatalogue2.length === 25 && projectCatalogue2.every((item) => item.id && item.name && item.category && [item.baseCost, item.costMultiplier, item.unlockAtEarned].every(Number.isFinite)),
        royalCatalogue: royalCatalogue2.length === 3 && royalCatalogue2.every((item) => [item.clickBoostPct, item.passiveBoostPct, item.taxDiscountPct, item.defenseBonusPct].every(Number.isFinite)),
        royalLuxuryScaling: !!scalingMatch,
        luxuryCaps: Object.values(luxuryCaps).every((value) => Number.isFinite(value) && value >= 0),
        taxModel: !!shieldMatch2 && !!investorMatch2 && [
          taxModel.goldExemptionMultiplier,
          taxModel.extraTaxDiscountCapPct,
          taxModel.minimumTaxMultiplier,
          taxModel.secondsPerMinute,
          taxModel.operatingOverheadCap,
          taxModel.idleCashTaxPassiveCapPct
        ].every(Number.isFinite),
        starterBoost: !!starterMatch2,
        effectiveIncomeFormula: effectiveIncomeFormula.valid,
        effectivePassiveCapAndWealthPenalty: !!capsMatch && !!wealthMatch && [
          passive.globalMultiplierCap,
          passive.autoClickerMultiplierCap,
          passive.clickMultiplierCap,
          passive.wealthPenalty?.threshold1,
          passive.wealthPenalty?.threshold2,
          passive.wealthPenalty?.firstFloor,
          passive.wealthPenalty?.firstSlope,
          passive.wealthPenalty?.excessLogStart,
          passive.wealthPenalty?.excessLogPower,
          passive.wealthPenalty?.excessLogSlope,
          passive.wealthPenalty?.secondFloor,
          passive.wealthPenalty?.secondBase,
          passive.wealthPenalty?.secondSlope
        ].every(Number.isFinite)
      };
      const missing2 = Object.entries(sectionsValid).filter(([, valid]) => valid !== true).map(([name]) => name);
      const parameters = {
        globalIncome,
        passive,
        stockDividendDiminishingReturns,
        cashbackTiers: cashbackTiers2,
        taxBrackets: taxBrackets2,
        financialPolicies: financialPolicies2,
        projectCatalogue: projectCatalogue2,
        royalCatalogue: royalCatalogue2,
        luxuryCaps,
        taxModel,
        starterBoost,
        effectiveIncomeFormula,
        royalLuxuryScaling: scalingMatch ? {
          levelScalePerLevel: Number(scalingMatch[2]),
          taxDiscountCap: Number(scalingMatch[3]),
          taxScalePerLevel: Number(scalingMatch[4]),
          defenseScalePerLevel: Number(scalingMatch[5]),
          maxLevel: Number(scalingMatch[1])
        } : null
      };
      return {
        valid: missing2.length === 0,
        partialValid: Object.values(sectionsValid).some(Boolean),
        sourcePath,
        parserVersion: 6,
        profile: "vite-current-economy-v6-december8",
        sectionsValid,
        missing: missing2,
        parameters,
        extractedAtMs: Date.now(),
        note: missing2.length === 0 ? "All required December 8 economic formula and catalogue sections matched." : "December 8 App bundle recognized, but one or more formula or catalogue sections remain unverified."
      };
    }
    const december7Build = typeof sourceText === "string" && [
      "kt=(0,R.useMemo)(()=>",
      "Lt=(0,R.useMemo)(()=>",
      "xt=(0,R.useMemo)(()=>",
      "an=(0,R.useMemo)(()=>",
      "on=(0,R.useMemo)(()=>",
      "function _p(e)",
      "function vp(e)",
      "var yp=5.5,bp=8.5",
      "function Ct(e){",
      "function Wd(e,t)",
      "var Mt=[",
      "xt=[{index:",
      "St=[{id:`balanced`",
      "var Ft=["
    ].every((token) => sourceText.includes(token));
    if (december7Build) {
      const number = (region2, pattern, group = 1) => {
        const match = region2.match(pattern);
        if (!match) return null;
        const value = Number(match[group]);
        return Number.isFinite(value) ? value : null;
      };
      const fraction = (region2, pattern) => {
        const match = region2.match(pattern);
        return match ? Number("0." + match[1]) : null;
      };
      const region = (token, length = 1800) => {
        const at = sourceText.indexOf(token);
        return at < 0 ? "" : sourceText.slice(at, at + length);
      };
      const section = (startToken, endToken) => {
        const start = sourceText.indexOf(startToken);
        const end = start < 0 ? -1 : sourceText.indexOf(endToken, start);
        return start < 0 || end < 0 ? "" : sourceText.slice(start, end);
      };
      const globalRegion2 = region("kt=(0,R.useMemo)(()=>", 900);
      const passiveRegion2 = region("Lt=(0,R.useMemo)(()=>", 700);
      const luxuryRegion2 = region("xt=(0,R.useMemo)(()=>", 1e3);
      const autoRegion2 = region("rn=(0,R.useMemo)(()=>", 420);
      const effectiveRegion = region("an=(0,R.useMemo)(()=>", 520);
      const effectiveNetRegion = region("on=(0,R.useMemo)(()=>", 260);
      const taxStart2 = sourceText.indexOf("function Ct(e){");
      const taxEnd2 = taxStart2 < 0 ? -1 : sourceText.indexOf("}var wt=", taxStart2);
      const taxFunction2 = taxStart2 < 0 || taxEnd2 < 0 ? "" : sourceText.slice(taxStart2, taxEnd2 + 1);
      const globalIncome = {
        baseFormulaAdditive: globalRegion2.includes("e=1+(it.cashbackRate+(Je?.3:0)+(qe?.15:0)+(_t?.2:0)+Math.min(20,Math.max(0,w.clanIncomePct))/100)"),
        blackVipBonus: fraction(globalRegion2, /\(Je\?\.([0-9.]+):0\)/),
        starterCrownBonus: fraction(globalRegion2, /\(qe\?\.([0-9.]+):0\)/),
        whalePassBonus: fraction(globalRegion2, /\(_t\?\.([0-9.]+):0\)/),
        clanCapPct: number(globalRegion2, /Math\.min\(([0-9.]+),Math\.max\(0,w\.clanIncomePct\)\)\/100/),
        quizBoost: number(globalRegion2, /t=ft\?([0-9.]+):1/),
        vipBoost: number(globalRegion2, /n=pt\?([0-9.]+):1/),
        callBoost: number(globalRegion2, /r=mt\?([0-9.]+):1/),
        wheelBoost: number(globalRegion2, /i=ht\?([0-9.]+):1/),
        temporaryBoostCap: number(globalRegion2, /Math\.min\(([0-9.]+),t\*n\*r\*i\)/),
        penaltyMultiplier: fraction(globalRegion2, /o=lt\?\.([0-9.]+):1/)
      };
      const stockMatch = sourceText.match(/function _p\(e\)\{if\(!Number\.isFinite\(e\)\|\|e<=0\)return 0;let t=([0-9.e+-]+);if\(e<=t\)return e;let n=t\+Math\.sqrt\(\(e-t\)\*t\);return Math\.min\(([0-9.e+-]+),n\)\}/);
      const stockDividendDiminishingReturns = stockMatch ? {
        linearThreshold: Number(stockMatch[1]),
        cap: Number(stockMatch[2])
      } : null;
      const wealthMatch = sourceText.match(/function vp\(e\)\{let t=([0-9.e+-]+),n=(0x[0-9a-f]+);if\(!Number\.isFinite\(e\)\|\|e<=t\)return 1;if\(e<=n\)\{let n=Math\.log10\(e\/t\);return Math\.max\(([0-9.]+),1\/\(1\+n\*([0-9.]+)\)\)\}let r=Math\.log10\(e\/n\);return Math\.max\(([0-9.]+),([0-9.]+)\/\(1\+r\*([0-9.]+)\)\)\}/);
      const capsMatch = sourceText.match(/var yp=([0-9.]+),bp=([0-9.]+)/);
      const passive = {
        synergyPerLevel: number(passiveRegion2, /special_passive_synergy\?\?0\)\*([0-9]*\.[0-9]+)/),
        autoClickerPerLevel: number(autoRegion2, /We\*([0-9]*\.[0-9]+)\*t/),
        globalMultiplierCap: capsMatch ? Number(capsMatch[1]) : null,
        autoClickerMultiplierCap: capsMatch ? Number(capsMatch[1]) : null,
        clickMultiplierCap: capsMatch ? Number(capsMatch[2]) : null,
        wealthPenalty: wealthMatch ? {
          threshold1: Number(wealthMatch[1]),
          threshold2: Number(wealthMatch[2]),
          firstFloor: Number(wealthMatch[3]),
          firstSlope: Number(wealthMatch[4]),
          secondFloor: Number(wealthMatch[5]),
          secondBase: Number(wealthMatch[6]),
          secondSlope: Number(wealthMatch[7])
        } : null
      };
      const cashbackRegion2 = section("var Mt=[", "];function Nt");
      const cashbackTiers2 = [...cashbackRegion2.matchAll(/\{level:(\d+),name:\x60([^\x60]+)\x60,englishLabel:\x60([^\x60]+)\x60,threshold:([^,]+),cashbackRate:([^,]+),requiredGoldGrams:([^,]+)/g)].map((m) => ({
        level: Number(m[1]),
        name: m[2],
        englishLabel: m[3],
        threshold: Number(m[4]),
        cashbackRate: Number(m[5]),
        requiredGoldGrams: Number(m[6])
      }));
      const taxRegion2 = section("xt=[{index:", "],St=[");
      const taxBrackets2 = [...taxRegion2.matchAll(/\{index:(\d+),name:\x60([^\x60]+)\x60,minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+),badge:/g)].map((m) => ({
        index: Number(m[1]),
        name: m[2],
        minNetWorth: Number(m[3]),
        idleCashAllowance: Number(m[4]),
        idleCashRatePerMin: Number(m[5]),
        operatingOverheadRate: Number(m[6])
      }));
      const policyRegion2 = section("St=[{id:`balanced`", "];function Ct");
      const financialPolicies2 = [...policyRegion2.matchAll(/\{id:\x60([^\x60]+)\x60[^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)].map((m) => ({ id: m[1], clickMult: Number(m[2]), passiveMult: Number(m[3]), taxMult: Number(m[4]) }));
      const projectRegion2 = section("var Ft=[", "];function Lt");
      const projectCatalogue2 = [...projectRegion2.matchAll(/\{id:\x60([^\x60]+)\x60,name:\x60([^\x60]+)\x60,subtitle:\x60([^\x60]+)\x60,category:\x60([^\x60]+)\x60,([^}]+)\}/g)].map((m) => {
        const body = m[5];
        const read = (key) => {
          const found = body.match(new RegExp("(?:^|,)" + key + ":([^,]+)"));
          return found ? Number(found[1]) : null;
        };
        const item = {
          id: m[1],
          name: m[2],
          subtitle: m[3],
          category: m[4],
          baseCost: read("baseCost"),
          costMultiplier: read("costMultiplier"),
          unlockAtEarned: read("unlockAtEarned")
        };
        for (const key of ["clickBonus", "incomePerSec", "maxLevel"]) {
          const value = read(key);
          if (value !== null) item[key] = value;
        }
        const effect = body.match(/effectLabel:\x60([^\x60]+)\x60/);
        if (effect) item.effectLabel = effect[1];
        return item;
      });
      const royalStart = sourceText.indexOf("[{id:`royal_");
      const royalEnd = royalStart < 0 ? -1 : sourceText.indexOf("];function En", royalStart);
      const royalRegion = royalStart < 0 || royalEnd < 0 ? "" : sourceText.slice(royalStart, royalEnd);
      const royalCatalogue2 = [...royalRegion.matchAll(/\{id:\x60(royal_[^\x60]+)\x60[^}]*?clickBoostPct:([0-9.]+),passiveBoostPct:([0-9.]+),taxDiscountPct:([0-9.]+),defenseBonusPct:([0-9.]+)/g)].map((m) => ({
        id: m[1],
        clickBoostPct: Number(m[2]),
        passiveBoostPct: Number(m[3]),
        taxDiscountPct: Number(m[4]),
        defenseBonusPct: Number(m[5])
      }));
      const scalingMatch = sourceText.match(/function Dn\(e,t\)\{let n=Math\.max\(1,Math\.min\((\d+),Math\.floor\(t\|\|1\)\)\),r=1\+\(n-1\)\*([0-9.]+);return\{level:n,clickBoostPct:Math\.round\(e\.clickBoostPct\*r\),passiveBoostPct:Math\.round\(e\.passiveBoostPct\*r\),taxDiscountPct:Math\.min\(([0-9.]+),Math\.round\(e\.taxDiscountPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\),defenseBonusPct:Math\.round\(e\.defenseBonusPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\}\}/);
      const luxuryCaps = {
        clickPct: number(luxuryRegion2, /clickFactor:1\+Math\.min\(([0-9.]+),e\)\/100/),
        passivePct: number(luxuryRegion2, /passiveFactor:1\+Math\.min\(([0-9.]+),n\)\/100/),
        defensePct: number(luxuryRegion2, /defenseBonusPct:Math\.min\(([0-9.]+),r\)/),
        taxPct: number(luxuryRegion2, /taxDiscountPct:Math\.min\(([0-9.]+),i\)/),
        marketFeeFloor: number(luxuryRegion2, /marketFeeFactor:Math\.max\(([0-9.]+),1-Math\.min\([0-9.]+,a\)\/100\)/),
        marketFeeDiscountPct: number(luxuryRegion2, /marketFeeFactor:Math\.max\([0-9.]+,1-Math\.min\(([0-9.]+),a\)\/100\)/)
      };
      const shieldMatch2 = taxFunction2.match(/h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)&&\(g=(\d+)\)/);
      const investorMatch2 = taxFunction2.match(/h>=(\d+)\?_=([0-9]+):h>=(\d+)\?_=([0-9]+):h>=(\d+)&&\(_=([0-9]+)\)/);
      const taxModel = {
        investmentShieldThresholds: shieldMatch2 ? [
          { minPct: Number(shieldMatch2[1]), discountPct: Number(shieldMatch2[2]) },
          { minPct: Number(shieldMatch2[3]), discountPct: Number(shieldMatch2[4]) },
          { minPct: Number(shieldMatch2[5]), discountPct: Number(shieldMatch2[6]) },
          { minPct: Number(shieldMatch2[7]), discountPct: Number(shieldMatch2[8]) }
        ] : null,
        activeInvestorThresholds: investorMatch2 ? [
          { minPct: Number(investorMatch2[1]), bonusPct: Number(investorMatch2[2]) },
          { minPct: Number(investorMatch2[3]), bonusPct: Number(investorMatch2[4]) },
          { minPct: Number(investorMatch2[5]), bonusPct: Number(investorMatch2[6]) }
        ] : null,
        goldExemptionMultiplier: number(taxFunction2, /Math\.round\(Math\.max\(0,i\)\*([0-9.]+)\)/),
        extraTaxDiscountCapPct: number(taxFunction2, /Math\.min\(([0-9.]+),Math\.max\(0,c\)\)/),
        minimumTaxMultiplier: number(taxFunction2, /Math\.max\(([0-9.]+),x\*f\.taxMult\*S\*ee\)/),
        secondsPerMinute: number(taxFunction2, /O=b\*D\/([0-9.]+)/),
        operatingOverheadCap: number(taxFunction2, /Math\.min\(([0-9.]+),u\.operatingOverheadRate\*C\)/),
        idleCashTaxPassiveCapPct: number(taxFunction2, /te=w\*([0-9.]+)/) * 100
      };
      const starterMatch2 = sourceText.match(/function Wd\(e,t\)\{if\(!e\|\|e<=0\)return\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\};let n=t-e;return n<0\|\|n>=([0-9.e+-]+)\?\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\}:\{active:!0,remainingSec:Math\.max\(1,Math\.ceil\(\(Vd-n\)\/1e3\)\),clickMultiplier:([0-9.]+),passiveMultiplier:([0-9.]+)\}\}/);
      const starterBoost = starterMatch2 ? {
        durationMs: Number(starterMatch2[1]),
        clickMultiplier: Number(starterMatch2[2]),
        passiveMultiplier: Number(starterMatch2[3])
      } : null;
      const royalLuxuryScaling = scalingMatch ? {
        levelScalePerLevel: Number(scalingMatch[2]),
        taxDiscountCap: Number(scalingMatch[3]),
        taxScalePerLevel: Number(scalingMatch[4]),
        defenseScalePerLevel: Number(scalingMatch[5]),
        maxLevel: Number(scalingMatch[1])
      } : null;
      const effectiveIncomeShapeObserved = effectiveRegion.includes("if(dt)return 0") && effectiveRegion.includes("let e=1+Xt.activeInvestorBonusPct/100") && effectiveRegion.includes("Math.min(yp,kt*yt*xt.passiveFactor*Xt.policyPassiveMult*e*$t.passiveMultiplier*tn)*t") && effectiveRegion.includes("return Lt*n+rn") && effectiveNetRegion.includes("Math.max(0,an-Math.min(an*.45,Xt.operatingCostPerSec))");
      const effectiveIncomeFormula = {
        shapeObserved: effectiveIncomeShapeObserved,
        valid: effectiveIncomeShapeObserved && !!capsMatch && !!wealthMatch,
        reason: effectiveIncomeShapeObserved && !!capsMatch && !!wealthMatch ? null : "december7_effective_income_formula_unverified"
      };
      const sectionsValid = {
        globalIncome: globalIncome.baseFormulaAdditive === true && Object.entries(globalIncome).filter(([key]) => key !== "baseFormulaAdditive").every(([, value]) => Number.isFinite(value) && value >= 0),
        passive: Number.isFinite(passive.synergyPerLevel) && passive.synergyPerLevel >= 0 && Number.isFinite(passive.autoClickerPerLevel) && passive.autoClickerPerLevel >= 0 && passiveRegion2.includes("e.ownedShares*e.dividendPerSharePerSec") && passiveRegion2.includes("let i=_p(r)") && passiveRegion2.includes("Math.max(0,w.companyDividendPerSec)"),
        stockDividendDiminishingReturns: !!stockMatch && [stockDividendDiminishingReturns?.linearThreshold, stockDividendDiminishingReturns?.cap].every(Number.isFinite),
        cashbackTiers: cashbackTiers2.length === 10 && cashbackTiers2.every((item) => [item.threshold, item.cashbackRate, item.requiredGoldGrams].every(Number.isFinite)),
        taxBrackets: taxBrackets2.length === 10 && taxBrackets2.every((item) => [item.minNetWorth, item.idleCashAllowance, item.idleCashRatePerMin, item.operatingOverheadRate].every(Number.isFinite)),
        financialPolicies: financialPolicies2.length === 3 && financialPolicies2.every((item) => [item.clickMult, item.passiveMult, item.taxMult].every(Number.isFinite)),
        projectCatalogue: projectCatalogue2.length === 25 && projectCatalogue2.every((item) => item.id && item.name && item.category && [item.baseCost, item.costMultiplier, item.unlockAtEarned].every(Number.isFinite)),
        royalCatalogue: royalCatalogue2.length === 3 && royalCatalogue2.every((item) => [item.clickBoostPct, item.passiveBoostPct, item.taxDiscountPct, item.defenseBonusPct].every(Number.isFinite)),
        royalLuxuryScaling: !!scalingMatch,
        luxuryCaps: Object.values(luxuryCaps).every((value) => Number.isFinite(value) && value >= 0),
        taxModel: !!shieldMatch2 && !!investorMatch2 && [taxModel.goldExemptionMultiplier, taxModel.extraTaxDiscountCapPct, taxModel.minimumTaxMultiplier, taxModel.secondsPerMinute, taxModel.operatingOverheadCap, taxModel.idleCashTaxPassiveCapPct].every(Number.isFinite),
        starterBoost: !!starterMatch2 && [starterBoost.durationMs, starterBoost.clickMultiplier, starterBoost.passiveMultiplier].every(Number.isFinite),
        effectiveIncomeFormula: effectiveIncomeFormula.valid,
        effectivePassiveCapAndWealthPenalty: !!capsMatch && !!wealthMatch && [
          passive.globalMultiplierCap,
          passive.autoClickerMultiplierCap,
          passive.clickMultiplierCap,
          passive.wealthPenalty?.threshold1,
          passive.wealthPenalty?.threshold2,
          passive.wealthPenalty?.firstFloor,
          passive.wealthPenalty?.firstSlope,
          passive.wealthPenalty?.secondFloor,
          passive.wealthPenalty?.secondBase,
          passive.wealthPenalty?.secondSlope
        ].every(Number.isFinite)
      };
      const missing2 = Object.entries(sectionsValid).filter(([, valid2]) => valid2 !== true).map(([name]) => name);
      const parameters = {
        globalIncome,
        passive,
        stockDividendDiminishingReturns,
        cashbackTiers: cashbackTiers2,
        taxBrackets: taxBrackets2,
        financialPolicies: financialPolicies2,
        projectCatalogue: projectCatalogue2,
        royalCatalogue: royalCatalogue2,
        luxuryCaps,
        taxModel,
        starterBoost,
        effectiveIncomeFormula,
        royalLuxuryScaling
      };
      const valid = missing2.length === 0;
      return {
        valid,
        partialValid: Object.values(sectionsValid).some(Boolean),
        sourcePath,
        parserVersion: 5,
        profile: "vite-current-economy-v5-december7",
        sectionsValid,
        missing: missing2,
        parameters,
        extractedAtMs: Date.now(),
        note: valid ? "All required December 7 economic formula and catalogue sections matched exact source signatures." : "December 7 source was recognized, but required economic sections did not match; calibration remains blocked."
      };
    }
    if (typeof sourceText === "string" && sourceText.includes("wt=(0,z.useMemo)(()=>") && sourceText.includes("Mt=(0,z.useMemo)(()=>") && sourceText.includes("w.clanIncomePct") && sourceText.includes("w.companyDividendPerSec")) {
      const globalStart2 = sourceText.indexOf("wt=(0,z.useMemo)(()=>");
      const passiveStart2 = sourceText.indexOf("Mt=(0,z.useMemo)(()=>");
      const globalRegion2 = sourceText.slice(globalStart2, globalStart2 + 900);
      const passiveRegion2 = sourceText.slice(passiveStart2, passiveStart2 + 900);
      const capture2 = (region, pattern) => {
        const match = region.match(pattern);
        return match ? Number(match[1]) : null;
      };
      const globalBaseFormulaObserved = globalRegion2.includes("e=1+(tt.cashbackRate+(Ge?.3:0)+(We?.15:0)+(mt?.2:0)+Math.min(20,Math.max(0,w.clanIncomePct))/100)");
      const globalIncome = {
        baseFormulaAdditive: globalBaseFormulaObserved,
        blackVipBonus: capture2(globalRegion2, /\(Ge\?([0-9]*\.[0-9]+|[0-9]+):0\)/),
        starterCrownBonus: capture2(globalRegion2, /\(We\?([0-9]*\.[0-9]+|[0-9]+):0\)/),
        whalePassBonus: capture2(globalRegion2, /\(mt\?([0-9]*\.[0-9]+|[0-9]+):0\)/),
        clanCapPct: capture2(globalRegion2, /Math\.min\(([0-9.]+),Math\.max\(0,w\.clanIncomePct\)\)\/100/),
        quizBoost: capture2(globalRegion2, /t=lt\?([0-9.]+):1/),
        vipBoost: capture2(globalRegion2, /n=ut\?([0-9.]+):1/),
        callBoost: capture2(globalRegion2, /r=dt\?([0-9.]+):1/),
        wheelBoost: capture2(globalRegion2, /i=ft\?([0-9.]+):1/),
        temporaryBoostCap: capture2(globalRegion2, /Math\.min\(([0-9.]+),t\*n\*r\*i\)/),
        penaltyMultiplier: capture2(globalRegion2, /o=ot\?([0-9]*\.[0-9]+|[0-9]+):1/)
      };
      const stockDividendMatch = sourceText.match(/function pp\(e\)\{if\(!Number\.isFinite\(e\)\|\|e<=0\)return 0;let t=([0-9.e+-]+);if\(e<=t\)return e;let n=t\+Math\.sqrt\(\(e-t\)\*t\);return Math\.min\(([0-9.e+-]+),n\)\}/);
      const stockDividendDiminishingReturns = stockDividendMatch ? {
        linearThreshold: Number(stockDividendMatch[1]),
        cap: Number(stockDividendMatch[2])
      } : null;
      const capMatch = sourceText.match(/var hp=([0-9.]+),gp=([0-9.]+)/);
      const wealthMatch = sourceText.match(/function mp\(e\)\{let t=([0-9.e+-]+),n=(0x[0-9a-f]+);if\(!Number\.isFinite\(e\)\|\|e<=t\)return 1;if\(e<=n\)\{let n=Math\.log10\(e\/t\);return Math\.max\(([0-9.]+),1\/\(1\+n\*([0-9.]+)\)\)\}let r=Math\.log10\(e\/n\);return Math\.max\(([0-9.]+),([0-9.]+)\/\(1\+r\*([0-9.]+)\)\)\}/);
      const passive = {
        synergyPerLevel: capture2(passiveRegion2, /special_passive_synergy\?\?0\)\*([0-9]*\.[0-9]+)/),
        autoClickerPerLevel: capture2(sourceText, /Ve\*([0-9]*\.[0-9]+)\*t/),
        globalMultiplierCap: capMatch ? Number(capMatch[1]) : null,
        autoClickerMultiplierCap: capMatch ? Number(capMatch[1]) : null,
        clickMultiplierCap: capMatch ? Number(capMatch[2]) : null,
        wealthPenalty: wealthMatch ? {
          threshold1: Number(wealthMatch[1]),
          threshold2: Number(wealthMatch[2]),
          firstFloor: Number(wealthMatch[3]),
          firstSlope: Number(wealthMatch[4]),
          secondFloor: Number(wealthMatch[5]),
          secondBase: Number(wealthMatch[6]),
          secondSlope: Number(wealthMatch[7])
        } : null
      };
      const arrayRegion = (startToken, endToken) => {
        const startAt = sourceText.indexOf(startToken);
        const endAt = startAt < 0 ? -1 : sourceText.indexOf(endToken, startAt);
        return startAt < 0 || endAt < 0 ? "" : sourceText.slice(startAt, endAt + (endToken === "];" ? 2 : 0));
      };
      const cashbackRegion2 = arrayRegion("jt=[", "];function Mt");
      const cashbackTiers2 = [...cashbackRegion2.matchAll(/\{level:(\d+),name:[\x60]([^\x60]+)[\x60],englishLabel:[\x60]([^\x60]+)[\x60],threshold:([^,]+),cashbackRate:([^,]+),requiredGoldGrams:([^,]+)/g)].map((match) => ({
        level: Number(match[1]),
        name: match[2],
        englishLabel: match[3],
        threshold: Number(match[4]),
        cashbackRate: Number(match[5]),
        requiredGoldGrams: Number(match[6])
      }));
      const taxRegion2 = arrayRegion("bt=[{index:", "],xt=[");
      const taxBrackets2 = [...taxRegion2.matchAll(/\{index:(\d+),name:[\x60]([^\x60]+)[\x60],minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+),badge:/g)].map((match) => ({
        index: Number(match[1]),
        name: match[2],
        minNetWorth: Number(match[3]),
        idleCashAllowance: Number(match[4]),
        idleCashRatePerMin: Number(match[5]),
        operatingOverheadRate: Number(match[6])
      }));
      const policyRegion2 = arrayRegion("xt=[{id:", "];function St");
      const financialPolicies2 = [...policyRegion2.matchAll(/\{id:[\x60]([^\x60]+)[\x60][^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)].map((match) => ({ id: match[1], clickMult: Number(match[2]), passiveMult: Number(match[3]), taxMult: Number(match[4]) }));
      const projectRegion2 = arrayRegion("Pt=[", "];");
      const projectCatalogue2 = [...projectRegion2.matchAll(/\{id:[\x60]([^\x60]+)[\x60],name:[\x60]([^\x60]+)[\x60],subtitle:[\x60]([^\x60]+)[\x60],category:[\x60]([^\x60]+)[\x60],([^}]+)\}/g)].map((match) => {
        const body = match[5];
        const read = (key) => {
          const found = body.match(new RegExp("(?:^|,)" + key + ":([^,]+)"));
          return found ? Number(found[1]) : null;
        };
        const item = {
          id: match[1],
          name: match[2],
          subtitle: match[3],
          category: match[4],
          baseCost: read("baseCost"),
          costMultiplier: read("costMultiplier"),
          unlockAtEarned: read("unlockAtEarned")
        };
        const clickBonus = read("clickBonus"), incomePerSec = read("incomePerSec"), maxLevel = read("maxLevel");
        if (clickBonus !== null) item.clickBonus = clickBonus;
        if (incomePerSec !== null) item.incomePerSec = incomePerSec;
        if (maxLevel !== null) item.maxLevel = maxLevel;
        return item;
      });
      const royalRegion = arrayRegion("Cn=[", "];function wn");
      const royalCatalogue2 = [...royalRegion.matchAll(/\{id:[\x60](royal_[^\x60]+)[\x60][^}]*?clickBoostPct:([0-9.]+),passiveBoostPct:([0-9.]+),taxDiscountPct:([0-9.]+),defenseBonusPct:([0-9.]+)/g)].map((match) => ({
        id: match[1],
        clickBoostPct: Number(match[2]),
        passiveBoostPct: Number(match[3]),
        taxDiscountPct: Number(match[4]),
        defenseBonusPct: Number(match[5])
      }));
      const scalingMatch = sourceText.match(/function Tn\(e,t\)\{[\s\S]{0,220}?r=1\+\(n-1\)\*([0-9.]+)[\s\S]{0,260}?taxDiscountPct:Math\.min\(([0-9.]+),Math\.round\(e\.taxDiscountPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\),defenseBonusPct:Math\.round\(e\.defenseBonusPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)/);
      const luxuryStart2 = sourceText.indexOf("clickFactor:1+Math.min(75,e)/100");
      const luxuryRegion2 = luxuryStart2 < 0 ? "" : sourceText.slice(luxuryStart2, luxuryStart2 + 300);
      const luxuryCaps = {
        clickPct: capture2(luxuryRegion2, /clickFactor:1\+Math\.min\(([0-9.]+),e\)\/100/),
        passivePct: capture2(luxuryRegion2, /passiveFactor:1\+Math\.min\(([0-9.]+),n\)\/100/),
        defensePct: capture2(luxuryRegion2, /defenseBonusPct:Math\.min\(([0-9.]+),r\)/),
        taxPct: capture2(luxuryRegion2, /taxDiscountPct:Math\.min\(([0-9.]+),i\)/),
        marketFeeFloor: capture2(luxuryRegion2, /marketFeeFactor:Math\.max\(([0-9.]+),1-Math\.min\([0-9.]+,a\)\/100\)/),
        marketFeeDiscountPct: capture2(luxuryRegion2, /marketFeeFactor:Math\.max\([0-9.]+,1-Math\.min\(([0-9.]+),a\)\/100\)/)
      };
      const taxStart2 = sourceText.indexOf("function St(e){");
      const taxEnd2 = taxStart2 < 0 ? -1 : sourceText.indexOf("}var Ct=", taxStart2);
      const taxFunction2 = taxStart2 < 0 || taxEnd2 < 0 ? "" : sourceText.slice(taxStart2, taxEnd2 + 1);
      const shieldMatch2 = taxFunction2.match(/h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)&&\(g=(\d+)\)/);
      const investorMatch2 = taxFunction2.match(/h>=(\d+)\?_=([0-9]+):h>=(\d+)\?_=([0-9]+):h>=(\d+)&&\(_=([0-9]+)\)/);
      const starterMatch2 = sourceText.match(/function zd\(e,t\)\{if\(!e\|\|e<=0\)return\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\};let n=t-e;return n<0\|\|n>=([0-9.e+-]+)\?\{active:!1,remainingSec:0,clickMultiplier:1,passiveMultiplier:1\}:\{active:!0,remainingSec:Math.max\(1,Math.ceil\(\(Fd-n\)\/1e3\)\),clickMultiplier:([0-9.]+),passiveMultiplier:([0-9.]+)\}\}/);
      const starterBoost = starterMatch2 ? {
        durationMs: Number(starterMatch2[1]),
        clickMultiplier: Number(starterMatch2[2]),
        passiveMultiplier: Number(starterMatch2[3])
      } : null;
      const taxModel = {
        investmentShieldThresholds: shieldMatch2 ? [
          { minPct: Number(shieldMatch2[1]), discountPct: Number(shieldMatch2[2]) },
          { minPct: Number(shieldMatch2[3]), discountPct: Number(shieldMatch2[4]) },
          { minPct: Number(shieldMatch2[5]), discountPct: Number(shieldMatch2[6]) },
          { minPct: Number(shieldMatch2[7]), discountPct: Number(shieldMatch2[8]) }
        ] : null,
        activeInvestorThresholds: investorMatch2 ? [
          { minPct: Number(investorMatch2[1]), bonusPct: Number(investorMatch2[2]) },
          { minPct: Number(investorMatch2[3]), bonusPct: Number(investorMatch2[4]) },
          { minPct: Number(investorMatch2[5]), bonusPct: Number(investorMatch2[6]) }
        ] : null,
        goldExemptionMultiplier: capture2(taxFunction2, /Math\.max\(0,i\)\*([0-9.]+)/),
        extraTaxDiscountCapPct: capture2(taxFunction2, /Math\.min\(([0-9.]+),Math\.max\(0,c\)\)/),
        minimumTaxMultiplier: capture2(taxFunction2, /Math\.max\(([0-9.]+),x\*f\.taxMult\*S\*ee\)/),
        secondsPerMinute: capture2(taxFunction2, /O=b\*D\/([0-9.]+)/),
        operatingOverheadCap: capture2(taxFunction2, /Math\.min\(([0-9.]+),u\.operatingOverheadRate\*C\)/)
      };
      const effectiveIncomeStart = sourceText.indexOf("en=(0,z.useMemo)(()=>");
      const effectiveIncomeRegion = effectiveIncomeStart < 0 ? "" : sourceText.slice(effectiveIncomeStart, effectiveIncomeStart + 900);
      const effectiveNetStart = sourceText.indexOf("tn=(0,z.useMemo)(()=>", effectiveIncomeStart);
      const effectiveNetRegion = effectiveNetStart < 0 ? "" : sourceText.slice(effectiveNetStart, effectiveNetStart + 220);
      const effectiveIncomeShapeObserved = effectiveIncomeRegion.includes("if(ct)return 0") && effectiveIncomeRegion.includes("let e=1+Gt.activeInvestorBonusPct/100") && effectiveIncomeRegion.includes("Math.min(hp,wt*gt*vt.passiveFactor*Gt.policyPassiveMult*e*Jt.passiveMultiplier*Zt)*t") && effectiveIncomeRegion.includes("return Mt*n+$t") && effectiveNetRegion.includes("Math.max(0,en-Gt.operatingCostPerSec)");
      const effectiveIncomeFormula = {
        shapeObserved: effectiveIncomeShapeObserved,
        valid: effectiveIncomeShapeObserved && !!capMatch && !!wealthMatch,
        reason: effectiveIncomeShapeObserved && !!capMatch && !!wealthMatch ? null : "global_passive_cap_and_mp_transform_not_yet_mapped"
      };
      const sectionsValid = {
        globalIncome: globalIncome.baseFormulaAdditive === true && Object.entries(globalIncome).filter(([key]) => key !== "baseFormulaAdditive").every(([, value]) => Number.isFinite(value) && value >= 0),
        passive: Number.isFinite(passive.synergyPerLevel) && passive.synergyPerLevel >= 0 && passiveRegion2.includes("e.ownedShares*e.dividendPerSharePerSec") && passiveRegion2.includes("let i=pp(r)") && (passiveRegion2.includes("Math.max(0,w.companyDividendPerSec)") || passiveRegion2.includes("Math.max(0,T.companyDividendPerSec)")),
        stockDividendDiminishingReturns: !!stockDividendMatch && [stockDividendDiminishingReturns.linearThreshold, stockDividendDiminishingReturns.cap].every(Number.isFinite),
        cashbackTiers: cashbackTiers2.length === 10 && cashbackTiers2.every((item) => [item.threshold, item.cashbackRate, item.requiredGoldGrams].every(Number.isFinite)),
        taxBrackets: taxBrackets2.length === 10 && taxBrackets2.every((item) => [item.minNetWorth, item.idleCashAllowance, item.idleCashRatePerMin, item.operatingOverheadRate].every(Number.isFinite)),
        financialPolicies: financialPolicies2.length === 3 && financialPolicies2.every((item) => [item.clickMult, item.passiveMult, item.taxMult].every(Number.isFinite)),
        projectCatalogue: projectCatalogue2.length === 25 && projectCatalogue2.every((item) => item.id && item.name && item.category && [item.baseCost, item.costMultiplier, item.unlockAtEarned].every(Number.isFinite)),
        royalCatalogue: royalCatalogue2.length === 3,
        royalLuxuryScaling: !!scalingMatch,
        luxuryCaps: Object.values(luxuryCaps).every((value) => Number.isFinite(value) && value >= 0),
        taxModel: !!shieldMatch2 && !!investorMatch2 && [
          taxModel.goldExemptionMultiplier,
          taxModel.extraTaxDiscountCapPct,
          taxModel.minimumTaxMultiplier,
          taxModel.secondsPerMinute,
          taxModel.operatingOverheadCap
        ].every(Number.isFinite),
        starterBoost: !!starterMatch2 && [
          starterBoost.durationMs,
          starterBoost.clickMultiplier,
          starterBoost.passiveMultiplier
        ].every(Number.isFinite),
        effectiveIncomeFormula: effectiveIncomeFormula.valid,
        effectivePassiveCapAndWealthPenalty: !!capMatch && !!wealthMatch && [
          passive.globalMultiplierCap,
          passive.autoClickerMultiplierCap,
          passive.clickMultiplierCap,
          passive.wealthPenalty?.threshold1,
          passive.wealthPenalty?.threshold2,
          passive.wealthPenalty?.firstFloor,
          passive.wealthPenalty?.firstSlope,
          passive.wealthPenalty?.secondFloor,
          passive.wealthPenalty?.secondBase,
          passive.wealthPenalty?.secondSlope
        ].every(Number.isFinite)
      };
      const missing2 = Object.entries(sectionsValid).filter(([, valid]) => !valid).map(([name]) => name);
      const coreSections = Object.keys(sectionsValid);
      const allObservedSectionsValid = coreSections.every((name) => sectionsValid[name] === true);
      const parameters = {
        globalIncome,
        passive,
        stockDividendDiminishingReturns,
        cashbackTiers: cashbackTiers2,
        taxBrackets: taxBrackets2,
        financialPolicies: financialPolicies2,
        projectCatalogue: projectCatalogue2,
        royalCatalogue: royalCatalogue2,
        luxuryCaps,
        taxModel,
        starterBoost,
        effectiveIncomeFormula,
        royalLuxuryScaling: scalingMatch ? {
          levelScalePerLevel: Number(scalingMatch[1]),
          taxDiscountCap: Number(scalingMatch[2]),
          taxScalePerLevel: Number(scalingMatch[3]),
          defenseScalePerLevel: Number(scalingMatch[4]),
          maxLevel: 5
        } : null
      };
      return {
        valid: false,
        partialValid: allObservedSectionsValid,
        sourcePath,
        parserVersion: 4,
        profile: "vite-current-economy-v4",
        sectionsValid,
        missing: missing2,
        parameters,
        extractedAtMs: Date.now(),
        note: "All currently mapped current-build economic sections are parsed independently. The result remains diagnostic-only until the exact source manifest and each consuming adapter are separately verified."
      };
    }
    if (typeof sourceText !== "string" || sourceText.length === 0) {
      return { valid: false, sourcePath, missing: ["source_text"], parameters: null };
    }
    const capture = (region, pattern, group = 1) => {
      const match = region.match(pattern);
      return match ? match[group] : null;
    };
    const decimal = (value) => value === null ? null : Number(value);
    const dottedDecimal = (value) => value === null ? null : Number("0." + value);
    const globalStart = sourceText.indexOf("Tt=(0,R.useMemo)(()=>");
    const globalRegion = globalStart < 0 ? "" : sourceText.slice(globalStart, globalStart + 1600);
    const passiveStart = sourceText.indexOf("Nt=(0,R.useMemo)(()=>");
    const passiveRegion = passiveStart < 0 ? "" : sourceText.slice(passiveStart, passiveStart + 1100);
    const luxuryStart = sourceText.indexOf("yt=(0,R.useMemo)(()=>");
    const luxuryRegion = luxuryStart < 0 ? "" : sourceText.slice(luxuryStart, luxuryStart + 1900);
    const autoStart = sourceText.indexOf("en=(0,R.useMemo)(()=>");
    const autoRegion = autoStart < 0 ? "" : sourceText.slice(autoStart, autoStart + 650);
    const starterMatch = sourceText.match(/function Od\(e,t\)\{[\s\S]{0,400}?n>=([0-9.]+e[0-9.]+|[0-9.]+)[\s\S]{0,300}?:\{active:!0,[\s\S]{0,250}?clickMultiplier:([0-9.]+),passiveMultiplier:([0-9.]+)/);
    const royalScalingMatch = sourceText.match(/function En\(e,t\)\{[\s\S]{0,180}?r=1\+\(n-1\)\*([0-9.]+)[\s\S]{0,260}?taxDiscountPct:Math\.min\(([0-9.]+),Math\.round\(e\.taxDiscountPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)\),defenseBonusPct:Math\.round\(e\.defenseBonusPct\*\(1\+\(n-1\)\*([0-9.]+)\)\)/);
    const royalCatalogue = [...sourceText.matchAll(/\{id:`(royal_[^`]+)`[^}]*?clickBoostPct:([0-9.]+),passiveBoostPct:([0-9.]+),taxDiscountPct:([0-9.]+),defenseBonusPct:([0-9.]+)/g)].map((match) => ({
      id: match[1],
      clickBoostPct: Number(match[2]),
      passiveBoostPct: Number(match[3]),
      taxDiscountPct: Number(match[4]),
      defenseBonusPct: Number(match[5])
    }));
    const taxStart = sourceText.indexOf("xt=[{index:");
    const taxEnd = taxStart < 0 ? -1 : sourceText.indexOf("],St=[", taxStart);
    const taxRegion = taxStart < 0 || taxEnd < 0 ? "" : sourceText.slice(taxStart, taxEnd + 1);
    const taxBrackets = [...taxRegion.matchAll(/\{index:(\d+),name:`([^`]+)`,minNetWorth:([^,]+),idleCashAllowance:([^,]+),idleCashRatePerMin:([^,]+),operatingOverheadRate:([^,]+),badge:/g)].map((match) => ({
      index: Number(match[1]),
      name: match[2],
      minNetWorth: Number(match[3]),
      idleCashAllowance: Number(match[4]),
      idleCashRatePerMin: Number(match[5]),
      operatingOverheadRate: Number(match[6])
    }));
    const policyStart = sourceText.indexOf("St=[");
    const policyEnd = policyStart < 0 ? -1 : sourceText.indexOf("];function Ct", policyStart);
    const policyRegion = policyStart < 0 || policyEnd < 0 ? "" : sourceText.slice(policyStart, policyEnd);
    const financialPolicies = [...policyRegion.matchAll(/\{id:`([^`]+)`[^}]*?clickMult:([^,]+),passiveMult:([^,]+),taxMult:([^,]+)/g)].map((match) => ({ id: match[1], clickMult: Number(match[2]), passiveMult: Number(match[3]), taxMult: Number(match[4]) }));
    const cashbackStart = sourceText.indexOf("var Mt=[");
    const cashbackEnd = cashbackStart < 0 ? -1 : sourceText.indexOf("];function Nt", cashbackStart);
    const cashbackRegion = cashbackStart < 0 || cashbackEnd < 0 ? "" : sourceText.slice(cashbackStart, cashbackEnd + 1);
    const cashbackTiers = [...cashbackRegion.matchAll(/\{level:(\d+),name:`([^`]+)`,englishLabel:`([^`]+)`,threshold:([^,]+),cashbackRate:([^,]+),requiredGoldGrams:([^,]+)/g)].map((match) => ({
      level: Number(match[1]),
      name: match[2],
      englishLabel: match[3],
      threshold: Number(match[4]),
      cashbackRate: Number(match[5]),
      requiredGoldGrams: Number(match[6])
    }));
    const projectStart = sourceText.indexOf("var Ft=[");
    const projectEnd = projectStart < 0 ? -1 : sourceText.indexOf("];", projectStart);
    const projectRegion = projectStart < 0 || projectEnd < 0 ? "" : sourceText.slice(projectStart, projectEnd + 1);
    const projectCatalogue = [...projectRegion.matchAll(/\{id:`([^`]+)`,name:`([^`]+)`,subtitle:`([^`]+)`,category:`([^`]+)`,([^}]+)\}/g)].map((match) => {
      const body = match[5];
      const property = (key, pattern) => {
        const found = body.match(pattern);
        return found ? found[1] : null;
      };
      const number = (value) => value === null ? null : Number(value);
      const item = {
        id: match[1],
        name: match[2],
        subtitle: match[3],
        category: match[4],
        baseCost: number(property("baseCost", /baseCost:([^,]+)/)),
        costMultiplier: number(property("costMultiplier", /costMultiplier:([^,]+)/)),
        unlockAtEarned: number(property("unlockAtEarned", /unlockAtEarned:([^,]+)/))
      };
      const clickBonus = property("clickBonus", /clickBonus:([^,]+)/);
      const maxLevel = property("maxLevel", /maxLevel:([^,]+)/);
      const incomePerSec = property("incomePerSec", /incomePerSec:([^,]+)/);
      const effectLabel = property("effectLabel", /effectLabel:`([^`]+)`/);
      if (clickBonus !== null) item.clickBonus = number(clickBonus);
      if (maxLevel !== null) item.maxLevel = number(maxLevel);
      if (incomePerSec !== null) item.incomePerSec = number(incomePerSec);
      if (effectLabel !== null) item.effectLabel = effectLabel;
      return item;
    });
    const taxFunctionStart = sourceText.indexOf("function Ct(e){let{balance:");
    const taxFunctionEnd = taxFunctionStart < 0 ? -1 : sourceText.indexOf("}var wt=", taxFunctionStart);
    const taxFunction = taxFunctionStart < 0 || taxFunctionEnd < 0 ? "" : sourceText.slice(taxFunctionStart, taxFunctionEnd + 1);
    const shieldMatch = taxFunction.match(/h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)\?g=(\d+):h>=(\d+)&&\(g=(\d+)\)/);
    const investorMatch = taxFunction.match(/h>=(\d+)\?_=([0-9]+):h>=(\d+)\?_=([0-9]+):h>=(\d+)&&\(_=([0-9]+)\)/);
    const values = {
      globalIncome: {
        blackVipBonus: dottedDecimal(capture(globalRegion, /\(Ke\?\.([0-9.]+):0\)/)),
        starterCrownBonus: dottedDecimal(capture(globalRegion, /\(Ge\?\.([0-9.]+):0\)/)),
        whalePassBonus: dottedDecimal(capture(globalRegion, /\(ht\?\.([0-9.]+):0\)/)),
        clanCapPct: decimal(capture(globalRegion, /Math\.min\(([0-9.]+),Math\.max\(0,T\.clanIncomePct\)\)\/100/)),
        quizBoost: decimal(capture(globalRegion, /ut\?([0-9.]+):1/)),
        vipBoost: decimal(capture(globalRegion, /dt\?([0-9.]+):1/)),
        callBoost: decimal(capture(globalRegion, /ft\?([0-9.]+):1/)),
        wheelBoost: decimal(capture(globalRegion, /pt\?([0-9.]+):1/)),
        temporaryBoostCap: decimal(capture(globalRegion, /Math\.min\(([0-9.]+),r\*i\*a\*o\)/)),
        penaltyMultiplier: dottedDecimal(capture(globalRegion, /st\?\.([0-9.]+):1/))
      },
      passive: {
        synergyPerLevel: dottedDecimal(capture(passiveRegion, /special_passive_synergy\?\?0\)\*\.([0-9.]+)/)),
        autoClickerPerLevel: dottedDecimal(capture(autoRegion, /He\*\.([0-9.]+)\*e/))
      },
      luxuryCaps: {
        clickPct: decimal(capture(luxuryRegion, /Math\.min\(([0-9.]+),e\)\/100/)),
        passivePct: decimal(capture(luxuryRegion, /Math\.min\(([0-9.]+),n\)\/100/)),
        defensePct: decimal(capture(luxuryRegion, /Math\.min\(([0-9.]+),r\)/)),
        taxPct: decimal(capture(luxuryRegion, /Math\.min\(([0-9.]+),i\)/)),
        marketFeeFloor: decimal(capture(luxuryRegion, /Math\.max\(([0-9.]+),1-Math\.min\(([0-9.]+),a\)\/100\)/)),
        marketFeeDiscountPct: decimal(capture(luxuryRegion, /Math\.max\([0-9.]+,1-Math\.min\(([0-9.]+),a\)\/100\)/, 1))
      },
      starterBoost: {
        durationMs: starterMatch ? decimal(starterMatch[1]) : null,
        clickMultiplier: starterMatch ? decimal(starterMatch[2]) : null,
        passiveMultiplier: starterMatch ? decimal(starterMatch[3]) : null
      },
      royalLuxuryScaling: {
        levelScalePerLevel: royalScalingMatch ? decimal(royalScalingMatch[1]) : null,
        taxDiscountCap: royalScalingMatch ? decimal(royalScalingMatch[2]) : null,
        taxScalePerLevel: royalScalingMatch ? decimal(royalScalingMatch[3]) : null,
        defenseScalePerLevel: royalScalingMatch ? decimal(royalScalingMatch[4]) : null,
        maxLevel: 5
      },
      taxModel: {
        investmentShieldThresholds: shieldMatch ? [
          { minPct: Number(shieldMatch[1]), discountPct: Number(shieldMatch[2]) },
          { minPct: Number(shieldMatch[3]), discountPct: Number(shieldMatch[4]) },
          { minPct: Number(shieldMatch[5]), discountPct: Number(shieldMatch[6]) },
          { minPct: Number(shieldMatch[7]), discountPct: Number(shieldMatch[8]) }
        ] : null,
        activeInvestorThresholds: investorMatch ? [
          { minPct: Number(investorMatch[1]), bonusPct: Number(investorMatch[2]) },
          { minPct: Number(investorMatch[3]), bonusPct: Number(investorMatch[4]) },
          { minPct: Number(investorMatch[5]), bonusPct: Number(investorMatch[6]) }
        ] : null,
        goldExemptionMultiplier: decimal(capture(taxFunction, /Math\.max\(0,i\)\*([0-9.]+)/)),
        extraTaxDiscountCapPct: decimal(capture(taxFunction, /Math\.min\(([0-9.]+),Math\.max\(0,c\)\)/)),
        minimumTaxMultiplier: decimal(capture(taxFunction, /Math\.max\(([0-9.]+),x\*f\.taxMult\*S\*C\)/)),
        secondsPerMinute: decimal(capture(taxFunction, /E=b\*T\/([0-9.]+)/)),
        operatingOverheadCap: decimal(capture(taxFunction, /Math\.min\(([0-9.]+),u\.operatingOverheadRate\*w\)/))
      }
    };
    const missing = [];
    if (royalCatalogue.length !== 3) missing.push("royalCatalogue");
    if (taxBrackets.length !== 10 || taxBrackets.some((item) => ![item.minNetWorth, item.idleCashAllowance, item.idleCashRatePerMin, item.operatingOverheadRate].every(Number.isFinite))) {
      missing.push("taxBrackets");
    }
    if (financialPolicies.length !== 3 || financialPolicies.some((item) => ![item.clickMult, item.passiveMult, item.taxMult].every(Number.isFinite))) missing.push("financialPolicies");
    if (cashbackTiers.length !== 10 || cashbackTiers.some((item) => ![item.threshold, item.cashbackRate, item.requiredGoldGrams].every(Number.isFinite))) missing.push("cashbackTiers");
    if (projectCatalogue.length !== 25 || projectCatalogue.some((item) => !item.id || !item.name || !item.category || ![item.baseCost, item.costMultiplier, item.unlockAtEarned].every(Number.isFinite))) missing.push("projectCatalogue");
    for (const [group, fields] of Object.entries(values)) {
      for (const [key, value] of Object.entries(fields)) {
        if (Array.isArray(value)) {
          if (value.length === 0) missing.push(group + "." + key);
        } else if (!Number.isFinite(value) || value < 0) {
          missing.push(group + "." + key);
        }
      }
    }
    return {
      valid: missing.length === 0,
      sourcePath,
      parserVersion: 1,
      missing,
      parameters: missing.length === 0 ? { ...values, royalCatalogue, taxBrackets, financialPolicies, cashbackTiers, projectCatalogue } : null,
      extractedAtMs: Date.now(),
      note: "Values parsed from the current main bundle. They may be consumed only when the pinned source baseline is verified; a changed bundle remains blocked."
    };
  }
  function extractSourceCompanyCapacity(sourceText, sourcePath = null) {
    if (typeof sourceText !== "string" || sourceText.length === 0) {
      return {
        valid: false,
        sourcePath,
        reason: "company_source_unavailable",
        standard: null,
        tycoonVip: null,
        parserVersion: 2
      };
    }
    const currentHookStart = sourceText.indexOf("function hv({user:");
    const currentHookRegion = currentHookStart < 0 ? "" : sourceText.slice(currentHookStart, currentHookStart + 6e4);
    const currentCapacityMatch = currentHookRegion.match(
      /hasTycoonVip:o[\s\S]{0,12000}?de=o\?(\d+):(\d+)[\s\S]{0,30000}?maxOwnedCompanies:de/
    );
    const legacyHookStart = sourceText.indexOf("function lv({user:");
    const legacyHookRegion = legacyHookStart < 0 ? "" : sourceText.slice(legacyHookStart, legacyHookStart + 12e3);
    const legacyCapacityMatch = legacyHookRegion.match(
      /hasTycoonVip:o[\s\S]{0,10000}?le=o\?(\d+):(\d+)/
    );
    const match = currentCapacityMatch || legacyCapacityMatch;
    if (!match) return {
      valid: false,
      sourcePath,
      reason: "company_capacity_signature_unrecognized",
      standard: null,
      tycoonVip: null,
      parserVersion: 2
    };
    const tycoonVip = Number(match[1]);
    const standard = Number(match[2]);
    if (!Number.isInteger(standard) || standard < 0 || !Number.isInteger(tycoonVip) || tycoonVip < standard) {
      return {
        valid: false,
        sourcePath,
        reason: "company_capacity_values_invalid",
        standard: null,
        tycoonVip: null,
        parserVersion: 2
      };
    }
    return {
      valid: true,
      sourcePath,
      standard,
      tycoonVip,
      parserVersion: 2,
      source: currentCapacityMatch ? "main_company_hook.hasTycoonVip_capacity_expression" : "legacy_company_panel.hasTycoonVip_capacity_expression"
    };
  }
  function extractSourceAuctionCatalogue(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
    if (typeof sourceText !== "string" || sourceText.length === 0) {
      return { valid: false, sourcePath, relics: [], missing: ["auction_source_text"] };
    }
    const relics = [...sourceText.matchAll(/\{relicId:`([^`]+)`,tier:`([^`]+)`,title:`([^`]+)`,emoji:`([^`]+)`,perkSummary:`([^`]+)`,durationDays:([^,]+),minBid:([^,]+),passiveBonusPct:([^,]+),taxDiscountPct:([^,]+),marketFeeDiscountPct:([^}]+)\}/g)].map((match) => ({
      relicId: match[1],
      tier: match[2],
      title: match[3],
      emoji: match[4],
      perkSummary: match[5],
      durationDays: Number(match[6]),
      minBid: Number(match[7]),
      passiveBonusPct: Number(match[8]),
      taxDiscountPct: Number(match[9]),
      marketFeeDiscountPct: Number(match[10])
    }));
    const ids = new Set(relics.map((item) => item.relicId));
    const valid = relics.length === 10 && ids.size === relics.length && relics.every((item) => ["starter", "middle", "elite"].includes(item.tier) && [item.durationDays, item.minBid, item.passiveBonusPct, item.taxDiscountPct, item.marketFeeDiscountPct].every((value) => Number.isFinite(value) && value >= 0));
    return {
      valid,
      sourcePath,
      relicCount: relics.length,
      tierCounts: {
        starter: relics.filter((item) => item.tier === "starter").length,
        middle: relics.filter((item) => item.tier === "middle").length,
        elite: relics.filter((item) => item.tier === "elite").length
      },
      relics: valid ? relics : [],
      missing: valid ? [] : ["expected_10_unique_valid_relics"],
      note: "Parsed from the verified auction lazy chunk; never use when the source hash is not verified."
    };
  }
  function inspectCurrentBuildHookLayout(sourceText, sourcePath = "/assets/index-inCxKwRe.js") {
    const invalid = (reason) => ({
      valid: false,
      status: "hook_layout_unverified",
      sourcePath,
      hookIndex: null,
      reason,
      source: "current_build_static_hook_layout"
    });
    if (typeof sourceText !== "string" || sourceText.length === 0) return invalid("source_unavailable");
    const december8Anchor = "function ms(){let e=(0,G.useRef)(null);";
    if (sourceText.includes(december8Anchor)) {
      const componentStart2 = sourceText.indexOf(december8Anchor);
      const crisisTarget2 = sourceText.indexOf("[d,f]=(0,G.useState)(null)", componentStart2);
      const flashTarget2 = sourceText.indexOf("[_,b]=(0,G.useState)(null)", componentStart2);
      const crisisExported2 = sourceText.indexOf("activeCrisis:d", componentStart2);
      const flashExported2 = sourceText.indexOf("activeFlashEvent:_", componentStart2);
      if (crisisTarget2 < componentStart2 || flashTarget2 < componentStart2 || crisisExported2 < 0 || flashExported2 < 0 || flashTarget2 <= crisisTarget2) {
        return invalid("december8_active_crisis_or_flash_state_export_missing");
      }
      const beforeCrisis2 = sourceText.slice(componentStart2, crisisTarget2);
      const beforeFlash2 = sourceText.slice(componentStart2, flashTarget2);
      const crisisStateHooksBefore2 = beforeCrisis2.split("(0,G.useState)").length - 1;
      const flashStateHooksBefore2 = beforeFlash2.split("(0,G.useState)").length - 1;
      const crisisRefHooksBefore2 = beforeCrisis2.split("(0,G.useRef)").length - 1;
      const flashRefHooksBefore2 = beforeFlash2.split("(0,G.useRef)").length - 1;
      if (crisisStateHooksBefore2 !== 5 || flashStateHooksBefore2 !== 8 || crisisRefHooksBefore2 !== 1 || flashRefHooksBefore2 !== 1) {
        return {
          ...invalid("december8_hook_order_changed"),
          crisisStateHooksBefore: crisisStateHooksBefore2,
          flashStateHooksBefore: flashStateHooksBefore2,
          crisisRefHooksBefore: crisisRefHooksBefore2,
          flashRefHooksBefore: flashRefHooksBefore2,
          layoutVersion: "december_8"
        };
      }
      return {
        valid: true,
        status: "hook_layout_matches",
        sourcePath,
        hookIndex: 9,
        hookIndices: { activeCrisis: 6, activeFlashEvent: 9 },
        crisisStateHooksBefore: crisisStateHooksBefore2,
        flashStateHooksBefore: flashStateHooksBefore2,
        crisisRefHooksBefore: crisisRefHooksBefore2,
        flashRefHooksBefore: flashRefHooksBefore2,
        crisisExportFound: true,
        flashExportFound: true,
        layoutVersion: "december_8",
        source: "current_build_static_hook_layout",
        note: "December 8 App bundle: activeCrisis is hook 6 and activeFlashEvent is hook 9; runtime values still require live capture."
      };
    }
    const layouts = [
      { anchor: "function Fp(){let e=(0,R.useRef)(null);", namespace: "R", version: "december_7" },
      { anchor: "function jp(){let e=(0,z.useRef)(null);", namespace: "z", version: "legacy_current_build" }
    ];
    const layout = layouts.find((item) => sourceText.includes(item.anchor));
    if (!layout) return invalid("game_component_anchor_missing");
    const { namespace, version } = layout;
    const componentStart = sourceText.indexOf(layout.anchor);
    const boundary = sourceText.indexOf("M=(0," + namespace + ".useRef)(t)", componentStart);
    const crisisTarget = sourceText.indexOf("[d,f]=(0," + namespace + ".useState)(null)", componentStart);
    const flashTarget = sourceText.indexOf("[_,v]=(0," + namespace + ".useState)(null)", componentStart);
    const crisisExported = sourceText.indexOf("activeCrisis:d", componentStart);
    const flashExported = sourceText.indexOf("activeFlashEvent:_", componentStart);
    if (boundary < 0 || crisisTarget < componentStart || crisisTarget >= boundary || flashTarget < componentStart || flashTarget >= boundary || crisisExported < 0 || flashExported < 0) {
      return invalid("active_crisis_or_flash_state_export_missing");
    }
    const beforeCrisis = sourceText.slice(componentStart, crisisTarget);
    const beforeFlash = sourceText.slice(componentStart, flashTarget);
    const statePattern = new RegExp("\\(0," + namespace + "\\.useState\\)", "g");
    const refPattern = new RegExp("\\(0," + namespace + "\\.useRef\\)", "g");
    const crisisStateHooksBefore = (beforeCrisis.match(statePattern) || []).length;
    const flashStateHooksBefore = (beforeFlash.match(statePattern) || []).length;
    const crisisRefHooksBefore = (beforeCrisis.match(refPattern) || []).length;
    const flashRefHooksBefore = (beforeFlash.match(refPattern) || []).length;
    if (crisisStateHooksBefore !== 5 || flashStateHooksBefore !== 8 || crisisRefHooksBefore !== 1 || flashRefHooksBefore !== 1) {
      return {
        ...invalid("hook_order_changed"),
        crisisStateHooksBefore,
        flashStateHooksBefore,
        crisisRefHooksBefore,
        flashRefHooksBefore,
        layoutVersion: version
      };
    }
    return {
      valid: true,
      status: "hook_layout_matches",
      sourcePath,
      hookIndex: 9,
      hookIndices: { activeCrisis: 6, activeFlashEvent: 9 },
      crisisStateHooksBefore,
      flashStateHooksBefore,
      crisisRefHooksBefore,
      flashRefHooksBefore,
      crisisExportFound: true,
      flashExportFound: true,
      layoutVersion: version,
      source: "current_build_static_hook_layout",
      note: "The current game component places activeCrisis at hook index 6 and activeFlashEvent at hook index 9; runtime values still require a live capture."
    };
  }
  function normalizeSourceNumbers(value) {
    return value.replace(/(?<![A-Za-z_$])(?:0x[0-9a-f]+|(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:e[+-]?[0-9]+)?)(?![A-Za-z_$])/gi, "#");
  }
  function inspectKnownSourceStructure(sourceText, sourcePath = "/assets/index-BklVzDTD.js") {
    if (typeof sourceText !== "string" || sourceText.length === 0) {
      return { valid: false, status: "source_unavailable", sourcePath, probes: [], failedProbeIds: [] };
    }
    const probes = PROBES.map((probe) => {
      const start = sourceText.indexOf(probe.anchor);
      if (start < 0) return { id: probe.id, status: "anchor_missing", missingPatternCount: probe.required.length };
      const region = normalizeSourceNumbers(sourceText.slice(start, start + probe.windowChars));
      const missingPatternCount = probe.required.filter((pattern) => !region.includes(normalizeSourceNumbers(pattern))).length;
      return {
        id: probe.id,
        status: missingPatternCount === 0 ? "structure_matches" : "structure_changed",
        missingPatternCount
      };
    });
    const failedProbeIds = probes.filter((item) => item.status !== "structure_matches").map((item) => item.id);
    return {
      valid: failedProbeIds.length === 0,
      status: failedProbeIds.length === 0 ? "structure_matches" : "structure_changed",
      sourcePath,
      probes,
      failedProbeIds,
      note: "Numeric literals may differ; known formula/state anchors and required identifiers must remain recognizable. This does not approve changes to unprobed logic."
    };
  }

  // automation/source-revalidation.mjs
  function buildSourceRevalidationReport({
    baselineResources,
    observedResources,
    adapters,
    currentBuild = false
  } = {}) {
    const baseline = baselineResources && typeof baselineResources === "object" ? baselineResources : {};
    const observed = Array.isArray(observedResources) ? observedResources : [];
    const adapterList = Array.isArray(adapters) ? adapters : [];
    const observedByPath = /* @__PURE__ */ new Map();
    for (const item of observed) {
      if (item?.kind !== "script" || typeof item.key !== "string") continue;
      observedByPath.set(item.key, item);
    }
    const baselinePaths = Object.keys(baseline);
    const resources = baselinePaths.map((path) => {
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
    const added = [...observedByPath.entries()].filter(([path]) => !baselineSet.has(path)).map(([path, item]) => ({ path, status: item.status === "included" ? "added_unknown" : "added_unknown_unavailable" }));
    const changedPaths = new Set(resources.filter((item) => item.status === "changed").map((item) => item.path));
    const unavailablePaths = new Set(resources.filter((item) => item.status === "unavailable").map((item) => item.path));
    const addedPaths = new Set(added.map((item) => item.path));
    const resourceMapping = (adapter) => currentBuild ? Array.isArray(adapter?.currentBuildRequiredResources) ? adapter.currentBuildRequiredResources : null : Array.isArray(adapter?.requiredResources) ? adapter.requiredResources : [];
    const missingCurrentBuildMappings = currentBuild ? adapterList.filter((adapter) => resourceMapping(adapter) === null).map((adapter) => adapter.id) : [];
    const requiredPaths = new Set(adapterList.flatMap((adapter) => resourceMapping(adapter) || []));
    const requiredNotObserved = [...requiredPaths].filter((path) => !observedByPath.has(path));
    const globalReviewRequired = changedPaths.size > 0 || unavailablePaths.size > 0 || addedPaths.size > 0 || requiredNotObserved.length > 0 || missingCurrentBuildMappings.length > 0;
    const adapterImpacts = adapterList.map((adapter) => {
      const required = resourceMapping(adapter) || [];
      const related = Array.isArray(adapter?.relatedUiResources) ? adapter.relatedUiResources : [];
      const changedRequired = required.filter((path) => changedPaths.has(path));
      const unavailableRequired = required.filter((path) => unavailablePaths.has(path));
      const unobservedRequired = required.filter((path) => !observedByPath.has(path));
      const changedRelated = related.filter((path) => changedPaths.has(path) || unavailablePaths.has(path));
      const addedUnknown = added.length > 0;
      let status = "no_observed_required_resource_change";
      if (currentBuild && resourceMapping(adapter) === null) {
        status = "current_build_resource_mapping_missing";
      } else if (changedRequired.length || unavailableRequired.length || unobservedRequired.length) {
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
    const count = (status) => resources.filter((item) => item.status === status).length;
    return {
      status: globalReviewRequired ? "review_required" : "no_observed_drift",
      globalReviewRequired,
      counts: {
        matched: count("matched"),
        changed: count("changed"),
        unavailable: count("unavailable"),
        notObserved: count("not_observed"),
        addedUnknown: added.length,
        requiredNotObserved: requiredNotObserved.length,
        missingCurrentBuildMappings: missingCurrentBuildMappings.length
      },
      missingCurrentBuildMappings,
      resources,
      addedUnknownResources: added,
      adapterImpacts,
      note: "Not-observed lazy chunks are not treated as missing. Current-build adapters must have explicit currentBuildRequiredResources mappings; legacy requiredResources are never silently reused for a different build. This report classifies evidence only; it does not approve changed source or enable any adapter."
    };
  }
  function buildSourceProbeImpactReport(formulaInspection, adapters) {
    if (!formulaInspection || !Array.isArray(formulaInspection.probes)) {
      return {
        status: "not_run",
        changedProbeIds: [],
        unmappedChangedProbeIds: [],
        adaptersWithoutProbeCoverage: [],
        adapterImpacts: []
      };
    }
    const adapterList = Array.isArray(adapters) ? adapters : [];
    const changedProbeIds = Array.isArray(formulaInspection.changedRegions) ? formulaInspection.changedRegions.map((item) => item.id).filter((id) => typeof id === "string") : formulaInspection.probes.filter((item) => item.status !== "known_signature_matches").map((item) => item.id).filter((id) => typeof id === "string");
    const mappedIds = new Set(adapterList.flatMap(
      (adapter) => Array.isArray(adapter?.sourceProbeIds) ? adapter.sourceProbeIds : []
    ));
    const adapterImpacts = adapterList.map((adapter) => {
      const configured = Array.isArray(adapter?.sourceProbeIds) ? adapter.sourceProbeIds : [];
      const changed = configured.filter((id) => changedProbeIds.includes(id));
      return {
        id: adapter.id,
        label: adapter.label,
        probeCoverage: configured.length ? "configured" : "not_configured",
        configuredProbeIds: [...configured],
        changedProbeIds: changed,
        status: changed.length ? "changed_probe_requires_revalidation" : configured.length ? "known_probes_match" : "probe_coverage_missing"
      };
    });
    const unmappedChangedProbeIds = changedProbeIds.filter((id) => !mappedIds.has(id));
    const adaptersWithoutProbeCoverage = adapterImpacts.filter((item) => item.probeCoverage === "not_configured").map((item) => item.id);
    return {
      status: changedProbeIds.length || unmappedChangedProbeIds.length || adaptersWithoutProbeCoverage.length ? "review_required" : "known_probes_match",
      changedProbeIds,
      unmappedChangedProbeIds,
      adaptersWithoutProbeCoverage,
      adapterImpacts,
      note: "Probe mapping is diagnostic coverage, not proof that unchanged regions are fully equivalent. Adapters without probes remain visible as coverage gaps."
    };
  }

  // automation/source-adapter-map.mjs
  var SOURCE_ADAPTER_MAP = Object.freeze([
    {
      id: "global_income_factor",
      label: "Global income factors",
      sourceProbeIds: ["global_income_multiplier"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      dynamicSourceCompatible: true,
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: ["globalIncome", "cashbackTiers"],
      relatedUiResources: ["/assets/VipStoreModal-CNh0aa5d.js", "/assets/ClansPanel-BfKA1HoS.js", "/assets/ClanSideDrawer-DTOBVyn-.js"],
      evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/039-global-income-and-starter-boost-audit.md"]
    },
    {
      id: "passive_income_base",
      label: "Passive-income base",
      sourceProbeIds: ["passive_income_base"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      dynamicSourceCompatible: true,
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: ["passive", "stockDividendDiminishingReturns", "projectCatalogue"],
      relatedUiResources: [],
      evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/038-passive-income-engine-audit.md"]
    },
    {
      id: "effective_passive_income",
      label: "Effective passive income and tax drains",
      sourceProbeIds: ["effective_passive_income", "auto_clicker_income", "operating_cost_and_bank_freeze", "tax_formula"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: ["globalIncome", "passive", "stockDividendDiminishingReturns", "financialPolicies", "taxBrackets", "taxModel", "luxuryCaps", "royalCatalogue", "royalLuxuryScaling", "starterBoost", "effectiveIncomeFormula", "effectivePassiveCapAndWealthPenalty"],
      relatedUiResources: [],
      evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/038-passive-income-engine-audit.md", "analyses/039-global-income-and-starter-boost-audit.md"]
    },
    {
      id: "financial_policy",
      label: "Financial policy and tax profile",
      sourceProbeIds: ["financial_policy_table", "tax_bracket_table", "tax_formula"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      dynamicSourceCompatible: true,
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: ["financialPolicies", "taxBrackets", "taxModel"],
      relatedUiResources: ["/assets/StagesAndTaxModal-jyYiGp8d.js"],
      evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/023-financial-policy-and-tax-model.md", "analyses/042-upgrade-catalogue-and-tax-model.md"]
    },
    {
      id: "luxury_auction_effects",
      label: "Luxury and auction effect inputs",
      sourceProbeIds: ["luxury_effect_caps", "royal_luxury_scaling", "royal_luxury_catalogue"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      dynamicSourceCompatible: true,
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: ["luxuryCaps", "royalCatalogue", "royalLuxuryScaling"],
      relatedUiResources: ["/assets/EmpireAuctionPanel-BIRO_wTk.js"],
      evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/027-daily-auction-and-relic-roi.md"]
    },
    {
      id: "external_income_runtime",
      label: "VIP, clan and Flash runtime state",
      sourceProbeIds: ["external_income_state", "flash_event_export"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: [],
      relatedUiResources: ["/assets/VipStoreModal-CNh0aa5d.js", "/assets/ClansPanel-BfKA1HoS.js", "/assets/ClanSideDrawer-DTOBVyn-.js"],
      evidence: ["analyses/012-main-bundle-core-engine.md", "analyses/039-global-income-and-starter-boost-audit.md"]
    },
    {
      id: "company_cashflow_ranking",
      label: "Company founding and acquisition economics",
      sourceProbeIds: ["company_cashflow_payout"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js", "/assets/PlayerCompaniesPanel-BlEEsreY.js"],
      currentBuildRequiredSections: [],
      relatedUiResources: [],
      evidence: ["analyses/017-company-economics-and-settlement-audit.md", "analyses/024-markets-and-dividend-economics.md", "analyses/059-company-founding-value.md", "analyses/062-company-acquisition-ranking.md"]
    },
    {
      id: "crisis_solver",
      label: "Crisis solver formulas",
      sourceProbeIds: ["crisis_solver_generation"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: [],
      relatedUiResources: [],
      evidence: ["analyses/028-crisis-mechanics-and-solver.md", "analyses/029-crisis-adapter-success-verification-audit.md"]
    },
    {
      id: "auction_relic_catalogue",
      label: "Auction relic catalogue and ROI inputs",
      sourceProbeIds: ["auction_relic_catalogue"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      dynamicSourceCompatible: true,
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: [],
      relatedUiResources: ["/assets/EmpireAuctionPanel-BIRO_wTk.js"],
      requiresAuctionCatalogue: true,
      evidence: ["analyses/027-daily-auction-and-relic-roi.md", "EGP_EMPIRE_VERIFIED_EXTRACTION.txt"]
    },
    {
      id: "cashback_tiers",
      label: "Meeza cashback thresholds",
      sourceProbeIds: ["cashback_tier_table"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      dynamicSourceCompatible: true,
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: ["cashbackTiers"],
      relatedUiResources: [],
      evidence: ["analyses/042-upgrade-catalogue-and-tax-model.md", "EGP_EMPIRE_VERIFIED_EXTRACTION.txt"]
    },
    {
      id: "project_upgrade_catalogue",
      label: "Project and upgrade purchase catalogue",
      sourceProbeIds: ["upgrade_project_catalogue"],
      requiredResources: ["/assets/index-BklVzDTD.js"],
      dynamicSourceCompatible: true,
      currentBuildRequiredResources: ["/assets/index-inCxKwRe.js"],
      currentBuildRequiredSections: ["projectCatalogue"],
      relatedUiResources: [],
      evidence: ["analyses/042-upgrade-catalogue-and-tax-model.md", "EGP_EMPIRE_VERIFIED_EXTRACTION.txt"]
    }
  ]);
  function buildSourceAdapterCompatibility(sourceGuard) {
    const exactBaseline = sourceGuard?.compatibility === "verified" && sourceGuard?.baselineVerified === true && sourceGuard?.changeDetectedThisSession !== true;
    const dynamicBaseline = sourceGuard?.compatibility === "verified_dynamic" && sourceGuard?.baselineVerified === false && sourceGuard?.semanticRevalidation?.valid === true && sourceGuard?.economicParameters?.valid === true;
    const currentBuild = sourceGuard?.sourceBaselineProfile === "2026-12-07-current-build";
    const verified = new Set(Array.isArray(sourceGuard?.verifiedScriptPaths) ? sourceGuard.verifiedScriptPaths : []);
    const present = new Set(Array.isArray(sourceGuard?.presentScriptPaths) ? sourceGuard.presentScriptPaths : []);
    const economicSections = sourceGuard?.economicParameters?.sectionsValid || {};
    const adapters = SOURCE_ADAPTER_MAP.map((adapter) => {
      const paths = exactBaseline ? verified : present;
      const hasCurrentMapping = Array.isArray(adapter.currentBuildRequiredResources);
      const requiredResources = currentBuild ? hasCurrentMapping ? adapter.currentBuildRequiredResources : [] : adapter.requiredResources;
      const missingResources = currentBuild && !hasCurrentMapping ? ["current_build_resource_mapping_missing"] : requiredResources.filter((path) => !paths.has(path));
      if (currentBuild && ["external_income_runtime", "crisis_solver"].includes(adapter.id) && sourceGuard?.hookIndexCompatible !== true) {
        missingResources.push("current_build_hook_layout_unverified");
      }
      const requiredSections = currentBuild ? adapter.currentBuildRequiredSections || [] : [];
      const missingEconomicSections = currentBuild && requiredSections.length ? requiredSections.filter((section) => sourceGuard?.economicParameters?.valid !== true || economicSections[section] !== true) : [];
      const dynamicAllowed = dynamicBaseline && adapter.dynamicSourceCompatible === true && adapter.requiresExactBaseline !== true;
      const sourceReady = exactBaseline || dynamicAllowed;
      const catalogueReady = !adapter.requiresAuctionCatalogue || sourceGuard?.auctionCatalogue?.valid === true;
      const ready = sourceReady && missingResources.length === 0 && missingEconomicSections.length === 0 && catalogueReady;
      return {
        id: adapter.id,
        label: adapter.label,
        status: ready ? dynamicAllowed ? "verified_dynamic" : "verified" : "needs_revalidation",
        requiredResources: [...requiredResources],
        missingResources,
        requiredEconomicSections: [...requiredSections],
        missingEconomicSections,
        relatedUiResources: [...adapter.relatedUiResources],
        ...adapter.requiresAuctionCatalogue ? { catalogueValid: sourceGuard?.auctionCatalogue?.valid === true } : {}
      };
    });
    const verifiedCount = adapters.filter((item) => item.status === "verified" || item.status === "verified_dynamic").length;
    return {
      status: adapters.every((item) => item.status === "verified" || item.status === "verified_dynamic") ? dynamicBaseline ? "verified_dynamic" : "verified" : "needs_revalidation",
      verifiedCount,
      dynamicVerifiedCount: adapters.filter((item) => item.status === "verified_dynamic").length,
      totalCount: adapters.length,
      adapters
    };
  }

  // automation/income-calibration.mjs
  var finiteOrNull = (value) => Number.isFinite(value) ? value : null;
  function pick(source, keys) {
    const result = {};
    for (const key of keys) result[key] = finiteOrNull(source?.[key]);
    return result;
  }
  function buildIncomeCalibrationReport(snapshot, visiblePageText = "") {
    const base = snapshot?.basePassiveIncomeSnapshot || {};
    const effective = snapshot?.effectivePassiveIncomeSnapshot || {};
    const global = snapshot?.globalIncomeFactorPreview || {};
    const external = snapshot?.externalIncomeRuntime || {};
    const liveHeader = snapshot?.financialHeaderRuntime || {};
    const source = snapshot?.sourceGuard || {};
    const classifyVisibleIncomeLine = (line) => {
      const value = line.toLowerCase();
      if (/الدخل السلبي المسجل|saved passive/.test(value)) return "saved_passive";
      if (/قاعدة الدخل السلبي|base passive/.test(value)) return "base_passive";
      if (/الدخل السلبي الفعلي|effective passive/.test(value)) return "effective_passive";
      if (/gross passive|إجمالي الدخل السلبي/.test(value)) return "gross_passive";
      if (/ضريبة التشغيل|مصاريف التشغيل|operating cost|operating overhead/.test(value)) return "operating_cost";
      if (/ضريبة الكاش العاطل|idle.cash tax/.test(value)) return "idle_cash_tax";
      if (/^\+\s*[-+]?\d[\d٠-٩,٬]*(?:[.,٫]\d+)?\s*(?:[KMBT]|ألف|مليون|مليار|تريليون)?\s*\/(?:ث|sec|s)\s*$/i.test(value)) return "header_passive_rate";
      if (/^-\s*\d[\d٠-٩,٬]*(?:[.,٫]\d+)?\s*(?:[KMBT]|ألف|مليون|مليار|تريليون)?\s*(?:\/(?:ث|sec|s)|per\s*sec)\s*$/i.test(value)) return "header_expense_rate";
      if (/^مصاريف\s*0(?:\s|$)/.test(value)) return "operating_cost";
      if (/الدخل السلبي|passive income|passive per second/.test(value)) return "passive_income";
      if (/\bincome\b|\bearnings?\b|الدخل/.test(value)) return "income";
      return null;
    };
    const visibleIncomeLines = String(visiblePageText).split(/\r?\n/).map((line) => line.trim()).filter(Boolean).slice(0, 80).flatMap((line) => {
      const compactRates = [...line.matchAll(/([+-])\s*(\d[\d٠-٩,٬]*(?:[.,٫]\d+)?(?:[eE][+-]?\d+)?\s*(?:[KMBT]|ألف|مليون|مليار|تريليون)?)(?:\s*(?:ج\.م|جنيه(?:\s*مصري)?|EGP|LE))?\s*\/(?:ث|sec|s)/gi)];
      if (compactRates.length) {
        return compactRates.slice(0, 5).map((match) => {
          const category2 = match[1] === "-" ? "header_expense_rate" : "header_passive_rate";
          return "visible_income_value[" + category2 + "]: " + match[0].trim();
        });
      }
      const category = classifyVisibleIncomeLine(line);
      if (!category) return [];
      const values = [...line.matchAll(/[-+]?\d[\d٠-٩,٬]*(?:[.,٫]\d+)?(?:[eE][+-]?\d+)?\s*(?:[KMBT]|ألف|مليون|مليار|تريليون)?\s*(?:ج\.م|جنيه(?:\s*مصري)?|EGP|LE|\/ث|\/sec|per\s*sec|\/s)(?:\s*\/\s*(?:ث|sec|s))?/gi)].map((match) => match[0].trim());
      if (!values.length && category === "operating_cost" && /^مصاريف\s*0(?:\s|$)/.test(line)) values.push("0");
      return values.length ? ["visible_income_value[" + category + "]: " + values.slice(0, 5).join(" | ")] : [];
    });
    const visibleValueFor = (category) => {
      const prefix = "visible_income_value[" + category + "]: ";
      const line = visibleIncomeLines.find((value2) => value2.startsWith(prefix));
      if (!line) return null;
      const first = line.slice(prefix.length).split(" | ")[0];
      const match = first.match(/([-+]?\d[\d٠-٩,٬]*(?:[.,٫]\d+)?(?:[eE][+-]?\d+)?)(?:\s*(K|M|B|T|ألف|مليون|مليار|تريليون))?/i);
      if (!match) return null;
      const scale = { K: 1e3, M: 1e6, B: 1e9, T: 1e12, "\u0623\u0644\u0641": 1e3, "\u0645\u0644\u064A\u0648\u0646": 1e6, "\u0645\u0644\u064A\u0627\u0631": 1e9, "\u062A\u0631\u064A\u0644\u064A\u0648\u0646": 1e12 }[String(match[2] || "").toUpperCase()] || 1;
      const normalized = match[1].replace(/[٠-٩]/g, (digit) => String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(digit))).replace(/[٬,]/g, "").replace("\u066B", ".");
      const parsed = Number(normalized) * scale;
      const value = category === "operating_cost" || category === "header_expense_rate" ? Math.abs(parsed) : parsed;
      return Number.isFinite(value) ? value : null;
    };
    const compareVisible = (category, modelValue) => {
      const expected = finiteOrNull(modelValue);
      const observed = visibleValueFor(category);
      if (expected === null || observed === null) {
        return {
          available: false,
          modelValue: expected,
          visibleValue: observed,
          delta: null,
          tolerance: null,
          matches: null
        };
      }
      const delta = observed - expected;
      const tolerance = Math.max(0.01, Math.abs(expected) * 5e-3);
      return {
        available: true,
        modelValue: expected,
        visibleValue: observed,
        delta,
        tolerance,
        matches: Math.abs(delta) <= tolerance
      };
    };
    const grossPassivePerSec = finiteOrNull(effective.grossPassivePerSec);
    const operatingCostPerSec = finiteOrNull(effective.operatingCostPerSec);
    const idleCashTaxPerSec = finiteOrNull(effective.idleCashTaxPerSec);
    const loanDragPerSec = finiteOrNull(effective.loanDragPerSec);
    const effectivePassivePerSec = finiteOrNull(effective.effectivePassivePerSec);
    const estimatedIncomeTaxPerSec = grossPassivePerSec === null || operatingCostPerSec === null ? null : Math.min(grossPassivePerSec * 0.45, operatingCostPerSec);
    const estimatedHeaderIdleCashTaxPerSec = idleCashTaxPerSec;
    const estimatedExpensePerSec = [operatingCostPerSec, estimatedHeaderIdleCashTaxPerSec, loanDragPerSec].every((value) => value !== null) ? operatingCostPerSec + estimatedHeaderIdleCashTaxPerSec + loanDragPerSec : null;
    const liveHeaderExpenseAvailable = liveHeader.valid === true && Number.isFinite(liveHeader.headerExpensePerSec);
    const headerExpenseComparison = compareVisible(
      "header_expense_rate",
      liveHeaderExpenseAvailable ? liveHeader.headerExpensePerSec : estimatedExpensePerSec
    );
    headerExpenseComparison.sourceFormula = liveHeaderExpenseAvailable ? "live_react_header_props.estimatedExpensePerSec" : "operating_cost + idle_cash_tax + loan_drag";
    if (liveHeaderExpenseAvailable) {
      headerExpenseComparison.modelEstimate = estimatedExpensePerSec;
      headerExpenseComparison.modelDelta = estimatedExpensePerSec !== null ? liveHeader.headerExpensePerSec - estimatedExpensePerSec : null;
    }
    if (!headerExpenseComparison.available) {
      headerExpenseComparison.reason = liveHeaderExpenseAvailable ? "visible_header_value_unavailable" : "required_model_components_unavailable";
    }
    const visibleIncomeComparisons = {
      savedPassivePerSec: compareVisible("saved_passive", snapshot?.passivePerSec),
      headerPassiveRatePerSec: compareVisible("header_passive_rate", finiteOrNull(effective.effectivePassivePerSec) ?? snapshot?.passivePerSec),
      // Compare the combined header estimate against the source-derived tax/expense formula,
      // never against operatingCostPerSec alone.
      headerExpenseRatePerSec: headerExpenseComparison,
      basePassivePerSec: compareVisible("base_passive", base.basePassivePerSec),
      effectivePassivePerSec: compareVisible("effective_passive", effective.effectivePassivePerSec),
      operatingCostPerSec: compareVisible("operating_cost", effective.operatingCostPerSec)
    };
    return {
      reportType: "income-calibration",
      schemaVersion: 2,
      capturedAt: Number.isFinite(snapshot?.capturedAt) ? snapshot.capturedAt : null,
      localSaveStructurallyValid: snapshot?.localSaveVerified === true,
      sourceCompatibility: typeof source.compatibility === "string" ? source.compatibility : "unknown",
      sourceStatus: typeof source.status === "string" ? source.status : "unknown",
      savedPassivePerSec: finiteOrNull(snapshot?.passivePerSec),
      basePassive: {
        valid: base.valid === true,
        reason: typeof base.reason === "string" ? base.reason : null,
        ...pick(base, [
          "projectIncomePerSec",
          "synergyMultiplier",
          "projectIncomeAfterSynergyPerSec",
          "companyStockDividendsPerSec",
          "externalCompanyDividendsPerSec",
          "basePassivePerSec"
        ])
      },
      globalIncome: {
        valid: global.valid === true,
        complete: global.complete === true,
        reason: typeof global.reason === "string" ? global.reason : null,
        knownLocalFactor: finiteOrNull(global.knownLocalFactor),
        fullFactor: finiteOrNull(global.fullFactor),
        components: pick(global.components, [
          "cashbackFactor",
          "whalePassFactor",
          "temporaryFactor",
          "penaltyFactor",
          "vipFactor",
          "clanFactor"
        ])
      },
      externalRuntime: {
        valid: external.valid === true,
        companyDividendPerSec: finiteOrNull(external.companyDividendPerSec),
        clanIncomePct: finiteOrNull(external.clanIncomePct),
        activeFlashValid: external.activeFlashEvent?.valid === true,
        activeFlash: external.activeFlashEvent?.active === true,
        flashPassiveMultiplier: finiteOrNull(external.activeFlashEvent?.passiveMultiplier)
      },
      effectiveIncome: {
        valid: effective.valid === true,
        reason: typeof effective.reason === "string" ? effective.reason : null,
        ...pick(effective, [
          "prePolicyPassivePerSec",
          "boostedPassivePerSec",
          "autoClickerGrossPerSec",
          "autoClickerLevel",
          "autoClickerClickMultiplier",
          "autoClickerMultiplierCap",
          "flashClickMultiplier",
          "globalPassiveMultiplierCap",
          "passiveWealthMultiplier",
          "grossPassivePerSec",
          "operatingCostPerSec",
          "effectivePassivePerSec",
          "idleCashTaxPerSec",
          "loanDragPerSec",
          "estimatedCashNetPerSec",
          "globalIncomeMultiplier",
          "luxuryPassiveFactor",
          "policyPassiveMultiplier",
          "starterPassiveMultiplier",
          "vaultMultiplier",
          "activeInvestorBonusPct",
          "grossForTaxPerSec",
          "operatingOverheadRate",
          "effectiveTaxMultiplier",
          "effectiveIdleRatePerMin",
          "rawIdleCashTaxPerSec",
          "goldExemptionBonus",
          "idleCashAllowance",
          "taxableIdleCash",
          "taxBracket",
          "policyTaxMultiplier",
          "investedRatioPct",
          "investmentShieldDiscountPct",
          "extraTaxDiscountPct",
          "portfolioValue",
          "netWorth"
        ]),
        estimatedIncomeTaxPerSec,
        estimatedHeaderIdleCashTaxPerSec,
        estimatedExpensePerSec
      },
      liveHeaderRuntime: {
        valid: liveHeader.valid === true,
        reason: typeof liveHeader.reason === "string" ? liveHeader.reason : null,
        summaryAvailable: liveHeader.summaryAvailable === true,
        ...pick(liveHeader, [
          "grossPassivePerSec",
          "netPassivePerSec",
          "companiesDividendsPerSec",
          "autoProjectsPerSec",
          "idleCashTaxPerSec",
          "incomeTaxPerSec",
          "loanDragPerSec",
          "operatingCostPerSec",
          "taxProfileIdleCashTaxPerSec",
          "estimatedExpensePerSec",
          "headerPassivePerSec",
          "headerExpensePerSec",
          "headerExpenseDelta",
          "headerPassiveDelta"
        ]),
        headerInstanceCount: Number.isInteger(liveHeader.headerInstanceCount) ? liveHeader.headerInstanceCount : null,
        financialSummaryInstanceCount: Number.isInteger(liveHeader.financialSummaryInstanceCount) ? liveHeader.financialSummaryInstanceCount : null,
        source: typeof liveHeader.source === "string" ? liveHeader.source : null,
        trust: typeof liveHeader.trust === "string" ? liveHeader.trust : null,
        modelDeltas: {
          headerPassivePerSec: liveHeader.valid === true && Number.isFinite(liveHeader.headerPassivePerSec) && Number.isFinite(effective.effectivePassivePerSec) ? liveHeader.headerPassivePerSec - effective.effectivePassivePerSec : null,
          grossPassivePerSec: liveHeader.valid === true && Number.isFinite(liveHeader.grossPassivePerSec) && Number.isFinite(effective.grossPassivePerSec) ? liveHeader.grossPassivePerSec - effective.grossPassivePerSec : null,
          operatingCostPerSec: liveHeader.valid === true && Number.isFinite(liveHeader.operatingCostPerSec) && Number.isFinite(effective.operatingCostPerSec) ? liveHeader.operatingCostPerSec - effective.operatingCostPerSec : null,
          idleCashTaxPerSec: liveHeader.valid === true && Number.isFinite(liveHeader.taxProfileIdleCashTaxPerSec) && Number.isFinite(effective.idleCashTaxPerSec) ? liveHeader.taxProfileIdleCashTaxPerSec - effective.idleCashTaxPerSec : null,
          estimatedExpensePerSec: liveHeader.valid === true && Number.isFinite(liveHeader.estimatedExpensePerSec) && Number.isFinite(estimatedExpensePerSec) ? liveHeader.estimatedExpensePerSec - estimatedExpensePerSec : null
        }
      },
      visibleIncomeLines,
      visibleIncomeComparisons,
      privacy: "No balance, net worth, holdings, company names, player/account identifiers, local save, cookies, tokens or credentials are included."
    };
  }

  // automation/current-game-source-baseline.mjs
  var CURRENT_GAME_SOURCE_BASELINE = Object.freeze({
    version: "2026-12-07-index-inCxKwRe",
    origin: "https://egp-empire.pages.dev",
    capturedAt: "2026-12-07T07:10:03.899Z",
    mainBundlePath: "/assets/index-inCxKwRe.js",
    evidence: [
      "incoming/game-source/egp-game-source-2026-12-07T07-10-03-906Z-part-01.txt",
      "incoming/game-source/egp-game-source-2026-12-07T07-10-03-906Z-part-02.txt"
    ],
    exportCoverage: "27/27",
    complete: true,
    resources: Object.freeze({
      "/assets/index-inCxKwRe.js": "4ece4b2127aab8bc37d8a1d4486122d65355080ad1240ab52deb3824c3bf8c6c",
      "/assets/jsx-runtime-d5rYQebX.js": "7d5c60690edff296686e6fe537eff4f2f9c3ecf40815dd4f6fba3e9338652417",
      "/assets/workbox-window.prod.es5-Bd17z0YL.js": "17bcc17d60dc78f927834b880c39649b03af46fd1f5cdbb8c42c5ae2b515dce9",
      "/assets/ClanSideDrawer-DTOBVyn-.js": "bfc1703f951e9f3b5cbd73c33d621c0697587a886675184d52ef07c070769654",
      "/assets/ClanEmblem-DcF-7lhb.js": "442848b5520f5a13d67fb5574a29035b844b3b8d1b7e9080f0d7139350a2caf8",
      "/assets/award-C7K9Hdx3.js": "5689ac7052e1f01a3e7c1fb45972b9a1790ee654dd61a5fa6c7ed83ac74ad8e3",
      "/assets/GlobalChatDrawer-BmiL69G1.js": "18688c8cf02dc63467724930a33785ab4966fe372773fb4b5a7f9f41ed44c4a3",
      "/assets/AdminAnalyticsModal-BSzx6eF5.js": "aa00ef0f712d0bb3695a9b8b3d01baecfbfe8b78b8eb92bfb29b3cb15123dfe8",
      "/assets/ClansPanel-BfKA1HoS.js": "0128213602e08cc8be92c1eddb72457207ce3dfe5b16e1e209e9e990a94889ef",
      "/assets/DailyRewardsModal-BmjU4Dzz.js": "d2f20b7b4b7dd825eee3635f365e98619c0506555a8f264b162b66457ef24c73",
      "/assets/EmpireAuctionPanel-BIRO_wTk.js": "a225e8edf311c6431f9f2cc62039f3bf523c68dc126b0464dfaf444ab9932d9b",
      "/assets/FinancialSummaryModal-CbMb63Pm.js": "3a3f178e1a51aefb37c8fd7c3c2d6753e85cf2e9fd100a6a52450f453f100a3f",
      "/assets/PlayerCompaniesPanel-BlEEsreY.js": "03fcf54660d4d3bc7b03bd489b08341c4d1ccc87dbc27e56d4296bf8fe4c5220",
      "/assets/PlayerProfileModal-JKNFPcpG.js": "64d2c8ee2d243d4060d7017aec047b306280ddd71cd71bcbd567dc0f337737f3",
      "/assets/PrivateChatModal-B9gfUqeJ.js": "b6b5e12db513cf57da413fd838aba35ca5eee3f29fa220f1b9f4f8403e2dc9fd",
      "/assets/ReferralInviteModal-Bghl7z60.js": "034ea868e9c550368d34eddea6634dad9f5e9bd2c9c950f2a2458d86bcddc7eb",
      "/assets/StagesAndTaxModal-jyYiGp8d.js": "a64ac77b0e4bba21effde993d5f9d92cd24bde46268019dfdb208ffa5fdf1e0f",
      "/assets/SupportAndShareModals-Bdjl_Peq.js": "1bb60acdd46669e04ea89106a3c23d5ce056b9703928fbe635062cc71881a0da",
      "/assets/VaultOpeningModal-4uWOoqiU.js": "d0f51795ab4054ac49afca272ea6029b4f09ad1152c96b204a2aef47a97b8682",
      "/assets/VipStoreModal-CNh0aa5d.js": "8369c20e51d056b17dfa26561df8dc972968afa36a7c9d2651378001f6f227eb",
      "/assets/activity-DKE-QuVC.js": "272047fa05122a286fac1e4862dee549acebec28d8eaf16e7d9a496b03d08cf6",
      "/assets/circle-plus-DS-JiNzp.js": "9ca73c094fe482ebec6a3315b03b409f805b35b8ebf90888131ed8748081174e",
      "/assets/image-B5FD_qxz.js": "179cef415d778e2ff0c255799d66421ab98b50a730679720b8729db99fc9db57",
      "/assets/phone-call-CBzGZADj.js": "870cff3db1aca377bd6c39c295a5eea0cdbbfe5e2b4bbe988b009b97b7431594"
    })
  });

  // automation/december-8-game-source-baseline.mjs
  var DECEMBER_8_GAME_SOURCE_BASELINE = Object.freeze({
    version: "2026-12-08-index-D6o720W2",
    origin: "https://egp-empire.pages.dev",
    capturedAt: "2026-12-08T08:21:30.409Z",
    mainBundlePath: "/assets/index-D6o720W2.js",
    economicBundlePath: "/assets/App-CFffbnej.js",
    evidence: [
      "incoming/game-source/egp-game-source-2026-12-08T08-21-30-417Z-part-01.txt",
      "incoming/game-source/egp-game-source-2026-12-08T08-21-30-417Z-part-02.txt"
    ],
    exportCoverage: "14/14",
    complete: true,
    resources: Object.freeze({
      "/assets/index-D6o720W2.js": "b07f208183f473d6b186f675cc79c38e7359a7162a366f7a8f0b3a85b92e668e",
      "/assets/App-CFffbnej.js": "af146917db3de00a89c2e9abcaa770d61d944eb3f57cd79937e2b1f000254f0b",
      "/assets/x-DvJHNVEL.js": "5f204ba3f311b888aee56eb585d5732fa8329cd071886ca3c4451d58431b0932",
      "/assets/lootBoxSystem-BxX2pwvf.js": "7c2bac8d18209c368d6a4f0f5a24af0794ab2fdb001603e3cdd0e6e78e26c8c2",
      "/assets/refresh-cw-D4LVW_ki.js": "b8ffc1f7f0d227c0ba2e8c5d8d173205f771b89963513cd7bab5c354a812c22e",
      "/assets/send-CaCDCtlV.js": "ee97b12fa6c549390e6032708618f7a2e70579fecc2c776377a8bb634c00a6e8",
      "/assets/supabase-QXqVn4N0.js": "0bc299342946cf89e959c46c3ff372ae9d3409d96991cee775ba28a505b0b8d0",
      "/assets/ClanSideDrawer-_UWChZie.js": "54eeb8de107ded03309299c03208bcf7c8bbbc269a8773f27b01e3e0645e8e83",
      "/assets/ClanEmblem-IBKWK_19.js": "189b92de2bb0582a77c5cb08a617e72dcd10bfd144a2230903acd6bad921fbcc",
      "/assets/award-VbJ32jKR.js": "5515bd9f1dc82cfe47cc03a93f3744be870eb15d4c34b9815fb011e166ac7709",
      "/assets/GlobalChatDrawer-MpLgaP8Z.js": "64e655ae3e18b677eea696743e88bb914182ad87ee64e0822d66958a4e93cc30"
    })
  });

  // automation/diagnostics.mjs
  var MAX_LOG_EVENTS = 3e3;
  var MAX_LOG_CHARS = 2e6;
  var MAX_SOURCE_CHARS = 3e7;
  var SOURCE_PART_CHARS = 14e5;
  var MAX_SOURCE_FILES = 120;
  var TRUSTED_GAME_SOURCE_BASELINE = Object.freeze({
    origin: "https://egp-empire.pages.dev",
    capturedAt: "2026-12-04T08:19:03.563Z",
    evidence: "EGP_EMPIRE_VERIFIED_EXTRACTION.txt; Analysis 015; all 23 resources HTTP 200 and valid JavaScript",
    mainBundlePath: "/assets/index-BklVzDTD.js",
    resources: Object.freeze({
      "/assets/index-BklVzDTD.js": "87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4",
      "/assets/AdminAnalyticsModal-CkNpUyVJ.js": "dbefb8fca0c61dbe51988264baa3af442ae7d918dd5602471c08c41440e68d92",
      "/assets/jsx-runtime-d5rYQebX.js": "7d5c60690edff296686e6fe537eff4f2f9c3ecf40815dd4f6fba3e9338652417",
      "/assets/activity-DKE-QuVC.js": "272047fa05122a286fac1e4862dee549acebec28d8eaf16e7d9a496b03d08cf6",
      "/assets/award-C7K9Hdx3.js": "5689ac7052e1f01a3e7c1fb45972b9a1790ee654dd61a5fa6c7ed83ac74ad8e3",
      "/assets/ClanSideDrawer-bJbnqsGs.js": "cc52e937f6655b45d2a566076b9d7d6c7dc286b45f34a0ef0a255ce12797c549",
      "/assets/ClanEmblem-BuhiUnY-.js": "c0f7387e7dd8cae2201b2813d2fbe8a010eab719827736beba1ea5d2b0bd9a91",
      "/assets/ClansPanel-CBySRFNG.js": "59ed17a86e4bbdd1f567a078b206d2ca7c2947e9cc558281f1499f4d0b093f41",
      "/assets/circle-plus-DS-JiNzp.js": "9ca73c094fe482ebec6a3315b03b409f805b35b8ebf90888131ed8748081174e",
      "/assets/DailyRewardsModal-DkXP8jdX.js": "0b964939f392848448a05ac0b33ab4f8918b6da1b598c09dd4cacdf287f36705",
      "/assets/EmpireAuctionPanel-CES066ZY.js": "a8f57b21d788f19dd03953cfe0513aa62f5bdfd76a7d884744d939964ec9281e",
      "/assets/FinancialSummaryModal-BKksFdaa.js": "c32340f2eb5343e4c153e2e87c8cee1ffdf54f18d6e8d6033a782363863bbcf8",
      "/assets/GlobalChatDrawer-CrU9ijyt.js": "f9f3de6dde2b7701aedb680f4f7dc45f6ed708ee7dc4f1f838cebd34a007ded2",
      "/assets/PlayerCompaniesPanel-CHUmmaJG.js": "7773863c15e12e6d91f8350241e48dea9e511584ea5809ba15495a8963daa996",
      "/assets/PlayerProfileModal-Cz-qjecW.js": "597c42178b9378cbefe4d2040858de8b31af67e71f6a83c882df9759d16df3ab",
      "/assets/image-B5FD_qxz.js": "179cef415d778e2ff0c255799d66421ab98b50a730679720b8729db99fc9db57",
      "/assets/PrivateChatModal-DYZyJ9cG.js": "6f0e28f087f9bc87b9728ae7c62b9be6682285f00e79449662eebe85b837903c",
      "/assets/ReferralInviteModal-Dz9RHdfd.js": "7053eed55571b2a57606b464f463f412bca94db9a0052c0601a8cb7055f3da87",
      "/assets/SupportAndShareModals-Cmw-WaJz.js": "71e4bd5c83d24692b28abc7dc201b32e478166493abca2a625bede7e0694d169",
      "/assets/phone-call-CBzGZADj.js": "870cff3db1aca377bd6c39c295a5eea0cdbbfe5e2b4bbe988b009b97b7431594",
      "/assets/StagesAndTaxModal-CxPXVCK0.js": "d7e3f95ae3ac52cd9cf918e2ff2de088b892a8bbc0625d3ec411508ce4736a7a",
      "/assets/VaultOpeningModal-vkPR9OOL.js": "5d706544ed00c24d0b3edf513fb7ea326582abdf516fd96eeb080a80357cbef5",
      "/assets/VipStoreModal-C1R8W5vV.js": "3ced8ea22dacadfb524d159e9a82e32e7e98ca86b6276e07a2415c639d8c6682"
    })
  });
  function redactDiagnosticText(value) {
    let text = String(value ?? "");
    text = text.replace(/(authorization\s*[:=]\s*bearer\s+)[^\s"'<>]+/gi, "$1[REDACTED]");
    text = text.replace(/((?:access[_-]?token|refresh[_-]?token|id[_-]?token|token|api[_-]?key|apikey|password|passwd|secret|client_secret|cookie|set-cookie)\s*[:=]\s*)("[^"]*"|'[^']*'|[^\s,;]+)/gi, "$1[REDACTED]");
    text = text.replace(/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, "[REDACTED_JWT]");
    text = text.replace(/([?&](?:token|key|secret|password|auth|session|code)=)[^&#\s]+/gi, "$1[REDACTED]");
    return text;
  }
  function createDiagnostics(windowRef = globalThis.window, documentRef = globalThis.document) {
    const events = [];
    let sessionStartedAt = Date.now();
    let sessionId = makeSessionId(sessionStartedAt);
    let started = false;
    let totalChars = 0;
    let lastExport = null;
    const lastSourceResourceHashes = /* @__PURE__ */ new Map();
    let sourceFingerprintChanged = false;
    const listeners = [];
    function makeSessionId(timestamp) {
      return "session-" + new Date(timestamp).toISOString().replace(/[:.]/g, "-");
    }
    function record(type, details = {}, level = "info") {
      const event = {
        at: (/* @__PURE__ */ new Date()).toISOString(),
        elapsedMs: Math.max(0, Date.now() - sessionStartedAt),
        level,
        type: redactDiagnosticText(type).slice(0, 120),
        details: redactDiagnosticText(safeSerialize(details)).slice(0, 6e3)
      };
      const size = event.at.length + event.type.length + event.details.length + 80;
      events.push(event);
      totalChars += size;
      while (events.length > MAX_LOG_EVENTS || totalChars > MAX_LOG_CHARS) {
        const removed = events.shift();
        totalChars -= removed.at.length + removed.type.length + removed.details.length + 80;
      }
      return event;
    }
    function safeSerialize(value) {
      try {
        if (typeof value === "string") return value;
        return JSON.stringify(value, (_key, item) => {
          if (typeof item === "function") return "[Function]";
          if (item instanceof Error) return { name: item.name, message: item.message, stack: item.stack };
          return item;
        });
      } catch {
        return String(value);
      }
    }
    function onError(event) {
      record("window.error", {
        message: event?.message || "Unknown window error",
        filename: event?.filename || "",
        line: event?.lineno ?? null,
        column: event?.colno ?? null,
        error: event?.error ? { name: event.error.name, message: event.error.message, stack: event.error.stack } : null
      }, "error");
    }
    function onUnhandledRejection(event) {
      const reason = event?.reason;
      record("unhandledrejection", reason instanceof Error ? { name: reason.name, message: reason.message, stack: reason.stack } : { reason: safeSerialize(reason) }, "error");
    }
    function startSession() {
      if (started) return sessionId;
      started = true;
      sessionStartedAt = Date.now();
      sessionId = makeSessionId(sessionStartedAt);
      windowRef?.addEventListener?.("error", onError);
      windowRef?.addEventListener?.("unhandledrejection", onUnhandledRejection);
      listeners.push(["error", onError], ["unhandledrejection", onUnhandledRejection]);
      record("session.start", {
        sessionId,
        url: safePageUrl(),
        userAgent: windowRef?.navigator?.userAgent || null,
        language: windowRef?.navigator?.language || null,
        online: windowRef?.navigator?.onLine ?? null
      });
      return sessionId;
    }
    function safePageUrl() {
      try {
        const url = new URL(documentRef?.location?.href || windowRef?.location?.href || "");
        return url.origin + url.pathname;
      } catch {
        return "[unavailable]";
      }
    }
    function stopSession() {
      for (const [name, handler] of listeners.splice(0)) {
        windowRef?.removeEventListener?.(name, handler);
      }
      started = false;
      record("session.stop", { sessionId });
    }
    function downloadText(filename, content) {
      const safeName = String(filename).replace(/[^a-zA-Z0-9._-]/g, "_");
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = documentRef.createElement("a");
      anchor.href = url;
      anchor.download = safeName;
      anchor.style.display = "none";
      documentRef.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      windowRef.setTimeout(() => URL.revokeObjectURL(url), 3e4);
      return safeName;
    }
    function exportLogs() {
      record("diagnostics.logs_exported", { eventCount: events.length });
      const header = [
        "EGP EMPIRE AUTOMATION \u2014 FULL SESSION LOG",
        "Session: " + sessionId,
        "Started: " + new Date(sessionStartedAt).toISOString(),
        "Exported: " + (/* @__PURE__ */ new Date()).toISOString(),
        "Events retained: " + events.length,
        "Note: logs are bounded; oldest events may have been dropped after the retention limit.",
        "Sensitive values are redacted. Local saves, cookies and credentials are not included.",
        ""
      ].join("\n");
      const body = events.map(
        (event) => "[" + event.at + " +" + event.elapsedMs + "ms] [" + event.level.toUpperCase() + "] " + event.type + " | " + event.details
      ).join("\n");
      const filename = "egp-automation-log-" + sessionId + ".txt";
      downloadText(filename, header + body);
      lastExport = { type: "logs", filename, at: Date.now(), eventCount: events.length };
      record("diagnostics.logs_export_complete", lastExport);
      return lastExport;
    }
    async function sha256(text) {
      try {
        const bytes = new TextEncoder().encode(text);
        const digest = await windowRef.crypto.subtle.digest("SHA-256", bytes);
        return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
      } catch {
        return "unavailable";
      }
    }
    function collectSourceTargets() {
      const origin = documentRef.location.origin;
      const targets = /* @__PURE__ */ new Map();
      const add = (rawUrl, kind) => {
        try {
          const parsed = new URL(rawUrl, documentRef.location.href);
          if (parsed.origin !== origin) return;
          parsed.search = "";
          parsed.hash = "";
          const url = parsed.href;
          if (!targets.has(url)) targets.set(url, kind);
        } catch {
        }
      };
      for (const script of documentRef.scripts || []) {
        if (script.src) add(script.src, "script");
      }
      for (const link of documentRef.querySelectorAll?.('link[rel~="stylesheet"][href]') || []) {
        add(link.href, "stylesheet");
      }
      for (const entry of windowRef.performance?.getEntriesByType?.("resource") || []) {
        if (entry.initiatorType === "script" || /\.(?:m?js|css)(?:$|[?#])/i.test(entry.name)) {
          add(entry.name, /\.css(?:$|[?#])/i.test(entry.name) ? "stylesheet" : "script");
        }
      }
      return [...targets.entries()].slice(0, MAX_SOURCE_FILES).map(([url, kind]) => ({ url, kind }));
    }
    async function exportGameSources() {
      if (!documentRef?.location?.origin || typeof windowRef?.fetch !== "function") {
        throw new Error("Source export requires a browser page with same-origin fetch support.");
      }
      record("diagnostics.source_export_started", {});
      const origin = documentRef.location.origin;
      const targets = collectSourceTargets().sort((a, b) => {
        const am = /^\/assets\/index-[^/]+\.js$/.test(new URL(a.url).pathname) ? 0 : 1;
        const bm = /^\/assets\/index-[^/]+\.js$/.test(new URL(b.url).pathname) ? 0 : 1;
        return am - bm;
      });
      const targetUrls = new Set(targets.map((item) => item.url));
      const dependencyPaths = /* @__PURE__ */ new Set();
      const sections = [];
      const manifest = [];
      let total = 0;
      const inlineScripts = [...documentRef.scripts || []].filter((script) => !script.src && script.textContent?.trim());
      for (let index = 0; index < inlineScripts.length; index++) {
        const source = inlineScripts[index].textContent;
        if (total + source.length > MAX_SOURCE_CHARS) break;
        sections.push("===== INLINE SCRIPT " + (index + 1) + " =====\n" + source);
        total += source.length;
        manifest.push({ kind: "inline-script", status: "included", chars: source.length });
      }
      for (let targetIndex = 0; targetIndex < targets.length && targetIndex < MAX_SOURCE_FILES; targetIndex++) {
        const target = targets[targetIndex];
        if (total >= MAX_SOURCE_CHARS) {
          manifest.push({ url: target.url, kind: target.kind, status: "skipped_size_limit" });
          continue;
        }
        try {
          const controller = new AbortController();
          const timeout = windowRef.setTimeout(() => controller.abort(), 12e3);
          const response = await windowRef.fetch(target.url, {
            method: "GET",
            credentials: "omit",
            redirect: "follow",
            signal: controller.signal,
            headers: { "Accept": target.kind === "stylesheet" ? "text/css,*/*;q=0.1" : "text/javascript,*/*;q=0.1" }
          }).finally(() => windowRef.clearTimeout(timeout));
          if (!response.ok) {
            manifest.push({ url: target.url, kind: target.kind, status: "http_" + response.status });
            continue;
          }
          const finalUrl = new URL(response.url || target.url, origin);
          if (finalUrl.origin !== origin) {
            manifest.push({ url: target.url, kind: target.kind, status: "redirected_cross_origin_skipped" });
            continue;
          }
          const raw = await response.text();
          const source = raw;
          const sourceDigest = await sha256(raw);
          const sourcePath = target.url.slice(origin.length);
          if (target.kind === "script" && /^\/assets\/index-[^/]+\.js$/.test(sourcePath)) {
            for (const dependencyPath of extractViteDependencyPaths(raw)) {
              dependencyPaths.add(dependencyPath);
              const dependencyUrl = new URL(dependencyPath, origin).href;
              if (new URL(dependencyUrl).origin === origin && !targetUrls.has(dependencyUrl) && targets.length < MAX_SOURCE_FILES) {
                targetUrls.add(dependencyUrl);
                targets.push({ url: dependencyUrl, kind: "script" });
              }
            }
          }
          const label = target.url.slice(origin.length);
          const section = "===== " + target.kind.toUpperCase() + " " + label + " =====\nSOURCE SHA-256 (raw fetched bytes): " + sourceDigest + "\nEXPORTED SOURCE SHA-256 (preserved raw text): " + sourceDigest + "\n" + source;
          if (total + section.length > MAX_SOURCE_CHARS) {
            manifest.push({ url: label, kind: target.kind, status: "skipped_size_limit", chars: source.length });
            continue;
          }
          sections.push(section);
          total += section.length;
          manifest.push({ url: label, kind: target.kind, status: "included", chars: source.length, sourceSha256: sourceDigest, redacted: false, rawSourcePreserved: true });
        } catch (error) {
          manifest.push({
            url: target.url.slice(origin.length),
            kind: target.kind,
            status: "fetch_failed",
            reason: redactDiagnosticText(error?.message || error)
          });
        }
      }
      const expectedCount = targets.length + inlineScripts.length;
      const includedCount = manifest.filter((item) => item.status === "included").length;
      const isComplete = manifest.length === expectedCount && includedCount === expectedCount;
      const missingResources = manifest.filter((item) => item.status !== "included").map((item) => item.url || item.kind + ":" + item.status);
      const intro = [
        "EGP EMPIRE \u2014 ACCESSIBLE GAME SOURCE EXPORT",
        "Captured: " + (/* @__PURE__ */ new Date()).toISOString(),
        "Page: " + safePageUrl(),
        "Same-origin resources only. Cross-origin resources and server-side code are not exported.",
        "No localStorage, cookies, credentials, authenticated headers or account save data are exported. Fetch uses credentials: omit.",
        "URL query strings and fragments are omitted. Source code is exported without text redaction so minified identifiers and formulas remain intact.",
        "Vite-declared same-origin lazy JavaScript chunks are added from the main bundle dependency map when safely resolvable.",
        "Some dynamically generated, protected, cross-origin or non-fetchable resources may still be missing.",
        "Vite dependency paths detected: " + dependencyPaths.size,
        "Resource coverage: " + includedCount + "/" + expectedCount,
        "Complete export: " + isComplete,
        "Missing resources: " + (missingResources.length ? missingResources.join(", ") : "none"),
        "Manifest:",
        ...manifest.map((item) => JSON.stringify(item)),
        ""
      ].join("\n");
      const complete = intro + sections.join("\n\n");
      const chunks = [];
      for (let offset = 0; offset < complete.length; offset += SOURCE_PART_CHARS) {
        chunks.push(complete.slice(offset, offset + SOURCE_PART_CHARS));
      }
      const base = "egp-game-source-" + (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
      const files = chunks.map((chunk, index) => downloadText(
        base + "-part-" + String(index + 1).padStart(2, "0") + ".txt",
        chunk
      ));
      lastExport = {
        type: "source",
        at: Date.now(),
        files,
        resourceCount: expectedCount,
        includedCount,
        isComplete,
        missingResources,
        chars: total
      };
      record("diagnostics.source_export_complete", lastExport);
      return lastExport;
    }
    async function scanSourceFingerprint() {
      const capturedAtMs = Date.now();
      if (!documentRef?.location?.origin || typeof windowRef?.fetch !== "function") {
        return {
          available: false,
          status: "unavailable",
          compatibility: "needs_revalidation",
          reason: "same_origin_fetch_unavailable",
          capturedAtMs
        };
      }
      const origin = documentRef.location.origin;
      const targets = collectSourceTargets().sort((a, b) => {
        const ap = new URL(a.url).pathname, bp = new URL(b.url).pathname;
        const am = /^\/assets\/index-[^/]+\.js$/.test(ap) ? 0 : 1;
        const bm = /^\/assets\/index-[^/]+\.js$/.test(bp) ? 0 : 1;
        return am - bm;
      });
      const targetUrls = new Set(targets.map((item) => item.url));
      const viteDependencyPaths = /* @__PURE__ */ new Set();
      const entries = [];
      const sourceTexts = /* @__PURE__ */ new Map();
      const allInlineScripts = [...documentRef.scripts || []].filter((script) => !script.src && script.textContent?.trim());
      const inlineScripts = allInlineScripts.filter((script) => {
        const type = String(script.type || "").trim().toLowerCase();
        return !["application/ld+json", "application/json", "importmap"].includes(type);
      });
      const ignoredInlineDataScriptCount = allInlineScripts.length - inlineScripts.length;
      for (let index = 0; index < inlineScripts.length; index++) {
        const sourceText = inlineScripts[index].textContent;
        sourceTexts.set("inline-" + index, sourceText);
        const digest = await sha256(sourceText);
        entries.push({ kind: "inline-script", key: "inline-" + index, status: digest === "unavailable" ? "hash_unavailable" : "included", sha256: digest });
      }
      for (let targetIndex = 0; targetIndex < targets.length && targetIndex < MAX_SOURCE_FILES; targetIndex++) {
        const target = targets[targetIndex];
        try {
          const controller = new AbortController();
          const timeout = windowRef.setTimeout(() => controller.abort(), 12e3);
          const response = await windowRef.fetch(target.url, {
            method: "GET",
            credentials: "omit",
            redirect: "follow",
            signal: controller.signal,
            headers: { "Accept": target.kind === "stylesheet" ? "text/css,*/*;q=0.1" : "text/javascript,*/*;q=0.1" }
          }).finally(() => windowRef.clearTimeout(timeout));
          if (!response.ok) {
            entries.push({ kind: target.kind, key: target.url.slice(origin.length), status: "http_" + response.status });
            continue;
          }
          const finalUrl = new URL(response.url || target.url, origin);
          if (finalUrl.origin !== origin) {
            entries.push({ kind: target.kind, key: target.url.slice(origin.length), status: "redirected_cross_origin_skipped" });
            continue;
          }
          const sourceText = await response.text();
          const sourcePath = target.url.slice(origin.length);
          sourceTexts.set(sourcePath, sourceText);
          const digest = await sha256(sourceText);
          entries.push({
            kind: target.kind,
            key: sourcePath,
            status: digest === "unavailable" ? "hash_unavailable" : "included",
            sha256: digest
          });
          if (target.kind === "script" && sourcePath !== TRUSTED_GAME_SOURCE_BASELINE.mainBundlePath && /^\/assets\/index-[^/]+\.js$/.test(sourcePath)) {
            for (const dependencyPath of extractViteDependencyPaths(sourceText)) {
              viteDependencyPaths.add(dependencyPath);
              const dependencyUrl = new URL(dependencyPath, origin).href;
              if (new URL(dependencyUrl).origin === origin && !targetUrls.has(dependencyUrl) && targets.length < MAX_SOURCE_FILES) {
                targetUrls.add(dependencyUrl);
                targets.push({ url: dependencyUrl, kind: "script" });
              }
            }
          }
        } catch {
          entries.push({ kind: target.kind, key: target.url.slice(origin.length), status: "fetch_failed" });
        }
      }
      entries.sort((a, b) => (a.kind + "|" + a.key).localeCompare(b.kind + "|" + b.key));
      const expectedCount = inlineScripts.length + targets.length;
      const includedCount = entries.filter((item) => item.status === "included").length;
      const dependencyEntries = [...viteDependencyPaths].map((path) => ({
        path,
        status: entries.some((item) => item.kind === "script" && item.key === path && item.status === "included") ? "downloaded" : "not_downloaded"
      }));
      const dependencyInventory = {
        detectedCount: viteDependencyPaths.size,
        downloadedCount: dependencyEntries.filter((item) => item.status === "downloaded").length,
        missingPaths: dependencyEntries.filter((item) => item.status !== "downloaded").map((item) => item.path),
        paths: dependencyEntries
      };
      const complete = expectedCount > 0 && entries.length === expectedCount && includedCount === expectedCount;
      const fingerprint = includedCount > 0 && entries.every((item) => item.status === "included") ? await sha256(JSON.stringify(entries)) : null;
      const changedKeys = [];
      for (const item of entries) {
        if (item.status !== "included") continue;
        const key = item.kind + "|" + item.key;
        const previousHash = lastSourceResourceHashes.get(key);
        if (previousHash && previousHash !== item.sha256) changedKeys.push(item.key);
      }
      const changedSincePreviousScan = changedKeys.length > 0;
      if (changedSincePreviousScan) sourceFingerprintChanged = true;
      for (const item of entries) {
        if (item.status === "included") lastSourceResourceHashes.set(item.kind + "|" + item.key, item.sha256);
      }
      const scriptEntries = entries.filter((item) => item.kind === "script");
      const isDecember8Build = scriptEntries.some((item) => item.key === DECEMBER_8_GAME_SOURCE_BASELINE.mainBundlePath);
      const isCurrentBuild = isDecember8Build || scriptEntries.some((item) => item.key === CURRENT_GAME_SOURCE_BASELINE.mainBundlePath);
      const activeBaseline = isDecember8Build ? DECEMBER_8_GAME_SOURCE_BASELINE : isCurrentBuild ? CURRENT_GAME_SOURCE_BASELINE : TRUSTED_GAME_SOURCE_BASELINE;
      const resourceRevalidation = buildSourceRevalidationReport({
        baselineResources: activeBaseline.resources,
        observedResources: scriptEntries,
        adapters: SOURCE_ADAPTER_MAP,
        currentBuild: isCurrentBuild
      });
      const mainEntry = scriptEntries.find((item) => item.key === activeBaseline.mainBundlePath);
      const unknownScripts = scriptEntries.filter((item) => !activeBaseline.resources[item.key]);
      const mismatchedScripts = scriptEntries.filter((item) => activeBaseline.resources[item.key] && item.sha256 !== activeBaseline.resources[item.key]);
      const baselineOriginMatches = origin === activeBaseline.origin;
      const mainBundleMatches = Boolean(mainEntry && mainEntry.status === "included" && mainEntry.sha256 === activeBaseline.resources[activeBaseline.mainBundlePath]);
      const missingBaselineResources = isCurrentBuild ? Object.keys(activeBaseline.resources).filter((path) => !scriptEntries.some((item) => item.key === path && item.status === "included" && item.sha256 === activeBaseline.resources[path])) : [];
      const allCurrentResourcesObserved = !isCurrentBuild || missingBaselineResources.length === 0;
      const baselineVerified = baselineOriginMatches && mainBundleMatches && unknownScripts.length === 0 && mismatchedScripts.length === 0 && allCurrentResourcesObserved && !entries.some((item) => item.kind === "inline-script") && !sourceFingerprintChanged;
      const mainCandidates = scriptEntries.filter((item) => item.key === activeBaseline.mainBundlePath || /^\/assets\/index-[^/]+\.js$/.test(item.key));
      const driftCandidate = mainCandidates.length === 1 ? mainCandidates[0] : null;
      const economicSourceEntry = isDecember8Build ? scriptEntries.find((item) => item.key === activeBaseline.economicBundlePath) : driftCandidate;
      const economicSourceText = economicSourceEntry && sourceTexts.has(economicSourceEntry.key) ? sourceTexts.get(economicSourceEntry.key) : null;
      const formulaInspection = !baselineVerified && driftCandidate && sourceTexts.has(driftCandidate.key) ? inspectKnownSourceDrift(sourceTexts.get(driftCandidate.key), driftCandidate.key) : null;
      const formulaProbeImpacts = buildSourceProbeImpactReport(formulaInspection, SOURCE_ADAPTER_MAP);
      const structureInspection = !baselineVerified && driftCandidate && sourceTexts.has(driftCandidate.key) ? inspectKnownSourceStructure(sourceTexts.get(driftCandidate.key), driftCandidate.key) : null;
      const hookLayoutInspection = isCurrentBuild && economicSourceText ? inspectCurrentBuildHookLayout(economicSourceText, economicSourceEntry.key) : null;
      const hookIndexCompatible = baselineVerified && (!isCurrentBuild || hookLayoutInspection?.valid === true);
      const parsedEconomicParameters = economicSourceText ? extractSourceEconomicParameters(economicSourceText, economicSourceEntry.key) : { valid: false, sourcePath: null, missing: ["economic_bundle_source_unavailable"], parameters: null };
      const currentParameterSectionsValid = parsedEconomicParameters.partialValid === true && parsedEconomicParameters.sectionsValid && Object.values(parsedEconomicParameters.sectionsValid).length > 0 && Object.values(parsedEconomicParameters.sectionsValid).every((valid) => valid === true);
      const economicParameters = baselineVerified && isCurrentBuild && currentParameterSectionsValid ? {
        ...parsedEconomicParameters,
        valid: true,
        trustedByManifest: true,
        sourceTrust: "exact_current_game_source_manifest"
      } : parsedEconomicParameters;
      const auctionCatalogue = economicSourceText ? extractSourceAuctionCatalogue(economicSourceText, economicSourceEntry.key) : { valid: false, sourcePath: null, relics: [], missing: ["economic_bundle_source_unavailable"] };
      const companyPanelEntry = scriptEntries.find((item) => /PlayerCompaniesPanel-[^/]+\.js$/.test(item.key));
      const parsedCompanyCapacity = economicSourceText ? extractSourceCompanyCapacity(economicSourceText, economicSourceEntry.key) : {
        valid: false,
        sourcePath: null,
        reason: "economic_bundle_source_unavailable",
        standard: null,
        tycoonVip: null,
        parserVersion: 1
      };
      const companyPanelMatchesBaseline = isDecember8Build ? Boolean(economicSourceEntry?.status === "included" && activeBaseline.resources[economicSourceEntry.key] === economicSourceEntry.sha256) : isCurrentBuild && companyPanelEntry?.status === "included" && activeBaseline.resources[companyPanelEntry.key] === companyPanelEntry.sha256;
      let companyCapacity = parsedCompanyCapacity.valid === true && companyPanelMatchesBaseline && baselineOriginMatches && !sourceFingerprintChanged ? {
        ...parsedCompanyCapacity,
        trustedByManifest: true,
        sourceTrust: "exact_current_company_panel_manifest"
      } : {
        ...parsedCompanyCapacity,
        trustedByManifest: false,
        reason: parsedCompanyCapacity.valid ? "company_panel_resource_not_trusted" : parsedCompanyCapacity.reason
      };
      const singleMainBundleDrift = mismatchedScripts.length === 1 && mismatchedScripts[0].key === TRUSTED_GAME_SOURCE_BASELINE.mainBundlePath;
      const singleCompanyPanelDrift = mismatchedScripts.length === 1 && mismatchedScripts[0].key === companyPanelEntry?.key && /PlayerCompaniesPanel-[^/]+\.js$/.test(mismatchedScripts[0].key) && parsedCompanyCapacity.valid === true;
      const dynamicRevalidationValid = !baselineVerified && baselineOriginMatches && Boolean(mainEntry && mainEntry.status === "included") && unknownScripts.length === 0 && (singleMainBundleDrift || singleCompanyPanelDrift) && !entries.some((item) => item.kind === "inline-script") && !sourceFingerprintChanged && structureInspection?.valid === true && economicParameters.valid === true && auctionCatalogue.valid === true;
      if (singleCompanyPanelDrift && dynamicRevalidationValid) {
        companyCapacity = {
          ...parsedCompanyCapacity,
          trustedByDynamicRevalidation: true,
          sourceTrust: "recognized_company_capacity_formula_after_single_lazy_panel_change"
        };
      }
      const semanticRevalidation = {
        valid: dynamicRevalidationValid,
        status: dynamicRevalidationValid ? "numeric_parameters_revalidated" : structureInspection?.status || "not_eligible_for_dynamic_revalidation",
        structureInspection,
        formulaInspection,
        economicParametersValid: economicParameters.valid,
        auctionCatalogueValid: auctionCatalogue.valid,
        note: "A changed main bundle is accepted only after a fresh page session, exact origin match, unchanged known resource set, recognized formula structure, and complete parameter extraction. Hook-index-dependent adapters remain pinned to the exact baseline."
      };
      const effectiveCompatibility = baselineVerified ? "verified" : dynamicRevalidationValid ? "verified_dynamic" : "needs_revalidation";
      const sourceDrift = !baselineVerified ? {
        status: formulaInspection?.status || "resource_change_requires_reanalysis",
        compatibility: effectiveCompatibility,
        formulaInspection,
        formulaProbeImpacts,
        structureInspection,
        semanticRevalidation,
        extractedEconomicParameters: economicParameters,
        extractedAuctionCatalogue: auctionCatalogue,
        extractedCompanyCapacity: companyCapacity,
        unclassifiedResources: [
          ...unknownScripts.map((item) => ({ path: item.key, reason: "unknown_script_not_in_baseline" })),
          ...mismatchedScripts.map((item) => ({ path: item.key, reason: "script_hash_mismatch" })),
          ...changedKeys.map((key) => ({ path: key, reason: "resource_changed_during_session" }))
        ]
      } : null;
      const status = !fingerprint ? "incomplete" : sourceFingerprintChanged ? "changed_during_session" : baselineVerified ? "baseline_verified" : "baseline_unverified";
      const snapshot = {
        available: Boolean(fingerprint),
        status: baselineVerified ? status : dynamicRevalidationValid ? "dynamic_parameters_verified" : status,
        compatibility: effectiveCompatibility,
        baselineVerified,
        hookIndexCompatible,
        hookLayoutInspection,
        semanticRevalidation,
        companyCapacity,
        baselineVersion: activeBaseline.version || "2026-12-04-main-and-22-lazy-chunks",
        baselineEvidence: activeBaseline.evidence,
        mainBundleMatches,
        baselineOriginMatches,
        verifiedScriptPaths: scriptEntries.filter((item) => item.status === "included" && activeBaseline.resources[item.key] === item.sha256).map((item) => item.key),
        presentScriptPaths: scriptEntries.filter((item) => item.status === "included").map((item) => item.key),
        unknownScriptPaths: unknownScripts.map((item) => item.key),
        mismatchedScriptPaths: mismatchedScripts.map((item) => item.key),
        unknownScriptCount: unknownScripts.length,
        mismatchedScriptCount: mismatchedScripts.length,
        missingBaselineResources,
        ignoredInlineDataScriptCount,
        sourceBaselineProfile: isDecember8Build ? "2026-12-08-current-build" : isCurrentBuild ? "2026-12-07-current-build" : "legacy-pinned-build",
        sourceDrift,
        resourceRevalidation,
        formulaProbeImpacts,
        economicParameters,
        auctionCatalogue,
        dependencyInventory,
        fingerprint,
        changedSincePreviousScan,
        changeDetectedThisSession: sourceFingerprintChanged,
        changedResourceKeys: changedKeys,
        coverage: complete ? "complete_for_discoverable_same_origin_resources" : "partial",
        resourceCount: expectedCount,
        includedCount,
        failedCount: entries.length - includedCount,
        capturedAtMs,
        limitation: "Compatibility is verified only when the exact selected main bundle and its reviewed same-origin script manifest match. JSON-LD/import-map data scripts are excluded from executable-script checks; undiscoverable or cross-origin resources remain outside coverage."
      };
      record("source_guard.scan", {
        status: snapshot.status,
        coverage: snapshot.coverage,
        resourceCount: expectedCount,
        includedCount,
        failedCount: snapshot.failedCount,
        fingerprintAvailable: Boolean(fingerprint),
        changedSincePreviousScan,
        baselineVerified,
        mainBundleMatches,
        missingBaselineResourceCount: missingBaselineResources.length,
        ignoredInlineDataScriptCount,
        sourceDriftStatus: sourceDrift?.status || null,
        changedProbeCount: sourceDrift?.formulaInspection?.changedRegions?.length ?? null,
        economicParametersValid: economicParameters.valid,
        economicParameterMissingCount: economicParameters.missing?.length ?? null,
        auctionCatalogueValid: auctionCatalogue.valid,
        auctionRelicCount: auctionCatalogue.relicCount ?? 0,
        unknownScriptCount: unknownScripts.length,
        mismatchedScriptCount: mismatchedScripts.length,
        resourceRevalidationStatus: resourceRevalidation.status,
        resourceRevalidationCounts: resourceRevalidation.counts,
        viteDependencyCount: dependencyInventory.detectedCount,
        viteDependencyDownloaded: dependencyInventory.downloadedCount,
        changedFormulaProbeCount: formulaProbeImpacts.changedProbeIds.length,
        adaptersWithChangedFormulaProbes: formulaProbeImpacts.adapterImpacts.filter((item) => item.status === "changed_probe_requires_revalidation").map((item) => item.id),
        adaptersWithoutFormulaProbeCoverage: formulaProbeImpacts.adaptersWithoutProbeCoverage,
        adaptersNeedingRevalidation: resourceRevalidation.adapterImpacts.filter(
          (item) => item.status === "required_resource_needs_revalidation" || item.status === "related_ui_evidence_changed"
        ).map((item) => item.id),
        sourceDriftStatus: sourceDrift?.status || "not_needed_or_unavailable",
        changedProbeCount: sourceDrift?.changedRegions?.length ?? null
      }, changedSincePreviousScan || !baselineVerified ? "warn" : "info");
      return snapshot;
    }
    function exportReport(extra = {}) {
      const report = [
        "EGP EMPIRE AUTOMATION \u2014 DIAGNOSTIC REPORT",
        "Session: " + sessionId,
        "Generated: " + (/* @__PURE__ */ new Date()).toISOString(),
        "Page: " + safePageUrl(),
        "Events retained: " + events.length,
        "Last export: " + safeSerialize(lastExport),
        "Additional state:",
        redactDiagnosticText(safeSerialize(extra)),
        "",
        "Recent errors:",
        ...events.filter((event) => event.level === "error").slice(-30).map(
          (event) => "[" + event.at + "] " + event.type + " | " + event.details
        ),
        "",
        "Recent events:",
        ...events.slice(-80).map((event) => "[" + event.at + "] " + event.type + " | " + event.details),
        "",
        "Privacy: local save contents, cookies, tokens and credentials are excluded."
      ].join("\n");
      const filename = "egp-diagnostic-report-" + sessionId + ".txt";
      downloadText(filename, report);
      lastExport = { type: "report", filename, at: Date.now() };
      record("diagnostics.report_exported", lastExport);
      return lastExport;
    }
    function exportIncomeCalibration(snapshot, visiblePageText = "") {
      const calibration = buildIncomeCalibrationReport(snapshot, visiblePageText);
      const content = [
        "EGP EMPIRE AUTOMATION \u2014 INCOME CALIBRATION",
        "Generated: " + (/* @__PURE__ */ new Date()).toISOString(),
        "",
        JSON.stringify(calibration, null, 2),
        "",
        "Use: compare saved passive income, reconstructed model components and matching visible game labels.",
        "This report is advisory evidence only; it does not prove server persistence or authorize actions."
      ].join("\n");
      const filename = "egp-income-calibration-" + sessionId + ".txt";
      downloadText(filename, redactDiagnosticText(content));
      lastExport = { type: "income_calibration", filename, at: Date.now() };
      record("diagnostics.income_calibration_exported", {
        filename,
        baseValid: calibration.basePassive.valid,
        effectiveValid: calibration.effectiveIncome.valid,
        visibleIncomeLineCount: calibration.visibleIncomeLines.length,
        sourceCompatibility: calibration.sourceCompatibility
      });
      return lastExport;
    }
    function getStatus() {
      return {
        sessionId,
        sessionStartedAt,
        started,
        retainedEventCount: events.length,
        retainedChars: totalChars,
        lastExport
      };
    }
    startSession();
    return { record, startSession, stopSession, exportLogs, exportGameSources, scanSourceFingerprint, exportReport, exportIncomeCalibration, getStatus };
  }

  // automation/observer-core.mjs
  function isMissionStateForDay(value, expectedDayKey) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    if (typeof expectedDayKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(expectedDayKey)) return false;
    return value.dayKey === expectedDayKey;
  }
  function resolveAccountScopedSave(ownerUid, scopedSave) {
    if (typeof ownerUid !== "string" || ownerUid.trim().length === 0) {
      return {
        valid: false,
        save: null,
        reason: "account_owner_marker_missing",
        source: "uid_scoped_local_save_only"
      };
    }
    if (!scopedSave || typeof scopedSave !== "object" || Array.isArray(scopedSave)) {
      return {
        valid: false,
        save: null,
        reason: "account_scoped_save_unavailable",
        source: "uid_scoped_local_save_only"
      };
    }
    return {
      valid: true,
      save: scopedSave,
      reason: null,
      source: "uid_scoped_local_save_only",
      ownerMarkerPresent: true
    };
  }
  function buildCompanyCapacitySnapshot(sourceCapacity, externalIncomeRuntime, capturedAtMs = Date.now()) {
    const now = toFiniteNumber(capturedAtMs);
    if (sourceCapacity?.valid !== true || sourceCapacity?.trustedByManifest !== true && sourceCapacity?.trustedByDynamicRevalidation !== true || !Number.isInteger(sourceCapacity.standard) || sourceCapacity.standard < 0 || !Number.isInteger(sourceCapacity.tycoonVip) || sourceCapacity.tycoonVip < sourceCapacity.standard) {
      return {
        valid: false,
        maxOwnedCompanies: null,
        reason: "source_company_capacity_formula_unverified",
        source: "unverified",
        capturedAtMs: now
      };
    }
    if (externalIncomeRuntime?.valid !== true || !Array.isArray(externalIncomeRuntime.vipItems)) {
      return {
        valid: false,
        maxOwnedCompanies: null,
        reason: "live_tycoon_vip_status_unverified",
        source: "unverified",
        capturedAtMs: now
      };
    }
    const hasTycoonVip = externalIncomeRuntime.vipItems.includes("vip_tycoon_license");
    return {
      valid: true,
      maxOwnedCompanies: hasTycoonVip ? sourceCapacity.tycoonVip : sourceCapacity.standard,
      standardCapacity: sourceCapacity.standard,
      tycoonVipCapacity: sourceCapacity.tycoonVip,
      hasTycoonVip,
      source: "verified_current_company_panel_formula + live_vip_runtime",
      capturedAtMs: now
    };
  }
  function isCompanyCacheFresh(fetchedAt, now = Date.now(), maxAgeMs = 18 * 60 * 1e3) {
    const fetched = Number(fetchedAt);
    const current = Number(now);
    const maxAge = Number(maxAgeMs);
    if (![fetched, current, maxAge].every(Number.isFinite) || fetched <= 0 || maxAge < 0) return false;
    const age = current - fetched;
    return age >= 0 && age <= maxAge;
  }
  function toFiniteNumber(value) {
    if (value === null || value === void 0 || typeof value === "boolean") return null;
    if (typeof value === "string" && value.trim() === "") return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }
  function normalizeCompanyRecord(company) {
    if (!company || typeof company !== "object" || Array.isArray(company)) return null;
    return {
      companyId: typeof company.companyId === "string" ? company.companyId : "",
      founderId: typeof company.founderId === "string" ? company.founderId : "",
      name: typeof company.name === "string" ? company.name : "",
      ticker: typeof company.ticker === "string" ? company.ticker : "",
      sectorId: typeof company.sectorId === "string" ? company.sectorId : "",
      employees: toFiniteNumber(company.employees),
      productLv: toFiniteNumber(company.productLv),
      marketingLv: toFiniteNumber(company.marketingLv),
      efficiencyLv: toFiniteNumber(company.efficiencyLv),
      legalLv: toFiniteNumber(company.legalLv),
      healthScore: toFiniteNumber(company.healthScore),
      health: toFiniteNumber(company.healthScore),
      lastMaintainedAtMs: toFiniteNumber(company.lastMaintainedAtMs),
      revenuePerSec: toFiniteNumber(company.revenuePerSec),
      sharePrice: toFiniteNumber(company.sharePrice),
      totalShares: toFiniteNumber(company.totalShares),
      availableShares: toFiniteNumber(company.availableShares),
      treasury: toFiniteNumber(company.treasury),
      dividendRate: toFiniteNumber(company.dividendRate),
      hostileHolderId: typeof company.hostileHolderId === "string" && company.hostileHolderId ? company.hostileHolderId : null,
      hostileShares: toFiniteNumber(company.hostileShares),
      isBankrupt: company.isBankrupt === true,
      featuredUntilMs: toFiniteNumber(company.featuredUntilMs),
      updatedAtMs: toFiniteNumber(company.updatedAtMs)
    };
  }
  function buildCardCashbackSnapshot(save, capturedAtMs = Date.now(), sourceParameters = void 0) {
    const now = toFiniteNumber(capturedAtMs);
    const earned = toFiniteNumber(save?.totalEarned);
    const valid = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true && now !== null && now >= 0 && earned !== null && earned >= 0;
    if (!valid || sourceParameters !== void 0 && sourceParameters?.valid !== true) {
      return {
        valid: false,
        tier: null,
        label: null,
        cashbackRate: null,
        cashbackFactor: null,
        totalEarned: null,
        reason: sourceParameters !== void 0 && sourceParameters?.valid !== true ? "source_cashback_table_unverified" : "invalid_local_cashback_input",
        source: "local_save.totalEarned + verified_meeza_tier_table",
        capturedAtMs: now,
        actionMode: "advisory_only"
      };
    }
    const sourceTiers = sourceParameters === void 0 ? null : sourceParameters?.valid === true ? sourceParameters.parameters?.cashbackTiers : null;
    if (sourceParameters !== void 0 && !Array.isArray(sourceTiers)) {
      return {
        valid: false,
        tier: null,
        label: null,
        cashbackRate: null,
        cashbackFactor: null,
        totalEarned: earned,
        reason: "source_cashback_tiers_unavailable",
        source: "verified_runtime_source_parameters",
        capturedAtMs: now,
        actionMode: "advisory_only"
      };
    }
    const tiers = sourceTiers ? sourceTiers.map((item) => ({
      tier: item.level,
      label: item.englishLabel,
      threshold: item.threshold,
      cashbackRate: item.cashbackRate
    })) : [
      { tier: 0, label: "Classic Meeza", threshold: 0, cashbackRate: 0 },
      { tier: 1, label: "Bronze Plus", threshold: 75e3, cashbackRate: 0.01 },
      { tier: 2, label: "Gold", threshold: 6e5, cashbackRate: 0.025 },
      { tier: 3, label: "Platinum", threshold: 8e6, cashbackRate: 0.04 },
      { tier: 4, label: "Titanium", threshold: 75e6, cashbackRate: 0.06 },
      { tier: 5, label: "World Elite", threshold: 5e8, cashbackRate: 0.08 },
      { tier: 6, label: "Royal Diamond", threshold: 3e9, cashbackRate: 0.105 },
      { tier: 7, label: "Sovereign Emerald", threshold: 15e9, cashbackRate: 0.13 },
      { tier: 8, label: "Nile Imperial", threshold: 5e10, cashbackRate: 0.155 },
      { tier: 9, label: "Imperial Black", threshold: 15e10, cashbackRate: 0.18 }
    ];
    let selected = tiers[0];
    for (const item of tiers) if (earned >= item.threshold) selected = item;
    return {
      valid: true,
      ...selected,
      cashbackFactor: 1 + selected.cashbackRate,
      totalEarned: earned,
      source: "local_save.totalEarned + verified_meeza_tier_table",
      capturedAtMs: now,
      actionMode: "advisory_only"
    };
  }
  function buildFinancialPolicySnapshot(save, capturedAtMs = Date.now(), sourceParameters = void 0) {
    const now = toFiniteNumber(capturedAtMs);
    const sourceValues = sourceParameters === void 0 ? null : sourceParameters?.valid === true ? sourceParameters.parameters : null;
    const dynamicPolicies = sourceValues?.financialPolicies ? Object.fromEntries(sourceValues.financialPolicies.map((item) => [item.id, item])) : null;
    const sourceValid = sourceParameters === void 0 || !!dynamicPolicies;
    const validSave = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true;
    const policyId = typeof save?.financialPolicy === "string" ? save.financialPolicy : null;
    const policy = policyId ? (dynamicPolicies || FINANCIAL_POLICIES)[policyId] : null;
    const cooldown = save?.policyCooldownUntilMs;
    const cooldownAt = cooldown === null || cooldown === void 0 || cooldown === "" ? null : toFiniteNumber(cooldown);
    const cooldownValid = cooldownAt !== null && cooldownAt >= 0 && now !== null && now >= 0;
    return {
      valid: sourceValid && validSave && now !== null && now >= 0 && !!policy,
      reason: sourceValid ? null : "source_financial_policy_unverified",
      policyId: sourceValid && validSave && policy ? policyId : null,
      clickMultiplier: sourceValid && validSave && policy ? policy.clickMult : null,
      passiveMultiplier: sourceValid && validSave && policy ? policy.passiveMult : null,
      taxMultiplier: sourceValid && validSave && policy ? policy.taxMult : null,
      cooldownValid: sourceValid && validSave && cooldownValid,
      cooldownActive: sourceValid && validSave && cooldownValid ? cooldownAt > now : null,
      cooldownRemainingSec: sourceValid && validSave && cooldownValid ? Math.max(0, Math.ceil((cooldownAt - now) / 1e3)) : null,
      source: "local_save.financialPolicy",
      capturedAtMs: now,
      actionMode: "advisory_only"
    };
  }
  function buildBasePassiveIncomeSnapshot(save, externalRuntime, catalogue, sourceParameters = void 0) {
    const invalid = (reason) => ({
      valid: false,
      reason,
      projectIncomePerSec: null,
      synergyLevel: null,
      synergyMultiplier: null,
      projectIncomeAfterSynergyPerSec: null,
      rawCompanyStockDividendsPerSec: null,
      companyStockDividendsPerSec: null,
      stockDividendDiminishingReturns: null,
      externalCompanyDividendsPerSec: null,
      basePassivePerSec: null,
      source: "local_save + react_runtime + verified_project_catalogue",
      actionMode: "advisory_only"
    });
    if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true || !save.projectsOwned || typeof save.projectsOwned !== "object" || Array.isArray(save.projectsOwned) || !save.companyStocks || typeof save.companyStocks !== "object" || Array.isArray(save.companyStocks) || !Array.isArray(catalogue) || !externalRuntime || externalRuntime.valid !== true || !Number.isFinite(externalRuntime.companyDividendPerSec) || externalRuntime.companyDividendPerSec < 0) {
      return invalid("required_base_income_inputs_missing");
    }
    let projectIncomePerSec = 0;
    for (const item of catalogue) {
      if (item?.category !== "project" || !Number.isFinite(item.incomePerSec)) continue;
      const rawLevel = save.projectsOwned[item.id];
      const level = rawLevel === null || rawLevel === void 0 ? 0 : Number(rawLevel);
      if (!Number.isFinite(level) || level < 0 || !Number.isInteger(level)) {
        return invalid("invalid_project_level:" + item.id);
      }
      projectIncomePerSec += level * item.incomePerSec;
    }
    const rawSynergy = save.projectsOwned.special_passive_synergy;
    const synergyLevel = rawSynergy === null || rawSynergy === void 0 ? 0 : Number(rawSynergy);
    if (!Number.isFinite(synergyLevel) || synergyLevel < 0 || !Number.isInteger(synergyLevel)) {
      return invalid("invalid_passive_synergy_level");
    }
    let rawCompanyStockDividendsPerSec = 0;
    for (const [stockId, stock] of Object.entries(save.companyStocks)) {
      if (!stock || typeof stock !== "object" || Array.isArray(stock)) {
        return invalid("invalid_company_stock:" + stockId);
      }
      const shares = Number(stock.ownedShares);
      if (stock.ownedShares === null || stock.ownedShares === void 0 || !Number.isFinite(shares) || shares < 0) {
        return invalid("invalid_company_stock_shares:" + stockId);
      }
      if (shares > 0) {
        const dividend = Number(stock.dividendPerSharePerSec);
        if (stock.dividendPerSharePerSec === null || stock.dividendPerSharePerSec === void 0 || !Number.isFinite(dividend) || dividend < 0) {
          return invalid("invalid_company_stock_dividend:" + stockId);
        }
        rawCompanyStockDividendsPerSec += shares * dividend;
      }
    }
    const synergyPerLevel = sourceParameters === void 0 ? 0.05 : sourceParameters?.valid === true ? toFiniteNumber(sourceParameters.parameters?.passive?.synergyPerLevel) : null;
    if (synergyPerLevel === null || synergyPerLevel < 0) return invalid("source_passive_parameters_unavailable");
    const stockDividendParameters = sourceParameters === void 0 ? void 0 : sourceParameters?.valid === true ? sourceParameters.parameters?.stockDividendDiminishingReturns : null;
    if (sourceParameters !== void 0 && !stockDividendParameters) {
      return invalid("source_stock_dividend_parameters_unavailable");
    }
    const companyStockDividendsPerSec = applyStockDividendDiminishingReturns(
      rawCompanyStockDividendsPerSec,
      stockDividendParameters
    );
    if (companyStockDividendsPerSec === null) return invalid("source_stock_dividend_parameters_invalid");
    const synergyMultiplier = 1 + synergyLevel * synergyPerLevel;
    const projectIncomeAfterSynergyPerSec = projectIncomePerSec * synergyMultiplier;
    const externalCompanyDividendsPerSec = externalRuntime.companyDividendPerSec;
    const basePassivePerSec = projectIncomeAfterSynergyPerSec + companyStockDividendsPerSec + externalCompanyDividendsPerSec;
    if (![projectIncomePerSec, companyStockDividendsPerSec, basePassivePerSec].every(Number.isFinite)) {
      return invalid("base_income_overflow");
    }
    return {
      valid: true,
      reason: null,
      projectIncomePerSec,
      synergyLevel,
      synergyPerLevel,
      synergyMultiplier,
      projectIncomeAfterSynergyPerSec,
      rawCompanyStockDividendsPerSec,
      companyStockDividendsPerSec,
      stockDividendDiminishingReturns: stockDividendParameters ?? { linearThreshold: 2e5, cap: 25e5 },
      externalCompanyDividendsPerSec,
      basePassivePerSec,
      source: "local_save + react_runtime + verified_project_catalogue",
      actionMode: "advisory_only"
    };
  }
  var CRISIS_ACTION_MODES = Object.freeze({
    cyber_code_breach: "code_entry",
    liquidity_freeze: "sequence",
    market_flash_crash: "timing_zone",
    server_blackout: "drain_charge",
    regulatory_audit: "multi_choice",
    fake_invoice_hunt: "spot_fake",
    vault_wire_defuse: "wire_cut",
    quick_math_ledger: "math_shield",
    virus_firewall_purge: "spam_purge"
  });
  function readReactCrisisSnapshot(raw, capturedAtMs) {
    const invalid = (reason) => ({
      valid: false,
      active: null,
      crisis: null,
      reason,
      source: "react_fiber.game_active_crisis"
    });
    if (raw === null) return {
      valid: true,
      active: false,
      crisis: null,
      reason: null,
      source: "react_fiber.game_active_crisis",
      actionMode: "advisory_only"
    };
    if (!raw || typeof raw !== "object" || Array.isArray(raw) || typeof raw.id !== "string" || !raw.id.startsWith("crisis_") || !Object.prototype.hasOwnProperty.call(CRISIS_ACTION_MODES, raw.type) || raw.actionMode !== CRISIS_ACTION_MODES[raw.type] || typeof raw.title !== "string" || !raw.title.trim()) return invalid("active_crisis_identity_or_mode_invalid");
    const startedAt = toFiniteNumber(raw.startedAt);
    const expiresAt = toFiniteNumber(raw.expiresAt);
    const lossPercent = toFiniteNumber(raw.lossPercent);
    if (startedAt === null || expiresAt === null || expiresAt <= startedAt || lossPercent === null || lossPercent < 0 || lossPercent > 1) return invalid("active_crisis_timing_or_loss_invalid");
    const details = {};
    const number = (key) => toFiniteNumber(raw[key]);
    const array = (key) => Array.isArray(raw[key]) ? raw[key] : null;
    const string = (value, optional = false) => typeof value === "string" || optional && value == null;
    switch (raw.actionMode) {
      case "code_entry":
        if (typeof raw.targetCode !== "string" || !/^\d{5}$/.test(raw.targetCode) || typeof raw.enteredCode !== "string" || !/^\d{0,5}$/.test(raw.enteredCode)) return invalid("crisis_code_entry_shape_invalid");
        details.targetCode = raw.targetCode;
        details.enteredCode = raw.enteredCode;
        break;
      case "sequence": {
        const items = array("sequenceItems");
        const next = number("nextSequenceOrder");
        if (!items || items.length < 4 || next === null || !items.every((item) => item && typeof item.id === "string" && typeof item.label === "string" && item.label.trim() && Number.isFinite(item.order))) return invalid("crisis_sequence_shape_invalid");
        details.sequenceItems = items.map((item) => ({
          id: item.id,
          order: item.order,
          label: typeof item.label === "string" ? item.label : ""
        }));
        details.nextSequenceOrder = next;
        break;
      }
      case "timing_zone": {
        const start = number("zoneStart"), width = number("zoneWidth");
        const hits = number("timingHits"), required = number("timingHitsRequired");
        const speed = number("timingSpeed");
        if ([start, width, hits, required, speed].some((value) => value === null) || start < 0 || width <= 0 || start + width > 100 || hits < 0 || required < 1 || speed <= 0) return invalid("crisis_timing_zone_shape_invalid");
        Object.assign(details, {
          zoneStart: start,
          zoneWidth: width,
          timingHits: hits,
          timingHitsRequired: required,
          timingSpeed: speed
        });
        break;
      }
      case "drain_charge": {
        const level = number("chargeLevel"), perTap = number("chargePerTap"), drain = number("chargeDrainPerTick");
        if ([level, perTap, drain].some((value) => value === null) || level < 0 || level > 100 || perTap <= 0 || drain < 0) return invalid("crisis_drain_charge_shape_invalid");
        Object.assign(details, { chargeLevel: level, chargePerTap: perTap, chargeDrainPerTick: drain });
        break;
      }
      case "multi_choice": {
        const steps = array("auditSteps");
        if (!steps || steps.length < 2 || !steps.every((step) => step && Array.isArray(step.choices) && step.choices.length >= 2 && step.choices.every((choice) => choice && typeof choice.label === "string" && choice.label.trim() && typeof choice.isCorrect === "boolean"))) return invalid("crisis_audit_shape_invalid");
        details.auditSteps = steps.map((step) => ({
          prompt: string(step.prompt, true) ? step.prompt ?? "" : "",
          choices: step.choices.map((choice) => ({
            label: string(choice.label, true) ? choice.label ?? "" : "",
            isCorrect: choice.isCorrect
          }))
        }));
        details.auditStepIndex = number("auditStepIndex") ?? 0;
        break;
      }
      case "spot_fake": {
        const items = array("fakeItems");
        if (!items || items.length < 6 || !items.every((item) => item && typeof item.id === "string" && typeof item.isFake === "boolean" && typeof item.cleared === "boolean" && typeof item.label === "string" && item.label.trim())) return invalid("crisis_fake_invoice_shape_invalid");
        details.fakeItems = items.map((item) => ({
          id: item.id,
          isFake: item.isFake,
          cleared: item.cleared,
          label: typeof item.label === "string" ? item.label : "",
          amountLabel: typeof item.amountLabel === "string" ? item.amountLabel : ""
        }));
        break;
      }
      case "wire_cut": {
        const wires = array("wires");
        if (!string(raw.wireRule) || !wires || wires.length < 2 || !wires.every((wire) => wire && typeof wire.id === "string" && typeof wire.label === "string" && wire.label.trim() && typeof wire.shouldCut === "boolean" && typeof wire.isCut === "boolean")) return invalid("crisis_wire_shape_invalid");
        details.wireRule = raw.wireRule;
        details.wires = wires.map((wire) => ({
          id: wire.id,
          shouldCut: wire.shouldCut,
          cutOrder: toFiniteNumber(wire.cutOrder),
          isCut: wire.isCut,
          label: typeof wire.label === "string" ? wire.label : ""
        }));
        details.nextWireOrder = number("nextWireOrder") ?? 1;
        break;
      }
      case "math_shield": {
        const steps = array("mathSteps");
        if (!steps || steps.length < 2 || !steps.every((step) => step && toFiniteNumber(step.correctValue) !== null && Array.isArray(step.choices) && step.choices.some((choice) => toFiniteNumber(choice) === toFiniteNumber(step.correctValue)))) return invalid("crisis_math_shape_invalid");
        details.mathSteps = steps.map((step) => ({
          correctValue: toFiniteNumber(step.correctValue),
          equation: string(step.equation, true) ? step.equation ?? "" : "",
          prompt: string(step.prompt, true) ? step.prompt ?? "" : "",
          choices: step.choices.map((choice) => toFiniteNumber(choice))
        }));
        details.mathStepIndex = number("mathStepIndex") ?? 0;
        details.mathMistakes = number("mathMistakes") ?? 0;
        break;
      }
      case "spam_purge": {
        const nodes = array("virusNodes");
        const wave = number("virusWave"), total = number("virusWavesTotal");
        if (!nodes || nodes.length < 5 || !nodes.every((node) => node && typeof node.id === "string" && typeof node.isVirus === "boolean" && typeof node.purged === "boolean") || wave === null || total === null || wave < 1 || total < wave) return invalid("crisis_virus_shape_invalid");
        details.virusNodes = nodes.map((node, index) => ({
          id: node.id,
          isVirus: node.isVirus,
          purged: node.purged,
          index
        }));
        Object.assign(details, { virusWave: wave, virusWavesTotal: total });
        break;
      }
      default:
        return invalid("crisis_action_mode_unsupported");
    }
    const crisis2 = {
      id: raw.id,
      type: raw.type,
      actionMode: raw.actionMode,
      title: typeof raw.title === "string" ? raw.title : "",
      description: typeof raw.description === "string" ? raw.description : "",
      startedAt,
      expiresAt,
      lossPercent,
      ...details
    };
    return {
      valid: true,
      active: expiresAt > capturedAtMs,
      crisis: crisis2,
      reason: null,
      remainingMs: Math.max(0, expiresAt - capturedAtMs),
      source: "react_fiber.game_active_crisis",
      actionMode: "advisory_only"
    };
  }
  function readReactFinancialHeaderRuntime(rootElement, capturedAtMs = Date.now()) {
    const capturedAt = toFiniteNumber(capturedAtMs);
    const invalid = (reason) => ({
      valid: false,
      reason,
      capturedAtMs: capturedAt,
      source: "react_fiber.financial_header_runtime",
      actionMode: "advisory_only"
    });
    if (!rootElement || typeof rootElement !== "object" || capturedAt === null || capturedAt < 0) {
      return invalid("root_or_timestamp_unavailable");
    }
    let containerKey = null;
    try {
      containerKey = Object.keys(rootElement).find((key) => key.startsWith("__reactContainer$")) || null;
    } catch {
      return invalid("react_root_unreadable");
    }
    if (!containerKey) return invalid("react_root_not_found");
    const containerFiber = rootElement[containerKey];
    const rootFiber = containerFiber?.current || containerFiber?.stateNode?.current || containerFiber;
    if (!rootFiber || typeof rootFiber !== "object") return invalid("react_fiber_unavailable");
    const headerProps = [];
    const summaries = [];
    const seen = /* @__PURE__ */ new Set();
    const stack = [rootFiber];
    let visited = 0;
    while (stack.length && visited < 1e4) {
      const fiber = stack.pop();
      if (!fiber || typeof fiber !== "object" || seen.has(fiber)) continue;
      seen.add(fiber);
      visited++;
      const props = fiber.memoizedProps;
      if (props && typeof props === "object" && Number.isFinite(props.passivePerSec) && Number.isFinite(props.estimatedExpensePerSec) && props.taxProfile && typeof props.taxProfile === "object" && Number.isFinite(props.taxProfile.operatingCostPerSec) && Number.isFinite(props.taxProfile.idleCashTaxPerSec)) {
        headerProps.push({
          passivePerSec: props.passivePerSec,
          estimatedExpensePerSec: props.estimatedExpensePerSec,
          operatingCostPerSec: props.taxProfile.operatingCostPerSec,
          idleCashTaxPerSec: props.taxProfile.idleCashTaxPerSec
        });
      }
      let hook = fiber.memoizedState;
      let guard = 0;
      while (hook && typeof hook === "object" && guard++ < 300) {
        const raw = hook.memoizedState;
        const candidates = [raw, Array.isArray(raw) ? raw[0] : null];
        for (const value of candidates) {
          if (!value || typeof value !== "object" || Array.isArray(value)) continue;
          if ([
            "grossPassivePerSec",
            "netPassivePerSec",
            "companiesDividendsPerSec",
            "autoProjectsPerSec",
            "idleCashTaxPerSec",
            "incomeTaxPerSec",
            "loanDragPerSec",
            "taxProfile"
          ].every((key) => Object.prototype.hasOwnProperty.call(value, key))) {
            const tax2 = value.taxProfile;
            if (tax2 && typeof tax2 === "object" && Number.isFinite(tax2.operatingCostPerSec) && Number.isFinite(tax2.idleCashTaxPerSec)) summaries.push(value);
          }
        }
        hook = hook.next;
      }
      if (fiber.sibling) stack.push(fiber.sibling);
      if (fiber.child) stack.push(fiber.child);
    }
    if (stack.length) return invalid("react_tree_scan_limit");
    const uniqueHeaders = [...new Map(headerProps.map((item) => [
      [
        item.passivePerSec,
        item.estimatedExpensePerSec,
        item.operatingCostPerSec,
        item.idleCashTaxPerSec
      ].join(":"),
      item
    ])).values()];
    const uniqueSummaries = [...new Set(summaries)];
    if (uniqueHeaders.length !== 1) {
      return invalid(uniqueHeaders.length ? "ambiguous_header_props" : "header_props_not_found");
    }
    if (uniqueSummaries.length > 1) return invalid("ambiguous_financial_summary");
    const header = uniqueHeaders[0];
    const taxProfileExpense = header.operatingCostPerSec + header.idleCashTaxPerSec;
    const headerExpenseDelta = header.estimatedExpensePerSec - taxProfileExpense;
    if (![taxProfileExpense, headerExpenseDelta].every(Number.isFinite)) {
      return invalid("header_tax_profile_non_finite");
    }
    if (uniqueSummaries.length === 0) {
      return {
        valid: true,
        summaryAvailable: false,
        grossPassivePerSec: null,
        netPassivePerSec: null,
        companiesDividendsPerSec: null,
        autoProjectsPerSec: null,
        idleCashTaxPerSec: null,
        incomeTaxPerSec: null,
        loanDragPerSec: null,
        operatingCostPerSec: header.operatingCostPerSec,
        taxProfileIdleCashTaxPerSec: header.idleCashTaxPerSec,
        estimatedExpensePerSec: header.estimatedExpensePerSec,
        headerPassivePerSec: header.passivePerSec,
        headerExpensePerSec: header.estimatedExpensePerSec,
        headerExpenseDelta,
        headerPassiveDelta: null,
        headerInstanceCount: headerProps.length,
        financialSummaryInstanceCount: 0,
        capturedAtMs: capturedAt,
        source: "react_fiber.header_props_and_tax_profile",
        trust: "live_react_header_props; financial_summary_hook_unavailable; not_server_persistence_proof",
        actionMode: "advisory_only"
      };
    }
    const summary = uniqueSummaries[0];
    const tax = summary.taxProfile;
    const model = {
      grossPassivePerSec: toFiniteNumber(summary.grossPassivePerSec),
      netPassivePerSec: toFiniteNumber(summary.netPassivePerSec),
      companiesDividendsPerSec: toFiniteNumber(summary.companiesDividendsPerSec),
      autoProjectsPerSec: toFiniteNumber(summary.autoProjectsPerSec),
      idleCashTaxPerSec: toFiniteNumber(summary.idleCashTaxPerSec),
      incomeTaxPerSec: toFiniteNumber(summary.incomeTaxPerSec),
      loanDragPerSec: toFiniteNumber(summary.loanDragPerSec),
      operatingCostPerSec: toFiniteNumber(tax.operatingCostPerSec),
      taxProfileIdleCashTaxPerSec: toFiniteNumber(tax.idleCashTaxPerSec)
    };
    if (Object.values(model).some((value) => value === null)) return invalid("financial_summary_has_non_finite_values");
    return {
      valid: true,
      summaryAvailable: true,
      ...model,
      // Match the exact displayed value, not a reconstructed tax formula.
      estimatedExpensePerSec: header.estimatedExpensePerSec,
      headerPassivePerSec: header.passivePerSec,
      headerExpensePerSec: header.estimatedExpensePerSec,
      headerExpenseDelta,
      headerPassiveDelta: Number.isFinite(model.netPassivePerSec) ? header.passivePerSec - model.netPassivePerSec : null,
      headerInstanceCount: headerProps.length,
      financialSummaryInstanceCount: uniqueSummaries.length,
      capturedAtMs: capturedAt,
      source: "react_fiber.header_props_and_financial_summary",
      trust: "live_react_header_props_and_memoized_summary; not_server_persistence_proof",
      actionMode: "advisory_only"
    };
  }
  function readReactExternalIncomeState(rootElement, capturedAtMs = Date.now(), sourceGuard = void 0) {
    const capturedAt = toFiniteNumber(capturedAtMs);
    const invalid = (reason) => ({
      valid: false,
      vipItems: null,
      clanIncomePct: null,
      capturedAtMs: capturedAt,
      source: "react_fiber.game_external_boost_state",
      reason
    });
    if (!rootElement || typeof rootElement !== "object" || capturedAt === null || capturedAt < 0) {
      return invalid("root_or_timestamp_unavailable");
    }
    let containerKey = null;
    try {
      containerKey = Object.keys(rootElement).find((key) => key.startsWith("__reactContainer$")) || null;
    } catch {
      return invalid("react_root_unreadable");
    }
    if (!containerKey) return invalid("react_root_not_found");
    const containerFiber = rootElement[containerKey];
    const rootFiber = containerFiber?.current || containerFiber?.stateNode?.current || containerFiber;
    if (!rootFiber || typeof rootFiber !== "object") return invalid("react_fiber_unavailable");
    const allowedVipItems = /* @__PURE__ */ new Set([
      "vip_starter_crown",
      "vip_royal_vault",
      "vip_crisis_radar",
      "vip_black_card",
      "vip_royal_clan",
      "vip_tycoon_license"
    ]);
    const matches = [];
    const seen = /* @__PURE__ */ new Set();
    const stack = [rootFiber];
    let visited = 0;
    while (stack.length && visited < 1e4) {
      const fiber = stack.pop();
      if (!fiber || typeof fiber !== "object" || seen.has(fiber)) continue;
      seen.add(fiber);
      visited++;
      let hook = fiber.memoizedState;
      let hookGuard = 0;
      let hookIndex = 0;
      const hookValues2 = [];
      while (hook && typeof hook === "object" && hookGuard++ < 200) {
        hookValues2.push(hook.memoizedState);
        hook = hook.next;
        hookIndex++;
      }
      const state2 = hookValues2.find((value) => value && typeof value === "object" && !Array.isArray(value) && Object.prototype.hasOwnProperty.call(value, "vipItems") && Object.prototype.hasOwnProperty.call(value, "clanIncomePct") && Object.prototype.hasOwnProperty.call(value, "companyDividendPerSec") && Object.prototype.hasOwnProperty.call(value, "companyPortfolioValue"));
      if (state2) matches.push({ state: state2, hookValues: hookValues2, hookCount: hookIndex });
      if (fiber.sibling) stack.push(fiber.sibling);
      if (fiber.child) stack.push(fiber.child);
    }
    if (stack.length) return invalid("react_tree_scan_limit");
    if (matches.length !== 1) return invalid(matches.length ? "ambiguous_external_state" : "external_state_not_found");
    const { state, hookValues, hookCount } = matches[0];
    const activeCrisis = sourceGuard?.hookIndexCompatible === true ? hookCount > 6 ? readReactCrisisSnapshot(hookValues[6], capturedAt) : {
      valid: false,
      active: null,
      crisis: null,
      reason: "active_crisis_hook_unavailable",
      source: "react_fiber.game_active_crisis"
    } : {
      valid: false,
      active: null,
      crisis: null,
      reason: "source_version_needs_revalidation",
      source: "react_fiber.game_active_crisis"
    };
    const clanTaxDiscountPct = toFiniteNumber(state.clanTaxDiscountPct ?? 0);
    if (!Array.isArray(state.vipItems) || state.vipItems.length > 10 || !state.vipItems.every((item) => typeof item === "string" && allowedVipItems.has(item)) || !Number.isFinite(state.clanIncomePct) || state.clanIncomePct < 0 || clanTaxDiscountPct === null || clanTaxDiscountPct < 0 || !Number.isFinite(state.companyDividendPerSec) || state.companyDividendPerSec < 0 || !Number.isFinite(state.companyPortfolioValue) || state.companyPortfolioValue < 0) {
      return invalid("external_state_malformed");
    }
    let activeFlashEvent;
    if (sourceGuard?.hookIndexCompatible !== true) {
      activeFlashEvent = {
        valid: false,
        active: null,
        clickMultiplier: null,
        passiveMultiplier: null,
        expiresAtMs: null,
        reason: "source_version_needs_revalidation",
        source: "react_fiber.game_active_flash_event"
      };
    } else {
      const flashRaw = hookCount > 9 ? hookValues[9] : void 0;
      if (flashRaw === null) {
        activeFlashEvent = {
          valid: true,
          active: false,
          clickMultiplier: 1,
          passiveMultiplier: 1,
          expiresAtMs: 0,
          source: "react_fiber.game_active_flash_event"
        };
      } else if (flashRaw && typeof flashRaw === "object" && !Array.isArray(flashRaw) && typeof flashRaw.id === "string" && flashRaw.id.startsWith("flash_") && Number.isFinite(flashRaw.expiresAt) && Number.isFinite(flashRaw.clickMultiplier) && flashRaw.clickMultiplier > 0 && Number.isFinite(flashRaw.passiveMultiplier) && flashRaw.passiveMultiplier > 0) {
        activeFlashEvent = {
          valid: true,
          active: flashRaw.expiresAt > capturedAt,
          clickMultiplier: flashRaw.expiresAt > capturedAt ? flashRaw.clickMultiplier : 1,
          passiveMultiplier: flashRaw.expiresAt > capturedAt ? flashRaw.passiveMultiplier : 1,
          expiresAtMs: flashRaw.expiresAt,
          id: flashRaw.id,
          source: "react_fiber.game_active_flash_event"
        };
      } else {
        return invalid("active_flash_hook_shape_unrecognized");
      }
    }
    return {
      valid: true,
      vipItems: [...new Set(state.vipItems)],
      clanIncomePct: state.clanIncomePct,
      clanTaxDiscountPct,
      companyDividendPerSec: state.companyDividendPerSec,
      companyPortfolioValue: state.companyPortfolioValue,
      activeFlashEvent,
      activeCrisis,
      capturedAtMs: capturedAt,
      source: "react_fiber.game_external_boost_state",
      trust: "runtime_observed_not_server_persistence_proof",
      actionMode: "advisory_only"
    };
  }
  function buildCrisisSolutionPlan(crisisSnapshot) {
    const blocked = (reason2) => ({
      valid: false,
      ready: false,
      canAutoSolve: false,
      actions: [],
      reason: reason2,
      source: "validated_active_crisis",
      actionMode: "advisory_only",
      executionAuthorized: false
    });
    if (!crisisSnapshot || crisisSnapshot.valid !== true) return blocked("crisis_snapshot_unavailable");
    if (crisisSnapshot.active !== true || !crisisSnapshot.crisis) {
      return {
        valid: true,
        ready: false,
        canAutoSolve: false,
        actions: [],
        reason: "no_active_crisis",
        source: "validated_active_crisis",
        actionMode: "advisory_only",
        executionAuthorized: false
      };
    }
    const crisis2 = crisisSnapshot.crisis;
    const actions = [];
    let canAutoSolve = true;
    let reason = null;
    switch (crisis2.actionMode) {
      case "code_entry":
        for (const digit of crisis2.targetCode.slice(crisis2.enteredCode.length)) {
          actions.push({
            kind: "enter_digit",
            digit,
            event: "pointerdown",
            target: { role: "button", exactText: digit }
          });
        }
        break;
      case "sequence":
        for (let order = crisis2.nextSequenceOrder; order <= 4; order++) {
          const item = crisis2.sequenceItems.find((candidate) => candidate.order === order);
          if (!item) return blocked("required_sequence_step_missing");
          actions.push({
            kind: "click_sequence_item",
            id: item.id,
            order,
            event: "click",
            target: { role: "button", containsText: item.label }
          });
        }
        break;
      case "timing_zone":
        canAutoSolve = false;
        reason = "moving_timing_zone_requires_live_visual_position";
        actions.push({
          kind: "wait_for_zone",
          zoneStart: crisis2.zoneStart,
          zoneWidth: crisis2.zoneWidth,
          timingSpeed: crisis2.timingSpeed,
          remainingHits: Math.max(0, crisis2.timingHitsRequired - crisis2.timingHits),
          event: "pointerdown",
          target: { role: "button", exactText: "\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0622\u0646!" }
        });
        break;
      case "drain_charge":
        canAutoSolve = false;
        reason = "charge_drain_requires_live_pacing";
        actions.push({
          kind: "charge_estimate",
          tapsNeeded: Math.ceil(
            Math.max(0, 100 - crisis2.chargeLevel) / crisis2.chargePerTap
          ),
          chargeLevel: crisis2.chargeLevel,
          chargeDrainPerTick: crisis2.chargeDrainPerTick,
          event: "click",
          target: { role: "button", exactText: "\u0627\u0636\u063A\u0637 \u0628\u0633\u0631\u0639\u0629 \u0644\u0634\u062D\u0646 \u0627\u0644\u0645\u0648\u0644\u0651\u062F \u0625\u0644\u0649 100%!" }
        });
        break;
      case "multi_choice":
        for (let stepIndex = crisis2.auditStepIndex; stepIndex < crisis2.auditSteps.length; stepIndex++) {
          const choiceIndex = crisis2.auditSteps[stepIndex].choices.findIndex((choice) => choice.isCorrect);
          if (choiceIndex < 0) return blocked("correct_audit_choice_missing");
          actions.push({
            kind: "select_audit_choice",
            stepIndex,
            choiceIndex,
            event: "click",
            target: {
              role: "button",
              container: "current-audit-step",
              buttonIndex: choiceIndex,
              containsText: crisis2.auditSteps[stepIndex].choices[choiceIndex].label
            }
          });
        }
        break;
      case "spot_fake":
        for (const item of crisis2.fakeItems.filter((item2) => item2.isFake && !item2.cleared)) {
          actions.push({
            kind: "click_fake_invoice",
            id: item.id,
            event: "click",
            target: { role: "button", containsText: item.label }
          });
        }
        break;
      case "wire_cut": {
        const required = crisis2.wires.filter((wire) => wire.shouldCut && !wire.isCut);
        const hasExplicitOrder = required.some((wire) => wire.cutOrder !== null);
        if (hasExplicitOrder && required.some((wire) => wire.cutOrder === null)) {
          return blocked("wire_cut_order_ambiguous");
        }
        if (hasExplicitOrder) required.sort((a, b) => a.cutOrder - b.cutOrder);
        let expected = crisis2.nextWireOrder;
        for (const wire of required) {
          if (hasExplicitOrder && wire.cutOrder !== expected) return blocked("wire_cut_order_gap");
          actions.push({
            kind: "cut_required_wire",
            id: wire.id,
            order: expected,
            event: "click",
            target: { role: "button", containsText: wire.label }
          });
          expected++;
        }
        break;
      }
      case "math_shield":
        for (let stepIndex = crisis2.mathStepIndex; stepIndex < crisis2.mathSteps.length; stepIndex++) {
          actions.push({
            kind: "submit_math_answer",
            stepIndex,
            answer: crisis2.mathSteps[stepIndex].correctValue,
            event: "click",
            target: {
              role: "button",
              container: "current-math-choices",
              exactText: String(crisis2.mathSteps[stepIndex].correctValue)
            }
          });
        }
        break;
      case "spam_purge":
        for (const node of crisis2.virusNodes.filter((node2) => node2.isVirus && !node2.purged)) {
          actions.push({
            kind: "click_virus_node",
            id: node.id,
            wave: crisis2.virusWave,
            event: "pointerdown",
            target: {
              role: "button",
              container: "virus-node-grid",
              buttonIndex: node.index
            }
          });
        }
        break;
      default:
        return blocked("unsupported_crisis_action_mode");
    }
    return {
      valid: true,
      ready: actions.length > 0,
      canAutoSolve,
      actions,
      reason,
      crisisId: crisis2.id,
      crisisType: crisis2.type,
      actionMode: crisis2.actionMode,
      remainingMs: crisisSnapshot.remainingMs ?? null,
      dialog: { role: "alertdialog", ariaLabel: crisis2.title },
      source: "validated_active_crisis",
      actionModePolicy: "advisory_only",
      executionAuthorized: false,
      mustRevalidateAfterEachAction: true
    };
  }
  function inspectCrisisUiTargets(documentRoot, plan) {
    const blocked = (status) => ({
      valid: false,
      status,
      matchedCount: 0,
      executionAuthorized: false,
      source: "live_dom_crisis_dry_run"
    });
    if (!documentRoot || typeof documentRoot.querySelectorAll !== "function") return blocked("document_unavailable");
    if (!plan || plan.valid !== true || !Array.isArray(plan.actions) || !plan.actions.length || !plan.dialog || typeof plan.dialog.ariaLabel !== "string" || !plan.dialog.ariaLabel) {
      return {
        valid: true,
        status: "no_planned_action",
        matchedCount: 0,
        executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
    }
    try {
      const dialogs = Array.from(documentRoot.querySelectorAll('[role="alertdialog"]')).filter((dialog2) => dialog2 && typeof dialog2.getAttribute === "function" && dialog2.getAttribute("aria-label") === plan.dialog.ariaLabel);
      if (dialogs.length !== 1) return {
        valid: false,
        status: dialogs.length ? "ambiguous_crisis_dialog" : "crisis_dialog_not_found",
        dialogCount: dialogs.length,
        matchedCount: 0,
        executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
      const dialog = dialogs[0];
      const action = plan.actions[0];
      let target = null;
      let matchedCount = 0;
      if (action.target?.container === "virus-node-grid") {
        const grids = Array.from(dialog.querySelectorAll("div.grid.grid-cols-3.gap-2"));
        if (grids.length !== 1) return {
          valid: false,
          status: grids.length ? "ambiguous_virus_grid" : "virus_grid_not_found",
          dialogCount: 1,
          matchedCount: 0,
          executionAuthorized: false,
          source: "live_dom_crisis_dry_run"
        };
        const buttons = Array.from(grids[0].querySelectorAll("button"));
        const candidate = buttons[action.target.buttonIndex];
        if (candidate && typeof candidate.textContent === "string" && candidate.textContent.includes("\u0641\u064A\u0631\u0648\u0633!")) {
          target = candidate;
          matchedCount = 1;
        } else {
          return {
            valid: false,
            status: "virus_target_not_currently_active",
            dialogCount: 1,
            matchedCount: 0,
            executionAuthorized: false,
            source: "live_dom_crisis_dry_run"
          };
        }
      } else {
        const buttons = Array.from(dialog.querySelectorAll("button"));
        const matches = buttons.filter((button) => {
          const text = typeof button?.textContent === "string" ? button.textContent.trim() : "";
          if (typeof action.target?.exactText === "string") return text === action.target.exactText;
          if (typeof action.target?.containsText === "string" && action.target.containsText) {
            return text.includes(action.target.containsText);
          }
          return false;
        });
        matchedCount = matches.length;
        if (matchedCount !== 1) return {
          valid: false,
          status: matchedCount ? "ambiguous_crisis_button" : "crisis_button_not_found",
          dialogCount: 1,
          matchedCount,
          executionAuthorized: false,
          source: "live_dom_crisis_dry_run"
        };
        target = matches[0];
      }
      const disabled = target.disabled === true;
      const visible2 = typeof target.getClientRects === "function" ? target.getClientRects().length > 0 : null;
      const view = documentRoot.defaultView || documentRoot.ownerDocument?.defaultView;
      if (!view || typeof view.getComputedStyle !== "function") return {
        valid: false,
        status: "crisis_computed_style_unavailable",
        dialogCount: 1,
        matchedCount,
        disabled,
        visible: visible2,
        executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
      let ancestor = target;
      let reachedDialog = false;
      let ancestorGuard = 0;
      while (ancestor && ancestorGuard++ < 30) {
        const style = view.getComputedStyle(ancestor);
        if (!style || style.display === "none" || style.visibility === "hidden" || style.pointerEvents === "none" || style.opacity === "0") {
          return {
            valid: false,
            status: "crisis_button_not_interactive",
            dialogCount: 1,
            matchedCount,
            disabled,
            visible: visible2,
            executionAuthorized: false,
            source: "live_dom_crisis_dry_run"
          };
        }
        if (ancestor === dialog) {
          reachedDialog = true;
          break;
        }
        ancestor = ancestor.parentElement;
      }
      if (!reachedDialog) return {
        valid: false,
        status: "crisis_button_outside_dialog_tree",
        dialogCount: 1,
        matchedCount,
        disabled,
        visible: visible2,
        executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
      if (disabled) return {
        valid: false,
        status: "crisis_button_disabled",
        dialogCount: 1,
        matchedCount,
        disabled,
        visible: visible2,
        executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
      if (visible2 === false) return {
        valid: false,
        status: "crisis_button_not_visible",
        dialogCount: 1,
        matchedCount,
        disabled,
        visible: visible2,
        executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
      if (visible2 === null) return {
        valid: false,
        status: "crisis_button_visibility_unverified",
        dialogCount: 1,
        matchedCount,
        disabled,
        visible: visible2,
        executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
      return {
        valid: true,
        status: "unique_visible_target",
        dialogCount: 1,
        matchedCount,
        disabled,
        visible: visible2,
        event: action.event,
        actionKind: action.kind,
        targetText: String(target.textContent || "").trim().slice(0, 160),
        executionAuthorized: false,
        source: "live_dom_crisis_dry_run"
      };
    } catch {
      return blocked("crisis_dom_inspection_failed");
    }
  }
  function buildLuxuryStrategicPerksSnapshot(save, timedEffects, sourceParameters = void 0) {
    const invalid = (reason) => ({
      valid: false,
      reason,
      clickFactor: null,
      passiveFactor: null,
      taxDiscountPct: null,
      source: "local_save.luxuryAssets + royal_luxury_catalogue + active_auction_buff"
    });
    if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true || !save.luxuryAssets || typeof save.luxuryAssets !== "object" || Array.isArray(save.luxuryAssets) || !Array.isArray(save.royalLuxuryIds) || !save.royalLuxuryLevels || typeof save.royalLuxuryLevels !== "object" || Array.isArray(save.royalLuxuryLevels) || timedEffects?.effects?.activeAuctionBuff?.valid !== true) {
      return invalid("luxury_inputs_missing_or_invalid");
    }
    let clickPct = 0, passivePct = 0, taxDiscountPct = 0;
    for (const [id, item] of Object.entries(save.luxuryAssets)) {
      if (!item || typeof item !== "object" || Array.isArray(item)) return invalid("invalid_luxury_asset:" + id);
      const owned = toFiniteNumber(item.owned);
      if (owned === null || owned < 0) return invalid("invalid_luxury_owned:" + id);
      if (owned <= 0) continue;
      for (const [field, target] of [["clickBoostPct", "click"], ["passiveBoostPct", "passive"], ["taxDiscountPct", "tax"]]) {
        const raw = item[field] === null || item[field] === void 0 ? 0 : toFiniteNumber(item[field]);
        if (raw === null || raw < 0) return invalid("invalid_luxury_" + field + ":" + id);
        if (target === "click") clickPct += raw;
        else if (target === "passive") passivePct += raw;
        else taxDiscountPct += raw;
      }
    }
    const sourceValues = sourceParameters === void 0 ? null : sourceParameters?.valid === true ? sourceParameters.parameters : null;
    if (sourceParameters !== void 0 && !sourceValues) return invalid("source_luxury_parameters_unavailable");
    const royalCatalogue = sourceValues?.royalCatalogue ? Object.fromEntries(sourceValues.royalCatalogue.map((item) => [item.id, item])) : {
      royal_gold_jet: { clickBoostPct: 15, passiveBoostPct: 12, taxDiscountPct: 3 },
      royal_empire_yacht: { clickBoostPct: 25, passiveBoostPct: 20, taxDiscountPct: 5 },
      royal_billionaire_island: { clickBoostPct: 40, passiveBoostPct: 32, taxDiscountPct: 8 }
    };
    const royalScaling = sourceValues?.royalLuxuryScaling || {
      levelScalePerLevel: 0.45,
      taxDiscountCap: 18,
      taxScalePerLevel: 0.35
    };
    const caps = sourceValues?.luxuryCaps || { clickPct: 75, passivePct: 65, taxPct: 45 };
    for (const id of save.royalLuxuryIds) {
      const base = royalCatalogue[id];
      if (!base) return invalid("unknown_royal_luxury_id:" + id);
      const rawLevel = save.royalLuxuryLevels[id] ?? 1;
      const level = toFiniteNumber(rawLevel);
      if (level === null || !Number.isInteger(level) || level < 1 || level > 5) {
        return invalid("invalid_royal_luxury_level:" + id);
      }
      const scale = 1 + (level - 1) * royalScaling.levelScalePerLevel;
      clickPct += Math.round(base.clickBoostPct * scale);
      passivePct += Math.round(base.passiveBoostPct * scale);
      taxDiscountPct += Math.min(royalScaling.taxDiscountCap, Math.round(base.taxDiscountPct * (1 + (level - 1) * royalScaling.taxScalePerLevel)));
    }
    const auction = timedEffects.effects.activeAuctionBuff;
    if (auction.active === true) {
      passivePct += auction.passiveBoostPct;
      taxDiscountPct += auction.taxDiscountPct;
    }
    const valid = [clickPct, passivePct, taxDiscountPct].every(Number.isFinite);
    if (!valid) return invalid("luxury_factor_overflow");
    return {
      valid: true,
      clickFactor: 1 + Math.min(caps.clickPct, clickPct) / 100,
      passiveFactor: 1 + Math.min(caps.passivePct, passivePct) / 100,
      taxDiscountPct: Math.min(caps.taxPct, taxDiscountPct),
      clickBoostPct: clickPct,
      passiveBoostPct: passivePct,
      source: "local_save + verified_royal_luxury_catalogue + active_auction_buff",
      actionMode: "advisory_only"
    };
  }
  function buildEffectivePassiveIncomeSnapshot({
    save,
    basePassive,
    globalIncome,
    timedEffects,
    starterBoost,
    financialPolicy,
    externalRuntime,
    catalogue,
    sourceParameters = void 0,
    capturedAtMs = Date.now()
  } = {}) {
    const invalid = (reason) => ({
      valid: false,
      reason,
      grossPassivePerSec: null,
      effectivePassivePerSec: null,
      estimatedCashNetPerSec: null,
      source: "verified_game_formula + current_local_save + react_runtime",
      actionMode: "advisory_only"
    });
    const now = toFiniteNumber(capturedAtMs);
    if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true || now === null || now < 0 || basePassive?.valid !== true || globalIncome?.complete !== true || timedEffects?.valid !== true || starterBoost?.valid !== true || financialPolicy?.valid !== true || externalRuntime?.valid !== true || !Array.isArray(catalogue)) {
      return invalid("required_income_inputs_incomplete");
    }
    const flash = externalRuntime.activeFlashEvent;
    if (flash?.valid !== true || typeof flash.active !== "boolean" || !Number.isFinite(flash.clickMultiplier) || !Number.isFinite(flash.passiveMultiplier)) {
      return invalid("active_flash_event_unavailable");
    }
    if (sourceParameters !== void 0 && sourceParameters?.valid !== true) return invalid("source_formula_parameters_unavailable");
    if (["vite-current-economy-v3", "vite-current-economy-v5-december7", "vite-current-economy-v6-december8"].includes(sourceParameters?.profile) && sourceParameters?.sectionsValid?.effectiveIncomeFormula !== true) {
      return invalid("effective_income_formula_unverified");
    }
    if (["vite-current-economy-v3", "vite-current-economy-v5-december7", "vite-current-economy-v6-december8"].includes(sourceParameters?.profile) && sourceParameters?.sectionsValid?.effectivePassiveCapAndWealthPenalty !== true) {
      return invalid("effective_passive_cap_or_wealth_penalty_unverified");
    }
    const luxury = buildLuxuryStrategicPerksSnapshot(save, timedEffects, sourceParameters);
    if (!luxury.valid) return invalid(luxury.reason);
    const bankFreeze = timedEffects.effects.bankFreezeUntil;
    if (bankFreeze?.valid !== true || typeof bankFreeze.active !== "boolean") return invalid("bank_freeze_state_unknown");
    const balance = toFiniteNumber(save.balance);
    const assets = sumOwnedMarketValue(save.assets);
    const stockRows = save.companyStocks;
    if (!stockRows || typeof stockRows !== "object" || Array.isArray(stockRows)) return invalid("company_stock_value_unavailable");
    let stockValue = 0;
    for (const [id, stock] of Object.entries(stockRows)) {
      if (!stock || typeof stock !== "object" || Array.isArray(stock)) return invalid("invalid_stock_value:" + id);
      const shares = toFiniteNumber(stock.ownedShares);
      const price = toFiniteNumber(stock.price);
      if (shares === null || shares < 0 || price === null || price < 0) return invalid("invalid_stock_value:" + id);
      stockValue += shares * price;
    }
    const luxuryValue = sumOwnedMarketValue(save.luxuryAssets);
    const companyPortfolioValue = toFiniteNumber(externalRuntime.companyPortfolioValue);
    const gold = save.assets?.GOLD24;
    const goldOwned = toFiniteNumber(gold?.owned), goldPrice = toFiniteNumber(gold?.price);
    if (balance === null || balance < 0 || !assets.complete || !luxuryValue.complete || companyPortfolioValue === null || companyPortfolioValue < 0 || goldOwned === null || goldOwned < 0 || goldPrice === null || goldPrice < 0 || !Number.isFinite(stockValue)) return invalid("portfolio_or_gold_valuation_incomplete");
    const portfolioValue = assets.value + stockValue + luxuryValue.value + companyPortfolioValue;
    const netWorth = balance + portfolioValue;
    const accountantLevelRaw = save.projectsOwned?.special_tax_accountant ?? 0;
    const accountantLevel = toFiniteNumber(accountantLevelRaw);
    if (accountantLevel === null || !Number.isInteger(accountantLevel) || accountantLevel < 0) {
      return invalid("invalid_tax_accountant_level");
    }
    const clanTaxDiscountPct = toFiniteNumber(externalRuntime.clanTaxDiscountPct);
    if (clanTaxDiscountPct === null || clanTaxDiscountPct < 0) return invalid("clan_tax_discount_unknown");
    const extraTaxDiscountPct = Math.min(45, luxury.taxDiscountPct + clanTaxDiscountPct + accountantLevel * 6);
    const bankFrozen = bankFreeze.active;
    const passiveParameters = sourceParameters === void 0 ? null : sourceParameters.parameters?.passive;
    const globalPassiveMultiplierCap = sourceParameters === void 0 ? Number.POSITIVE_INFINITY : toFiniteNumber(passiveParameters?.globalMultiplierCap);
    const autoClickerMultiplierCap = sourceParameters === void 0 ? Number.POSITIVE_INFINITY : toFiniteNumber(passiveParameters?.autoClickerMultiplierCap);
    const clickMultiplierCap = sourceParameters === void 0 || sourceParameters.profile !== "vite-current-economy-v6-december8" ? Number.POSITIVE_INFINITY : toFiniteNumber(passiveParameters?.clickMultiplierCap);
    const passiveWealthMultiplier = sourceParameters === void 0 ? 1 : calculatePassiveWealthMultiplier(netWorth, passiveParameters?.wealthPenalty);
    if (globalPassiveMultiplierCap === null || globalPassiveMultiplierCap <= 0 || autoClickerMultiplierCap === null || autoClickerMultiplierCap <= 0 || clickMultiplierCap === null || clickMultiplierCap <= 0 || passiveWealthMultiplier === null) {
      return invalid("source_passive_cap_or_wealth_penalty_unavailable");
    }
    const grossForTax = bankFrozen ? 0 : basePassive.basePassivePerSec * Math.min(globalPassiveMultiplierCap, globalIncome.fullFactor * flash.passiveMultiplier * luxury.passiveFactor) * passiveWealthMultiplier;
    const taxProfile = calculateTaxProfile({
      balance,
      netWorth,
      portfolioValue,
      goldValueEgp: goldOwned * goldPrice,
      grossPassivePerSec: grossForTax,
      policyId: financialPolicy.policyId,
      hasTycoonVip: externalRuntime.vipItems.includes("vip_tycoon_license"),
      extraTaxDiscountPct,
      sourceParameters
    });
    const projects = readRecordCollection(save.projectsOwned);
    if (!projects.valid) return invalid("project_levels_unavailable");
    const autoClickerLevel = toFiniteNumber(projects.value.special_auto_clicker ?? 0);
    if (autoClickerLevel === null || !Number.isInteger(autoClickerLevel) || autoClickerLevel < 0) {
      return invalid("invalid_auto_clicker_level");
    }
    for (const item of catalogue) {
      if (item?.category !== "click") continue;
      const raw = projects.value[item.id] ?? 0;
      const level = toFiniteNumber(raw);
      if (level === null || !Number.isInteger(level) || level < 0) return invalid("invalid_click_project_level:" + item.id);
    }
    const baseClickPower = computeBaseClickPower(projects.value, catalogue);
    const vault = timedEffects.effects.vaultBoost;
    if (vault?.valid !== true || typeof vault.active !== "boolean" || vault.active && (!Number.isFinite(vault.multiplier) || vault.multiplier < 1)) {
      return invalid("vault_boost_state_unknown");
    }
    const vaultMultiplier = vault.active ? vault.multiplier : 1;
    const rawAutoClickerFactor = globalIncome.fullFactor * flash.clickMultiplier * luxury.clickFactor * financialPolicy.clickMultiplier * starterBoost.clickMultiplier * vaultMultiplier;
    const autoClickerFactor = Math.min(autoClickerMultiplierCap, rawAutoClickerFactor);
    const clickMultiplier = Math.min(clickMultiplierCap, Math.max(1, baseClickPower * autoClickerFactor));
    const autoClickerGrossPerSec = bankFrozen ? 0 : computeAutoClickerGrossPerSecond(
      autoClickerLevel,
      clickMultiplier,
      sourceParameters === void 0 ? 0.45 : sourceParameters.parameters.passive.autoClickerPerLevel
    );
    let loanDragPerSec = 0;
    if (save.activeLoan === null) {
      loanDragPerSec = 0;
    } else if (save.activeLoan && typeof save.activeLoan === "object" && !Array.isArray(save.activeLoan)) {
      const amountOwed = toFiniteNumber(save.activeLoan.amountOwed);
      const interestRatePerMin = toFiniteNumber(save.activeLoan.interestRatePerMin);
      if (amountOwed === null || amountOwed < 0 || interestRatePerMin === null || interestRatePerMin < 0) {
        return invalid("active_loan_cost_unknown");
      }
      loanDragPerSec = save.activeLoan.interestFrozen ? 0 : amountOwed * (Math.pow(1 + interestRatePerMin, 4) - 1);
    } else {
      return invalid("active_loan_state_unknown");
    }
    const result = calculateEffectivePassiveIncome({
      basePassivePerSec: basePassive.basePassivePerSec,
      globalIncomeMultiplier: globalIncome.fullFactor * flash.passiveMultiplier,
      whalePassPassiveMultiplier: 1,
      luxuryPassiveFactor: luxury.passiveFactor,
      policyPassiveMultiplier: financialPolicy.passiveMultiplier,
      activeInvestorBonusPct: taxProfile.activeInvestorBonusPct,
      starterPassiveMultiplier: starterBoost.passiveMultiplier,
      vaultBoostMultiplier: vaultMultiplier,
      globalPassiveMultiplierCap,
      passiveWealthMultiplier,
      autoClickerGrossPerSec,
      operatingCostPerSec: taxProfile.operatingCostPerSec,
      idleCashTaxPerSec: taxProfile.idleCashTaxPerSec,
      loanDragPerSec,
      bankFrozen
    });
    if (!result.valid) return invalid(result.reason || "effective_income_calculation_failed");
    return {
      valid: true,
      ...result,
      grossForTaxPerSec: grossForTax,
      activeInvestorBonusPct: taxProfile.activeInvestorBonusPct,
      operatingOverheadRate: taxProfile.effectiveOverheadRate,
      effectiveTaxMultiplier: taxProfile.effectiveTaxMultiplier,
      effectiveIdleRatePerMin: taxProfile.effectiveIdleRatePerMin,
      rawIdleCashTaxPerSec: taxProfile.rawIdleCashTaxPerSec,
      goldExemptionBonus: taxProfile.goldExemptionBonus,
      idleCashAllowance: taxProfile.idleCashAllowance,
      taxableIdleCash: taxProfile.taxableIdleCash,
      taxBracket: taxProfile.bracket.name,
      policyTaxMultiplier: taxProfile.policy.taxMult,
      investedRatioPct: taxProfile.investedRatioPct,
      investmentShieldDiscountPct: taxProfile.investmentShieldDiscountPct,
      extraTaxDiscountPct,
      globalIncomeMultiplier: globalIncome.fullFactor,
      globalPassiveMultiplierCap,
      passiveWealthMultiplier,
      autoClickerMultiplierCap,
      clickMultiplierCap,
      autoClickerClickMultiplier: clickMultiplier,
      flashPassiveMultiplier: flash.passiveMultiplier,
      flashClickMultiplier: flash.clickMultiplier,
      luxuryPassiveFactor: luxury.passiveFactor,
      luxuryClickFactor: luxury.clickFactor,
      policyPassiveMultiplier: financialPolicy.passiveMultiplier,
      starterPassiveMultiplier: starterBoost.passiveMultiplier,
      vaultMultiplier,
      autoClickerLevel,
      autoClickerGrossPerSec,
      portfolioValue,
      netWorth,
      source: "verified_game_formula + current_local_save + react_runtime",
      actionMode: "advisory_only",
      capturedAtMs: now
    };
  }
  function completeBaseFactor(cashbackRate, whalePassBonus, vipBonusPct, clanBonusPct) {
    if ([cashbackRate, whalePassBonus, vipBonusPct, clanBonusPct].some((value) => !Number.isFinite(value) || value < 0)) return null;
    return 1 + cashbackRate + whalePassBonus + vipBonusPct + clanBonusPct / 100;
  }
  function buildGlobalIncomeFactorPreview(save, cardCashback, timedEffects, capturedAtMs = Date.now(), externalIncomeRuntime = null, sourceParameters = void 0) {
    const now = toFiniteNumber(capturedAtMs);
    const formula = sourceParameters === void 0 ? {
      baseFormulaAdditive: true,
      blackVipBonus: 0.3,
      starterCrownBonus: 0.15,
      whalePassBonus: 0.2,
      clanCapPct: 20,
      quizBoost: 1.18,
      vipBoost: 1.28,
      callBoost: 1.18,
      wheelBoost: 1.24,
      temporaryBoostCap: 1.65,
      penaltyMultiplier: 0.55
    } : sourceParameters?.valid === true ? sourceParameters.parameters?.globalIncome : null;
    const formulaNumbersValid = !!formula && formula.baseFormulaAdditive === true && Object.entries(formula).filter(([key]) => key !== "baseFormulaAdditive").every(([, value]) => Number.isFinite(value) && value >= 0);
    if (!formulaNumbersValid) {
      return {
        valid: false,
        complete: false,
        knownLocalFactor: null,
        fullFactor: null,
        externalInputsValid: false,
        components: {},
        temporaryStates: {},
        whalePassActive: null,
        penalized: null,
        missingExternalInputs: ["verified source formula parameters"],
        reason: "source_global_income_parameters_unavailable",
        source: "runtime_source_parameters_required",
        capturedAtMs: now,
        actionMode: "advisory_only"
      };
    }
    const validSave = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true;
    const expiry = (key) => {
      const raw = save?.[key];
      if (!validSave || raw === null || raw === void 0 || typeof raw === "string" && raw.trim() === "") return null;
      const value = toFiniteNumber(raw);
      return value !== null && value >= 0 ? value : null;
    };
    const timerKeys = ["quizBoostUntil", "vipBoostUntil", "callBoostUntil", "wheelBoostUntil"];
    const timers = Object.fromEntries(timerKeys.map((key) => {
      const at = expiry(key);
      return [key, at === null || now === null || now < 0 ? null : at > now];
    }));
    const timersValid = Object.values(timers).every((value) => typeof value === "boolean");
    const whaleExpiry = expiry("whalePassExpiresAtMs");
    const penaltyExpiry = expiry("penaltyUntil");
    const localInputsValid = validSave && now !== null && now >= 0 && cardCashback?.valid === true && whaleExpiry !== null && penaltyExpiry !== null && timersValid;
    const whalePassActive = whaleExpiry === null || now === null ? null : whaleExpiry > now;
    const penalized = penaltyExpiry === null || now === null ? null : penaltyExpiry > now;
    const temporaryFactor = timersValid ? Math.min(formula.temporaryBoostCap, (timers.quizBoostUntil ? formula.quizBoost : 1) * (timers.vipBoostUntil ? formula.vipBoost : 1) * (timers.callBoostUntil ? formula.callBoost : 1) * (timers.wheelBoostUntil ? formula.wheelBoost : 1)) : null;
    const cashbackFactor = cardCashback?.valid === true ? cardCashback.cashbackFactor : null;
    const whalePassFactor = whalePassActive === null ? null : whalePassActive ? 1 + formula.whalePassBonus : 1;
    const penaltyFactor = penalized === null ? null : penalized ? formula.penaltyMultiplier : 1;
    const cashbackRate = cashbackFactor === null ? null : cashbackFactor - 1;
    const whalePassBonus = whalePassActive ? formula.whalePassBonus : 0;
    const knownLocalBaseFactor = cashbackRate === null ? null : 1 + cashbackRate + whalePassBonus;
    const knownLocalFactor = localInputsValid ? knownLocalBaseFactor * temporaryFactor * penaltyFactor : null;
    const externalValid = externalIncomeRuntime?.valid === true && Array.isArray(externalIncomeRuntime.vipItems) && Number.isFinite(externalIncomeRuntime.clanIncomePct) && externalIncomeRuntime.clanIncomePct >= 0;
    const vipItems = externalValid ? externalIncomeRuntime.vipItems : null;
    const vipFactor = externalValid ? 1 + (vipItems.includes("vip_black_card") ? formula.blackVipBonus : 0) + (vipItems.includes("vip_starter_crown") ? formula.starterCrownBonus : 0) : null;
    const clanBonusPct = externalValid ? Math.min(formula.clanCapPct, Math.max(0, externalIncomeRuntime.clanIncomePct)) : null;
    const clanFactor = clanBonusPct === null ? null : 1 + clanBonusPct / 100;
    const vipBonusPct = vipFactor === null ? null : vipFactor - 1;
    const baseFactor = completeBaseFactor(cashbackRate, whalePassBonus, vipBonusPct, clanBonusPct);
    const complete = localInputsValid && externalValid;
    const fullFactor = complete ? baseFactor * temporaryFactor * penaltyFactor : null;
    return {
      valid: localInputsValid,
      complete,
      knownLocalFactor,
      fullFactor,
      externalInputsValid: externalValid,
      components: {
        cashbackFactor,
        cashbackRate,
        whalePassFactor,
        whalePassBonus,
        temporaryFactor,
        penaltyFactor,
        vipFactor,
        vipBonusPct,
        clanFactor,
        clanBonusPct,
        baseFactor: complete ? baseFactor : null
      },
      temporaryStates: timers,
      whalePassActive,
      penalized,
      missingExternalInputs: externalValid ? [] : ["vipItems (vip_black_card, vip_starter_crown)", "clanIncomePct"],
      externalSource: externalValid ? externalIncomeRuntime.source || "runtime_external_state" : null,
      source: "local_save + inspected_react_runtime + verified_global_multiplier_formula",
      capturedAtMs: now,
      actionMode: "advisory_only",
      note: complete ? "Complete factor from the observed local save and live runtime state; not proof of server persistence." : "Known local subtotal only; external VIP/clan inputs remain unknown."
    };
  }
  function buildStarterBoostSnapshot(save, capturedAtMs = Date.now(), sourceParameters = void 0) {
    const capturedAt = toFiniteNumber(capturedAtMs);
    const startedAt = toFiniteNumber(save?.stats?.startedAt);
    if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true || capturedAt === null || capturedAt < 0 || startedAt === null || startedAt <= 0) {
      return {
        valid: false,
        active: null,
        clickMultiplier: null,
        passiveMultiplier: null,
        remainingSec: null,
        source: "local_save.stats.startedAt",
        capturedAtMs: capturedAt,
        actionMode: "advisory_only"
      };
    }
    if (sourceParameters !== void 0) {
      const params = sourceParameters?.valid === true ? sourceParameters.parameters?.starterBoost : null;
      if (!params || ![params.durationMs, params.clickMultiplier, params.passiveMultiplier].every(Number.isFinite) || params.durationMs <= 0 || params.clickMultiplier <= 0 || params.passiveMultiplier <= 0) {
        return {
          valid: false,
          active: null,
          clickMultiplier: null,
          passiveMultiplier: null,
          remainingSec: null,
          reason: "source_starter_parameters_unavailable",
          source: "verified_runtime_source_parameters",
          capturedAtMs: capturedAt,
          actionMode: "advisory_only"
        };
      }
      const elapsed = capturedAt - startedAt;
      const active = elapsed >= 0 && elapsed < params.durationMs;
      return {
        valid: true,
        active,
        clickMultiplier: active ? params.clickMultiplier : 1,
        passiveMultiplier: active ? params.passiveMultiplier : 1,
        remainingSec: active ? Math.max(1, Math.ceil((params.durationMs - elapsed) / 1e3)) : 0,
        source: "local_save.stats.startedAt + live_game_source_parameters",
        capturedAtMs: capturedAt,
        actionMode: "advisory_only"
      };
    }
    return {
      ...calculateStarterBoost(startedAt, capturedAt),
      source: "local_save.stats.startedAt",
      capturedAtMs: capturedAt,
      actionMode: "advisory_only"
    };
  }
  function buildTimedGameEffects(save, capturedAtMs = Date.now()) {
    const now = toFiniteNumber(capturedAtMs);
    const validSave = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true;
    const readExpiry = (value, source) => {
      if (!validSave || now === null || now < 0 || value === null || value === void 0 || typeof value === "string" && value.trim() === "") {
        return { valid: false, active: null, remainingSec: null, expiresAtMs: null, source };
      }
      const expiry = toFiniteNumber(value);
      if (expiry === null || expiry < 0) {
        return { valid: false, active: null, remainingSec: null, expiresAtMs: null, source };
      }
      return {
        valid: true,
        active: expiry > now,
        remainingSec: Math.max(0, Math.ceil((expiry - now) / 1e3)),
        expiresAtMs: expiry,
        source
      };
    };
    const effects = {};
    for (const key of [
      "feverUntil",
      "penaltyUntil",
      "bankFreezeUntil",
      "quizBoostUntil",
      "vipBoostUntil",
      "callBoostUntil",
      "wheelBoostUntil",
      "whalePassExpiresAtMs"
    ]) {
      effects[key] = readExpiry(save?.[key], "local_save." + key);
    }
    effects.vaultBoost = readExpiry(save?.behaviorState?.vaultBoostUntilMs, "local_save.behaviorState.vaultBoostUntilMs");
    const auction = save?.activeAuctionBuff;
    if (!validSave || now === null || now < 0) {
      effects.activeAuctionBuff = {
        valid: false,
        active: null,
        remainingSec: null,
        expiresAtMs: null,
        relicId: null,
        passiveBoostPct: null,
        taxDiscountPct: null,
        source: "local_save.activeAuctionBuff"
      };
    } else if (auction === null) {
      effects.activeAuctionBuff = {
        valid: true,
        active: false,
        remainingSec: 0,
        expiresAtMs: 0,
        relicId: null,
        passiveBoostPct: 0,
        taxDiscountPct: 0,
        source: "local_save.activeAuctionBuff"
      };
    } else if (typeof auction === "object" && !Array.isArray(auction) && typeof auction.relicId === "string" && auction.relicId.length > 0) {
      const expiry = readExpiry(auction.expiresAtMs, "local_save.activeAuctionBuff.expiresAtMs");
      const passive = toFiniteNumber(auction.passiveBoostPct);
      const tax = toFiniteNumber(auction.taxDiscountPct);
      const valid = expiry.valid && passive !== null && passive >= 0 && tax !== null && tax >= 0;
      effects.activeAuctionBuff = {
        valid,
        active: valid ? expiry.active : null,
        remainingSec: valid ? expiry.remainingSec : null,
        expiresAtMs: valid ? expiry.expiresAtMs : null,
        relicId: valid ? auction.relicId : null,
        passiveBoostPct: valid ? passive : null,
        taxDiscountPct: valid ? tax : null,
        source: "local_save.activeAuctionBuff"
      };
    } else {
      effects.activeAuctionBuff = {
        valid: false,
        active: null,
        remainingSec: null,
        expiresAtMs: null,
        relicId: null,
        passiveBoostPct: null,
        taxDiscountPct: null,
        source: "local_save.activeAuctionBuff"
      };
    }
    const vaultMultiplier = toFiniteNumber(save?.behaviorState?.vaultBoostMultiplier);
    effects.vaultBoost.multiplier = effects.vaultBoost.valid && vaultMultiplier !== null && vaultMultiplier >= 1 ? vaultMultiplier : null;
    if (effects.vaultBoost.valid && effects.vaultBoost.multiplier === null) {
      effects.vaultBoost.valid = false;
      effects.vaultBoost.active = null;
      effects.vaultBoost.remainingSec = null;
    }
    return {
      valid: validSave && now !== null && now >= 0,
      capturedAtMs: now,
      source: "local_save_expiry_fields",
      actionMode: "advisory_only",
      effects
    };
  }
  function buildProjectPurchasePreview(save, catalogue, capturedAtMs = Date.now(), sourceParameters = void 0) {
    const projects = readRecordCollection(save?.projectsOwned);
    const capturedAt = toFiniteNumber(capturedAtMs);
    const sourceCatalogue = sourceParameters === void 0 ? catalogue : sourceParameters?.valid === true ? sourceParameters.parameters?.projectCatalogue : null;
    const valid = !!save && typeof save === "object" && !Array.isArray(save) && save.hasStarted === true && Number.isFinite(save.balance) && save.balance >= 0 && Number.isFinite(save.totalEarned) && save.totalEarned >= 0 && Number.isInteger(save.prestigeCount) && save.prestigeCount >= 0 && projects.valid && Array.isArray(sourceCatalogue) && capturedAt !== null && capturedAt >= 0;
    if (!valid || sourceParameters !== void 0 && sourceParameters?.valid !== true) {
      return {
        valid: false,
        source: "local_save + verified_source_catalogue",
        capturedAtMs: capturedAt,
        actionMode: "advisory_only",
        reason: sourceParameters !== void 0 && sourceParameters?.valid !== true ? "source_project_catalogue_unverified" : "incomplete_local_purchase_inputs",
        candidates: null
      };
    }
    return {
      valid: true,
      source: "local_save",
      capturedAtMs: capturedAt,
      actionMode: "advisory_only",
      reason: null,
      candidates: sourceCatalogue.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        ...evaluateProjectPurchase({
          id: item.id,
          balance: save.balance,
          totalEarned: save.totalEarned,
          prestigeCount: save.prestigeCount,
          projectsOwned: projects.value,
          catalogue
        })
      }))
    };
  }
  function readRecordCollection(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return { valid: false, count: null, value: null };
    }
    return { valid: true, count: Object.keys(value).length, value };
  }
  function isLocalSaveStructurallyValid(save) {
    if (!save || typeof save !== "object" || Array.isArray(save) || save.hasStarted !== true) {
      return false;
    }
    const balance = toFiniteNumber(save.balance);
    return balance !== null && balance >= 0;
  }
  function sumOwnedMarketValue(collection) {
    if (!collection || typeof collection !== "object" || Array.isArray(collection)) {
      return { value: 0, complete: false, itemCount: 0, invalidCount: 0 };
    }
    let value = 0;
    let itemCount = 0;
    let invalidCount = 0;
    for (const item of Object.values(collection)) {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        invalidCount++;
        continue;
      }
      const owned = toFiniteNumber(item.owned);
      const price = toFiniteNumber(item.price);
      if (owned === null || price === null || owned < 0 || price < 0) {
        invalidCount++;
        continue;
      }
      const itemValue = owned * price;
      if (!Number.isFinite(itemValue) || !Number.isFinite(value + itemValue)) {
        invalidCount++;
        continue;
      }
      value += itemValue;
      itemCount++;
    }
    return {
      value: Number.isFinite(value) ? value : 0,
      complete: invalidCount === 0,
      itemCount,
      invalidCount
    };
  }
  function sumCompanyHoldingValue(holdings, companies) {
    if (!holdings || typeof holdings !== "object" || Array.isArray(holdings) || !Array.isArray(companies)) {
      return { value: 0, complete: false, itemCount: 0, invalidCount: 0 };
    }
    const byId = new Map(companies.map((company) => [String(company.companyId || ""), company]));
    let value = 0;
    let itemCount = 0;
    let invalidCount = 0;
    for (const [companyId, holding] of Object.entries(holdings)) {
      if (!holding || typeof holding !== "object" || Array.isArray(holding)) {
        invalidCount++;
        continue;
      }
      const shares = toFiniteNumber(holding.shares);
      const company = byId.get(String(companyId));
      const price = toFiniteNumber(company?.sharePrice);
      if (shares === null || price === null || shares < 0 || price < 0) {
        invalidCount++;
        continue;
      }
      const holdingValue = shares * price;
      if (!Number.isFinite(holdingValue) || !Number.isFinite(value + holdingValue)) {
        invalidCount++;
        continue;
      }
      value += holdingValue;
      itemCount++;
    }
    return {
      value: Number.isFinite(value) ? value : 0,
      complete: invalidCount === 0,
      itemCount,
      invalidCount
    };
  }
  function collectBrowserRuntimeSignals(windowRef, documentRef, now = Date.now()) {
    const visibility = documentRef?.visibilityState;
    const readyState = documentRef?.readyState;
    let online = null;
    try {
      online = typeof windowRef?.navigator?.onLine === "boolean" ? windowRef.navigator.onLine : null;
    } catch {
      online = null;
    }
    return {
      observedAt: Number.isFinite(Number(now)) ? Number(now) : null,
      pageVisible: visibility === "visible" ? true : visibility === "hidden" ? false : null,
      online,
      documentReady: readyState === "complete" || readyState === "interactive" ? true : readyState === "loading" ? false : null,
      busy: null,
      activeModal: null,
      identityVerified: null,
      persistenceReady: null,
      stateVerified: null
    };
  }
  function getDailyRewardAvailability(dailyReward, expectedDayKey) {
    if (!dailyReward || typeof dailyReward !== "object" || Array.isArray(dailyReward) || typeof expectedDayKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(expectedDayKey)) {
      return { valid: false, dailyClaimAvailable: null, wheelAvailable: null };
    }
    const validKey = (value) => typeof value === "string" && (value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value));
    if (!validKey(dailyReward.lastClaimDayKey) || !validKey(dailyReward.lastWheelSpinDayKey)) {
      return { valid: false, dailyClaimAvailable: null, wheelAvailable: null };
    }
    return {
      valid: true,
      dailyClaimAvailable: dailyReward.lastClaimDayKey !== expectedDayKey,
      wheelAvailable: dailyReward.lastWheelSpinDayKey !== expectedDayKey
    };
  }
  function splitCompanyMarketCache(cache, now = Date.now()) {
    if (!cache || typeof cache !== "object" || Array.isArray(cache) || !Array.isArray(cache.list)) {
      return {
        valid: false,
        source: "egp_empire_player_companies_v3",
        coverage: "unknown",
        ownerUidPresent: false,
        ownedCompanies: [],
        marketCandidates: [],
        fetchedAt: null,
        ageMs: null,
        fresh: false
      };
    }
    const fetchedAt = toFiniteNumber(cache.fetchedAt);
    const current = toFiniteNumber(now);
    const ownerUid = typeof cache.ownerUid === "string" ? cache.ownerUid.trim() : "";
    const ownerUidPresent = ownerUid.length > 0;
    if (!ownerUidPresent) {
      return {
        valid: fetchedAt !== null && fetchedAt > 0,
        source: "egp_empire_player_companies_v3",
        coverage: "unknown",
        ownerUidPresent: false,
        ownedCompanies: [],
        marketCandidates: [],
        fetchedAt,
        ageMs: fetchedAt !== null && current !== null ? current - fetchedAt : null,
        fresh: false
      };
    }
    const rows = cache.list.filter((row) => row && typeof row === "object" && !Array.isArray(row) && typeof row.companyId === "string" && row.companyId.length > 0);
    const unique = new Map(rows.map((row) => [row.companyId, row]));
    const companies = Array.from(unique.values());
    const ownedCompanies = companies.filter((row) => row.founderId === ownerUid);
    const marketCandidates = companies.filter(
      (row) => typeof row.founderId === "string" && row.founderId.length > 0 && row.founderId !== ownerUid
    );
    const ageMs = fetchedAt !== null && current !== null ? current - fetchedAt : null;
    return {
      valid: fetchedAt !== null && fetchedAt > 0,
      source: "egp_empire_player_companies_v3",
      coverage: "partial_non_owned_capped_at_80",
      ownerUidPresent: true,
      ownedCompanies,
      marketCandidates: marketCandidates.map((row) => ({
        ...row,
        sourceFieldsVerified: false,
        cashflowVerified: false,
        sourceFieldStatus: "normalized_local_cache_not_raw_db"
      })),
      fetchedAt,
      ageMs,
      fresh: isCompanyCacheFresh(fetchedAt, current ?? NaN)
    };
  }

  // automation/src/observer.mjs
  function installObserver() {
    "use strict";
    const KEY2 = "__EGP_AUTOMATION_V1__";
    const COMPANY_CACHE_KEY = "egp_empire_player_companies_v3";
    const VERSION = "0.1.0-dev";
    const existing = window[KEY2];
    if (existing && typeof existing.stop === "function") existing.stop();
    const state = {
      running: false,
      timer: null,
      panel: null,
      lastSnapshot: null,
      lastError: null,
      startedAt: 0,
      intervalMs: 2e3,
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
          const text = decodeURIComponent(Array.from(
            decoded,
            (ch) => "%" + ch.charCodeAt(0).toString(16).padStart(2, "0")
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
          const selection2 = resolveAccountScopedSave("", null);
          state.accountSaveScope = { valid: false, reason: selection2.reason, source: selection2.source };
          state.lastError = "Account-scoped save unavailable: " + selection2.reason;
          return { ...selection2, ownerUid: "" };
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
        state.accountSaveScope = {
          valid: false,
          reason: "account_scoped_save_read_failed",
          source: "uid_scoped_local_save_only"
        };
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
      const d = /* @__PURE__ */ new Date();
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
        if (!value || typeof value !== "object" || !Array.isArray(value.events) || !Number.isFinite(Number(value.fetchedAt)) || Number(value.fetchedAt) <= 0) {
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
      const sourceParametersTrusted = state.sourceGuardSnapshot?.compatibility === "verified" || state.sourceGuardSnapshot?.compatibility === "verified_dynamic" && state.sourceGuardSnapshot?.semanticRevalidation?.valid === true;
      const runtimeSourceParameters = sourceParametersTrusted && state.sourceGuardSnapshot?.economicParameters?.valid === true ? state.sourceGuardSnapshot.economicParameters : { valid: false };
      const assets = save.assets && typeof save.assets === "object" && !Array.isArray(save.assets) ? save.assets : null;
      const gold = assets?.GOLD24 || {};
      const companyRows = companyCache.list || [];
      const companyMarketCache = splitCompanyMarketCache(companyCache, Date.now());
      const holdings = save.playerCompanyHoldings;
      const companies = companyRows.map(normalizeCompanyRecord).filter(Boolean);
      const assetValuation = sumOwnedMarketValue(assets);
      const stockCollection = save.companyStocks && typeof save.companyStocks === "object" && !Array.isArray(save.companyStocks) ? Object.fromEntries(Object.entries(save.companyStocks).map(([key, item]) => [key, {
        owned: item?.ownedShares,
        price: item?.price
      }])) : null;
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
      const missingValuationComponents = Object.entries(valuationCompleteness).filter(([, complete]) => !complete).map(([name]) => name);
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
        hasRoyalVault: externalIncomeRuntime.valid === true && Array.isArray(externalIncomeRuntime.vipItems) ? externalIncomeRuntime.vipItems.includes("vip_royal_vault") : null,
        nowMs: capturedAtMs
      });
      const crisisSolutionPreview = buildCrisisSolutionPlan(externalIncomeRuntime.activeCrisis);
      const crisisUiDryRun = inspectCrisisUiTargets(document, crisisSolutionPreview);
      const globalIncomeFactorPreview = buildGlobalIncomeFactorPreview(save, cardCashback, timedGameEffects, capturedAtMs, externalIncomeRuntime, runtimeSourceParameters);
      const basePassiveIncomeSnapshot = buildBasePassiveIncomeSnapshot(save, externalIncomeRuntime, PROJECT_CATALOGUE, runtimeSourceParameters);
      const effectivePassiveIncomeSnapshot = buildEffectivePassiveIncomeSnapshot({
        save,
        basePassive: basePassiveIncomeSnapshot,
        globalIncome: globalIncomeFactorPreview,
        timedEffects: timedGameEffects,
        starterBoost,
        financialPolicy: financialPolicySnapshot,
        externalRuntime: externalIncomeRuntime,
        catalogue: PROJECT_CATALOGUE,
        sourceParameters: runtimeSourceParameters,
        capturedAtMs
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
        readyVaultSlotCount: vaultSlots === null ? null : vaultSlots.filter((slot) => slot && slot.unlockAtMs > 0 && Date.now() >= slot.unlockAtMs).length,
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
      if (value === null || !Number.isFinite(value)) return "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D";
      return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
    }
    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[ch]);
    }
    function render(snapshot) {
      if (!state.panel) return;
      const el = state.panel;
      if (!snapshot) {
        el.querySelector("[data-status]").textContent = "\u0644\u0645 \u0623\u062A\u0645\u0643\u0646 \u0645\u0646 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u0645\u062D\u0644\u064A";
        el.querySelector("[data-metrics]").textContent = state.lastError || "\u0627\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0648\u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u062D\u0645\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0641\u0638.";
        return;
      }
      const age = snapshot.companyCacheAgeMs === null ? "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D" : Math.round(snapshot.companyCacheAgeMs / 1e3) + "\u062B";
      const missions = snapshot.dailyMissionProgress ? snapshot.dailyMissionProgress.claimedCount + "/5 \u0645\u0637\u0627\u0644\u0628\u0627\u062A\u060C " + snapshot.dailyMissionProgress.completedCount + "/5 \u0645\u0643\u062A\u0645\u0644\u0629" : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D";
      el.querySelector("[data-status]").textContent = state.running ? "\u0627\u0644\u0645\u0631\u0627\u0642\u0628\u0629 \u062A\u0639\u0645\u0644 \u2014 \u0642\u0631\u0627\u0621\u0629 \u0641\u0642\u0637" : "\u0645\u062A\u0648\u0642\u0641";
      el.querySelector("[data-metrics]").innerHTML = "<div>\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062A\u0635\u0641\u062D: <b>" + (snapshot.runtimeSignals.pageVisible === null ? "\u0627\u0644\u0638\u0647\u0648\u0631 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641" : snapshot.runtimeSignals.pageVisible ? "\u0638\u0627\u0647\u0631" : "\u0641\u064A \u0627\u0644\u062E\u0644\u0641\u064A\u0629") + "</b> \u2014 \u0627\u0644\u0634\u0628\u0643\u0629: <b>" + (snapshot.runtimeSignals.online === null ? "\u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641\u0629" : snapshot.runtimeSignals.online ? "\u0645\u062A\u0635\u0644 \u062D\u0633\u0628 \u0627\u0644\u0645\u062A\u0635\u0641\u062D" : "\u063A\u064A\u0631 \u0645\u062A\u0635\u0644") + "</b> \u2014 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629: <b>" + (snapshot.runtimeSignals.documentReady === null ? "\u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641" : snapshot.runtimeSignals.documentReady ? "\u062C\u0627\u0647\u0632" : "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644") + "</b></div><div>\u0627\u0644\u0647\u0648\u064A\u0629/\u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u0633\u062D\u0627\u0628\u064A/\u062D\u062F\u0627\u062B\u0629 \u062D\u0627\u0644\u0629 \u0627\u0644\u0644\u0639\u0628\u0629/\u0627\u0644\u0646\u0648\u0627\u0641\u0630 \u0627\u0644\u0645\u0646\u0628\u062B\u0642\u0629/\u0627\u0644\u0627\u0646\u0634\u063A\u0627\u0644: <b>\u063A\u064A\u0631 \u0645\u062A\u062D\u0642\u0642 \u0645\u0646\u0647\u0627</b></div><div>\u0633\u0644\u0627\u0645\u0629 \u0628\u0646\u064A\u0629 \u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u0645\u062D\u0644\u064A: <b>" + (snapshot.localSaveVerified ? "\u0635\u0627\u0644\u062D\u0629 \u0645\u0628\u062F\u0626\u064A\u0627\u064B" : "\u063A\u064A\u0631 \u0645\u0624\u0643\u062F\u0629") + "</b> \u2014 \u0647\u0630\u0627 \u0644\u0627 \u064A\u062B\u0628\u062A \u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0633\u062D\u0627\u0628\u0629 \u0623\u0648 \u0647\u0648\u064A\u0629 \u0627\u0644\u062D\u0633\u0627\u0628</div><div>\u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u0645\u062D\u0644\u064A: <b>\u0645\u0648\u062C\u0648\u062F</b> \u2014 \u0647\u0648\u064A\u0629 \u0627\u0644\u062D\u0633\u0627\u0628/\u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0633\u062D\u0627\u0628\u064A\u0629: <b>\u063A\u064A\u0631 \u0645\u062A\u062D\u0642\u0642 \u0645\u0646\u0647\u0645\u0627</b></div><div>\u0639\u0644\u0627\u0645\u0629 \u0645\u0627\u0644\u0643 \u0645\u062D\u0644\u064A\u0629: <b>" + (snapshot.localOwnerMarkerPresent === null ? "\u063A\u064A\u0631 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0642\u0631\u0627\u0621\u0629" : snapshot.localOwnerMarkerPresent ? "\u0645\u0648\u062C\u0648\u062F\u0629 (\u0644\u064A\u0633\u062A \u0625\u062B\u0628\u0627\u062A \u0647\u0648\u064A\u0629)" : "\u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629") + "</b></div><div>\u0627\u0644\u0631\u0635\u064A\u062F: <b>" + money(snapshot.balance) + " \u062C.\u0645</b></div><div>\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u062B\u0631\u0648\u0629 \u0627\u0644\u0645\u0631\u0635\u0648\u062F\u0629 (\u062A\u0642\u062F\u064A\u0631\u064A): <b>" + money(snapshot.estimatedNetWorth) + " \u062C.\u0645</b></div><div>\u0627\u0643\u062A\u0645\u0627\u0644 \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0623\u0635\u0648\u0644: <b>" + (snapshot.missingValuationComponents.length ? "\u0646\u0627\u0642\u0635: " + snapshot.missingValuationComponents.join("\u060C ") : "\u0643\u0644 \u0627\u0644\u0641\u0626\u0627\u062A \u0627\u0644\u0645\u0631\u0635\u0648\u062F\u0629 \u0645\u0643\u062A\u0645\u0644\u0629") + "</b></div><div>\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0643\u062A\u0633\u0628: <b>" + money(snapshot.totalEarned) + " \u062C.\u0645</b></div><div>\u0627\u0644\u062F\u062E\u0644 \u0627\u0644\u0633\u0644\u0628\u064A \u0627\u0644\u0645\u0633\u062C\u0644/\u062B: <b>" + money(snapshot.passivePerSec) + "</b></div><div>\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u062F\u062E\u0644 \u0627\u0644\u0633\u0644\u0628\u064A \u0642\u0628\u0644 \u0627\u0644\u0645\u0636\u0627\u0639\u0641\u0627\u062A/\u062B: <b>" + (snapshot.basePassiveIncomeSnapshot.valid ? money(snapshot.basePassiveIncomeSnapshot.basePassivePerSec) : "\u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629 \u2014 " + escapeHtml(snapshot.basePassiveIncomeSnapshot.reason)) + "</b></div><div>\u062A\u0641\u0635\u064A\u0644 \u0627\u0644\u0642\u0627\u0639\u062F\u0629: \u0645\u0634\u0627\u0631\u064A\u0639 \u0628\u0639\u062F \u0627\u0644\u062A\u0622\u0632\u0631 " + (snapshot.basePassiveIncomeSnapshot.valid ? money(snapshot.basePassiveIncomeSnapshot.projectIncomeAfterSynergyPerSec) : "\u2014") + " + \u062A\u0648\u0632\u064A\u0639\u0627\u062A \u0627\u0644\u0623\u0633\u0647\u0645 " + (snapshot.basePassiveIncomeSnapshot.valid ? money(snapshot.basePassiveIncomeSnapshot.companyStockDividendsPerSec) : "\u2014") + " + \u062A\u0648\u0632\u064A\u0639\u0627\u062A \u0627\u0644\u0634\u0631\u0643\u0627\u062A " + (snapshot.basePassiveIncomeSnapshot.valid ? money(snapshot.basePassiveIncomeSnapshot.externalCompanyDividendsPerSec) : "\u2014") + "</div><div>\u0627\u0644\u062F\u062E\u0644 \u0627\u0644\u0633\u0644\u0628\u064A \u0627\u0644\u0641\u0639\u0644\u064A \u0627\u0644\u0645\u062D\u0633\u0648\u0628/\u062B: <b>" + (snapshot.effectivePassiveIncomeSnapshot.valid ? money(snapshot.effectivePassiveIncomeSnapshot.effectivePassivePerSec) : "\u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644 \u2014 " + escapeHtml(snapshot.effectivePassiveIncomeSnapshot.reason)) + "</b> \u2014 \u0635\u0627\u0641\u064A \u0627\u0644\u062A\u062F\u0641\u0642 \u0628\u0639\u062F \u0627\u0644\u0636\u0631\u064A\u0628\u0629 \u0648\u0627\u0644\u062A\u0645\u0648\u064A\u0644: <b>" + (snapshot.effectivePassiveIncomeSnapshot.valid ? money(snapshot.effectivePassiveIncomeSnapshot.estimatedCashNetPerSec) : "\u2014") + "</b></div><div>\u062A\u0641\u0635\u064A\u0644 \u0627\u0644\u0645\u0636\u0627\u0639\u0641\u0627\u062A: " + (snapshot.effectivePassiveIncomeSnapshot.valid ? "\u0639\u0627\u0644\u0645\u064A \xD7" + snapshot.effectivePassiveIncomeSnapshot.globalIncomeMultiplier.toFixed(3) + " \u2014 \u0641\u062E\u0627\u0645\u0629 \xD7" + snapshot.effectivePassiveIncomeSnapshot.luxuryPassiveFactor.toFixed(3) + " \u2014 \u0645\u0633\u062A\u062B\u0645\u0631 +" + snapshot.effectivePassiveIncomeSnapshot.activeInvestorBonusPct + "% \u2014 auto-clicker " + money(snapshot.effectivePassiveIncomeSnapshot.autoClickerGrossPerSec) + "/\u062B \u2014 \u0636\u0631\u064A\u0628\u0629 \u062A\u0634\u063A\u064A\u0644 " + money(snapshot.effectivePassiveIncomeSnapshot.operatingCostPerSec) + "/\u062B" : "\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0643\u062A\u0645\u0627\u0644 \u0645\u062F\u062E\u0644\u0627\u062A \u0627\u0644\u062D\u0633\u0627\u0628") + "</div><div>\u0627\u0644\u0636\u063A\u0637\u0627\u062A: <b>" + money(snapshot.totalClicks) + "</b></div><div>\u0627\u0644\u062C\u0648\u0627\u0647\u0631: <b>" + money(snapshot.gems) + "</b> \u2014 \u0627\u0644\u0630\u0647\u0628: <b>" + money(snapshot.goldGrams) + " \u062C\u0645</b></div><div>\u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u064A\u0648\u0645\u064A\u0629: <b>" + missions + "</b></div><div>\u0627\u0644\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u064A\u0648\u0645\u064A\u0629: <b>" + (snapshot.dailyClaimAvailable === null ? "\u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641" : snapshot.dailyClaimAvailable ? "\u0645\u062A\u0627\u062D\u0629" : "\u062A\u0645 \u0627\u0633\u062A\u0644\u0627\u0645\u0647\u0627") + "</b> \u2014 \u0627\u0644\u0639\u062C\u0644\u0629: <b>" + (snapshot.wheelAvailable === null ? "\u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641" : snapshot.wheelAvailable ? "\u0645\u062A\u0627\u062D\u0629" : "\u062A\u0645 \u062A\u062F\u0648\u064A\u0631\u0647\u0627") + "</b></div><div>\u0627\u0644\u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0645\u0639\u0644\u0642\u0629: <b>" + (snapshot.pendingVaultCount === null ? "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D" : snapshot.pendingVaultCount) + "</b> \u2014 \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u062C\u0627\u0647\u0632\u0629: <b>" + (snapshot.readyVaultSlotCount === null ? "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D" : snapshot.readyVaultSlotCount + "/" + snapshot.vaultSlotCount) + "</b></div><div>Whale Pass: <b>" + (snapshot.whalePassActive === null ? "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D" : snapshot.whalePassActive ? "\u0646\u0634\u0637" : "\u063A\u064A\u0631 \u0646\u0634\u0637") + "</b></div><div>\u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0627\u0644\u0643\u0627\u0634: <b>" + snapshot.companies.length + "</b> \u2014 \u0623\u0647\u062F\u0627\u0641 \u063A\u064A\u0631 \u0645\u0645\u0644\u0648\u0643\u0629 \u0645\u0631\u0635\u0648\u062F\u0629: <b>" + snapshot.companyMarketCache.marketCandidateCount + "</b> (\u0639\u064A\u0646\u0629 \u063A\u064A\u0631 \u0643\u0627\u0645\u0644\u0629) \u2014 \u0639\u0645\u0631 \u0627\u0644\u0643\u0627\u0634: " + age + " \u2014 " + (snapshot.companyCacheFresh ? "\u062D\u062F\u064A\u062B" : "\u0642\u062F\u064A\u0645/\u063A\u064A\u0631 \u0645\u062A\u0627\u062D") + '</div><div style="color:#fbbf24">\u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u062B\u0631\u0648\u0629 \u062C\u0632\u0626\u064A\u061B \u0644\u0627 \u064A\u064F\u0633\u062A\u062E\u062F\u0645 \u0648\u062D\u062F\u0647 \u0644\u0627\u062A\u062E\u0627\u0630 \u0642\u0631\u0627\u0631 \u0645\u0627\u0644\u064A.</div><div>\u0645\u0639\u0627\u064A\u0646\u0629 \u0623\u0647\u0644\u064A\u0629 \u0627\u0644\u062A\u0631\u0642\u064A\u0627\u062A: <b>' + (snapshot.projectPurchasePreview.valid ? snapshot.projectPurchasePreview.candidates.filter((item) => item.valid && item.canBuy).length + "/" + snapshot.projectPurchasePreview.candidates.length + " \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0634\u0631\u0627\u0621 \u062D\u0633\u0628 \u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u0645\u062D\u0644\u064A" : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u2014 \u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629") + "</b> \u2014 \u0644\u0627 \u064A\u062A\u0645 \u0627\u0644\u0634\u0631\u0627\u0621</div><div>\u062F\u0641\u0639\u0629 \u0627\u0644\u0628\u062F\u0627\u064A\u0629: <b>" + (snapshot.starterBoost.valid ? snapshot.starterBoost.active ? "\u0646\u0634\u0637\u0629 \u2014 \u0636\u063A\u0637 \xD7" + snapshot.starterBoost.clickMultiplier + " / \u0633\u0644\u0628\u064A \xD7" + snapshot.starterBoost.passiveMultiplier + " (" + snapshot.starterBoost.remainingSec + "\u062B)" : "\u0627\u0646\u062A\u0647\u062A" : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u2014 \u0648\u0642\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u063A\u064A\u0631 \u0645\u0648\u062B\u0648\u0642") + "</b></div><div>\u062A\u0623\u062B\u064A\u0631\u0627\u062A \u0645\u0624\u0642\u062A\u0629: <b>" + ["feverUntil", "penaltyUntil", "bankFreezeUntil", "quizBoostUntil", "vipBoostUntil", "callBoostUntil", "wheelBoostUntil", "whalePassExpiresAtMs", "vaultBoost", "activeAuctionBuff"].map((key) => {
        const effect = snapshot.timedGameEffects.effects[key];
        return key + ": " + (effect.valid ? effect.active ? "\u0646\u0634\u0637" : "\u0645\u0646\u062A\u0647\u064D" : "\u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641");
      }).join(" \u2014 ") + "</b></div><div>\u0641\u0626\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0629/\u0627\u0644\u0643\u0627\u0634 \u0628\u0627\u0643: <b>" + (snapshot.cardCashback.valid ? snapshot.cardCashback.label + " \u2014 " + snapshot.cardCashback.cashbackRate * 100 + "% (\u0639\u0627\u0645\u0644 \xD7" + snapshot.cardCashback.cashbackFactor + ")" : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u2014 \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0643\u062A\u0633\u0628 \u063A\u064A\u0631 \u0645\u0648\u062B\u0648\u0642") + "</b></div><div>\u0639\u0627\u0645\u0644 \u0627\u0644\u062F\u062E\u0644: <b>" + (snapshot.globalIncomeFactorPreview.complete ? "\u0627\u0644\u0645\u0636\u0627\u0639\u0641 \u0627\u0644\u0645\u0631\u0635\u0648\u062F \xD7" + snapshot.globalIncomeFactorPreview.fullFactor.toFixed(4) : snapshot.globalIncomeFactorPreview.valid ? "\u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0645\u062D\u0644\u064A \xD7" + snapshot.globalIncomeFactorPreview.knownLocalFactor.toFixed(4) + " \u2014 VIP/\u0627\u0644\u0643\u0644\u0627\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u064A\u0646" : "\u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644 \u2014 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062D\u0644\u064A\u0629 \u0646\u0627\u0642\u0635\u0629") + "</b></div><div>\u0628\u0635\u0645\u0629 \u0645\u0635\u062F\u0631 \u0627\u0644\u0644\u0639\u0628\u0629: <b>" + (snapshot.sourceGuard ? escapeHtml(snapshot.sourceGuard.status) + " \u2014 " + (snapshot.sourceGuard.compatibility === "verified" ? "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0646\u0633\u062E\u0629 \u0645\u062B\u0628\u062A" : snapshot.sourceGuard.compatibility === "verified_dynamic" ? "\u062A\u063A\u064A\u0651\u0631\u062A \u0623\u0631\u0642\u0627\u0645 \u0648\u062A\u0645 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0628\u0646\u064A\u0629 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A" : "\u064A\u062D\u062A\u0627\u062C \u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0642\u0642") + " \u2014 " + escapeHtml(snapshot.sourceGuard.coverage || "\u062A\u063A\u0637\u064A\u0629 \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629") : "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0641\u062D\u0635 \u0628\u0639\u062F") + "</b></div><div>\u062A\u0648\u0627\u0641\u0642 \u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0628\u0648\u062A \u0645\u0639 \u0627\u0644\u0645\u0635\u062F\u0631: <b>" + snapshot.sourceAdapterCompatibility.verifiedCount + "/" + snapshot.sourceAdapterCompatibility.totalCount + "</b></div><div>\u0627\u0644\u062D\u062F \u0627\u0644\u0641\u0639\u0644\u064A \u0644\u0644\u0634\u0631\u0643\u0627\u062A: <b>" + (snapshot.companyCapacityState?.valid ? snapshot.companyCapacityState.maxOwnedCompanies + (snapshot.companyCapacityState.hasTycoonVip ? " (Tycoon VIP)" : " (\u0639\u0627\u062F\u064A)") : "\u063A\u064A\u0631 \u0645\u062A\u062D\u0642\u0642 \u2014 " + escapeHtml(snapshot.companyCapacityState?.reason || "unknown")) + "</b></div><div>\u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0627\u0644\u0627\u0642\u062A\u0635\u0627\u062F \u0627\u0644\u0645\u0642\u0631\u0648\u0621\u0629 \u0645\u0646 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0644\u0639\u0628\u0629: <b>" + (snapshot.sourceGuard?.economicParameters?.valid === true ? "\u0645\u0642\u0631\u0648\u0621\u0629 (" + snapshot.sourceGuard.economicParameters.parserVersion + ")" : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u2014 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0647\u0627 \u0645\u062A\u0648\u0642\u0641\u0629") + "</b></div><div>\u0643\u062A\u0627\u0644\u0648\u062C \u0622\u062B\u0627\u0631 \u0627\u0644\u0645\u0632\u0627\u062F\u0627\u062A: <b>" + (snapshot.sourceGuard?.auctionCatalogue?.valid === true ? snapshot.sourceGuard.auctionCatalogue.relicCount + "/10" : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u2014 \u064A\u062D\u062A\u0627\u062C \u062A\u062D\u0642\u0642") + "</b></div><div>\u0641\u062D\u0635 \u0627\u062E\u062A\u0644\u0627\u0641 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A: <b>" + (snapshot.sourceGuard?.sourceDrift ? escapeHtml(snapshot.sourceGuard.sourceDrift.status) + " \u2014 \u0645\u0646\u0627\u0637\u0642 \u062A\u062D\u062A\u0627\u062C \u0645\u0631\u0627\u062C\u0639\u0629: " + (snapshot.sourceGuard.sourceDrift.formulaInspection?.changedRegions?.length ?? "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D") : snapshot.sourceGuard?.baselineVerified ? "\u0644\u0627 \u064A\u0648\u062C\u062F \u0627\u062E\u062A\u0644\u0627\u0641 \u0639\u0646 \u062E\u0637 \u0627\u0644\u0623\u0633\u0627\u0633" : "\u0644\u0645 \u064A\u062D\u062A\u062C \u0641\u062D\u0635\u064B\u0627 \u0623\u0648 \u0644\u0645 \u064A\u062A\u0648\u0641\u0631 \u0645\u0635\u062F\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062D\u0644\u064A\u0644") + "</b></div><div>\u062A\u0642\u0631\u064A\u0631 \u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0645\u0644\u0641\u0627\u062A: <b>" + (snapshot.sourceGuard?.resourceRevalidation ? "\u0645\u0637\u0627\u0628\u0642 " + snapshot.sourceGuard.resourceRevalidation.counts.matched + " \u2014 \u0645\u062A\u063A\u064A\u0631 " + snapshot.sourceGuard.resourceRevalidation.counts.changed + " \u2014 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D " + snapshot.sourceGuard.resourceRevalidation.counts.unavailable + " \u2014 \u0644\u0645 \u064A\u064F\u062D\u0645\u0651\u0644 " + snapshot.sourceGuard.resourceRevalidation.counts.notObserved + " \u2014 \u0625\u0636\u0627\u0641\u064A \u0645\u062C\u0647\u0648\u0644 " + snapshot.sourceGuard.resourceRevalidation.counts.addedUnknown + " \u2014 \u0645\u0648\u0631\u062F \u0645\u0637\u0644\u0648\u0628 \u063A\u064A\u0631 \u0645\u0631\u0635\u0648\u062F " + snapshot.sourceGuard.resourceRevalidation.counts.requiredNotObserved : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D") + "</b></div><div>\u0645\u0644\u0641\u0627\u062A Vite \u0627\u0644\u062A\u0627\u0628\u0639\u0629: <b>" + (snapshot.sourceGuard?.dependencyInventory ? snapshot.sourceGuard.dependencyInventory.downloadedCount + "/" + snapshot.sourceGuard.dependencyInventory.detectedCount + " \u2014 \u0646\u0627\u0642\u0635 " + snapshot.sourceGuard.dependencyInventory.missingPaths.length : "\u063A\u064A\u0631 \u0645\u0643\u062A\u0634\u0641\u0629") + "</b></div><div>\u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A: <b>" + (snapshot.sourceGuard?.formulaProbeImpacts ? "\u0645\u0646\u0627\u0637\u0642 \u0645\u062A\u063A\u064A\u0631\u0629 " + snapshot.sourceGuard.formulaProbeImpacts.changedProbeIds.length + " \u2014 \u0645\u0646\u0627\u0637\u0642 \u063A\u064A\u0631 \u0645\u0631\u062A\u0628\u0637\u0629 " + snapshot.sourceGuard.formulaProbeImpacts.unmappedChangedProbeIds.length + " \u2014 \u0645\u062D\u0648\u0644\u0627\u062A \u0628\u0644\u0627 \u062A\u063A\u0637\u064A\u0629 \u0641\u062D\u0635 " + snapshot.sourceGuard.formulaProbeImpacts.adaptersWithoutProbeCoverage.length : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629") + "</b></div><div>\u0628\u064A\u0627\u0646\u0627\u062A VIP \u0648\u0627\u0644\u0643\u0644\u0627\u0646: <b>" + (snapshot.externalIncomeRuntime.valid ? "\u0645\u0642\u0631\u0648\u0621\u0629 \u0645\u0646 \u062D\u0627\u0644\u0629 React \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u2014 \u0627\u0644\u0643\u0644\u0627\u0646 +" + snapshot.externalIncomeRuntime.clanIncomePct + "% \u2014 Black VIP: " + (snapshot.externalIncomeRuntime.vipItems.includes("vip_black_card") ? "\u0646\u0639\u0645" : "\u0644\u0627") + " \u2014 Starter Crown: " + (snapshot.externalIncomeRuntime.vipItems.includes("vip_starter_crown") ? "\u0646\u0639\u0645" : "\u0644\u0627") : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 (" + escapeHtml(snapshot.externalIncomeRuntime.reason || "unknown") + ")") + "</b></div><div>\u0627\u0644\u0623\u0632\u0645\u0629 \u0627\u0644\u0646\u0634\u0637\u0629: <b>" + (snapshot.externalIncomeRuntime.activeCrisis?.valid ? snapshot.externalIncomeRuntime.activeCrisis.active ? escapeHtml(snapshot.externalIncomeRuntime.activeCrisis.crisis.type) + " \u2014 \u062E\u0637\u0629 \u0625\u0631\u0634\u0627\u062F\u064A\u0629 " + snapshot.crisisSolutionPreview.actions.length + " \u062E\u0637\u0648\u0629" + (snapshot.crisisSolutionPreview.canAutoSolve ? " \u2014 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062D\u0648\u064A\u0644 \u0644\u0627\u062D\u0642\u0627\u064B \u0625\u0644\u0649 \u062A\u0646\u0641\u064A\u0630" : " \u2014 \u062A\u062D\u062A\u0627\u062C \u062A\u0648\u0642\u064A\u062A\u0627\u064B \u0628\u0635\u0631\u064A\u0627\u064B") : "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0632\u0645\u0629 \u0646\u0634\u0637\u0629" : "\u0642\u0631\u0627\u0621\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u2014 " + escapeHtml(snapshot.externalIncomeRuntime.activeCrisis?.reason || "unknown")) + "</b></div><div>\u0641\u062D\u0635 \u0632\u0631 \u0627\u0644\u0623\u0632\u0645\u0629 (\u0628\u062F\u0648\u0646 \u0636\u063A\u0637): <b>" + escapeHtml(snapshot.crisisUiDryRun?.status || "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D") + " \u2014 \u0645\u0637\u0627\u0628\u0642\u0627\u062A: " + (snapshot.crisisUiDryRun?.matchedCount ?? 0) + "</b></div><div>\u0627\u0644\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629: <b>" + escapeHtml(snapshot.financialPolicy) + "</b></div><div>\u0645\u0636\u0627\u0639\u0641\u0627\u062A \u0627\u0644\u0633\u064A\u0627\u0633\u0629: <b>" + (snapshot.financialPolicySnapshot.valid ? "\u0636\u063A\u0637 \xD7" + snapshot.financialPolicySnapshot.clickMultiplier + " \u2014 \u0633\u0644\u0628\u064A \xD7" + snapshot.financialPolicySnapshot.passiveMultiplier + " \u2014 \u0636\u0631\u064A\u0628\u0629 \xD7" + snapshot.financialPolicySnapshot.taxMultiplier + (snapshot.financialPolicySnapshot.cooldownValid ? " \u2014 \u062A\u0628\u0631\u064A\u062F " + (snapshot.financialPolicySnapshot.cooldownActive ? snapshot.financialPolicySnapshot.cooldownRemainingSec + "\u062B" : "\u0645\u0646\u062A\u0647\u064D") : " \u2014 \u0627\u0644\u062A\u0628\u0631\u064A\u062F \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641") : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u2014 \u0627\u0644\u0633\u064A\u0627\u0633\u0629 \u063A\u064A\u0631 \u0645\u0648\u062B\u0648\u0642\u0629") + "</b></div><div>\u0622\u062E\u0631 \u0642\u0631\u0627\u0621\u0629: " + new Date(snapshot.capturedAt).toLocaleTimeString() + "</div>";
      const list = el.querySelector("[data-companies]");
      list.textContent = snapshot.companies.length ? snapshot.companies.map((c) => c.ticker + " \u2014 " + c.name + " | \u0645\u0648\u0638\u0641\u0648\u0646: " + (c.employees ?? "\u061F") + " | \u0635\u062D\u0629: " + (c.health ?? "\u061F") + "% | \u0625\u064A\u0631\u0627\u062F/\u062B: " + money(c.revenuePerSec) + (c.isBankrupt ? " | \u0645\u0641\u0644\u0633\u0629" : "")).join("\n") : "\u0644\u0627 \u062A\u0648\u062C\u062F \u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0627\u0644\u0643\u0627\u0634 \u0627\u0644\u0645\u062D\u0644\u064A.";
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
          available: false,
          status: "scan_failed",
          compatibility: "needs_revalidation",
          baselineVerified: false,
          reason: String(error?.message || error),
          capturedAtMs: Date.now()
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
        "position:fixed",
        "z-index:2147483647",
        "right:10px",
        "bottom:10px",
        "width:min(360px,calc(100vw - 20px))",
        "max-height:70vh",
        "overflow:auto",
        "background:#101827",
        "color:#f8fafc",
        "border:1px solid #475569",
        "border-radius:14px",
        "padding:12px",
        "font:13px/1.7 system-ui",
        "box-shadow:0 8px 30px #0008"
      ].join(";");
      panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <b>EGP Empire \u2014 Automation</b><span style="font-size:10px;color:#94a3b8">${VERSION}</span>
      </div>
      <div data-status style="color:#86efac;margin:6px 0">\u062C\u0627\u0647\u0632</div>
      <div data-metrics style="display:grid;gap:3px"></div>
      <hr style="border-color:#334155;margin:8px 0">
      <b>\u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u0645\u0631\u0635\u0648\u062F\u0629</b>
      <pre data-companies style="white-space:pre-wrap;overflow-wrap:anywhere;color:#cbd5e1"></pre>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button data-start>\u0628\u062F\u0621 \u0627\u0644\u0645\u0631\u0627\u0642\u0628\u0629</button>
        <button data-stop>\u0625\u064A\u0642\u0627\u0641</button>
        <button data-refresh>\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0622\u0646</button>
        <button data-source-export>\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0643\u0627\u0645\u0644 TXT</button>
        <button data-log-export>\u062A\u0635\u062F\u064A\u0631 \u0633\u062C\u0644 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 TXT</button>
        <button data-report-export>\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u062A\u0634\u062E\u064A\u0635 TXT</button>
        <button data-income-export>\u062A\u0642\u0631\u064A\u0631 \u0645\u0639\u0627\u064A\u0631\u0629 \u0627\u0644\u062F\u062E\u0644 TXT</button>
        <button data-close>\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0644\u0648\u062D\u0629</button>
      </div>
      <div style="font-size:10px;color:#fbbf24;margin-top:8px">
        \u0648\u0636\u0639 \u0645\u0631\u0627\u0642\u0628\u0629 \u0641\u0642\u0637: \u0644\u0627 \u064A\u0646\u0641\u0630 \u0646\u0642\u0631\u0627\u062A \u0623\u0648 \u0645\u0634\u062A\u0631\u064A\u0627\u062A \u0623\u0648 \u062A\u063A\u064A\u064A\u0631\u0627\u062A. \u062A\u0635\u062F\u064A\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u064A\u062D\u0641\u0638 \u0643\u0648\u062F JavaScript \u0643\u0645\u0627 \u0647\u0648 \u062F\u0648\u0646 \u062A\u0646\u0642\u064A\u062D\u061B \u0648\u0644\u0627 \u064A\u0635\u062F\u0651\u0631 \u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u0645\u062D\u0644\u064A \u0623\u0648 \u0627\u0644\u0643\u0648\u0643\u064A\u0632 \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0633\u0627\u0628.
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
        button.textContent = "\u062C\u0627\u0631\u064D \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0645\u0644\u0641\u0627\u062A...";
        try {
          const result = await diagnostics.exportGameSources();
          diagnostics.record("ui.source_export_button_completed", result);
          button.textContent = (result.isComplete ? "\u0627\u0643\u062A\u0645\u0644 " : "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u062C\u0632\u0626\u064A ") + result.includedCount + "/" + result.resourceCount + " \u0645\u0635\u062F\u0631 \u2014 " + result.files.length + " \u0645\u0644\u0641";
        } catch (error) {
          diagnostics.record("ui.source_export_button_failed", { message: error?.message || error }, "error");
          button.textContent = "\u0641\u0634\u0644 \u0627\u0644\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u2014 \u0631\u0627\u062C\u0639 \u0627\u0644\u0644\u0648\u062C";
        } finally {
          button.disabled = false;
        }
      };
      panel.querySelector("[data-log-export]").onclick = () => {
        try {
          diagnostics.exportLogs();
        } catch (error) {
          diagnostics.record("ui.log_export_failed", { message: error?.message || error }, "error");
        }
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
              adapters: snapshot.sourceAdapterCompatibility.adapters.map((item) => ({
                id: item.id,
                status: item.status,
                missingResources: item.missingResources,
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
                  changedRegions: sourceGuard.sourceDrift.formulaInspection.changedRegions.map((item) => ({
                    id: item.id,
                    label: item.label,
                    status: item.status,
                    missingPatterns: item.missingPatterns,
                    excerpt: item.excerpt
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
              adapters: snapshot.sourceAdapterCompatibility.adapters.map((item) => ({
                id: item.id,
                status: item.status,
                missingResources: item.missingResources
              }))
            } : null
          } });
        } catch (error) {
          diagnostics.record("ui.report_export_failed", { message: error?.message || error }, "error");
        }
      };
      panel.querySelector("[data-income-export]").onclick = () => {
        try {
          const snapshot = collect();
          const gameText = document.getElementById("root")?.innerText || "";
          const result = diagnostics.exportIncomeCalibration(snapshot, gameText);
          diagnostics.record("ui.income_calibration_export_completed", result);
          const button = panel.querySelector("[data-income-export]");
          button.textContent = "\u062A\u0645 \u062A\u0635\u062F\u064A\u0631 \u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u062F\u062E\u0644";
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
      state.sourceGuardTimer = window.setInterval(refreshSourceGuard, 6e4);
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
    const api2 = { start, stop, collect, status, diagnostics };
    window[KEY2] = api2;
    createPanel();
    collect();
    refreshSourceGuard();
    console.info("[EGP Automation] Observer installed. Read-only mode.", api2);
    return api2;
  }

  // automation/crisis-core.mjs
  var FAKE_INVOICES = /* @__PURE__ */ new Set([
    "\u062A\u062D\u0648\u064A\u0644 \u0644\u064A\u0644\u064A \u0644\u062D\u0633\u0627\u0628 \xAB\u0647\u0627\u0643\u0631_\u0645\u062C\u0647\u0648\u0644\xBB",
    "\u0641\u0627\u062A\u0648\u0631\u0629 \xAB\u0643\u0648\u0628\u0627\u064A\u0629 \u0634\u0627\u064A \u0628\u0640 40 \u0645\u0644\u064A\u0648\u0646\xBB",
    "\u0633\u062D\u0628 \u0643\u0627\u0634 \u0628\u062F\u0648\u0646 \u062A\u0648\u0642\u064A\u0639 \u0623\u0648 \u0631\u0642\u0645 \u0633\u0631\u064A",
    "\u0634\u0631\u0627\u0621 \xAB\u0623\u0631\u0636 \u0639\u0644\u0649 \u0643\u0648\u0643\u0628 \u0632\u062D\u0644\xBB \u0648\u0647\u0645\u064A\u0629",
    "\u0639\u0645\u0648\u0644\u0629 \xAB\u0645\u062D\u0641\u0638\u0629 \u0634\u0628\u062D\u064A\u0629\xBB \u063A\u064A\u0631 \u0645\u0633\u062C\u0644\u0629",
    "\u0641\u0627\u062A\u0648\u0631\u0629 \xAB\u0647\u0648\u0627\u0621 \u0645\u0639\u0644\u0628\xBB \u0628\u0627\u0633\u0645 \u0645\u0648\u0638\u0641 \u0645\u0632\u0648\u0631"
  ]);
  var AUDIT_ANSWERS = /* @__PURE__ */ new Map([
    ["\u0627\u0644\u0645\u0641\u062A\u0634 \u0627\u0644\u0645\u0627\u0644\u064A \u064A\u0637\u0644\u0628 \u0625\u062B\u0628\u0627\u062A \u0645\u0635\u062F\u0631 \u062A\u062F\u0641\u0642\u0627\u062A\u0643 \u0627\u0644\u0646\u0642\u062F\u064A\u0629 \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u0641\u0648\u0631\u0627\u064B:", "\u062A\u0642\u062F\u064A\u0645 \u0643\u0634\u0648\u0641 \u0627\u0644\u062A\u062F\u0627\u0648\u0644 \u0627\u0644\u0645\u0648\u062B\u0642\u0629 \u0648\u0641\u0648\u0627\u062A\u064A\u0631 \u0627\u0644\u0636\u0631\u0627\u0626\u0628 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629"],
    ["\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0631\u0627\u062C\u0639 \u0641\u062C\u0648\u0629 \u0641\u064A \u062A\u0642\u064A\u064A\u0645 \u0623\u0635\u0648\u0644\u0643 \u0627\u0644\u0623\u062C\u0646\u0628\u064A\u0629\u060C \u0645\u0627 \u0627\u0644\u062A\u0635\u0631\u0641 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064A \u0627\u0644\u0635\u062D\u064A\u062D\u061F", "\u0625\u0635\u062F\u0627\u0631 \u0645\u0644\u062D\u0642 \u062A\u0633\u0648\u064A\u0629 \u0645\u062D\u0627\u0633\u0628\u064A\u0629 \u0628\u0633\u0639\u0631 \u0627\u0644\u0635\u0631\u0641 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0644\u0628\u0646\u0643 \u0627\u0644\u0645\u0631\u0643\u0632\u064A"],
    ["\u0627\u0644\u0628\u0646\u0643 \u064A\u0637\u0644\u0628 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0627\u0645\u062A\u062B\u0627\u0644 \u0644\u0642\u0648\u0627\u0639\u062F \u0645\u0643\u0627\u0641\u062D\u0629 \u063A\u0633\u0644 \u0627\u0644\u0623\u0645\u0648\u0627\u0644 (KYC/AML):", "\u062A\u062D\u062F\u064A\u062B \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0633\u062C\u0644 \u0627\u0644\u062A\u062C\u0627\u0631\u064A \u0648\u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0636\u0631\u064A\u0628\u064A\u0629 \u0648\u0645\u0635\u062F\u0631 \u0627\u0644\u0623\u0631\u0628\u0627\u062D"],
    ["\u0645\u0637\u0644\u0648\u0628 \u062A\u0633\u0648\u064A\u0629 \u0636\u0631\u064A\u0628\u0629 \u0627\u0644\u0623\u0631\u0628\u0627\u062D \u0627\u0644\u0631\u0623\u0633\u0645\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0635\u0641\u0642\u0627\u062A \u0627\u0644\u0623\u0633\u0647\u0645 \u0627\u0644\u0631\u0627\u0628\u062D\u0629:", "\u0633\u062F\u0627\u062F \u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0642\u0631\u0631\u0629 \u0631\u0633\u0645\u064A\u0627\u064B \u0648\u0627\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0628\u0634\u0647\u0627\u062F\u0629 \u0628\u0631\u0627\u0621\u0629 \u0630\u0645\u0629 \u0645\u0627\u0644\u064A\u0629"]
  ]);
  var COLOR_WORDS = [
    ["\u0627\u0644\u0623\u0632\u0631\u0642", "blue"],
    ["\u0627\u0644\u0623\u062E\u0636\u0631", "green"],
    ["\u0627\u0644\u0623\u062D\u0645\u0631", "red"],
    ["\u0627\u0644\u0623\u0635\u0641\u0631", "yellow"]
  ];
  function parseSequenceOrder(labels = []) {
    return labels.map((item) => {
      const label = String(item?.label ?? item ?? "");
      const match = label.match(/^\s*([1-4])\s*[.．]/);
      return match ? { label, order: Number(match[1]) } : null;
    }).filter(Boolean).sort((a, b) => a.order - b.order);
  }
  function parseWireCutOrder(rule) {
    const text = String(rule || "");
    const safeInstruction = text.split(/،\s*(?:ولا|وتجنّب)|\s*[—-]\s*(?:ولا|واترك)/u)[0];
    const matches = [...safeInstruction.matchAll(/(?:السلك\s+)?(الأزرق|الأخضر|الأحمر|الأصفر)/gu)];
    const colors = matches.map((match) => COLOR_WORDS.find(([word]) => word === match[1])?.[1]).filter(Boolean);
    return [...new Set(colors)];
  }
  function isKnownFakeInvoice(label) {
    const text = String(label || "").trim();
    return FAKE_INVOICES.has(text) || [...FAKE_INVOICES].some((fake) => text.includes(fake));
  }
  function findAuditAnswer(prompt, choices = []) {
    const answer = AUDIT_ANSWERS.get(String(prompt || "").trim());
    if (!answer) return null;
    const index = choices.findIndex((choice) => String(choice?.label ?? choice).trim() === answer);
    return index >= 0 ? index : null;
  }
  function solveArithmetic(expression) {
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
  function matchNumericChoice(answer, choices = []) {
    const target = Number(answer);
    if (!Number.isFinite(target)) return null;
    const index = choices.findIndex((choice) => Number(String(choice).trim()) === target);
    return index >= 0 ? index : null;
  }
  function hasExplicitCrisisSuccess(text) {
    const value = String(text || "");
    return ["\u062A\u0645 \u0625\u062D\u0628\u0627\u0637", "\u0627\u062C\u062A\u064A\u0627\u0632 \u0627\u0644\u062A\u0641\u062A\u064A\u0634", "\u0641\u0643 \u062A\u062C\u0645\u064A\u062F \u0627\u0644\u0633\u064A\u0648\u0644\u0629", "\u0625\u0639\u0627\u062F\u0629 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0633\u064A\u0631\u0641\u0631\u0627\u062A", "\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0633\u0648\u0642 \u0628\u0646\u062C\u0627\u062D"].some((marker) => value.includes(marker));
  }
  function isCrisisSolverComplete(completedSteps, requiredSteps) {
    return Number.isInteger(completedSteps) && Number.isInteger(requiredSteps) && requiredSteps > 0 && completedSteps >= requiredSteps;
  }
  function verifyCrisisOutcome({ solverSuccess, stillOpen, explicitSuccess, explicitFailure }) {
    if (!solverSuccess || explicitFailure) return false;
    return stillOpen ? Boolean(explicitSuccess) : true;
  }
  function hasExplicitCrisisFailure(text) {
    return String(text || "").includes("\u0641\u0634\u0644 \u062D\u0644 \u0623\u0632\u0645\u0629 \u0637\u0627\u0631\u0626\u0629");
  }
  function isDrainChargeCompletionSafe(chargeBeforeTap) {
    return Number.isFinite(chargeBeforeTap) && chargeBeforeTap >= 95 && chargeBeforeTap <= 100;
  }

  // automation/crisis-adapter.mjs
  var CRISIS_TITLES = [
    "\u0647\u062C\u0645\u0629 \u0627\u062E\u062A\u0631\u0627\u0642 \u0645\u0634\u0641\u0651\u0631\u0629 \u0644\u0644\u0645\u062D\u0641\u0638\u0629",
    "\u062A\u062C\u0645\u064A\u062F \u0633\u064A\u0648\u0644\u0629 \u0637\u0627\u0631\u0626 \u0628\u0627\u0644\u062E\u0632\u064A\u0646\u0629",
    "\u0627\u0646\u0647\u064A\u0627\u0631 \u0644\u062D\u0638\u064A \u0645\u0641\u0627\u062C\u0626 \u0641\u064A \u0627\u0644\u0633\u0648\u0642",
    "\u0627\u0646\u0642\u0637\u0627\u0639 \u0643\u0647\u0631\u0628\u0627\u0621 \u0634\u0627\u0645\u0644 \u0639\u0646 \u0627\u0644\u0633\u064A\u0631\u0641\u0631\u0627\u062A",
    "\u0635\u064A\u062F \u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631 \u0627\u0644\u0645\u0632\u0648\u0651\u0631\u0629 \u0648\u0627\u0644\u0646\u0635\u0628",
    "\u062A\u0641\u0643\u064A\u0643 \u0641\u062E \u0627\u0644\u0633\u062D\u0628 \u0627\u0644\u0622\u0644\u064A \u0628\u0627\u0644\u062E\u0632\u064A\u0646\u0629",
    "\u0639\u062C\u0632 \u0637\u0627\u0631\u0626 \u0641\u064A \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0627\u0644\u0645\u062D\u0627\u0633\u0628",
    "\u0639\u0627\u0635\u0641\u0629 \u0641\u064A\u0631\u0648\u0633\u0627\u062A \u062A\u0636\u0631\u0628 \u062C\u062F\u0627\u0631 \u0627\u0644\u062D\u0645\u0627\u064A\u0629",
    "\u062A\u0641\u062A\u064A\u0634 \u0645\u0627\u0644\u064A \u0648\u0636\u0631\u064A\u0628\u064A \u0645\u0641\u0627\u062C\u0626"
  ];
  var COLOR_AR = { blue: "\u0627\u0644\u0623\u0632\u0631\u0642", green: "\u0627\u0644\u0623\u062E\u0636\u0631", red: "\u0627\u0644\u0623\u062D\u0645\u0631", yellow: "\u0627\u0644\u0623\u0635\u0641\u0631" };
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  function visible(element) {
    if (!element || !element.isConnected) return false;
    const rect = element.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return false;
    const style = getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity || 1) > 0;
  }
  function findCrisisRoot(documentRef) {
    const nodes = [...documentRef.querySelectorAll("h1,h2,h3,div,p,span")].filter((node) => visible(node) && CRISIS_TITLES.some((title) => (node.textContent || "").includes(title))).sort((a, b) => (a.textContent || "").length - (b.textContent || "").length);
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
    const button = [...root.querySelectorAll("button")].find((item) => visible(item) && predicate((item.textContent || "").trim(), item));
    if (!button) return false;
    if (eventType === "pointerdown") return pointerDown(button);
    button.click();
    return true;
  }
  function successVisible(root) {
    return Boolean(root?.isConnected) && hasExplicitCrisisSuccess(root.textContent || "");
  }
  async function solveCodeEntry(root) {
    const label = [...root.querySelectorAll("*")].find((node) => visible(node) && node.children.length === 0 && (node.textContent || "").includes("\u0631\u0645\u0632 \u0627\u0644\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0623\u0645\u0646\u064A \u0627\u0644\u0645\u0637\u0644\u0648\u0628"));
    if (!label?.parentElement) return false;
    const digits = [...label.parentElement.querySelectorAll("span")].map((node) => (node.textContent || "").trim()).filter((text) => /^\d$/.test(text)).slice(0, 5);
    if (digits.length !== 5) return false;
    for (let index = 0; index < digits.length; index++) {
      if (!clickButton(root, (text) => text === digits[index], "pointerdown")) return false;
      await sleep(90);
      if (!root.isConnected) return isCrisisSolverComplete(index + 1, digits.length);
    }
    await sleep(220);
    return isCrisisSolverComplete(digits.length, digits.length) && (!root.isConnected || successVisible(root));
  }
  async function solveSequence(root) {
    const buttons = [...root.querySelectorAll("button")].filter(visible);
    const steps = parseSequenceOrder(buttons.map((button) => ({ label: (button.textContent || "").trim() })));
    if (steps.length !== 4) return false;
    for (let index = 0; index < steps.length; index++) {
      const step = steps[index];
      if (!clickButton(root, (text) => text.startsWith(step.label), "click")) return false;
      await sleep(140);
      if (!root.isConnected) return isCrisisSolverComplete(index + 1, steps.length);
    }
    return isCrisisSolverComplete(steps.length, 4) && (!root.isConnected || successVisible(root));
  }
  async function solveTimingZone(root) {
    const green = [...root.querySelectorAll("div")].find((node) => String(node.className).includes("bg-emerald-500/55") && node.style.left && node.style.width && visible(node));
    const track = green?.parentElement;
    const indicator = track && [...track.querySelectorAll("div")].find((node) => String(node.className).includes("bg-amber-300") && visible(node));
    const button = [...root.querySelectorAll("button")].find((node) => visible(node) && (node.textContent || "").includes("\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0622\u0646"));
    if (!green || !indicator || !button) return false;
    const initialIndicatorX = indicator.getBoundingClientRect().left;
    await sleep(120);
    const movedIndicatorX = indicator.getBoundingClientRect().left;
    if (Math.abs(movedIndicatorX - initialIndicatorX) < 1) return false;
    const deadline = Date.now() + 1e4;
    let lastHits = -1;
    while (Date.now() < deadline && root.isConnected) {
      const hitText = (root.textContent || "").match(/تثبيتات ناجحة:\s*(\d+)\s*\//u);
      const hits = hitText ? Number(hitText[1]) : 0;
      if (hits >= 3) return true;
      if (hits !== lastHits) lastHits = hits;
      const zoneRect = green.getBoundingClientRect();
      const indicatorRect = indicator.getBoundingClientRect();
      const center = indicatorRect.left + indicatorRect.width / 2;
      if (center >= zoneRect.left + 2 && center <= zoneRect.right - 2) {
        pointerDown(button);
        await sleep(180);
        if (!root.isConnected) return hits >= 2;
        const nextText = (root.textContent || "").match(/تثبيتات ناجحة:\s*(\d+)\s*\//u);
        if (nextText && Number(nextText[1]) > hits) continue;
      }
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    const finalHits = (root.textContent || "").match(/تثبيتات ناجحة:\s*(\d+)\s*\//u);
    return Boolean(finalHits && Number(finalHits[1]) >= 3) || successVisible(root);
  }
  async function solveDrainCharge(root) {
    const buttonText = "\u0627\u0636\u063A\u0637 \u0628\u0633\u0631\u0639\u0629 \u0644\u0634\u062D\u0646 \u0627\u0644\u0645\u0648\u0644\u0651\u062F \u0625\u0644\u0649 100%";
    const button = [...root.querySelectorAll("button")].find((node) => visible(node) && (node.textContent || "").includes(buttonText));
    if (!button) return false;
    for (let i = 0; i < 20 && root.isConnected; i++) {
      const match = (root.textContent || "").match(/طاقة المولّد الاحتياطي[\s\S]{0,80}?(\d{1,3})%/u);
      const charge = match ? Number(match[1]) : null;
      if (charge !== null && charge >= 100) return true;
      if (!pointerDown(button)) return false;
      await sleep(85);
      if (!root.isConnected) return isDrainChargeCompletionSafe(charge);
    }
    await sleep(180);
    const finalCharge = (root.textContent || "").match(/طاقة المولّد الاحتياطي[\s\S]{0,80}?(\d{1,3})%/u);
    return Boolean(finalCharge && Number(finalCharge[1]) >= 100) || successVisible(root);
  }
  async function solveAudit(root) {
    for (let step = 0; step < 2 && root.isConnected; step++) {
      const prompts = [...root.querySelectorAll("p")].filter((node) => visible(node));
      const buttons = [...root.querySelectorAll("button")].filter(visible);
      const labels = buttons.map((button) => (button.textContent || "").trim());
      let index = null;
      for (const prompt of prompts) {
        index = findAuditAnswer((prompt.textContent || "").trim(), labels);
        if (index !== null) break;
      }
      if (index === null || !buttons[index]) return false;
      buttons[index].click();
      await sleep(240);
      if (!root.isConnected) return isCrisisSolverComplete(step + 1, 2);
    }
    return isCrisisSolverComplete(2, 2) && (!root.isConnected || successVisible(root));
  }
  async function solveFakeInvoices(root) {
    const targets = [...root.querySelectorAll("button")].filter((button) => visible(button) && isKnownFakeInvoice((button.textContent || "").trim()));
    if (targets.length !== 3) return false;
    for (let index = 0; index < targets.length; index++) {
      if (!root.isConnected) return false;
      targets[index].click();
      await sleep(140);
      if (!root.isConnected) return isCrisisSolverComplete(index + 1, targets.length);
    }
    await sleep(180);
    return isCrisisSolverComplete(targets.length, 3) && (!root.isConnected || successVisible(root));
  }
  async function solveWireCut(root) {
    const rule = [...root.querySelectorAll("*")].find((node) => visible(node) && node.children.length === 0 && (node.textContent || "").includes("\u0627\u0642\u0637\u0639 \u0627\u0644\u0633\u0644\u0643"));
    if (!rule) return false;
    const order = parseWireCutOrder(rule.textContent);
    if (order.length < 2 || order.length > 3) return false;
    for (let index = 0; index < order.length; index++) {
      const word = COLOR_AR[order[index]];
      if (!word || !clickButton(root, (text) => text.includes("\u0627\u0644\u0633\u0644\u0643 " + word), "click")) return false;
      await sleep(140);
      if (!root.isConnected) return isCrisisSolverComplete(index + 1, order.length);
    }
    return isCrisisSolverComplete(order.length, order.length) && (!root.isConnected || successVisible(root));
  }
  async function solveMath(root) {
    for (let step = 0; step < 2 && root.isConnected; step++) {
      const equationNode = [...root.querySelectorAll("div")].find((node) => visible(node) && String(node.className).includes("font-num") && String(node.className).includes("text-2xl") && /[+\-×÷*\/]/u.test(node.textContent || ""));
      if (!equationNode) return false;
      const expression = (equationNode.textContent || "").split("=")[0].trim();
      const answer = solveArithmetic(expression);
      if (answer === null) return false;
      const buttons = [...root.querySelectorAll("button")].filter(visible);
      const labels = buttons.map((button) => (button.textContent || "").trim());
      const index = matchNumericChoice(answer, labels);
      if (index === null || !buttons[index]) return false;
      buttons[index].click();
      await sleep(220);
      if (!root.isConnected) return isCrisisSolverComplete(step + 1, 2);
    }
    return isCrisisSolverComplete(2, 2) && (!root.isConnected || successVisible(root));
  }
  async function solveVirusPurge(root) {
    for (let wave = 0; wave < 2 && root.isConnected; wave++) {
      for (let tap = 0; tap < 5 && root.isConnected; tap++) {
        const virus = [...root.querySelectorAll("button")].find((button) => visible(button) && (button.textContent || "").includes("\u0641\u064A\u0631\u0648\u0633!"));
        if (!virus) break;
        pointerDown(virus);
        await sleep(110);
      }
      await sleep(250);
      if (!root.isConnected) return isCrisisSolverComplete(wave + 1, 2);
    }
    return isCrisisSolverComplete(2, 2) && (!root.isConnected || successVisible(root));
  }
  function detectMode(root) {
    const text = root.textContent || "";
    if (text.includes("\u0631\u0645\u0632 \u0627\u0644\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0623\u0645\u0646\u064A \u0627\u0644\u0645\u0637\u0644\u0648\u0628")) return "code_entry";
    if (text.includes("\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \u0627\u0644\u0622\u0646")) return "sequence";
    if (text.includes("\u062A\u062B\u0628\u064A\u062A\u0627\u062A \u0646\u0627\u062C\u062D\u0629")) return "timing_zone";
    if (text.includes("\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0648\u0644\u0651\u062F \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A")) return "drain_charge";
    if (text.includes("\u0641\u0648\u0627\u062A\u064A\u0631 \u0645\u0636\u0631\u0648\u0628\u0629 \u0645\u062A\u0628\u0642\u064A\u0629")) return "spot_fake";
    if (text.includes("\u0627\u0642\u0637\u0639 \u0627\u0644\u0633\u0644\u0643")) return "wire_cut";
    if (text.includes("\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0629")) return "math_shield";
    if (text.includes("\u0627\u0644\u0645\u0648\u062C\u0629") && text.includes("\u0641\u064A\u0631\u0648\u0633\u0627\u062A \u0628\u0627\u0642\u064A\u0629")) return "spam_purge";
    if (text.includes("\u0627\u0644\u0633\u0624\u0627\u0644") && text.includes("\u0645\u0646") && text.includes("\u0627\u0644\u0645\u0641\u062A\u0634 \u0627\u0644\u0645\u0627\u0644\u064A")) return "multi_choice";
    return null;
  }
  async function runCrisisOnce(documentRef = document) {
    const root = findCrisisRoot(documentRef);
    if (!root) return { detected: false, success: false, reason: "no_crisis" };
    await sleep(1100);
    if (!root.isConnected) return { detected: true, success: false, reason: "modal_closed_without_success_signal" };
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
    const baselineText = documentRef.body?.textContent || "";
    const success = await solver(root);
    const stillOpen = root.isConnected;
    const currentText = documentRef.body?.textContent || "";
    const explicitFailure = hasExplicitCrisisFailure(currentText) && !hasExplicitCrisisFailure(baselineText);
    const explicitSuccess = successVisible(root);
    const verified = verifyCrisisOutcome({
      solverSuccess: success,
      stillOpen,
      explicitSuccess,
      explicitFailure
    });
    return {
      detected: true,
      success: verified,
      mode,
      reason: verified ? stillOpen ? "explicit_success_signal" : "solver_completed_modal_closed" : explicitFailure ? "explicit_failure_signal" : !success ? "solver_incomplete" : !stillOpen ? "modal_closed_before_verified_completion" : "solver_uncertain"
    };
  }
  function installCrisisAdapter({
    documentRef = document,
    intervalMs = 250,
    onResult = () => {
    }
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

  // automation/decision-core.mjs
  var RISK = { low: 0, medium: 1, high: 2 };
  function finiteNonNegative2(value) {
    if (value === null || value === void 0 || typeof value === "boolean" || typeof value === "string" && value.trim() === "") return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }
  function selectNextAction(candidates, context = {}) {
    if (context.localOnlyMode === true) {
      const localBlocked = [];
      if (context.busy !== false) localBlocked.push("busy");
      if (context.pageVisible !== true) localBlocked.push("page_hidden");
      if (context.stateVerified !== true) localBlocked.push("game_state_unverified");
      if (context.activeModal !== false) localBlocked.push("modal_active");
      if (context.localSaveVerified !== true) localBlocked.push("local_save_unverified");
      const balance2 = finiteNonNegative2(context.balance);
      const reserve2 = finiteNonNegative2(context.reserve);
      const now2 = finiteNonNegative2(context.now ?? Date.now());
      const minimumNetValue2 = finiteNonNegative2(context.minimumNetValue ?? 0);
      if (balance2 === null || reserve2 === null || reserve2 > balance2) localBlocked.push("balance_or_reserve_unverified");
      if (now2 === null || minimumNetValue2 === null) localBlocked.push("planning_thresholds_unverified");
      if (localBlocked.length) return { action: null, blocked: localBlocked };
      const localCandidates = (Array.isArray(candidates) ? candidates : []).filter((candidate) => candidate && candidate.id && candidate.localOnly === true).filter((candidate) => candidate.excluded !== true).filter((candidate) => candidate.verified === true).filter((candidate) => candidate.preconditionsMet === true).filter((candidate) => candidate.requiresInternet === false).filter((candidate) => candidate.requiresAuth === false).filter((candidate) => candidate.requiresServerConfirm === false).filter((candidate) => {
        const cooldown = finiteNonNegative2(candidate.cooldownUntil);
        return cooldown !== null && cooldown <= now2;
      }).filter((candidate) => (RISK[candidate.risk || "high"] ?? RISK.high) <= (RISK[context.maxRisk || "low"] ?? RISK.low)).map((candidate) => {
        const spendAmount = finiteNonNegative2(candidate.spendAmount);
        const expectedNetValue = finiteNonNegative2(candidate.expectedNetValue);
        const priority = finiteNonNegative2(candidate.priority ?? 0);
        if (spendAmount === null || expectedNetValue === null || priority === null) return null;
        return { ...candidate, spendAmount, expectedNetValue, priority };
      }).filter(Boolean).filter((candidate) => candidate.spendAmount <= balance2 - reserve2).filter((candidate) => candidate.expectedNetValue > minimumNetValue2).sort((a, b) => b.priority - a.priority || b.expectedNetValue - a.expectedNetValue || a.spendAmount - b.spendAmount);
      return { action: localCandidates[0] || null, blocked: [] };
    }
    const blocked = [];
    if (context.busy !== false) blocked.push("busy");
    if (context.pageVisible !== true) blocked.push("page_hidden");
    if (context.online !== true) blocked.push("offline");
    if (context.persistenceReady !== true) blocked.push("persistence_unverified");
    if (context.stateVerified !== true) blocked.push("game_state_unverified");
    if (context.identityVerified !== true) blocked.push("account_identity_unverified");
    if (context.activeModal !== false) blocked.push("modal_active");
    const balance = finiteNonNegative2(context.balance);
    const reserve = finiteNonNegative2(context.reserve);
    const now = finiteNonNegative2(context.now ?? Date.now());
    const minimumNetValue = finiteNonNegative2(context.minimumNetValue ?? 0);
    if (balance === null || reserve === null || reserve > balance) blocked.push("balance_or_reserve_unverified");
    if (now === null || minimumNetValue === null) blocked.push("planning_thresholds_unverified");
    if (blocked.length) return { action: null, blocked };
    const maxRisk = RISK[context.maxRisk || "low"] ?? RISK.low;
    const spendable = balance - reserve;
    const eligible = (Array.isArray(candidates) ? candidates : []).filter((candidate) => candidate && candidate.id).filter((candidate) => candidate.excluded !== true).filter((candidate) => candidate.verified === true).filter((candidate) => candidate.preconditionsMet === true).filter((candidate) => {
      const cooldown = finiteNonNegative2(candidate.cooldownUntil);
      return cooldown !== null && cooldown <= now;
    }).filter((candidate) => (RISK[candidate.risk || "high"] ?? RISK.high) <= maxRisk).filter((candidate) => typeof candidate.requiresInternet === "boolean" && typeof candidate.requiresAuth === "boolean" && typeof candidate.requiresServerConfirm === "boolean").filter((candidate) => !candidate.requiresInternet || context.online === true).filter((candidate) => !candidate.requiresAuth || context.authenticated === true).filter((candidate) => !candidate.requiresServerConfirm || context.serverConfirmationAvailable === true).map((candidate) => {
      const spendAmount = finiteNonNegative2(candidate.spendAmount);
      const expectedNetValue = finiteNonNegative2(candidate.expectedNetValue);
      const priority = finiteNonNegative2(candidate.priority ?? 0);
      if (spendAmount === null || expectedNetValue === null || priority === null) return null;
      return { ...candidate, spendAmount, expectedNetValue, priority };
    }).filter(Boolean).filter((candidate) => candidate.spendAmount <= spendable).filter((candidate) => candidate.expectedNetValue > minimumNetValue).sort(
      (a, b) => b.priority - a.priority || b.expectedNetValue - a.expectedNetValue || a.spendAmount - b.spendAmount
    );
    return { action: eligible[0] || null, blocked: [] };
  }

  // automation/company-core.mjs
  var company_core_exports = {};
  __export(company_core_exports, {
    COMPANY_DIVIDEND_POLICIES: () => COMPANY_DIVIDEND_POLICIES,
    COMPANY_SECTORS: () => COMPANY_SECTORS,
    calculateCompanyContractExpectedValue: () => calculateCompanyContractExpectedValue,
    calculateCompanyDivisionUpgradeMarginalValue: () => calculateCompanyDivisionUpgradeMarginalValue,
    calculateCompanyEnhancementMarginalValue: () => calculateCompanyEnhancementMarginalValue,
    calculateCompanyFounderDividendPolicy: () => calculateCompanyFounderDividendPolicy,
    calculateCompanyFoundingValue: () => calculateCompanyFoundingValue,
    calculateCompanyHiringMarginalValue: () => calculateCompanyHiringMarginalValue,
    calculateCompanyMacroPhase: () => calculateCompanyMacroPhase,
    calculateCompanyMaintenanceMarginalValue: () => calculateCompanyMaintenanceMarginalValue,
    calculateCompanyOperatingSnapshot: () => calculateCompanyOperatingSnapshot,
    calculateCompanyStrategicDecisionValue: () => calculateCompanyStrategicDecisionValue,
    rankCompanyFoundingSectors: () => rankCompanyFoundingSectors
  });
  var COMPANY_SECTORS = Object.freeze([
    Object.freeze({ id: "food_retail", foundingCost: 4e5, initialSharePrice: 150, totalShares: 1e4, baseRevenuePerEmp: 420, payrollPerEmpPerMin: 10800 }),
    Object.freeze({ id: "tech_ai", foundingCost: 9e5, initialSharePrice: 320, totalShares: 1e4, baseRevenuePerEmp: 880, payrollPerEmpPerMin: 24500 }),
    Object.freeze({ id: "real_estate", foundingCost: 22e5, initialSharePrice: 680, totalShares: 1e4, baseRevenuePerEmp: 1550, payrollPerEmpPerMin: 4e4 }),
    Object.freeze({ id: "fintech", foundingCost: 48e5, initialSharePrice: 1350, totalShares: 1e4, baseRevenuePerEmp: 3100, payrollPerEmpPerMin: 82e3 }),
    Object.freeze({ id: "green_energy", foundingCost: 1e7, initialSharePrice: 2600, totalShares: 1e4, baseRevenuePerEmp: 6200, payrollPerEmpPerMin: 165e3 })
  ]);
  var MACRO_PHASES = Object.freeze([
    Object.freeze({ phase: "boom", revenueMult: 1.28 }),
    Object.freeze({ phase: "growth", revenueMult: 1.1 }),
    Object.freeze({ phase: "tight", revenueMult: 0.88 }),
    Object.freeze({ phase: "recession", revenueMult: 0.76 })
  ]);
  var HQ_REVENUE_BONUS = Object.freeze({ 1: 0, 2: 18, 3: 42, 4: 78, 5: 125 });
  var BRANCH_CATALOGUE = Object.freeze({
    new_cairo: { revenueBonusPct: 11, costMultiplier: 1.4 },
    alexandria: { revenueBonusPct: 14, costMultiplier: 2.8 },
    new_alamein: { revenueBonusPct: 18, costMultiplier: 5.8 },
    new_capital: { revenueBonusPct: 24, costMultiplier: 12 },
    dubai: { revenueBonusPct: 32, costMultiplier: 28 },
    riyadh: { revenueBonusPct: 42, costMultiplier: 60 }
  });
  var EXECUTIVE_COST_MULTIPLIER = Object.freeze({ cfo: 1.9, cto: 2.3, cmo: 2.1 });
  var HQ_COST_MULTIPLIER = Object.freeze({ 2: 2, 3: 6.2, 4: 18, 5: 52 });
  var CORPORATE_CONTRACTS = Object.freeze({
    local_supply: {
      minEmployees: 3,
      minProductLv: 1,
      minHealth: 55,
      capitalShareMult: 65,
      durationSec: 120,
      payoutMult: 1.22,
      treasurySharePct: 25,
      shareBumpPct: 3,
      baseRiskPct: 16
    },
    regional_project: {
      minEmployees: 12,
      minProductLv: 3,
      minHealth: 65,
      capitalShareMult: 140,
      durationSec: 240,
      payoutMult: 1.38,
      treasurySharePct: 38,
      shareBumpPct: 5,
      baseRiskPct: 26
    },
    sovereign_mega_tender: {
      minEmployees: 28,
      minProductLv: 5,
      minHealth: 75,
      capitalShareMult: 260,
      durationSec: 360,
      payoutMult: 1.58,
      treasurySharePct: 50,
      shareBumpPct: 8,
      baseRiskPct: 36
    }
  });
  var CONTRACT_EXECUTIVE_EFFECTS = Object.freeze({
    cfo: { payoutBonusPct: 15, riskReductionPct: 4, speedBonusPct: 0 },
    cto: { payoutBonusPct: 5, riskReductionPct: 10, speedBonusPct: 0 },
    cmo: { payoutBonusPct: 10, riskReductionPct: 0, speedBonusPct: 20 }
  });
  var STRATEGIC_DECISIONS = Object.freeze({
    rd_sprint: { costShareMult: 120, durationSec: 180, cooldownSec: 240, revenueBoostPct: 24, healthDelta: 5 },
    viral_marketing: { costShareMult: 165, durationSec: 120, cooldownSec: 210, revenueBoostPct: 38, healthDelta: 2 },
    expansion_deal: { costShareMult: 240, durationSec: 240, cooldownSec: 330, revenueBoostPct: 30, healthDelta: 6 }
  });
  var EXECUTIVE_EFFECTS = Object.freeze({
    cfo: { revenueBonusPct: 0, payrollDiscountPct: 22 },
    cto: { revenueBonusPct: 20, payrollDiscountPct: 0 },
    cmo: { revenueBonusPct: 8, payrollDiscountPct: 0 }
  });
  var DECISION_REVENUE_BONUS = Object.freeze({
    rd_sprint: 24,
    viral_marketing: 38,
    expansion_deal: 30
  });
  var MAX_NET_PROFIT_PER_SEC = 15e5;
  function finiteNonNegative3(value) {
    if (value === null || value === void 0 || typeof value === "boolean" || typeof value === "string" && value.trim() === "") return null;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }
  function calculateCompanyMacroPhase(sectorId, nowMs = Date.now()) {
    const sectorIndex = COMPANY_SECTORS.findIndex((sector) => sector.id === sectorId);
    const now = Number(nowMs);
    if (sectorIndex < 0 || !Number.isFinite(now) || now < 0) return null;
    const bucket = Math.floor(now / 9e5);
    const phaseIndex = (bucket * 3 + sectorIndex * 5 + ((bucket ^ sectorIndex * 7) & 3)) % 4;
    const phase = MACRO_PHASES[Math.abs(phaseIndex) % MACRO_PHASES.length];
    return {
      sectorId,
      bucket,
      phase: phase.phase,
      revenueMult: phase.revenueMult,
      nextShiftInSec: Math.max(1, Math.ceil(((bucket + 1) * 9e5 - now) / 1e3))
    };
  }
  function calculateEffectiveCompanyHealth(company, nowMs) {
    if (company.isBankrupt === true) return 0;
    const rawHealth = Number.isFinite(company.healthScore) ? Math.max(0, Math.min(100, company.healthScore)) : 85;
    const maintainedAt = finiteNonNegative3(company.lastMaintainedAtMs) || finiteNonNegative3(company.updatedAtMs) || nowMs;
    const elapsedHours = Math.max(0, (nowMs - maintainedAt) / 36e5);
    const decay = Math.floor(elapsedHours / 6) * 4;
    if (decay <= 0) return rawHealth;
    return Math.max(Math.min(rawHealth, 20), rawHealth - decay);
  }
  function calculateEnhancementEffects(enhancements, nowMs) {
    const hqLevel = Number.isInteger(enhancements.hqLevel) ? enhancements.hqLevel : 1;
    if (hqLevel < 1 || hqLevel > 5) return null;
    const hqBonus = HQ_REVENUE_BONUS[hqLevel];
    const branchBonus = Array.isArray(enhancements.branches) ? enhancements.branches.reduce((sum, id) => sum + (BRANCH_CATALOGUE[id]?.revenueBonusPct || 0), 0) : 0;
    const executives = Array.isArray(enhancements.executives) ? enhancements.executives : [];
    let executiveRevenueBonus = 0;
    let payrollDiscountPct = 0;
    for (const role of executives) {
      const effect = EXECUTIVE_EFFECTS[role];
      if (effect) {
        executiveRevenueBonus += effect.revenueBonusPct;
        payrollDiscountPct += effect.payrollDiscountPct;
      }
    }
    let decisionBonus = 0;
    const decision = enhancements.activeDecision;
    if (decision && finiteNonNegative3(decision.expiresAtMs) > nowMs) {
      decisionBonus = DECISION_REVENUE_BONUS[decision.type] || 0;
    }
    return {
      revenueMult: 1 + (hqBonus + branchBonus + executiveRevenueBonus + decisionBonus) / 100,
      payrollDiscountPct: Math.min(40, payrollDiscountPct),
      hqBonusPct: hqBonus,
      branchesBonusPct: branchBonus,
      executiveBonusPct: executiveRevenueBonus,
      decisionBonusPct: decisionBonus
    };
  }
  function calculateCompanyOperatingSnapshot({
    company,
    enhancements = {},
    nowMs = Date.now()
  } = {}) {
    if (!company || typeof company !== "object" || Array.isArray(company)) return null;
    const now = Number(nowMs);
    if (!Number.isFinite(now) || now < 0) return null;
    const sector = COMPANY_SECTORS.find((item) => item.id === company.sectorId);
    if (!sector) return null;
    const employees = finiteNonNegative3(company.employees);
    const productLv = finiteNonNegative3(company.productLv);
    const marketingLv = finiteNonNegative3(company.marketingLv);
    const efficiencyLv = finiteNonNegative3(company.efficiencyLv);
    if ([employees, productLv, marketingLv, efficiencyLv].some((value) => value === null)) return null;
    const macro = calculateCompanyMacroPhase(company.sectorId, now);
    const effectiveHealth = calculateEffectiveCompanyHealth(company, now);
    const enhancementEffects = calculateEnhancementEffects(enhancements, now);
    if (!macro || !enhancementEffects) return null;
    if (company.isBankrupt === true) {
      return {
        sectorId: company.sectorId,
        macro,
        effectiveHealth: 0,
        enhancementEffects,
        grossRevenuePerSec: 0,
        payrollPerSec: 0,
        netProfitPerSec: 0,
        marginPct: 0,
        payrollRatioPct: 0
      };
    }
    const employeeFactor = Math.max(1, employees) ** 0.78;
    const productMarketingFactor = 1 + Math.max(0, productLv - 1) * 0.14 + Math.max(0, marketingLv - 1) * 0.11;
    const healthFactor = Math.max(0.2, effectiveHealth / 100);
    const grossRevenuePerSec = Math.round(
      employeeFactor * sector.baseRevenuePerEmp * productMarketingFactor * healthFactor * enhancementEffects.revenueMult * macro.revenueMult
    );
    const efficiencyPayrollFactor = Math.max(0.42, 1 - Math.max(0, efficiencyLv - 1) * 0.07);
    const executivePayrollFactor = Math.max(0.55, 1 - enhancementEffects.payrollDiscountPct / 100);
    const payrollPerSec = Math.round(
      Math.max(1, employees) * (sector.payrollPerEmpPerMin / 60) * efficiencyPayrollFactor * executivePayrollFactor
    );
    const netProfitPerSec = Math.min(
      MAX_NET_PROFIT_PER_SEC,
      Math.max(Math.round(grossRevenuePerSec * 0.12), grossRevenuePerSec - payrollPerSec)
    );
    const marginPct = grossRevenuePerSec > 0 ? Math.max(12, Math.min(92, Math.round(netProfitPerSec / grossRevenuePerSec * 100))) : 0;
    const payrollRatioPct = grossRevenuePerSec > 0 ? Math.min(120, Math.round(payrollPerSec / grossRevenuePerSec * 100)) : 0;
    return {
      sectorId: company.sectorId,
      macro,
      effectiveHealth,
      enhancementEffects,
      grossRevenuePerSec,
      payrollPerSec,
      netProfitPerSec,
      marginPct,
      payrollRatioPct
    };
  }
  function calculateCompanyHiringMarginalValue({
    company,
    enhancements = {},
    requestedCount,
    hasTycoonVip = false,
    balance,
    reserve = 0,
    nowMs = Date.now()
  } = {}) {
    const count = Number(requestedCount);
    const cash = finiteNonNegative3(balance);
    const cashReserve = finiteNonNegative3(reserve);
    if (!company || !Number.isInteger(count) || count <= 0 || typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null) return null;
    const sector = COMPANY_SECTORS.find((item) => item.id === company.sectorId);
    const currentEmployees = finiteNonNegative3(company.employees);
    if (!sector || currentEmployees === null || currentEmployees + count > 1e4) return null;
    const before = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs });
    const after = calculateCompanyOperatingSnapshot({
      company: { ...company, employees: currentEmployees + count },
      enhancements,
      nowMs
    });
    if (!before || !after) return null;
    const costEmployeeBase = Math.max(1, currentEmployees);
    const scale = 1 + costEmployeeBase * 0.18 + Math.min(costEmployeeBase, 2500) ** 1.38 * 0.045;
    const vipFactor = hasTycoonVip ? 0.65 : 1;
    const cost = Math.round(sector.payrollPerEmpPerMin * count * 1.55 * scale * vipFactor);
    const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
    const spendable = Math.max(0, cash - cashReserve);
    const affordable = cost <= spendable;
    const paybackSeconds2 = marginalNetPerSec > 0 ? cost / marginalNetPerSec : null;
    return {
      cost,
      requestedCount: count,
      beforeNetProfitPerSec: before.netProfitPerSec,
      afterNetProfitPerSec: after.netProfitPerSec,
      marginalNetPerSec,
      paybackSeconds: paybackSeconds2,
      affordable,
      spendable,
      eligible: affordable && marginalNetPerSec > 0,
      macroPhase: before.macro.phase,
      macroRevenueMultiplier: before.macro.revenueMult,
      macroShiftInSec: before.macro.nextShiftInSec,
      paybackBasis: "current_macro_phase_only",
      effectiveHealth: before.effectiveHealth
    };
  }
  function calculateCompanyDivisionUpgradeMarginalValue({
    company,
    enhancements = {},
    divisionKey,
    hasTycoonVip = false,
    balance,
    reserve = 0,
    nowMs = Date.now()
  } = {}) {
    const allowed = ["productLv", "marketingLv", "efficiencyLv", "legalLv"];
    const cash = finiteNonNegative3(balance);
    const cashReserve = finiteNonNegative3(reserve);
    if (!company || !allowed.includes(divisionKey) || company.isBankrupt === true || typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null) return null;
    const sector = COMPANY_SECTORS.find((item) => item.id === company.sectorId);
    const currentLevel = finiteNonNegative3(company[divisionKey]);
    const healthScore = finiteNonNegative3(company.healthScore);
    if (!sector || currentLevel === null || !Number.isInteger(currentLevel) || currentLevel < 1 || currentLevel >= 50 || healthScore === null || healthScore > 100) return null;
    const before = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs });
    if (!before) return null;
    const healthDelta = divisionKey === "legalLv" ? 6 : 2;
    const nextCompany = {
      ...company,
      [divisionKey]: currentLevel + 1,
      healthScore: Math.min(100, healthScore + healthDelta)
    };
    const after = calculateCompanyOperatingSnapshot({
      company: nextCompany,
      enhancements,
      nowMs
    });
    if (!after) return null;
    const vipFactor = hasTycoonVip ? 0.65 : 1;
    const cost = Math.round(
      sector.foundingCost * 0.28 * 1.66 ** Math.max(0, currentLevel - 1) * vipFactor
    );
    const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
    const spendable = Math.max(0, cash - cashReserve);
    const affordable = cost <= spendable;
    return {
      divisionKey,
      currentLevel,
      nextLevel: currentLevel + 1,
      cost,
      beforeNetProfitPerSec: before.netProfitPerSec,
      afterNetProfitPerSec: after.netProfitPerSec,
      marginalNetPerSec,
      paybackSeconds: marginalNetPerSec > 0 ? cost / marginalNetPerSec : null,
      affordable,
      spendable,
      eligible: affordable && marginalNetPerSec > 0,
      healthDelta,
      macroPhase: before.macro.phase,
      macroRevenueMultiplier: before.macro.revenueMult,
      macroShiftInSec: before.macro.nextShiftInSec,
      paybackBasis: "current_macro_phase_only"
    };
  }
  function calculateCompanyMaintenanceMarginalValue({
    company,
    enhancements = {},
    hasTycoonVip = false,
    balance,
    reserve = 0,
    nowMs = Date.now()
  } = {}) {
    const cash = finiteNonNegative3(balance);
    const cashReserve = finiteNonNegative3(reserve);
    if (!company || company.isBankrupt === true || typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null) return null;
    const revenuePerSec = finiteNonNegative3(company.revenuePerSec);
    const sharePrice = finiteNonNegative3(company.sharePrice);
    const healthScore = finiteNonNegative3(company.healthScore);
    if (revenuePerSec === null || sharePrice === null || healthScore === null || healthScore > 100) return null;
    const before = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs });
    if (!before) return null;
    if (before.effectiveHealth >= 99 && healthScore >= 99) {
      return {
        cost: 0,
        needsMaintenance: false,
        marginalNetPerSec: 0,
        paybackSeconds: null,
        affordable: true,
        eligible: false,
        reason: "company_already_healthy"
      };
    }
    const healthDeficitFactor = Math.max(5, 100 - before.effectiveHealth) / 100;
    const cost = Math.max(
      25e3,
      Math.round((revenuePerSec * 12 + sharePrice * 18) * healthDeficitFactor)
    );
    const after = calculateCompanyOperatingSnapshot({
      company: {
        ...company,
        healthScore: 100,
        lastMaintainedAtMs: Number(nowMs),
        updatedAtMs: Number(nowMs)
      },
      enhancements,
      nowMs
    });
    if (!after) return null;
    const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
    const spendable = Math.max(0, cash - cashReserve);
    const affordable = cost <= spendable;
    return {
      cost,
      needsMaintenance: true,
      beforeEffectiveHealth: before.effectiveHealth,
      afterEffectiveHealth: after.effectiveHealth,
      beforeNetProfitPerSec: before.netProfitPerSec,
      afterNetProfitPerSec: after.netProfitPerSec,
      marginalNetPerSec,
      paybackSeconds: marginalNetPerSec > 0 ? cost / marginalNetPerSec : null,
      affordable,
      spendable,
      eligible: affordable && marginalNetPerSec > 0,
      macroPhase: before.macro.phase,
      macroRevenueMultiplier: before.macro.revenueMult,
      macroShiftInSec: before.macro.nextShiftInSec,
      paybackBasis: "current_macro_phase_only"
    };
  }
  var COMPANY_DIVIDEND_POLICIES = Object.freeze({
    growth: Object.freeze({ founderPayoutRate: 0.42, publicDividendRate: 0.16 }),
    balanced: Object.freeze({ founderPayoutRate: 0.56, publicDividendRate: 0.24 }),
    generous: Object.freeze({ founderPayoutRate: 0.7, publicDividendRate: 0.32 })
  });
  function calculateCompanyFounderDividendPolicy({
    companyProfitPerSec,
    founderShares,
    totalShares,
    currentPolicy = "balanced",
    hostileControl = false
  } = {}) {
    const profit = finiteNonNegative3(companyProfitPerSec);
    const ownedShares = finiteNonNegative3(founderShares);
    const issuedShares = finiteNonNegative3(totalShares);
    if (profit === null || ownedShares === null || issuedShares === null || issuedShares < 100 || ownedShares > issuedShares || typeof hostileControl !== "boolean" || !Object.hasOwn(COMPANY_DIVIDEND_POLICIES, currentPolicy)) return null;
    const founderShareRatio = Math.min(0.4, ownedShares / Math.max(100, issuedShares));
    const scenarios = Object.entries(COMPANY_DIVIDEND_POLICIES).map(([policy, rates]) => {
      const directFounderPayoutPerSec = profit * rates.founderPayoutRate * (hostileControl ? 0.7 : 1);
      const founderShareDividendPerSec = profit * rates.publicDividendRate * founderShareRatio;
      return {
        policy,
        founderPayoutRate: rates.founderPayoutRate,
        publicDividendRate: rates.publicDividendRate,
        directFounderPayoutPerSec,
        founderShareDividendPerSec,
        totalFounderCashflowPerSec: directFounderPayoutPerSec + founderShareDividendPerSec
      };
    });
    const current = scenarios.find((item) => item.policy === currentPolicy);
    return {
      currentPolicy,
      founderShareRatio,
      hostileControl,
      basis: "founder_cashflow_only",
      scenarios: scenarios.map((item) => ({
        ...item,
        deltaVsCurrentPerSec: item.totalFounderCashflowPerSec - current.totalFounderCashflowPerSec
      }))
    };
  }
  function calculateCompanyEnhancementMarginalValue({
    company,
    enhancements = {},
    enhancementType,
    enhancementId,
    hasTycoonVip = false,
    balance,
    reserve = 0,
    nowMs = Date.now()
  } = {}) {
    const cash = finiteNonNegative3(balance);
    const cashReserve = finiteNonNegative3(reserve);
    if (!company || company.isBankrupt === true || typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null) return null;
    const sector = COMPANY_SECTORS.find((item) => item.id === company.sectorId);
    const healthScore = finiteNonNegative3(company.healthScore);
    if (!sector || healthScore === null || healthScore > 100) return null;
    const nextEnhancements = {
      ...enhancements,
      branches: Array.isArray(enhancements.branches) ? [...enhancements.branches] : [],
      executives: Array.isArray(enhancements.executives) ? [...enhancements.executives] : []
    };
    let costMultiplier = null;
    let healthDelta = 0;
    let nextLevel = null;
    if (enhancementType === "hq") {
      const currentLevel = Number.isInteger(enhancements.hqLevel) ? enhancements.hqLevel : 1;
      nextLevel = currentLevel + 1;
      costMultiplier = HQ_COST_MULTIPLIER[nextLevel];
      if (!costMultiplier) return null;
      nextEnhancements.hqLevel = nextLevel;
      healthDelta = 8;
    } else if (enhancementType === "branch") {
      const branch = BRANCH_CATALOGUE[enhancementId];
      if (!branch || nextEnhancements.branches.includes(enhancementId)) return null;
      costMultiplier = branch.costMultiplier;
      nextEnhancements.branches.push(enhancementId);
      healthDelta = 5;
    } else if (enhancementType === "executive") {
      costMultiplier = EXECUTIVE_COST_MULTIPLIER[enhancementId];
      if (!costMultiplier || nextEnhancements.executives.includes(enhancementId) || nextEnhancements.executives.length >= 3) return null;
      nextEnhancements.executives.push(enhancementId);
      healthDelta = 5;
    } else {
      return null;
    }
    const before = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs });
    const after = calculateCompanyOperatingSnapshot({
      company: { ...company, healthScore: Math.min(100, healthScore + healthDelta) },
      enhancements: nextEnhancements,
      nowMs
    });
    if (!before || !after) return null;
    const vipFactor = hasTycoonVip ? 0.65 : 1;
    const cost = Math.round(sector.foundingCost * costMultiplier * vipFactor);
    const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
    const spendable = Math.max(0, cash - cashReserve);
    const affordable = cost <= spendable;
    return {
      enhancementType,
      enhancementId: enhancementId || null,
      nextLevel,
      cost,
      beforeNetProfitPerSec: before.netProfitPerSec,
      afterNetProfitPerSec: after.netProfitPerSec,
      marginalNetPerSec,
      paybackSeconds: marginalNetPerSec > 0 ? cost / marginalNetPerSec : null,
      affordable,
      spendable,
      eligible: affordable && marginalNetPerSec > 0,
      automationEligible: false,
      persistenceClass: "best_effort_hold",
      healthDelta,
      macroPhase: before.macro.phase,
      macroRevenueMultiplier: before.macro.revenueMult,
      macroShiftInSec: before.macro.nextShiftInSec,
      paybackBasis: "current_macro_phase_only"
    };
  }
  function calculateCompanyStrategicDecisionValue({
    company,
    enhancements = {},
    decisionId,
    hasTycoonVip = false,
    balance,
    reserve = 0,
    nowMs = Date.now()
  } = {}) {
    const decision = STRATEGIC_DECISIONS[decisionId];
    const cash = finiteNonNegative3(balance);
    const cashReserve = finiteNonNegative3(reserve);
    const now = Number(nowMs);
    const sharePrice = finiteNonNegative3(company?.sharePrice);
    if (!company || !enhancements || typeof enhancements !== "object" || Array.isArray(enhancements) || company.isBankrupt === true || !decision || typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null || !Number.isFinite(now) || now < 0 || sharePrice === null) return null;
    const active = enhancements.activeDecision;
    const activeExpiry = finiteNonNegative3(active?.expiresAtMs);
    const cooldownUntil = finiteNonNegative3(enhancements.decisionCooldownUntilMs) || 0;
    if (active && activeExpiry !== null && activeExpiry > now || cooldownUntil > now) return null;
    const durationMs = decision.durationSec * 1e3;
    const expiresAtMs = now + durationMs;
    const beforeEnhancements = { ...enhancements };
    const afterEnhancements = {
      ...enhancements,
      activeDecision: { type: decisionId, startedAtMs: now, expiresAtMs }
    };
    const healthScore = finiteNonNegative3(company.healthScore);
    if (healthScore === null || healthScore > 100) return null;
    const beforeCompany = company;
    const afterCompany = {
      ...company,
      healthScore: Math.min(100, healthScore + decision.healthDelta)
    };
    let cursor = now;
    let timeWeightedMarginalCashflow = 0;
    const segments = [];
    while (cursor < expiresAtMs) {
      const bucket = Math.floor(cursor / 9e5);
      const segmentEnd = Math.min(expiresAtMs, (bucket + 1) * 9e5);
      const segmentSeconds = (segmentEnd - cursor) / 1e3;
      const midpoint = cursor + (segmentEnd - cursor) / 2;
      const before = calculateCompanyOperatingSnapshot({
        company: beforeCompany,
        enhancements: beforeEnhancements,
        nowMs: midpoint
      });
      const after = calculateCompanyOperatingSnapshot({
        company: afterCompany,
        enhancements: afterEnhancements,
        nowMs: midpoint
      });
      if (!before || !after) return null;
      const marginalNetPerSec = after.netProfitPerSec - before.netProfitPerSec;
      timeWeightedMarginalCashflow += marginalNetPerSec * segmentSeconds;
      segments.push({
        phase: before.macro.phase,
        durationSec: segmentSeconds,
        marginalNetPerSec
      });
      cursor = segmentEnd;
    }
    const vipFactor = hasTycoonVip ? 0.65 : 1;
    const cost = Math.max(35e3, Math.round(sharePrice * decision.costShareMult * vipFactor));
    const netBenefitAfterCost = timeWeightedMarginalCashflow - cost;
    const spendable = Math.max(0, cash - cashReserve);
    const affordable = cost <= spendable;
    return {
      decisionId,
      cost,
      durationSec: decision.durationSec,
      cooldownSec: decision.cooldownSec,
      revenueBoostPct: decision.revenueBoostPct,
      healthDelta: decision.healthDelta,
      timeWeightedMarginalCashflow,
      netBenefitAfterCost,
      segments,
      affordable,
      spendable,
      eligible: affordable && netBenefitAfterCost > 0,
      automationEligible: false,
      persistenceClass: "best_effort_hold"
    };
  }
  function calculateCompanyContractExpectedValue({
    company,
    enhancements = {},
    contractId,
    hasTycoonVip = false,
    balance,
    reserve = 0,
    nowMs = Date.now()
  } = {}) {
    const contract = CORPORATE_CONTRACTS[contractId];
    const cash = finiteNonNegative3(balance);
    const cashReserve = finiteNonNegative3(reserve);
    const now = Number(nowMs);
    if (!company || !enhancements || typeof enhancements !== "object" || Array.isArray(enhancements) || company.isBankrupt === true || !contract || typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null || !Number.isFinite(now) || now < 0) return null;
    const sector = COMPANY_SECTORS.find((item) => item.id === company.sectorId);
    const employees = finiteNonNegative3(company.employees);
    const productLv = finiteNonNegative3(company.productLv);
    const legalLv = finiteNonNegative3(company.legalLv);
    const sharePrice = finiteNonNegative3(company.sharePrice);
    const totalShares = finiteNonNegative3(company.totalShares);
    const treasury = finiteNonNegative3(company.treasury);
    if (!sector || employees === null || productLv === null || legalLv === null || sharePrice === null || totalShares === null || totalShares < 100 || treasury === null || !Number.isInteger(legalLv)) return null;
    if (enhancements.activeContract) return null;
    const lastContractAtMs = finiteNonNegative3(enhancements.lastContractAtMs) || 0;
    const cooldownUntilMs = lastContractAtMs + 45e3;
    if (cooldownUntilMs > now) return null;
    const operating = calculateCompanyOperatingSnapshot({ company, enhancements, nowMs: now });
    if (!operating) return null;
    const missingRequirements = [];
    if (employees < contract.minEmployees) missingRequirements.push("employees");
    if (productLv < contract.minProductLv) missingRequirements.push("product_level");
    if (operating.effectiveHealth < contract.minHealth) missingRequirements.push("effective_health");
    const executives = Array.isArray(enhancements.executives) ? enhancements.executives : [];
    let payoutBonusPct = 0;
    let riskReductionPct = 0;
    let speedBonusPct = 0;
    for (const role of executives) {
      const effect = CONTRACT_EXECUTIVE_EFFECTS[role];
      if (effect) {
        payoutBonusPct += effect.payoutBonusPct;
        riskReductionPct += effect.riskReductionPct;
        speedBonusPct += effect.speedBonusPct;
      }
    }
    const phase = operating.macro.phase;
    const macroPayoutMultiplier = phase === "boom" ? 1.12 : phase === "recession" ? 0.92 : 1;
    const vipFactor = hasTycoonVip ? 0.85 : 1;
    const capitalRequired = Math.max(75e3, Math.round(
      sharePrice * contract.capitalShareMult * vipFactor
    ));
    const expectedPayout = Math.round(
      capitalRequired * contract.payoutMult * (1 + payoutBonusPct / 100) * macroPayoutMultiplier
    );
    const treasuryReward = Math.round(capitalRequired * contract.treasurySharePct / 100);
    const durationSec = Math.max(
      45,
      Math.round(contract.durationSec * (1 - Math.min(35, speedBonusPct) / 100))
    );
    const legalRiskReduction = Math.max(0, legalLv - 1) * 2.5;
    const lowHealthRiskPenalty = operating.effectiveHealth < 70 ? Math.round((70 - operating.effectiveHealth) * 0.35) : 0;
    const macroRiskAdjustment = phase === "boom" ? -5 : phase === "recession" ? 8 : 0;
    const riskPct = Math.max(5, Math.min(60, Math.round(
      contract.baseRiskPct - riskReductionPct - legalRiskReduction + lowHealthRiskPenalty + macroRiskAdjustment
    )));
    const successProbability = 1 - riskPct / 100;
    const failureProbability = riskPct / 100;
    const expectedCashNet = successProbability * expectedPayout + failureProbability * capitalRequired * 0.45 - capitalRequired;
    const treasuryRoom = Math.max(0, 25e10 - treasury);
    const expectedTreasuryDelta = successProbability * Math.min(treasuryReward, treasuryRoom);
    const successSharePrice = Math.min(5e7, Math.round(
      sharePrice * (1 + contract.shareBumpPct / 100)
    ));
    const failureSharePrice = Math.max(10, Math.round(sharePrice * 0.96));
    const expectedSharePriceDelta = successProbability * (successSharePrice - sharePrice) + failureProbability * (failureSharePrice - sharePrice);
    const founderEquityShares = Math.max(0, Math.floor(totalShares * 0.6));
    const expectedFounderEquityValueDelta = expectedSharePriceDelta * founderEquityShares;
    const spendable = Math.max(0, cash - cashReserve);
    const affordable = capitalRequired <= spendable;
    return {
      contractId,
      meetsRequirements: missingRequirements.length === 0,
      missingRequirements,
      capitalRequired,
      expectedPayout,
      treasuryReward,
      durationSec,
      riskPct,
      successProbability,
      expectedCashNet,
      expectedTreasuryDelta,
      expectedSharePriceDelta,
      founderEquityShares,
      expectedFounderEquityValueDelta,
      affordable,
      spendable,
      eligible: missingRequirements.length === 0 && affordable && expectedCashNet > 0,
      settlementModel: "client_side_random_best_effort",
      automationEligible: false
    };
  }
  function calculateCompanyFoundingValue({
    sectorId,
    hasTycoonVip,
    balance,
    reserve,
    ownedCompanyCount,
    founderShares = 0,
    nowMs = Date.now(),
    maxOwnedCompanies: configuredMaxOwnedCompanies
  } = {}) {
    const sector = COMPANY_SECTORS.find((item) => item.id === sectorId);
    const cash = finiteNonNegative3(balance);
    const cashReserve = finiteNonNegative3(reserve);
    const ownedCount = finiteNonNegative3(ownedCompanyCount);
    const ownedFounderShares = finiteNonNegative3(founderShares);
    const now = Number(nowMs);
    if (!sector || typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null || ownedCount === null || !Number.isInteger(ownedCount) || ownedFounderShares === null || !Number.isInteger(ownedFounderShares) || !Number.isFinite(now) || now < 0 || ownedFounderShares > 1e4) return null;
    const cost = hasTycoonVip ? Math.round(sector.foundingCost * 0.65) : sector.foundingCost;
    const initialTreasury = Math.round(cost * 0.45);
    const employees = 5;
    const healthScore = 90;
    const grossBase = employees ** 0.78 * sector.baseRevenuePerEmp * (healthScore / 100);
    const payrollBase = employees * (sector.payrollPerEmpPerMin / 60);
    const initialPersistedRevenuePerSec = Math.min(
      MAX_NET_PROFIT_PER_SEC,
      Math.round(Math.max(grossBase * 0.12, grossBase - payrollBase))
    );
    const valuationRevenue = Math.min(MAX_NET_PROFIT_PER_SEC, initialPersistedRevenuePerSec) * 145;
    const valuationBase = Math.max(
      sector.foundingCost * 0.5,
      valuationRevenue + Math.min(25e10, initialTreasury) * 0.75
    );
    const healthValuationFactor = 0.55 + healthScore / 100 * 0.6;
    const initialSharePrice = Math.max(10, Math.min(
      5e7,
      Math.round(valuationBase / 1e4 * healthValuationFactor)
    ));
    const initialCompany = {
      sectorId,
      employees,
      productLv: 1,
      marketingLv: 1,
      efficiencyLv: 1,
      legalLv: 1,
      healthScore,
      lastMaintainedAtMs: now,
      updatedAtMs: now,
      revenuePerSec: initialPersistedRevenuePerSec,
      sharePrice: initialSharePrice,
      totalShares: 1e4,
      treasury: initialTreasury,
      isBankrupt: false
    };
    const operating = calculateCompanyOperatingSnapshot({
      company: initialCompany,
      enhancements: { hqLevel: 1, branches: [], executives: [], activeDecision: null },
      nowMs: now
    });
    if (!operating) return null;
    const founderShareRatio = Math.min(0.4, ownedFounderShares / 1e4);
    const directFounderPayoutPerSec = operating.netProfitPerSec * 0.56;
    const founderShareDividendPerSec = operating.netProfitPerSec * 0.25 * founderShareRatio;
    const founderCashflowPerSec = directFounderPayoutPerSec + founderShareDividendPerSec;
    const maxOwnedCompanies = finiteNonNegative3(configuredMaxOwnedCompanies);
    if (maxOwnedCompanies === null || !Number.isInteger(maxOwnedCompanies) || maxOwnedCompanies < 0 || ownedCount > maxOwnedCompanies) return null;
    const slotAvailable = ownedCount < maxOwnedCompanies;
    const spendable = Math.max(0, cash - cashReserve);
    const affordable = cost <= spendable;
    return {
      sectorId,
      cost,
      initialEmployees: employees,
      initialHealthScore: healthScore,
      initialDividendRate: 0.25,
      initialFounderPayoutRate: 0.56,
      initialTreasury,
      initialPersistedRevenuePerSec,
      currentPhaseOperatingProfitPerSec: operating.netProfitPerSec,
      macroPhase: operating.macro.phase,
      macroRevenueMultiplier: operating.macro.revenueMult,
      initialSharePrice,
      totalShares: 1e4,
      availableShares: 4e3,
      founderShares: ownedFounderShares,
      founderShareRatio,
      founderPortfolioValue: Math.floor(ownedFounderShares * initialSharePrice),
      directFounderPayoutPerSec,
      founderShareDividendPerSec,
      founderCashflowPerSec,
      founderCashflowPaybackSeconds: founderCashflowPerSec > 0 ? cost / founderCashflowPerSec : null,
      paybackBasis: "current_macro_phase_only",
      ownedCompanyCount: ownedCount,
      maxOwnedCompanies,
      slotAvailable,
      affordable,
      spendable,
      eligible: slotAvailable && affordable && founderCashflowPerSec > 0,
      automationEligible: false,
      persistenceClass: "awaited_server_insert_with_refund"
    };
  }
  function rankCompanyFoundingSectors({
    hasTycoonVip,
    balance,
    reserve,
    ownedCompanyCount,
    founderShares = 0,
    nowMs = Date.now(),
    plannedCompanyCount,
    maxOwnedCompanies: configuredMaxOwnedCompanies
  } = {}) {
    const cash = finiteNonNegative3(balance);
    const cashReserve = finiteNonNegative3(reserve);
    const ownedCount = finiteNonNegative3(ownedCompanyCount);
    const founderShareCount = finiteNonNegative3(founderShares);
    const now = Number(nowMs);
    const maxOwnedCompanies = finiteNonNegative3(configuredMaxOwnedCompanies);
    if (typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null || ownedCount === null || !Number.isInteger(ownedCount) || founderShareCount === null || !Number.isInteger(founderShareCount) || founderShareCount > 1e4 || maxOwnedCompanies === null || !Number.isInteger(maxOwnedCompanies) || maxOwnedCompanies < 0 || ownedCount > maxOwnedCompanies || !Number.isFinite(now) || now < 0) return null;
    const availableSlots = Math.max(0, maxOwnedCompanies - ownedCount);
    const requestedCount = plannedCompanyCount === void 0 ? availableSlots : Number(plannedCompanyCount);
    if (!Number.isInteger(requestedCount) || requestedCount < 0 || requestedCount > availableSlots) return null;
    const ranked = COMPANY_SECTORS.map((sector) => {
      const value = calculateCompanyFoundingValue({
        sectorId: sector.id,
        hasTycoonVip,
        balance: cash,
        reserve: cashReserve,
        ownedCompanyCount: ownedCount,
        founderShares,
        nowMs: now,
        maxOwnedCompanies
      });
      return value ? { ...value, sectorId: sector.id } : null;
    }).filter(Boolean).sort(
      (a, b) => b.founderCashflowPerSec - a.founderCashflowPerSec || (a.founderCashflowPaybackSeconds ?? Infinity) - (b.founderCashflowPaybackSeconds ?? Infinity) || a.cost - b.cost || a.sectorId.localeCompare(b.sectorId)
    );
    const highestYield = ranked[0] || null;
    const spendable = Math.max(0, cash - cashReserve);
    const affordableTopSectorCount = highestYield && highestYield.cost > 0 ? Math.min(requestedCount, Math.floor(spendable / highestYield.cost)) : 0;
    const recommended = requestedCount > 0 ? highestYield : null;
    const recommendedCompanyCount = recommended ? requestedCount : 0;
    const plannedTotalCost = recommended ? recommended.cost * requestedCount : null;
    const fullPlanAffordable = requestedCount === 0 || affordableTopSectorCount >= requestedCount;
    return {
      ranked,
      availableSlots,
      maxOwnedCompanies,
      plannedCompanyCount: requestedCount,
      highestYieldSectorId: highestYield?.sectorId ?? null,
      recommendedSectorId: recommended?.sectorId ?? null,
      recommendedCompanyCount,
      affordableCompanyCount: affordableTopSectorCount,
      recommendedUnitCost: recommended?.cost ?? null,
      plannedTotalCost,
      spendable,
      fullPlanAffordable,
      // Found sequentially: buy one top-sector company as soon as one unit
      // is affordable, then re-evaluate the remaining slots and cash.
      waitingForTopSector: requestedCount > affordableTopSectorCount,
      readyToBuyNextCompany: requestedCount > 0 && affordableTopSectorCount > 0,
      additionalCompaniesWaiting: Math.max(0, requestedCount - affordableTopSectorCount),
      nextRequiredBalance: highestYield && requestedCount > 0 ? cashReserve + highestYield.cost : null,
      remainingPlanFundingAfterCurrentCash: recommended ? Math.max(0, plannedTotalCost - spendable) : null,
      purchaseMode: "sequential_one_company_when_unit_cost_is_affordable",
      rankingBasis: "initial_founder_cashflow_per_sec_then_payback_then_cost",
      selectionPolicy: "highest_yield_sector_only_sequential_funding_no_cheaper_substitution",
      repeatSectorAllowed: true,
      uniqueNameAndTickerRequired: true,
      macroBasis: "current_macro_phase_only",
      automationEligible: false
    };
  }

  // automation/growth-ranking-core.mjs
  var growth_ranking_core_exports = {};
  __export(growth_ranking_core_exports, {
    normalizeGrowthCandidate: () => normalizeGrowthCandidate,
    rankGrowthCandidates: () => rankGrowthCandidates
  });
  var RISK2 = Object.freeze({ low: 0, medium: 1, high: 2 });
  function finiteNonNegative4(value) {
    if (value === null || value === void 0 || value === "" || typeof value === "boolean") return null;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }
  function normalizeGrowthCandidate(candidate, context = {}) {
    if (!candidate || typeof candidate !== "object" || !candidate.id) return null;
    if (candidate.excluded === true || candidate.verified !== true || candidate.preconditionsMet !== true) return null;
    const valuePerHour = finiteNonNegative4(candidate.expectedNetValuePerHour);
    const cost = finiteNonNegative4(candidate.cost);
    const confidence = candidate.confidence === void 0 ? null : finiteNonNegative4(candidate.confidence);
    if (valuePerHour === null || valuePerHour <= 0 || cost === null || confidence === null || confidence > 1) return null;
    if (candidate.risk && !Object.hasOwn(RISK2, candidate.risk)) return null;
    const maxRisk = RISK2[context.maxRisk || "low"];
    if (maxRisk === void 0 || (RISK2[candidate.risk || "high"] ?? RISK2.high) > maxRisk) return null;
    const now = finiteNonNegative4(context.nowMs ?? Date.now());
    const cooldown = finiteNonNegative4(candidate.cooldownUntilMs);
    const capturedAtMs = finiteNonNegative4(candidate.capturedAtMs);
    const valuationHorizonHours = finiteNonNegative4(candidate.valuationHorizonHours);
    const metricBasis = typeof candidate.metricBasis === "string" && candidate.metricBasis.trim() ? candidate.metricBasis.trim() : null;
    const horizonHours = finiteNonNegative4(context.horizonHours ?? 24);
    if (now === null || cooldown === null || cooldown > now || capturedAtMs === null || capturedAtMs > now || !metricBasis || valuationHorizonHours === null || valuationHorizonHours <= 0 || horizonHours === null || horizonHours <= 0 || valuationHorizonHours !== horizonHours) return null;
    if (typeof candidate.requiresInternet !== "boolean" || typeof candidate.requiresAuth !== "boolean" || typeof candidate.requiresServerConfirm !== "boolean") return null;
    if (context.localOnlyMode === true) {
      if (candidate.localOnly !== true || candidate.requiresInternet !== false || candidate.requiresAuth !== false || candidate.requiresServerConfirm !== false) return null;
    } else {
      if (candidate.requiresInternet === true && context.online !== true) return null;
      if (candidate.requiresAuth === true && context.identityVerified !== true) return null;
      if (candidate.requiresServerConfirm === true && context.serverConfirmationAvailable !== true) return null;
    }
    const balance = finiteNonNegative4(context.balance);
    const reserve = finiteNonNegative4(context.reserve);
    if (balance === null || reserve === null || cost > Math.max(0, balance - reserve)) return null;
    const paybackHours = cost === 0 ? 0 : cost / valuePerHour;
    if (paybackHours > horizonHours) return null;
    const confidenceAdjustedValuePerHour = valuePerHour * confidence;
    if (!Number.isFinite(confidenceAdjustedValuePerHour) || confidenceAdjustedValuePerHour <= 0) return null;
    return {
      ...candidate,
      cost,
      confidence,
      metricBasis,
      capturedAtMs,
      valuationHorizonHours,
      expectedNetValuePerHour: valuePerHour,
      confidenceAdjustedValuePerHour,
      paybackHours,
      rankingBasis: "confidence_adjusted_expected_net_egp_per_hour"
    };
  }
  function rankGrowthCandidates(candidates, context = {}) {
    const source = Array.isArray(candidates) ? candidates : [];
    const normalized = source.map((candidate) => normalizeGrowthCandidate(candidate, context)).filter(Boolean);
    const comparableMetadata = source.filter((item) => item && typeof item === "object");
    const basisSet = new Set(comparableMetadata.map((item) => typeof item.metricBasis === "string" ? item.metricBasis.trim() : "").filter(Boolean));
    const captureSet = new Set(comparableMetadata.map((item) => finiteNonNegative4(item.capturedAtMs)).filter((value) => value !== null));
    const horizonSet = new Set(comparableMetadata.map((item) => finiteNonNegative4(item.valuationHorizonHours)).filter((value) => value !== null));
    if (basisSet.size > 1 || captureSet.size > 1 || horizonSet.size > 1) {
      return {
        valid: false,
        reason: "mixed_valuation_basis_or_snapshot",
        horizonHours: finiteNonNegative4(context.horizonHours ?? 24),
        ranked: [],
        best: null,
        count: 0,
        rejected: normalized.map((item) => ({
          id: item.id,
          reason: "incomparable_metric_basis_or_snapshot"
        })),
        executionEnabled: false
      };
    }
    normalized.sort(
      (a, b) => b.confidenceAdjustedValuePerHour - a.confidenceAdjustedValuePerHour || a.paybackHours - b.paybackHours || a.cost - b.cost
    );
    return {
      valid: true,
      reason: normalized.length ? null : "no_verified_growth_candidates",
      metricBasis: normalized[0]?.metricBasis ?? null,
      snapshotCapturedAtMs: normalized[0]?.capturedAtMs ?? null,
      valuationHorizonHours: normalized[0]?.valuationHorizonHours ?? null,
      horizonHours: finiteNonNegative4(context.horizonHours ?? 24),
      ranked: normalized,
      best: normalized[0] || null,
      count: normalized.length,
      rejected: source.filter((candidate) => !normalizeGrowthCandidate(candidate, context)).map((candidate) => ({ id: candidate?.id ?? null, reason: "candidate_inputs_unverified" })),
      executionEnabled: false
    };
  }

  // automation/company-acquisition-core.mjs
  var company_acquisition_core_exports = {};
  __export(company_acquisition_core_exports, {
    calculateAcquisitionCashflowDelta: () => calculateAcquisitionCashflowDelta,
    calculateFullAcquisitionPrice: () => calculateFullAcquisitionPrice,
    rankCompanyAcquisitions: () => rankCompanyAcquisitions
  });
  var MIN_MARKET_CAP = 1e5;
  var MIN_ACQUISITION_PRICE = 25e5;
  var MAX_ACQUISITION_PRICE = 8e11;
  var ACQUISITION_PREMIUM = 1.2;
  var DEFAULT_MAX_SNAPSHOT_AGE_MS = 18 * 60 * 1e3;
  var MAX_COMPANY_DIVIDENDS_PER_SEC = 6e7;
  var DEFAULT_POST_ACQUISITION_ENHANCEMENTS = Object.freeze({
    hqLevel: 1,
    branches: [],
    executives: [],
    activeDecision: null,
    dividendPolicy: "balanced"
  });
  function finiteNonNegative5(value) {
    if (value === null || value === void 0 || typeof value === "boolean" || typeof value === "string" && value.trim() === "") return null;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }
  function validId(value) {
    return typeof value === "string" && value.trim().length > 0;
  }
  function calculateFullAcquisitionPrice({ sharePrice, totalShares } = {}) {
    const price = finiteNonNegative5(sharePrice);
    const shares = finiteNonNegative5(totalShares);
    if (price === null || shares === null || shares < 100) return null;
    const marketCap = Math.max(MIN_MARKET_CAP, price * shares);
    if (!Number.isFinite(marketCap)) return null;
    const acquisitionPrice = Math.max(
      MIN_ACQUISITION_PRICE,
      Math.min(MAX_ACQUISITION_PRICE, Math.round(marketCap * ACQUISITION_PREMIUM))
    );
    return Number.isFinite(acquisitionPrice) ? { marketCap, acquisitionPrice, premium: ACQUISITION_PREMIUM } : null;
  }
  function calculateAcquisitionCashflowDelta({
    company,
    currentUserId,
    playerHoldingShares = 0,
    currentPlayerCompanyDividendPerSec,
    nowMs,
    postAcquisitionEnhancements
  } = {}) {
    if (!company || typeof company !== "object" || Array.isArray(company) || company.sourceFieldsVerified !== true || !validId(company.companyId) || !validId(company.founderId) || !validId(currentUserId) || company.founderId === currentUserId || company.isBankrupt !== false) return null;
    const requiredNumbers = [
      company.employees,
      company.productLv,
      company.marketingLv,
      company.efficiencyLv,
      company.healthScore,
      company.revenuePerSec,
      company.dividendRate,
      company.sharePrice,
      company.totalShares,
      company.updatedAtMs
    ];
    if (requiredNumbers.some((value) => finiteNonNegative5(value) === null) || Number(company.totalShares) < 100 || Number(company.dividendRate) > 1) return null;
    const now = finiteNonNegative5(nowMs);
    const baseline = finiteNonNegative5(currentPlayerCompanyDividendPerSec);
    const heldShares = finiteNonNegative5(playerHoldingShares);
    if (now === null || baseline === null || heldShares === null || heldShares > Number(company.totalShares)) return null;
    let enhancements = DEFAULT_POST_ACQUISITION_ENHANCEMENTS;
    if (postAcquisitionEnhancements !== void 0) {
      if (!postAcquisitionEnhancements || typeof postAcquisitionEnhancements !== "object" || postAcquisitionEnhancements.verified !== true) return null;
      enhancements = postAcquisitionEnhancements.value;
    }
    const policy = enhancements?.dividendPolicy || "balanced";
    const policyRates = COMPANY_DIVIDEND_POLICIES[policy];
    if (!policyRates || !Array.isArray(enhancements.branches) || !Array.isArray(enhancements.executives)) return null;
    const operating = calculateCompanyOperatingSnapshot({
      company,
      enhancements,
      nowMs: now
    });
    if (!operating || operating.netProfitPerSec <= 0) return null;
    const healthScore = Number(company.healthScore);
    const healthRatio = healthScore > 0 ? Math.min(1, operating.effectiveHealth / healthScore) : 1;
    const nonOwnerProfitBase = Math.min(
      25e6,
      Math.round(Math.max(
        operating.netProfitPerSec,
        Number(company.revenuePerSec) * healthRatio * operating.macro.revenueMult
      ))
    );
    const ownershipRatio = Math.min(0.4, heldShares / Math.max(100, Number(company.totalShares)));
    const dividendRate = Number(company.dividendRate);
    const beforeShareDividendPerSec = nonOwnerProfitBase * dividendRate * ownershipRatio;
    const afterShareDividendPerSec = operating.netProfitPerSec * dividendRate * ownershipRatio;
    const founderPayoutPerSec = operating.netProfitPerSec * policyRates.founderPayoutRate;
    const hostileThreshold = Math.ceil(
      Math.max(100, Math.floor(Math.max(100, Number(company.totalShares)) * 0.4)) * 0.51
    );
    const currentlyHostileHolder = company.hostileHolderId === currentUserId && Number(company.hostileShares || 0) >= hostileThreshold && heldShares >= hostileThreshold;
    const hostileBonusLostPerSec = currentlyHostileHolder ? nonOwnerProfitBase * 0.35 * 0.3 : 0;
    const uncappedDeltaPerSec = founderPayoutPerSec + afterShareDividendPerSec - beforeShareDividendPerSec - hostileBonusLostPerSec;
    const afterAggregate = Math.min(
      MAX_COMPANY_DIVIDENDS_PER_SEC,
      Math.max(0, Math.floor(baseline + uncappedDeltaPerSec))
    );
    const incrementalCashflowPerSec = afterAggregate - baseline;
    return {
      companyId: company.companyId,
      netOperatingProfitPerSec: operating.netProfitPerSec,
      founderPayoutPerSec,
      beforeShareDividendPerSec,
      afterShareDividendPerSec,
      hostileBonusLostPerSec,
      uncappedDeltaPerSec,
      currentAggregatePerSec: baseline,
      afterAggregatePerSec: afterAggregate,
      acquisitionCashflowPerSec: incrementalCashflowPerSec,
      acquisitionCashflowPerHour: incrementalCashflowPerSec * 3600,
      macroPhase: operating.macro.phase,
      macroRevenueMultiplier: operating.macro.revenueMult,
      cashflowBasis: "incremental_after_company_dividend_cap",
      cashflowVerified: true
    };
  }
  function rankCompanyAcquisitions(candidates, context = {}) {
    const now = finiteNonNegative5(context.nowMs);
    const capturedAt = finiteNonNegative5(context.capturedAtMs);
    const maxAge = finiteNonNegative5(context.maxSnapshotAgeMs) ?? DEFAULT_MAX_SNAPSHOT_AGE_MS;
    const balance = finiteNonNegative5(context.balance);
    const reserve = finiteNonNegative5(context.reserve);
    const ownedCount = finiteNonNegative5(context.ownedCompanyCount);
    const maxOwned = finiteNonNegative5(context.maxOwnedCompanies);
    const contextChecks = {
      marketSnapshotVerified: context.marketSnapshotVerified === true,
      marketSnapshotFresh: now !== null && capturedAt !== null && now >= capturedAt && now - capturedAt <= maxAge,
      online: context.online === true,
      identityVerified: context.identityVerified === true,
      serverConfirmationAvailable: context.serverConfirmationAvailable === true,
      ownershipVerified: context.ownershipVerified === true && ownedCount !== null && Number.isInteger(ownedCount) && maxOwned !== null && Number.isInteger(maxOwned) && maxOwned > 0,
      balanceAndReserveValid: balance !== null && reserve !== null && reserve <= balance
    };
    const blocked = Object.entries(contextChecks).filter(([, passed]) => !passed).map(([name]) => name);
    if (!Array.isArray(candidates)) {
      return { eligible: false, reason: "candidate_list_missing", rankingScope: "caller_supplied_candidate_sample_only", marketCompletenessAssumed: false, inputCandidateCount: 0, ranked: [], rejected: [] };
    }
    if (blocked.length || ownedCount >= maxOwned) {
      return {
        eligible: false,
        reason: ownedCount !== null && maxOwned !== null && ownedCount >= maxOwned ? "company_slot_limit_reached" : "acquisition_context_unverified",
        blocked,
        rankingScope: "caller_supplied_candidate_sample_only",
        marketCompletenessAssumed: false,
        inputCandidateCount: candidates.length,
        slotsRemaining: ownedCount !== null && maxOwned !== null ? Math.max(0, maxOwned - ownedCount) : null,
        ranked: [],
        rejected: candidates.map((candidate) => ({
          companyId: validId(candidate?.companyId) ? candidate.companyId : null,
          reason: "context_gate_blocked"
        }))
      };
    }
    const spendable = balance - reserve;
    const ranked = [];
    const rejected = [];
    for (const candidate of candidates) {
      const companyId = validId(candidate?.companyId) ? candidate.companyId : null;
      const reject = (reason) => rejected.push({ companyId, reason });
      if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
        reject("invalid_candidate");
        continue;
      }
      if (candidate.verified !== true || candidate.cashflowVerified !== true) {
        reject("company_or_cashflow_not_verified");
        continue;
      }
      const candidateAt = finiteNonNegative5(candidate.capturedAtMs);
      if (candidateAt === null || now === null || candidateAt > now || now - candidateAt > maxAge || capturedAt === null || candidateAt > capturedAt) {
        reject("candidate_data_stale_or_out_of_snapshot");
        continue;
      }
      if (!companyId || !validId(candidate.founderId)) {
        reject("company_identity_missing");
        continue;
      }
      if (validId(context.currentUserId) && candidate.founderId === context.currentUserId) {
        reject("already_owned_by_current_user");
        continue;
      }
      if (candidate.isBankrupt !== false) {
        reject("company_bankrupt_or_status_unknown");
        continue;
      }
      const cashflow = finiteNonNegative5(candidate.acquisitionCashflowPerSec ?? candidate.founderCashflowPerSec);
      if (cashflow === null || cashflow <= 0) {
        reject("positive_founder_cashflow_not_verified");
        continue;
      }
      const quote = calculateFullAcquisitionPrice({
        sharePrice: candidate.sharePrice,
        totalShares: candidate.totalShares
      });
      if (!quote) {
        reject("market_valuation_invalid");
        continue;
      }
      if (quote.acquisitionPrice > spendable) {
        reject("reserve_safe_balance_insufficient");
        continue;
      }
      const cashflowPerHour = cashflow * 3600;
      const paybackHours = quote.acquisitionPrice / cashflowPerHour;
      if (!Number.isFinite(cashflowPerHour) || !Number.isFinite(paybackHours)) {
        reject("acquisition_metrics_overflow");
        continue;
      }
      ranked.push({
        companyId,
        name: typeof candidate.name === "string" ? candidate.name : "",
        sectorId: typeof candidate.sectorId === "string" ? candidate.sectorId : null,
        acquisitionPrice: quote.acquisitionPrice,
        marketCap: quote.marketCap,
        acquisitionCashflowPerSec: cashflow,
        acquisitionCashflowPerHour: cashflowPerHour,
        paybackHours,
        capturedAtMs: candidateAt,
        rankingBasis: "absolute_acquisition_cashflow_per_hour_then_payback",
        executionEnabled: false
      });
    }
    ranked.sort(
      (a, b) => b.acquisitionCashflowPerHour - a.acquisitionCashflowPerHour || a.paybackHours - b.paybackHours || a.acquisitionPrice - b.acquisitionPrice || a.companyId.localeCompare(b.companyId)
    );
    return {
      eligible: ranked.length > 0,
      reason: ranked.length ? "ranked" : "no_verified_affordable_acquisition",
      slotsRemaining: Math.max(0, maxOwned - ownedCount),
      spendable,
      rankingScope: "caller_supplied_candidate_sample_only",
      marketCompletenessAssumed: false,
      inputCandidateCount: candidates.length,
      ranked,
      rejected
    };
  }

  // automation/execution-core.mjs
  var execution_core_exports = {};
  __export(execution_core_exports, {
    createExecutionController: () => createExecutionController,
    validateExecutionIntent: () => validateExecutionIntent
  });
  var RISK3 = Object.freeze({ low: 0, medium: 1, high: 2 });
  function validateExecutionIntent(candidate, context = {}) {
    const blocked = [];
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
      return { eligible: false, blocked: ["candidate_missing"] };
    }
    if (typeof candidate.id !== "string" || !candidate.id.trim()) blocked.push("candidate_id_missing");
    if (candidate.verified !== true) blocked.push("candidate_unverified");
    if (candidate.preconditionsMet !== true) blocked.push("candidate_preconditions_unverified");
    if (candidate.localOnly !== true) blocked.push("action_not_local_only");
    if (candidate.requiresInternet !== false) blocked.push("internet_dependency_not_excluded");
    if (candidate.requiresAuth !== false) blocked.push("authentication_dependency_not_excluded");
    if (candidate.requiresServerConfirm !== false) blocked.push("server_confirmation_dependency_not_excluded");
    if (candidate.excluded === true) blocked.push("candidate_excluded");
    if ((RISK3[candidate.risk || "high"] ?? RISK3.high) > RISK3.low) blocked.push("risk_not_low");
    if (context.executionEnabled !== true) blocked.push("execution_not_explicitly_enabled");
    if (context.sourceCompatibilityVerified !== true) blocked.push("source_compatibility_unverified");
    if (context.busy !== false) blocked.push("busy_or_unknown");
    if (context.pageVisible !== true) blocked.push("page_not_visible");
    if (context.stateVerified !== true) blocked.push("game_state_unverified");
    if (context.localSaveVerified !== true) blocked.push("local_save_unverified");
    if (context.activeModal !== false) blocked.push("modal_active_or_unknown");
    const now = Number(context.nowMs);
    const capturedAt = Number(context.capturedAtMs);
    const maxAge = Number(context.maxSnapshotAgeMs);
    if (![now, capturedAt, maxAge].every(Number.isFinite) || maxAge <= 0 || capturedAt <= 0 || now < capturedAt || now - capturedAt > maxAge) {
      blocked.push("snapshot_stale_or_unverified");
    }
    const balance = Number(context.balance);
    const reserve = Number(context.reserve);
    const spend = Number(candidate.spendAmount);
    if (![balance, reserve, spend].every(Number.isFinite) || balance < 0 || reserve < 0 || reserve > balance || spend < 0 || spend > balance - reserve) {
      blocked.push("reserve_or_spend_invalid");
    }
    return { eligible: blocked.length === 0, blocked };
  }
  function createExecutionController({ onEvent = () => {
  } } = {}) {
    let active = false;
    let activeIntentId = null;
    const completedIntentIds = /* @__PURE__ */ new Set();
    const uncertainIntentIds = /* @__PURE__ */ new Set();
    let lastResult = null;
    function emit(type, details = {}) {
      try {
        onEvent({ type, at: Date.now(), details });
      } catch {
      }
    }
    async function execute({ candidate, context, adapter } = {}) {
      if (active) return { status: "blocked", reason: "executor_busy", activeIntentId };
      const intentId = typeof candidate?.id === "string" ? candidate.id : null;
      if (intentId && uncertainIntentIds.has(intentId)) {
        lastResult = { status: "blocked", intentId, blocked: ["ambiguous_intent_requires_external_reconciliation"] };
        emit("execution.blocked", lastResult);
        return lastResult;
      }
      if (intentId && completedIntentIds.has(intentId)) {
        lastResult = { status: "blocked", intentId, blocked: ["duplicate_completed_intent"] };
        emit("execution.blocked", lastResult);
        return lastResult;
      }
      const gate = validateExecutionIntent(candidate, context);
      if (!gate.eligible) {
        lastResult = { status: "blocked", intentId, blocked: gate.blocked };
        emit("execution.blocked", lastResult);
        return lastResult;
      }
      if (!adapter || typeof adapter.perform !== "function" || typeof adapter.verify !== "function") {
        lastResult = { status: "blocked", intentId, blocked: ["verified_adapter_required"] };
        emit("execution.blocked", lastResult);
        return lastResult;
      }
      active = true;
      activeIntentId = intentId;
      emit("execution.started", { intentId });
      try {
        const dispatched = await adapter.perform({ candidate, context });
        if (!dispatched || dispatched.dispatched !== true) {
          const definitelyNotDispatched = dispatched?.dispatched === false;
          lastResult = {
            status: definitelyNotDispatched ? "not_dispatched" : "ambiguous",
            intentId,
            reason: dispatched?.reason || "dispatch_not_confirmed"
          };
          if (!definitelyNotDispatched && intentId) uncertainIntentIds.add(intentId);
          emit(definitelyNotDispatched ? "execution.not_dispatched" : "execution.ambiguous", lastResult);
          return lastResult;
        }
        const verification = await adapter.verify({ candidate, context, dispatched });
        if (!verification || verification.confirmed !== true) {
          lastResult = {
            status: "ambiguous",
            intentId,
            reason: verification?.reason || "post_action_state_not_confirmed"
          };
          if (intentId) uncertainIntentIds.add(intentId);
          emit("execution.ambiguous", lastResult);
          return lastResult;
        }
        completedIntentIds.add(intentId);
        lastResult = {
          status: "confirmed",
          intentId,
          verifiedAtMs: Date.now(),
          evidence: verification.evidence ?? null
        };
        emit("execution.confirmed", lastResult);
        return lastResult;
      } catch (error) {
        if (intentId) uncertainIntentIds.add(intentId);
        lastResult = {
          status: "ambiguous",
          intentId,
          reason: String(error?.message || error || "unknown_execution_error")
        };
        emit("execution.ambiguous", lastResult);
        return lastResult;
      } finally {
        active = false;
        activeIntentId = null;
      }
    }
    return {
      execute,
      status() {
        return {
          active,
          activeIntentId,
          completedIntentCount: completedIntentIds.size,
          uncertainIntentCount: uncertainIntentIds.size,
          lastResult
        };
      }
    };
  }

  // automation/company-transition-core.mjs
  function finiteNonNegative6(value) {
    if (value === null || value === void 0 || typeof value === "boolean" || typeof value === "string" && value.trim() === "") return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }
  function validCount(value) {
    const number = finiteNonNegative6(value);
    return number !== null && Number.isInteger(number) ? number : null;
  }
  function estimateCompanySaleProceeds(company) {
    if (!company || typeof company !== "object" || Array.isArray(company)) return null;
    const sector = COMPANY_SECTORS.find((item) => item.id === company.sectorId);
    if (!sector || typeof company.isBankrupt !== "boolean") return null;
    if (company.isBankrupt) {
      return {
        companyId: typeof company.companyId === "string" ? company.companyId : null,
        sectorId: sector.id,
        estimatedProceeds: Math.max(5e4, Math.round(sector.foundingCost * 0.35)),
        formula: "max(50000, round(foundingCost * 0.35))",
        basis: "client_preview_only",
        serverConfirmed: false
      };
    }
    const totalShares = finiteNonNegative6(company.totalShares);
    const sharePrice = finiteNonNegative6(company.sharePrice);
    const treasury = finiteNonNegative6(company.treasury);
    if (totalShares === null || totalShares < 100 || sharePrice === null || treasury === null) return null;
    const saleShares = Math.max(100, Math.floor(totalShares * 0.6));
    const shareComponent = Math.round(saleShares * sharePrice * 0.72);
    const treasuryComponent = Math.round(Math.min(1e10, treasury) * 0.75);
    const foundingFloor = Math.round(sector.foundingCost * 0.65);
    const estimatedProceeds = Math.max(
      foundingFloor,
      Math.min(5e11, shareComponent + treasuryComponent)
    );
    return {
      companyId: typeof company.companyId === "string" ? company.companyId : null,
      sectorId: sector.id,
      saleShares,
      shareComponent,
      treasuryComponent,
      foundingFloor,
      estimatedProceeds,
      formula: "max(round(foundingCost * 0.65), min(500000000000, shareComponent + treasuryComponent))",
      basis: "client_preview_only",
      serverConfirmed: false
    };
  }
  function planInitialCompanyFounding({
    hasTycoonVip,
    balance,
    reserve,
    ownedCompanyCount,
    maxOwnedCompanies,
    nowMs = Date.now()
  } = {}) {
    const cash = finiteNonNegative6(balance);
    const cashReserve = finiteNonNegative6(reserve);
    const ownedCount = validCount(ownedCompanyCount);
    const capacity = validCount(maxOwnedCompanies);
    const now = finiteNonNegative6(nowMs);
    if (typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null || cashReserve > cash || ownedCount !== 0 || capacity === null || capacity < 1 || now === null) return null;
    const rankedByCost = [...COMPANY_SECTORS].sort(
      (a, b) => a.foundingCost - b.foundingCost || a.id.localeCompare(b.id)
    );
    const cheapest = rankedByCost[0];
    const cost = hasTycoonVip ? Math.round(cheapest.foundingCost * 0.65) : cheapest.foundingCost;
    const spendable = cash - cashReserve;
    const affordable = spendable >= cost;
    return {
      recommendedSectorId: cheapest.id,
      recommendedCost: cost,
      spendable,
      affordable,
      readyToFound: affordable,
      waitingForCheapestSector: !affordable,
      nextRequiredBalance: cashReserve + cost,
      ownedCompanyCount: ownedCount,
      maxOwnedCompanies: capacity,
      slotsRemaining: capacity,
      availableSlots: capacity,
      plannedCompanyCount: 1,
      recommendedCompanyCount: 1,
      fullPlanAffordable: affordable,
      affordableCompanyCount: affordable ? 1 : 0,
      waitingForCheapestSector: !affordable,
      readyToBuyNextCompany: affordable,
      purchaseMode: "one_cheapest_company_then_reassess",
      selectionPolicy: "cheapest_initial_sector_then_sell_and_upgrade",
      executionEnabled: false
    };
  }
  function planCompanyReplacement({
    currentCompany,
    currentEnhancements = {},
    currentFounderShares,
    currentDividendPolicy = "balanced",
    currentHostileControl,
    targetSectorId,
    hasTycoonVip,
    balance,
    reserve,
    ownedCompanyCount,
    maxOwnedCompanies,
    nowMs = Date.now()
  } = {}) {
    const cash = finiteNonNegative6(balance);
    const cashReserve = finiteNonNegative6(reserve);
    const ownedCount = validCount(ownedCompanyCount);
    const capacity = validCount(maxOwnedCompanies);
    const founderShares = validCount(currentFounderShares);
    const now = finiteNonNegative6(nowMs);
    const target = COMPANY_SECTORS.find((item) => item.id === targetSectorId);
    if (!currentCompany || typeof currentCompany !== "object" || !target || typeof hasTycoonVip !== "boolean" || cash === null || cashReserve === null || cashReserve > cash || ownedCount === null || ownedCount < 1 || capacity === null || capacity < ownedCount || founderShares === null || typeof currentHostileControl !== "boolean" || founderShares > Number(currentCompany.totalShares) || now === null) return null;
    const sale = estimateCompanySaleProceeds(currentCompany);
    if (!sale) return null;
    const currentOperating = calculateCompanyOperatingSnapshot({
      company: currentCompany,
      enhancements: currentEnhancements,
      nowMs: now
    });
    if (!currentOperating) return null;
    const currentPolicy = calculateCompanyFounderDividendPolicy({
      companyProfitPerSec: currentOperating.netProfitPerSec,
      founderShares,
      totalShares: currentCompany.totalShares,
      currentPolicy: currentDividendPolicy,
      hostileControl: currentHostileControl
    });
    if (!currentPolicy) return null;
    const currentScenario = currentPolicy.scenarios.find((item) => item.policy === currentDividendPolicy);
    if (!currentScenario) return null;
    const estimatedPostSaleBalance = cash + sale.estimatedProceeds;
    const replacement = calculateCompanyFoundingValue({
      sectorId: target.id,
      hasTycoonVip,
      balance: estimatedPostSaleBalance,
      reserve: cashReserve,
      ownedCompanyCount: ownedCount - 1,
      founderShares: 0,
      nowMs: now,
      maxOwnedCompanies: capacity
    });
    if (!replacement) return null;
    const replacementPolicy = calculateCompanyFounderDividendPolicy({
      companyProfitPerSec: replacement.currentPhaseOperatingProfitPerSec,
      founderShares: 0,
      totalShares: 1e4,
      currentPolicy: currentDividendPolicy,
      hostileControl: false
    });
    if (!replacementPolicy) return null;
    const replacementScenario = replacementPolicy.scenarios.find(
      (item) => item.policy === currentDividendPolicy
    );
    if (!replacementScenario) return null;
    const incrementalFounderCashflowPerSec = replacementScenario.totalFounderCashflowPerSec - currentScenario.totalFounderCashflowPerSec;
    const netCashChange = sale.estimatedProceeds - replacement.cost;
    const spendableAfterEstimatedSale = estimatedPostSaleBalance - cashReserve;
    const affordableAfterEstimatedSale = spendableAfterEstimatedSale >= replacement.cost;
    const improvesFounderCashflow = incrementalFounderCashflowPerSec > 0;
    return {
      currentCompanyId: sale.companyId,
      currentSectorId: currentCompany.sectorId,
      targetSectorId: target.id,
      estimatedSaleProceeds: sale.estimatedProceeds,
      saleEstimateBasis: sale.basis,
      saleFormula: sale.formula,
      serverSaleValueVerified: false,
      replacementCost: replacement.cost,
      spendableAfterEstimatedSale,
      affordableAfterEstimatedSale,
      netCashChange,
      currentFounderCashflowPerSec: currentScenario.totalFounderCashflowPerSec,
      replacementFounderCashflowPerSec: replacementScenario.totalFounderCashflowPerSec,
      incrementalFounderCashflowPerSec,
      transitionPaybackSeconds: incrementalFounderCashflowPerSec > 0 && netCashChange < 0 ? Math.abs(netCashChange) / incrementalFounderCashflowPerSec : incrementalFounderCashflowPerSec > 0 ? 0 : null,
      currentMacroPhase: currentOperating.macro.phase,
      targetMacroPhase: replacement.macroPhase,
      eligibleForRecommendation: affordableAfterEstimatedSale && improvesFounderCashflow,
      executionEnabled: false,
      executionBlockers: [
        "server_sale_receipt_not_verified",
        "server_sale_proceeds_not_exposed_in_client_bundle",
        "replacement_founding_requires_separate_server_confirmation"
      ],
      requiresServerConfirmedSaleReceipt: true,
      requiresRecalculationAfterSale: true
    };
  }

  // automation/observer-planning.mjs
  function finiteNonNegative7(value) {
    if (value === null || value === void 0 || typeof value === "boolean" || typeof value === "string" && value.trim() === "") return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }
  function sourceIsTrusted(sourceGuard) {
    return sourceGuard?.compatibility === "verified" || sourceGuard?.compatibility === "verified_dynamic" && sourceGuard?.semanticRevalidation?.valid === true;
  }
  function buildCompanyFoundingPlanFromSnapshot(snapshot, {
    reserve,
    plannedCompanyCount,
    nowMs
  } = {}) {
    if (!snapshot || typeof snapshot !== "object") {
      return { valid: false, reason: "observer_snapshot_missing", executionEnabled: false };
    }
    if (!sourceIsTrusted(snapshot.sourceGuard)) {
      return { valid: false, reason: "source_compatibility_unverified", executionEnabled: false };
    }
    if (snapshot.localSaveVerified !== true) {
      return { valid: false, reason: "local_save_not_verified", executionEnabled: false };
    }
    if (snapshot.companiesOwnedState?.valid !== true || !Number.isInteger(snapshot.companiesOwnedState?.count) || snapshot.companiesOwnedState.count < 0) {
      return { valid: false, reason: "owned_company_count_unverified", executionEnabled: false };
    }
    const balance = finiteNonNegative7(snapshot.balance);
    const cashReserve = finiteNonNegative7(reserve);
    if (balance === null) {
      return { valid: false, reason: "balance_unavailable", executionEnabled: false };
    }
    if (cashReserve === null) {
      return { valid: false, reason: "reserve_required", executionEnabled: false };
    }
    if (snapshot.externalIncomeRuntime?.valid !== true || !Array.isArray(snapshot.externalIncomeRuntime.vipItems)) {
      return { valid: false, reason: "tycoon_vip_runtime_unverified", executionEnabled: false };
    }
    const hasTycoonVip = snapshot.externalIncomeRuntime.vipItems.includes("vip_tycoon_license");
    const capacity = snapshot.companyCapacityState;
    if (capacity?.valid !== true || !Number.isInteger(capacity.maxOwnedCompanies) || capacity.maxOwnedCompanies < 0) {
      return { valid: false, reason: "company_capacity_unverified", executionEnabled: false };
    }
    const timestamp = finiteNonNegative7(nowMs ?? snapshot.capturedAt);
    if (timestamp === null) {
      return { valid: false, reason: "snapshot_timestamp_invalid", executionEnabled: false };
    }
    const plan = snapshot.companiesOwnedState.count === 0 ? planInitialCompanyFounding({
      hasTycoonVip,
      balance,
      reserve: cashReserve,
      ownedCompanyCount: 0,
      maxOwnedCompanies: capacity.maxOwnedCompanies,
      nowMs: timestamp
    }) : rankCompanyFoundingSectors({
      hasTycoonVip,
      balance,
      reserve: cashReserve,
      ownedCompanyCount: snapshot.companiesOwnedState.count,
      plannedCompanyCount,
      maxOwnedCompanies: capacity.maxOwnedCompanies,
      nowMs: timestamp
    });
    if (!plan) {
      return { valid: false, reason: "founding_inputs_rejected", executionEnabled: false };
    }
    return {
      valid: true,
      reason: null,
      snapshotCapturedAt: snapshot.capturedAt ?? null,
      sourceCompatibility: snapshot.sourceGuard.compatibility,
      plan,
      executionEnabled: false
    };
  }
  function buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, {
    reserve,
    hiringBatchSize = 1,
    nowMs
  } = {}) {
    if (!snapshot || typeof snapshot !== "object") {
      return { valid: false, reason: "observer_snapshot_missing", executionEnabled: false };
    }
    if (!sourceIsTrusted(snapshot.sourceGuard)) {
      return { valid: false, reason: "source_compatibility_unverified", executionEnabled: false };
    }
    if (snapshot.localSaveVerified !== true) {
      return { valid: false, reason: "local_save_not_verified", executionEnabled: false };
    }
    if (snapshot.companiesOwnedState?.valid !== true || !Number.isInteger(snapshot.companiesOwnedState?.count) || snapshot.companiesOwnedState.count < 0) {
      return { valid: false, reason: "owned_company_records_unverified", executionEnabled: false };
    }
    if (snapshot.companyEnhancementsState?.valid !== true || !snapshot.companyEnhancements || typeof snapshot.companyEnhancements !== "object" || Array.isArray(snapshot.companyEnhancements) || snapshot.companyEnhancementsState.count !== Object.keys(snapshot.companyEnhancements).length) {
      return { valid: false, reason: "company_enhancements_unverified", executionEnabled: false };
    }
    const ownedCount = snapshot.companiesOwnedState.count;
    const enhancementIds = Object.keys(snapshot.companyEnhancements);
    if (enhancementIds.length !== ownedCount) {
      return { valid: false, reason: "owned_company_enhancement_count_mismatch", executionEnabled: false };
    }
    if (ownedCount === 0) {
      return {
        valid: true,
        reason: "no_owned_companies_yet",
        snapshotCapturedAt: snapshot.capturedAt ?? null,
        candidateCount: 0,
        affordableCount: 0,
        ranked: [],
        rejected: [],
        rankingBasis: "marginal_net_operating_profit_per_hour_then_payback",
        macroBasis: "current_macro_phase_only",
        persistenceClass: "best_effort_hold",
        executionEnabled: false
      };
    }
    const marketCache = snapshot.companyMarketCache;
    if (!marketCache || marketCache.fresh !== true || marketCache.ownerUidPresent !== true || !Array.isArray(snapshot.ownedCompanies) || snapshot.ownedCompanies.length !== ownedCount) {
      return { valid: false, reason: "fresh_owned_company_cache_unverified", executionEnabled: false };
    }
    if (marketCache.ownerUidMatchesAccount !== true) {
      return { valid: false, reason: "company_cache_account_mismatch", executionEnabled: false };
    }
    const ownedById = new Map(snapshot.ownedCompanies.map((item) => [item?.companyId, item]));
    if (ownedById.size !== ownedCount || enhancementIds.some((id) => !ownedById.has(id))) {
      return { valid: false, reason: "owned_company_identity_mismatch", executionEnabled: false };
    }
    const balance = finiteNonNegative7(snapshot.balance);
    const cashReserve = finiteNonNegative7(reserve);
    const timestamp = finiteNonNegative7(nowMs ?? snapshot.capturedAt);
    if (balance === null) return { valid: false, reason: "balance_unavailable", executionEnabled: false };
    if (cashReserve === null) return { valid: false, reason: "reserve_required", executionEnabled: false };
    if (cashReserve > balance) return { valid: false, reason: "reserve_exceeds_balance", executionEnabled: false };
    if (snapshot.externalIncomeRuntime?.valid !== true || !Array.isArray(snapshot.externalIncomeRuntime.vipItems)) {
      return { valid: false, reason: "tycoon_vip_runtime_unverified", executionEnabled: false };
    }
    const hasTycoonVip = snapshot.externalIncomeRuntime.vipItems.includes("vip_tycoon_license");
    if (timestamp === null) return { valid: false, reason: "snapshot_timestamp_invalid", executionEnabled: false };
    const batchSize = finiteNonNegative7(hiringBatchSize);
    if (batchSize === null || !Number.isInteger(batchSize) || batchSize < 1 || batchSize > 1e3) {
      return { valid: false, reason: "hiring_batch_size_invalid", executionEnabled: false };
    }
    const candidates = [];
    const rejected = [];
    for (const [companyId, enhancements] of Object.entries(snapshot.companyEnhancements)) {
      const company = ownedById.get(companyId);
      if (!company || typeof company !== "object" || Array.isArray(company) || !enhancements || typeof enhancements !== "object" || Array.isArray(enhancements)) {
        rejected.push({ companyId, reason: "company_or_enhancements_missing" });
        continue;
      }
      const shared = {
        company,
        enhancements,
        hasTycoonVip,
        balance,
        reserve: cashReserve,
        nowMs: timestamp
      };
      const options = [];
      const hiring = calculateCompanyHiringMarginalValue({
        ...shared,
        requestedCount: batchSize
      });
      if (hiring) options.push({
        actionType: "hire_employees",
        actionId: String(batchSize),
        cost: hiring.cost,
        marginalNetPerSec: hiring.marginalNetPerSec,
        paybackSeconds: hiring.paybackSeconds,
        affordable: hiring.affordable,
        macroPhase: hiring.macroPhase,
        macroShiftInSec: hiring.macroShiftInSec
      });
      for (const divisionKey of ["productLv", "marketingLv", "efficiencyLv", "legalLv"]) {
        const value = calculateCompanyDivisionUpgradeMarginalValue({
          ...shared,
          divisionKey
        });
        if (value) options.push({
          actionType: "upgrade_division",
          actionId: divisionKey,
          cost: value.cost,
          marginalNetPerSec: value.marginalNetPerSec,
          paybackSeconds: value.paybackSeconds,
          affordable: value.affordable,
          macroPhase: value.macroPhase,
          macroShiftInSec: value.macroShiftInSec
        });
      }
      const currentHqLevel = Number.isInteger(enhancements.hqLevel) ? enhancements.hqLevel : 1;
      if (currentHqLevel < 5) {
        const hq = calculateCompanyEnhancementMarginalValue({
          ...shared,
          enhancementType: "hq"
        });
        if (hq) options.push({
          actionType: "upgrade_hq",
          actionId: String(hq.nextLevel),
          cost: hq.cost,
          marginalNetPerSec: hq.marginalNetPerSec,
          paybackSeconds: hq.paybackSeconds,
          affordable: hq.affordable,
          macroPhase: hq.macroPhase,
          macroShiftInSec: hq.macroShiftInSec
        });
      }
      for (const branchId of ["new_cairo", "alexandria", "new_alamein", "new_capital", "dubai", "riyadh"]) {
        const branch = calculateCompanyEnhancementMarginalValue({
          ...shared,
          enhancementType: "branch",
          enhancementId: branchId
        });
        if (branch) options.push({
          actionType: "open_branch",
          actionId: branchId,
          cost: branch.cost,
          marginalNetPerSec: branch.marginalNetPerSec,
          paybackSeconds: branch.paybackSeconds,
          affordable: branch.affordable,
          macroPhase: branch.macroPhase,
          macroShiftInSec: branch.macroShiftInSec
        });
      }
      for (const role of ["cfo", "cto", "cmo"]) {
        const executive = calculateCompanyEnhancementMarginalValue({
          ...shared,
          enhancementType: "executive",
          enhancementId: role
        });
        if (executive) options.push({
          actionType: "hire_executive",
          actionId: role,
          cost: executive.cost,
          marginalNetPerSec: executive.marginalNetPerSec,
          paybackSeconds: executive.paybackSeconds,
          affordable: executive.affordable,
          macroPhase: executive.macroPhase,
          macroShiftInSec: executive.macroShiftInSec
        });
      }
      const maintenance = calculateCompanyMaintenanceMarginalValue(shared);
      if (maintenance?.needsMaintenance) options.push({
        actionType: "maintenance",
        actionId: "restore_health",
        cost: maintenance.cost,
        marginalNetPerSec: maintenance.marginalNetPerSec,
        paybackSeconds: maintenance.paybackSeconds,
        affordable: maintenance.affordable,
        macroPhase: maintenance.macroPhase,
        macroShiftInSec: maintenance.macroShiftInSec
      });
      for (const option of options) {
        if (!Number.isFinite(option.marginalNetPerSec) || option.marginalNetPerSec <= 0 || !Number.isFinite(option.paybackSeconds) || option.paybackSeconds <= 0) {
          rejected.push({
            companyId,
            actionType: option.actionType,
            actionId: option.actionId,
            reason: "non_positive_or_unverified_marginal_return"
          });
          continue;
        }
        candidates.push({
          companyId,
          name: typeof company.name === "string" ? company.name : "",
          sectorId: company.sectorId,
          ...option,
          marginalNetPerHour: option.marginalNetPerSec * 3600,
          eligible: option.affordable === true,
          paybackBasis: "current_macro_phase_only",
          executionEnabled: false
        });
      }
      if (!options.length) rejected.push({ companyId, reason: "no_source_supported_upgrade_options" });
    }
    candidates.sort(
      (a, b) => b.marginalNetPerHour - a.marginalNetPerHour || a.paybackSeconds - b.paybackSeconds || a.cost - b.cost || a.companyId.localeCompare(b.companyId)
    );
    return {
      valid: true,
      reason: candidates.length ? "ranked_current_company_upgrades" : "no_positive_upgrade_candidates",
      snapshotCapturedAt: snapshot.capturedAt ?? null,
      candidateCount: candidates.length,
      affordableCount: candidates.filter((item) => item.eligible).length,
      ranked: candidates,
      rejected,
      rankingBasis: "marginal_net_operating_profit_per_hour_then_payback",
      macroBasis: "current_macro_phase_only",
      persistenceClass: "best_effort_hold",
      executionEnabled: false
    };
  }
  function buildOwnedCompanyReplacementPlanFromSnapshot(snapshot, {
    reserve,
    nowMs
  } = {}) {
    if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) {
      return { valid: false, reason: "snapshot_missing", executionEnabled: false };
    }
    if (!sourceIsTrusted(snapshot.sourceGuard)) {
      return { valid: false, reason: "source_compatibility_unverified", executionEnabled: false };
    }
    if (snapshot.localSaveVerified !== true) {
      return { valid: false, reason: "local_save_not_verified", executionEnabled: false };
    }
    const ownedState = snapshot.companiesOwnedState;
    if (ownedState?.valid !== true || !Number.isInteger(ownedState.count) || ownedState.count < 1) {
      return { valid: false, reason: "owned_company_records_unverified_or_empty", executionEnabled: false };
    }
    const cache = snapshot.companyMarketCache;
    if (!cache || cache.fresh !== true || cache.ownerUidPresent !== true || cache.ownerUidMatchesAccount !== true || !Array.isArray(snapshot.ownedCompanies) || snapshot.ownedCompanies.length !== ownedState.count) {
      return { valid: false, reason: "fresh_owned_company_cache_unverified", executionEnabled: false };
    }
    if (snapshot.companyEnhancementsState?.valid !== true || !snapshot.companyEnhancements || typeof snapshot.companyEnhancements !== "object" || Array.isArray(snapshot.companyEnhancements) || snapshot.companyEnhancementsState.count !== Object.keys(snapshot.companyEnhancements).length) {
      return { valid: false, reason: "company_enhancements_unverified", executionEnabled: false };
    }
    const acquisitionInputs = snapshot.companyAcquisitionLocalInputs;
    const holdings = acquisitionInputs?.playerCompanyHoldings;
    if (!holdings || typeof holdings !== "object" || Array.isArray(holdings)) {
      return { valid: false, reason: "player_company_holdings_unavailable", executionEnabled: false };
    }
    if (snapshot.externalIncomeRuntime?.valid !== true || !Array.isArray(snapshot.externalIncomeRuntime.vipItems)) {
      return { valid: false, reason: "tycoon_vip_runtime_unverified", executionEnabled: false };
    }
    const capacity = snapshot.companyCapacityState;
    if (capacity?.valid !== true || !Number.isInteger(capacity.maxOwnedCompanies) || capacity.maxOwnedCompanies < ownedState.count) {
      return { valid: false, reason: "company_capacity_unverified", executionEnabled: false };
    }
    const balance = finiteNonNegative7(snapshot.balance);
    const cashReserve = finiteNonNegative7(reserve);
    const timestamp = finiteNonNegative7(nowMs ?? snapshot.capturedAt);
    if (balance === null) return { valid: false, reason: "balance_unavailable", executionEnabled: false };
    if (cashReserve === null) return { valid: false, reason: "reserve_required", executionEnabled: false };
    if (cashReserve > balance) return { valid: false, reason: "reserve_exceeds_balance", executionEnabled: false };
    if (timestamp === null) return { valid: false, reason: "snapshot_timestamp_invalid", executionEnabled: false };
    const hasTycoonVip = snapshot.externalIncomeRuntime.vipItems.includes("vip_tycoon_license");
    const targetRanking = rankCompanyFoundingSectors({
      hasTycoonVip,
      balance,
      reserve: cashReserve,
      ownedCompanyCount: ownedState.count - 1,
      founderShares: 0,
      nowMs: timestamp,
      plannedCompanyCount: 1,
      maxOwnedCompanies: capacity.maxOwnedCompanies
    });
    const targetSectorId = targetRanking?.highestYieldSectorId;
    if (!targetSectorId) {
      return { valid: false, reason: "replacement_target_unavailable", executionEnabled: false };
    }
    const availableSlots = capacity.maxOwnedCompanies - ownedState.count;
    const expansionRanking = availableSlots > 0 ? rankCompanyFoundingSectors({
      hasTycoonVip,
      balance,
      reserve: cashReserve,
      ownedCompanyCount: ownedState.count,
      founderShares: 0,
      nowMs: timestamp,
      plannedCompanyCount: 1,
      maxOwnedCompanies: capacity.maxOwnedCompanies
    }) : null;
    const expansionAlternative = availableSlots > 0 && expansionRanking ? {
      sectorId: expansionRanking.recommendedSectorId,
      cost: expansionRanking.recommendedUnitCost,
      affordable: expansionRanking.readyToBuyNextCompany === true && expansionRanking.affordableCompanyCount > 0,
      nextRequiredBalance: expansionRanking.nextRequiredBalance,
      rankingBasis: expansionRanking.rankingBasis
    } : null;
    const candidates = [];
    const rejected = [];
    for (const company of snapshot.ownedCompanies) {
      const id = company?.companyId;
      const enhancements = id ? snapshot.companyEnhancements[id] : null;
      const holding = id ? holdings[id] : null;
      const totalShares = finiteNonNegative7(company?.totalShares);
      const founderShares = holding === void 0 ? 0 : finiteNonNegative7(holding?.shares);
      const hostileShares = finiteNonNegative7(company?.hostileShares);
      if (!id || !enhancements || typeof enhancements !== "object" || Array.isArray(enhancements) || totalShares === null || totalShares < 100 || founderShares === null || founderShares > totalShares || hostileShares === null) {
        rejected.push({ companyId: id || null, reason: "required_company_sale_inputs_missing" });
        continue;
      }
      const hostileThreshold = Math.ceil(
        Math.max(100, Math.floor(Math.max(100, totalShares) * 0.4)) * 0.51
      );
      const hostileControl = typeof company.hostileHolderId === "string" && company.hostileHolderId.length > 0 && company.hostileHolderId !== company.founderId && hostileShares >= hostileThreshold;
      const currentDividendPolicy = enhancements.dividendPolicy;
      if (!["growth", "balanced", "generous"].includes(currentDividendPolicy)) {
        rejected.push({ companyId: id, reason: "dividend_policy_unverified" });
        continue;
      }
      const plan = planCompanyReplacement({
        currentCompany: company,
        currentEnhancements: enhancements,
        currentFounderShares: Math.floor(founderShares),
        currentDividendPolicy,
        currentHostileControl: hostileControl,
        targetSectorId,
        hasTycoonVip,
        balance,
        reserve: cashReserve,
        ownedCompanyCount: ownedState.count,
        maxOwnedCompanies: capacity.maxOwnedCompanies,
        nowMs: timestamp
      });
      if (!plan) {
        rejected.push({ companyId: id, reason: "company_replacement_model_rejected" });
        continue;
      }
      candidates.push({
        ...plan,
        companyName: company.name || null,
        companyTicker: company.ticker || null,
        currentDividendPolicy,
        currentHostileControl: hostileControl,
        founderShares: Math.floor(founderShares)
      });
    }
    candidates.sort(
      (a, b) => Number(b.eligibleForRecommendation) - Number(a.eligibleForRecommendation) || b.incrementalFounderCashflowPerSec - a.incrementalFounderCashflowPerSec || a.transitionPaybackSeconds - b.transitionPaybackSeconds
    );
    const bestReplacement = candidates.find((item) => item.eligibleForRecommendation) || null;
    const expansionPreferred = expansionAlternative?.affordable === true;
    const recommended = expansionPreferred ? null : bestReplacement;
    const nextAction = expansionPreferred ? "found_highest_yield_sector_in_free_slot" : recommended ? "sell_and_replace_to_unlock_higher_yield_company" : "wait_for_funding_or_reassess";
    return {
      valid: true,
      reason: null,
      snapshotCapturedAt: snapshot.capturedAt ?? null,
      targetSectorId,
      targetRankingBasis: targetRanking.rankingBasis,
      availableSlots,
      expansionAlternative,
      expansionPreferred,
      candidateCount: candidates.length,
      recommended,
      bestReplacement,
      ranked: candidates,
      rejected,
      nextAction,
      saleEstimateBasis: "client_preview_only",
      serverSaleValueVerified: false,
      executionEnabled: false,
      executionBlockers: [
        "server_sale_receipt_not_verified",
        "server_sale_proceeds_not_exposed_in_client_bundle",
        "post_sale_capacity_release_not_independently_verified"
      ]
    };
  }

  // automation/src/main.mjs
  var KEY = "__EGP_AUTOMATION_V1__";
  var observer = installObserver();
  var crisis = installCrisisAdapter({
    documentRef: document,
    onResult: (result) => console.info("[EGP Automation] Crisis result:", result)
  });
  var api = {
    ...observer,
    crisis,
    economy: economy_core_exports,
    company: company_core_exports,
    social: social_core_exports,
    growthRanking: growth_ranking_core_exports,
    companyAcquisition: company_acquisition_core_exports,
    execution: execution_core_exports,
    planOwnedCompanyUpgrades(options = {}) {
      const snapshot = observer.collect();
      return buildOwnedCompanyUpgradePlanFromSnapshot(snapshot, options);
    },
    planFounding(options = {}) {
      const snapshot = observer.collect();
      return buildCompanyFoundingPlanFromSnapshot(snapshot, options);
    },
    planCompanyReplacements(options = {}) {
      const snapshot = observer.collect();
      return buildOwnedCompanyReplacementPlanFromSnapshot(snapshot, options);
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
        social: "social.estimateStealOutcome(), social.evaluateCashGift(), social.summarizeIncomingSocialCash() and collect().incomingSocialCashPreview are read-only; inbox preview is pending reconciliation, never realized income or a growth candidate",
        ranking: "growthRanking.rankGrowthCandidates(candidates, context) requires one shared metric basis, source timestamp and valuation horizon; mixed bases are rejected; never executes actions",
        passiveProjects: "collect().passiveProjectCandidateAssembly returns same-snapshot, after-tax recurring project candidates; advisory only, no reserve inference or purchases",
        founding: "planFounding({ reserve, plannedCompanyCount? }) starts a fresh account with one affordable cheapest-sector company, then ranks higher-yield sectors for remaining open slots; derives Tycoon VIP and dynamic capacity from verified runtime; never creates companies",
        ownedCompanies: "planOwnedCompanyUpgrades({ reserve, hiringBatchSize? }) derives Tycoon VIP from live runtime and ranks only fresh owned-company cache rows intersected with local enhancement IDs; empty new accounts return zero candidates; advisory only, never executes actions",
        companyReplacement: "planCompanyReplacements({ reserve }) waits until all company slots are occupied, then ranks sale-and-replacement options using fresh owner-matched rows, local holdings, dividend policy and hostile-control state; sale values remain client previews; never executes sales or founding",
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
})();
