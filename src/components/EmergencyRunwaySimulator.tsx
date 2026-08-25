import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Flame, 
  TrendingDown, 
  Calendar, 
  DollarSign, 
  Zap, 
  Sliders, 
  CheckCircle2, 
  Info, 
  ArrowRight, 
  Sparkles,
  RefreshCw,
  Clock
} from 'lucide-react';
import { CurrencyCode, Transaction, RecurringBill, PersonalSubBudget, SmartGoal } from '../types';
import { CURRENCIES } from '../constants/currencies';
import { TRANSLATIONS } from '../constants/translations';

interface EmergencyRunwaySimulatorProps {
  totalIncome: number;
  personalThird: number;
  obligationsThird: number;
  investmentsThird: number;
  recurringBills: RecurringBill[];
  subBudgets: PersonalSubBudget[];
  smartGoals: SmartGoal[];
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const EmergencyRunwaySimulator: React.FC<EmergencyRunwaySimulatorProps> = ({
  totalIncome,
  personalThird,
  obligationsThird,
  investmentsThird,
  recurringBills,
  subBudgets,
  smartGoals,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const curr = CURRENCIES[currency];
  const currSym = language === 'ar' ? curr.symbolAr : curr.symbolEn;

  // Find existing emergency fund goal amount if any
  const existingEmergencyGoal = smartGoals.find(
    (g) => g.category === 'emergency_fund' || g.title.toLowerCase().includes('emergency') || g.title.includes('طوارئ')
  );

  // Default baseline liquid savings (emergency fund)
  const defaultLiquidSavings = existingEmergencyGoal 
    ? existingEmergencyGoal.currentAmount 
    : obligationsThird * 3; // default to 3 months of obligations third

  const [liquidReserves, setLiquidReserves] = useState<number>(defaultLiquidSavings || 1500);

  // Monthly Obligations base (sum of recurring bills or obligations third)
  const calculatedObligations = useMemo(() => {
    const billsSum = recurringBills.reduce((acc, b) => acc + b.amount, 0);
    return billsSum > 0 ? billsSum : obligationsThird;
  }, [recurringBills, obligationsThird]);

  // Essential living expenses (Groceries & basic utilities from subBudgets)
  const calculatedEssentials = useMemo(() => {
    const foodSub = subBudgets.find((s) => s.categoryKey === 'food')?.monthlyCap || 0;
    return foodSub > 0 ? foodSub : personalThird * 0.5;
  }, [subBudgets, personalThird]);

  // Discretionary / non-essential personal spend
  const calculatedDiscretionary = useMemo(() => {
    const otherSubs = subBudgets
      .filter((s) => s.categoryKey !== 'food')
      .reduce((acc, s) => acc + s.monthlyCap, 0);
    return otherSubs > 0 ? otherSubs : personalThird * 0.5;
  }, [subBudgets, personalThird]);

  // Editable baseline inputs
  const [fixedObligations, setFixedObligations] = useState<number>(calculatedObligations);
  const [essentialLiving, setEssentialLiving] = useState<number>(calculatedEssentials);
  const [discretionarySpend, setDiscretionarySpend] = useState<number>(calculatedDiscretionary);

  // Scenario Toggles & Modifiers
  const [incomeRetentionRate, setIncomeRetentionRate] = useState<number>(0); // 0 = 0% income (total loss), 50 = 50% cut, 100 = full income
  const [expenseShockPercent, setExpenseShockPercent] = useState<number>(0); // +0%, +25%, +50%
  const [isSpartanModeActive, setIsSpartanModeActive] = useState<boolean>(false); // freezes discretionary spend
  const [discretionaryCutPercent, setDiscretionaryCutPercent] = useState<number>(0); // manual cut %

  // Calculations
  const simulationResults = useMemo(() => {
    // Current incoming income under shock
    const actualMonthlyIncome = (totalIncome * incomeRetentionRate) / 100;

    // Discretionary spend after cuts or Spartan Mode
    let activeDiscretionary = discretionarySpend;
    if (isSpartanModeActive) {
      activeDiscretionary = 0;
    } else if (discretionaryCutPercent > 0) {
      activeDiscretionary = discretionarySpend * (1 - discretionaryCutPercent / 100);
    }

    // Fixed obligations with expense shock applied
    const activeObligations = fixedObligations * (1 + expenseShockPercent / 100);

    // Total Monthly Outflow (Burn Rate)
    const totalMonthlyBurn = activeObligations + essentialLiving + activeDiscretionary;

    // Net Monthly Deficit (Cash Outflow - Inflow)
    const netMonthlyDeficit = totalMonthlyBurn - actualMonthlyIncome;

    // Runway calculation
    let runwayMonths = 0;
    let runwayDays = 0;
    let isInfinite = false;

    if (netMonthlyDeficit <= 0) {
      isInfinite = true;
      runwayMonths = 999;
      runwayDays = 9999;
    } else {
      runwayMonths = liquidReserves / netMonthlyDeficit;
      runwayDays = Math.floor(runwayMonths * 30.4);
    }

    // Exhaustion Date
    const exhaustionDate = new Date();
    if (!isInfinite && runwayDays < 3650) {
      exhaustionDate.setDate(exhaustionDate.getDate() + runwayDays);
    }

    // Rule #5 Emergency Fund Benchmarks (3 to 6 months of essential survival expenses)
    const survivalMonthlyCost = activeObligations + essentialLiving;
    const target3Months = survivalMonthlyCost * 3;
    const target6Months = survivalMonthlyCost * 6;
    const target12Months = survivalMonthlyCost * 12;

    const reserveRatio = target6Months > 0 ? (liquidReserves / target6Months) * 100 : 0;

    // Timeline month-by-month cash depletion projection (up to 24 months)
    const monthlyProjection: Array<{
      month: number;
      startingBalance: number;
      inflow: number;
      outflow: number;
      netBurn: number;
      endingBalance: number;
    }> = [];

    let currentBal = liquidReserves;
    const maxMonthsToProject = isInfinite ? 12 : Math.min(24, Math.ceil(runwayMonths) + 3);

    for (let m = 1; m <= maxMonthsToProject; m++) {
      const starting = currentBal;
      const inflow = actualMonthlyIncome;
      const outflow = totalMonthlyBurn;
      const net = outflow - inflow;
      const ending = Math.max(0, starting - net);
      monthlyProjection.push({
        month: m,
        startingBalance: starting,
        inflow,
        outflow,
        netBurn: net,
        endingBalance: ending,
      });
      currentBal = ending;
      if (ending === 0 && !isInfinite && m > runwayMonths + 1) break;
    }

    return {
      actualMonthlyIncome,
      activeObligations,
      essentialLiving,
      activeDiscretionary,
      totalMonthlyBurn,
      netMonthlyDeficit,
      runwayMonths: Number(runwayMonths.toFixed(1)),
      runwayDays,
      isInfinite,
      exhaustionDate,
      survivalMonthlyCost,
      target3Months,
      target6Months,
      target12Months,
      reserveRatio: Math.min(100, Math.max(0, reserveRatio)),
      monthlyProjection,
    };
  }, [
    totalIncome,
    liquidReserves,
    fixedObligations,
    essentialLiving,
    discretionarySpend,
    incomeRetentionRate,
    expenseShockPercent,
    isSpartanModeActive,
    discretionaryCutPercent,
  ]);

  // Status Tiering
  const runwayTier = useMemo(() => {
    if (simulationResults.isInfinite) {
      return {
        level: 'antifragile',
        labelAr: '💎 استدامة مالية فائقة (لا يوجد عجز شهري)',
        labelEn: '💎 Net Positive Surplus (No Deficit)',
        color: 'emerald',
        bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        badgeBg: 'bg-emerald-600 text-white',
      };
    }
    if (simulationResults.runwayMonths >= 12) {
      return {
        level: 'antifragile',
        labelAr: '💎 درع مالي منيع (أكثر من سنة كاملة)',
        labelEn: '💎 Antifragile Buffer (12+ Months)',
        color: 'emerald',
        bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        badgeBg: 'bg-emerald-600 text-white',
      };
    }
    if (simulationResults.runwayMonths >= 6) {
      return {
        level: 'safe',
        labelAr: '🟢 أمان مالي ممتاز (مطابق للقاعدة رقم 5)',
        labelEn: '🟢 Safe & Fully Compliant (6-12 Months)',
        color: 'emerald',
        bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        badgeBg: 'bg-emerald-600 text-white',
      };
    }
    if (simulationResults.runwayMonths >= 3) {
      return {
        level: 'moderate',
        labelAr: '🟡 مدرج طوارئ متوسط (3 إلى 6 أشهر)',
        labelEn: '🟡 Moderate Runway (3-6 Months)',
        color: 'amber',
        bg: 'bg-amber-50 text-amber-800 border-amber-200',
        badgeBg: 'bg-amber-600 text-white',
      };
    }
    return {
      level: 'critical',
      labelAr: '🔴 خطر وشيك - أقل من 3 أشهر',
      labelEn: '🔴 Critical Warning (< 3 Months)',
      color: 'rose',
      bg: 'bg-rose-50 text-rose-800 border-rose-200',
      badgeBg: 'bg-rose-600 text-white',
    };
  }, [simulationResults.runwayMonths, simulationResults.isInfinite]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold">
              <ShieldAlert className="w-3.5 h-3.5 text-slate-700" />
              <span>{language === 'ar' ? 'اختبار التحمل ومدرج الطوارئ' : 'Emergency Fund Runway & Stress-Test'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">
              {language === 'ar'
                ? 'كم شهراً تستطيع الصمود في حال انقطاع الدخل؟'
                : 'How Many Months Can You Sustain If Income Stops?'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              {language === 'ar'
                ? 'تطبيقاً للقاعدة الذهبية الخامسة (صندوق الطوارئ يحميك من الاقتراض)، يحاكي هذا النظام قدرتك المالية على مواجهة الصدمات الطارئة وانقطاع الدخل بدقة متناهية.'
                : 'Applying Golden Rule #5 (Emergency Fund prevents debt traps), this interactive simulator tests your survival runway under real-world economic shocks.'}
            </p>
          </div>

          {/* Quick Stat Badge */}
          <div className={`p-4 rounded-2xl border ${runwayTier.bg} shrink-0 text-center min-w-[200px]`}>
            <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">
              {language === 'ar' ? 'مدرج البقاء الحالي' : 'Current Runway'}
            </div>
            <div className="text-2xl sm:text-3xl font-black mt-1">
              {simulationResults.isInfinite
                ? '∞'
                : `${simulationResults.runwayMonths} ${language === 'ar' ? 'شهر' : 'Months'}`}
            </div>
            <div className="text-[11px] font-semibold mt-1">
              {simulationResults.isInfinite
                ? language === 'ar' ? 'تدفق إيجابي مستمر' : 'Self-Sustaining'
                : `~${simulationResults.runwayDays} ${language === 'ar' ? 'يوماً من الأمان' : 'Days of Coverage'}`}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Controls vs Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Stress-Test Controls & Input Parameters */}
        <div className="lg:col-span-5 space-y-5">
          {/* Card 1: Liquid Reserves & Base Expenses */}
          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-gray-900">
                  {language === 'ar' ? 'المدخرات والالتزامات الأساسية' : 'Reserves & Baseline Outflows'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setLiquidReserves(defaultLiquidSavings);
                  setFixedObligations(calculatedObligations);
                  setEssentialLiving(calculatedEssentials);
                  setDiscretionarySpend(calculatedDiscretionary);
                  setIncomeRetentionRate(0);
                  setExpenseShockPercent(0);
                  setIsSpartanModeActive(false);
                  setDiscretionaryCutPercent(0);
                }}
                className="text-xs text-gray-500 hover:text-black flex items-center gap-1 cursor-pointer transition-colors"
                title={language === 'ar' ? 'استعادة القيم الافتراضية' : 'Reset to defaults'}
              >
                <RefreshCw className="w-3 h-3" />
                <span>{language === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>

            {/* Liquid Emergency Reserves */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'السيولة المتاحة لصندوق الطوارئ:' : 'Liquid Emergency Cash Reserves:'}</span>
                <span className="font-mono text-black font-black">
                  {liquidReserves.toLocaleString()} {currSym}
                </span>
              </label>
              <input
                type="number"
                min="0"
                step="50"
                value={liquidReserves}
                onChange={(e) => setLiquidReserves(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black font-semibold"
              />
            </div>

            {/* Fixed Monthly Obligations */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'الالتزامات الثابتة الحتمية (إيجار، قروض، فواتير):' : 'Fixed Monthly Obligations (Rent, Loans):'}</span>
                <span className="font-mono text-black font-bold">
                  {fixedObligations.toLocaleString()} {currSym}
                </span>
              </label>
              <input
                type="number"
                min="0"
                step="25"
                value={fixedObligations}
                onChange={(e) => setFixedObligations(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black font-semibold"
              />
            </div>

            {/* Essential Living (Groceries & utilities) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'المعيشة الأساسية الحتمية (طعام، دواء، تدفئة):' : 'Essential Living (Groceries, Meds):'}</span>
                <span className="font-mono text-black font-bold">
                  {essentialLiving.toLocaleString()} {currSym}
                </span>
              </label>
              <input
                type="number"
                min="0"
                step="25"
                value={essentialLiving}
                onChange={(e) => setEssentialLiving(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black font-semibold"
              />
            </div>

            {/* Discretionary Lifestyle Spend */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'الإنفاق المرن والترفيهي (مطاعم، تسوق):' : 'Discretionary Lifestyle Spend:'}</span>
                <span className="font-mono text-gray-500 font-semibold">
                  {discretionarySpend.toLocaleString()} {currSym}
                </span>
              </label>
              <input
                type="number"
                min="0"
                step="25"
                value={discretionarySpend}
                onChange={(e) => setDiscretionarySpend(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black font-semibold"
              />
            </div>
          </div>

          {/* Card 2: Stress-Test Scenarios & Survival Switches */}
          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  {language === 'ar' ? 'سيناريوهات الصدمة الاقتصادية' : 'Economic Shock Scenarios'}
                </h3>
                <p className="text-[11px] text-gray-500">
                  {language === 'ar' ? 'اختبر ردة الفعل تحت مختلف مستويات المخاطر' : 'Test resilience under different shocks'}
                </p>
              </div>
            </div>

            {/* Scenario 1: Income Disruption */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-gray-800">
                <span>{language === 'ar' ? 'مستوى الدخل المتبقي أثناء الأزمة:' : 'Income Retained During Crisis:'}</span>
                <span className="font-mono text-rose-700 font-black">{incomeRetentionRate}%</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setIncomeRetentionRate(0)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    incomeRetentionRate === 0
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  🛑 {language === 'ar' ? 'انقطاع تام (0%)' : 'Total Loss (0%)'}
                </button>
                <button
                  type="button"
                  onClick={() => setIncomeRetentionRate(50)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    incomeRetentionRate === 50
                      ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  📉 {language === 'ar' ? 'خصم النصف (50%)' : 'Cut 50%'}
                </button>
                <button
                  type="button"
                  onClick={() => setIncomeRetentionRate(100)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    incomeRetentionRate === 100
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  💼 {language === 'ar' ? 'دخل كامل (100%)' : 'Full (100%)'}
                </button>
              </div>
            </div>

            {/* Scenario 2: Emergency Expense Shock (+0%, +25%, +50%) */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between text-xs font-bold text-gray-800">
                <span>{language === 'ar' ? 'صدمة مصاريف طارئة إضافية (+%):' : 'Emergency Expense Spike (+%):'}</span>
                <span className="font-mono text-amber-700 font-black">+{expenseShockPercent}%</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[0, 25, 50].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setExpenseShockPercent(pct)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      expenseShockPercent === pct
                        ? 'bg-black text-white border-black shadow-xs'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {pct === 0 ? (language === 'ar' ? 'طبيعي (+0%)' : 'Normal (+0%)') : `+${pct}% ${language === 'ar' ? 'صدمة' : 'Shock'}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario 3: Spartan Mode (Survival Mode) Toggle */}
            <div className="pt-2 border-t border-gray-100">
              <div
                onClick={() => setIsSpartanModeActive(!isSpartanModeActive)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSpartanModeActive
                    ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-500'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black ${
                      isSpartanModeActive ? 'bg-emerald-600 text-white' : 'bg-gray-300 text-gray-700'
                    }`}
                  >
                    🛡️
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">
                      {language === 'ar' ? 'تفعيل وضع التقشف الصارم (Spartan Mode)' : 'Activate Spartan Survival Mode'}
                    </div>
                    <div className="text-[11px] text-gray-500">
                      {language === 'ar' ? 'تجميد فوري لكافة المصاريف الترفيهية والشخصية' : 'Instantly cuts 100% of discretionary spend'}
                    </div>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                    isSpartanModeActive ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-gray-300 bg-white'
                  }`}
                >
                  {isSpartanModeActive && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Output Metrics, Visual Timeline & Benchmarks */}
        <div className="lg:col-span-7 space-y-5">
          {/* Main Runway Result Card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {language === 'ar' ? 'نتيجة التحليل الشامل' : 'Comprehensive Stress Analysis'}
                </span>
                <h3 className="text-lg font-black text-gray-900 mt-0.5">
                  {runwayTier.labelAr && language === 'ar' ? runwayTier.labelAr : runwayTier.labelEn}
                </h3>
              </div>
              <div className={`px-3.5 py-1.5 rounded-full text-xs font-black ${runwayTier.badgeBg}`}>
                {simulationResults.isInfinite
                  ? language === 'ar' ? 'اكتفاء ذاتي' : 'Self-Sustaining'
                  : `${simulationResults.runwayMonths} ${language === 'ar' ? 'أشهر تغطية' : 'Months Coverage'}`}
              </div>
            </div>

            {/* 3 Core Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Metric 1: Monthly Outflow (Burn Rate) */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="text-[11px] font-bold text-gray-500">
                  {language === 'ar' ? 'معدل الحرق الشهري (Burn Rate)' : 'Monthly Outflow (Burn Rate)'}
                </div>
                <div className="text-lg font-black text-gray-900 mt-1">
                  {simulationResults.totalMonthlyBurn.toLocaleString()} {currSym}
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  {isSpartanModeActive
                    ? language === 'ar' ? 'في وضع التقشف الحتمي' : 'In Spartan minimum mode'
                    : language === 'ar' ? 'شاملاً الالتزامات والمعيشة' : 'Including obligations & living'}
                </div>
              </div>

              {/* Metric 2: Net Monthly Deficit */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="text-[11px] font-bold text-gray-500">
                  {language === 'ar' ? 'العجز الصافي الشهري' : 'Net Monthly Deficit'}
                </div>
                <div className="text-lg font-black text-rose-700 mt-1">
                  {simulationResults.netMonthlyDeficit > 0
                    ? `-${simulationResults.netMonthlyDeficit.toLocaleString()} ${currSym}`
                    : `+${Math.abs(simulationResults.netMonthlyDeficit).toLocaleString()} ${currSym}`}
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  {language === 'ar' ? 'المبلغ المسحوب شهرياً من المدخرات' : 'Monthly drawdown from reserves'}
                </div>
              </div>

              {/* Metric 3: Estimated Date of Exhaustion */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="text-[11px] font-bold text-gray-500">
                  {language === 'ar' ? 'تاريخ نفاد السيولة التقريبي' : 'Projected Exhaustion Date'}
                </div>
                <div className="text-sm font-black text-gray-900 mt-1.5 flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-gray-500 shrink-0" />
                  <span>
                    {simulationResults.isInfinite
                      ? language === 'ar' ? 'لا ينفد أبداً' : 'Never (Sustainable)'
                      : simulationResults.exhaustionDate.toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                  </span>
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  {simulationResults.isInfinite
                    ? language === 'ar' ? 'الفائض يغطي النفقات' : 'Inflow covers outflow'
                    : `~${simulationResults.runwayDays} ${language === 'ar' ? 'يوماً من اليوم' : 'Days from today'}`}
                </div>
              </div>
            </div>

            {/* Rule #5 Targets Progress Gauge */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{language === 'ar' ? 'مؤشر كفاية القاعدة رقم 5 (صندوق الطوارئ)' : 'Rule #5 Compliance Target (6 Months Minimum)'}</span>
                </div>
                <span className="font-black text-slate-900 font-mono">
                  {simulationResults.reserveRatio.toFixed(0)}% {language === 'ar' ? 'من الهدف' : 'of Target'}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden relative">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    simulationResults.reserveRatio >= 100
                      ? 'bg-emerald-500'
                      : simulationResults.reserveRatio >= 50
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${simulationResults.reserveRatio}%` }}
                />
              </div>

              {/* Benchmark Milestones */}
              <div className="grid grid-cols-3 gap-2 text-center pt-1 text-[11px]">
                <div className="p-2 rounded-xl bg-white border border-slate-200">
                  <div className="text-gray-400 font-bold">{language === 'ar' ? 'حد أدنى (3 أشهر)' : '3 Months (Min)'}</div>
                  <div className="font-black text-gray-800 mt-0.5">{simulationResults.target3Months.toLocaleString()} {currSym}</div>
                </div>
                <div className="p-2 rounded-xl bg-white border border-slate-200 ring-1 ring-emerald-500">
                  <div className="text-emerald-700 font-bold">{language === 'ar' ? 'المثالي (6 أشهر)' : '6 Months (Golden)'}</div>
                  <div className="font-black text-emerald-900 mt-0.5">{simulationResults.target6Months.toLocaleString()} {currSym}</div>
                </div>
                <div className="p-2 rounded-xl bg-white border border-slate-200">
                  <div className="text-gray-400 font-bold">{language === 'ar' ? 'حصانة تامة (12 شهر)' : '12 Months (Fortress)'}</div>
                  <div className="font-black text-gray-800 mt-0.5">{simulationResults.target12Months.toLocaleString()} {currSym}</div>
                </div>
              </div>
            </div>

            {/* Visual Depletion Table / Step Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gray-500" />
                  <span>{language === 'ar' ? 'مسار استنزاف السيولة شهراً بشهر' : 'Month-by-Month Depletion Trajectory'}</span>
                </h4>
                <span className="text-[11px] text-gray-400">
                  {language === 'ar' ? `المحاكاة لـ ${simulationResults.monthlyProjection.length} أشهر` : `Projecting ${simulationResults.monthlyProjection.length} months`}
                </span>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-gray-200 max-h-60 overflow-y-auto">
                <table className="w-full text-xs text-start">
                  <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200 sticky top-0">
                    <tr>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'الشهر' : 'Month'}</th>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'الرصيد الابتدائي' : 'Start Balance'}</th>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'الصرف' : 'Outflow'}</th>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'الرصيد المتبقي' : 'Ending Balance'}</th>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'الحالة' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {simulationResults.monthlyProjection.map((row) => (
                      <tr key={row.month} className="hover:bg-gray-50 transition-colors">
                        <td className="p-2.5 font-bold text-gray-900">
                          {language === 'ar' ? `الشهر ${row.month}` : `Month ${row.month}`}
                        </td>
                        <td className="p-2.5 font-mono text-gray-600">
                          {row.startingBalance.toLocaleString()} {currSym}
                        </td>
                        <td className="p-2.5 font-mono text-rose-600">
                          -{row.outflow.toLocaleString()} {currSym}
                        </td>
                        <td className="p-2.5 font-mono font-bold text-gray-900">
                          {row.endingBalance.toLocaleString()} {currSym}
                        </td>
                        <td className="p-2.5">
                          {row.endingBalance > 0 ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                              <CheckCircle2 className="w-3 h-3" />
                              {language === 'ar' ? 'مغطى' : 'Funded'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">
                              <AlertTriangle className="w-3 h-3" />
                              {language === 'ar' ? 'نفاد السيولة' : 'Exhausted'}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
