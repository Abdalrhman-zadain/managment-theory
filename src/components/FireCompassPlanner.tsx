import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  TrendingUp, 
  Target, 
  Sparkles, 
  Calendar, 
  DollarSign, 
  Percent, 
  CheckCircle2, 
  Zap, 
  Coffee, 
  Crown, 
  ShieldCheck, 
  ArrowRight,
  RefreshCw,
  Clock
} from 'lucide-react';
import { CurrencyCode, SmartGoal } from '../types';
import { CURRENCIES } from '../constants/currencies';
import { TRANSLATIONS } from '../constants/translations';

interface FireCompassPlannerProps {
  totalIncome: number;
  investmentsThird: number;
  personalThird: number;
  obligationsThird: number;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

type FireType = 'lean' | 'standard' | 'fat' | 'coast';

export const FireCompassPlanner: React.FC<FireCompassPlannerProps> = ({
  totalIncome,
  investmentsThird,
  personalThird,
  obligationsThird,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const curr = CURRENCIES[currency];
  const currSym = language === 'ar' ? curr.symbolAr : curr.symbolEn;

  // Initial State Defaults
  const [currentNetWorth, setCurrentNetWorth] = useState<number>(15000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(investmentsThird || 500);
  const [expectedAnnualReturn, setExpectedAnnualReturn] = useState<number>(8.0); // 8% nominal return
  const [inflationRate, setInflationRate] = useState<number>(2.5); // 2.5% inflation
  const [safeWithdrawalRate, setSafeWithdrawalRate] = useState<number>(4.0); // 4% Rule
  const [fireType, setFireType] = useState<FireType>('standard');
  const [customMonthlyTargetSpend, setCustomMonthlyTargetSpend] = useState<number>(totalIncome || 1500);

  // Auto-calculated monthly target spend based on FIRE archetype
  const activeMonthlySpendTarget = useMemo(() => {
    switch (fireType) {
      case 'lean':
        // Bare essentials only: obligations + essential food (approx obligations + half personal)
        return obligationsThird + personalThird * 0.5;
      case 'standard':
        // 100% of current living budget (personal + obligations)
        return personalThird + obligationsThird;
      case 'fat':
        // 150% of total income for luxury, extensive travel & abundant philanthropy
        return totalIncome * 1.5;
      case 'coast':
        // Standard lifestyle target
        return personalThird + obligationsThird;
      default:
        return customMonthlyTargetSpend;
    }
  }, [fireType, obligationsThird, personalThird, totalIncome, customMonthlyTargetSpend]);

  // Comprehensive FIRE Math Calculations
  const fireCalculations = useMemo(() => {
    const annualSpendNeeded = activeMonthlySpendTarget * 12;
    
    // FIRE Target Number = Annual Expense / (SWR / 100) (e.g. Annual * 25 for 4% SWR)
    const swrDecimal = Math.max(0.01, safeWithdrawalRate / 100);
    const fireTargetNumber = annualSpendNeeded / swrDecimal;

    // Real Annual Return adjusted for inflation
    const realAnnualReturn = (expectedAnnualReturn - inflationRate) / 100;
    const realMonthlyRate = Math.pow(1 + realAnnualReturn, 1 / 12) - 1;

    // Calculate months to reach FIRE Number using Future Value formula iteration
    let balance = currentNetWorth;
    let monthsElapsed = 0;
    const maxMonths = 600; // 50 years cap

    const timelineData: Array<{
      year: number;
      principal: number;
      compoundBalance: number;
      isFireReached: boolean;
    }> = [];

    let totalPrincipalInvested = currentNetWorth;
    timelineData.push({
      year: 0,
      principal: Math.round(totalPrincipalInvested),
      compoundBalance: Math.round(balance),
      isFireReached: balance >= fireTargetNumber,
    });

    for (let m = 1; m <= maxMonths; m++) {
      balance = balance * (1 + realMonthlyRate) + monthlyContribution;
      totalPrincipalInvested += monthlyContribution;

      if (m % 12 === 0) {
        const year = m / 12;
        if (year <= 35) {
          timelineData.push({
            year,
            principal: Math.round(totalPrincipalInvested),
            compoundBalance: Math.round(balance),
            isFireReached: balance >= fireTargetNumber,
          });
        }
      }

      if (balance >= fireTargetNumber && monthsElapsed === 0) {
        monthsElapsed = m;
      }
    }

    if (monthsElapsed === 0 && balance >= fireTargetNumber) {
      monthsElapsed = 0; // Already reached!
    } else if (monthsElapsed === 0) {
      monthsElapsed = maxMonths;
    }

    const yearsToFire = monthsElapsed / 12;
    const currentProgressPercent = Math.min(100, (currentNetWorth / fireTargetNumber) * 100);

    // Coast FIRE Milestone: amount needed today so that without adding any more savings, it grows to FIRE by age 60
    const yearsToRetireDefault = 25;
    const coastFireTargetToday = fireTargetNumber / Math.pow(1 + realAnnualReturn, yearsToRetireDefault);

    // Target Date
    const fireDate = new Date();
    fireDate.setMonth(fireDate.getMonth() + Math.round(monthsElapsed));

    return {
      annualSpendNeeded,
      fireTargetNumber: Math.round(fireTargetNumber),
      realAnnualReturn: Number((realAnnualReturn * 100).toFixed(2)),
      yearsToFire: Number(yearsToFire.toFixed(1)),
      monthsToFire: monthsElapsed,
      fireDate,
      currentProgressPercent: Number(currentProgressPercent.toFixed(1)),
      coastFireTargetToday: Math.round(coastFireTargetToday),
      timelineData,
    };
  }, [
    activeMonthlySpendTarget,
    safeWithdrawalRate,
    expectedAnnualReturn,
    inflationRate,
    currentNetWorth,
    monthlyContribution,
  ]);

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold">
              <Compass className="w-3.5 h-3.5 text-amber-700" />
              <span>{language === 'ar' ? 'بوصلة الاستقلال المالي والتقاعد المبكر (FIRE)' : 'Financial Independence & Early Retirement (FIRE) Compass'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">
              {language === 'ar'
                ? 'متى يتحقق استقلالك المالي وتعيش من عوائد أصولك؟'
                : 'Your Timeline to Freedom & Passive Income Mastery'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              {language === 'ar'
                ? 'تطبيقاً للقاعدة الذهبية الثانية (الأصول تشتري الكماليات وليس جهدك)، تحسب هذه البوصلة حجم المحفظة المستهدفة وسنوات الوصول لحرية الاختيار والتقاعد المريح.'
                : 'Applying Golden Rule #2 (Assets buy luxury, not your time), calculate your exact net worth target and countdown to financial autonomy.'}
            </p>
          </div>

          {/* Quick Target Number Badge */}
          <div className="p-4 rounded-2xl bg-black text-white shrink-0 text-center min-w-[210px] shadow-sm">
            <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
              {language === 'ar' ? 'رقم الحرية المالية المستهدف' : 'Target FIRE Nest Egg'}
            </div>
            <div className="text-2xl sm:text-3xl font-black mt-1 font-mono text-amber-400">
              {fireCalculations.fireTargetNumber.toLocaleString()}{' '}
              <span className="text-sm text-white">{currSym}</span>
            </div>
            <div className="text-[11px] font-semibold text-gray-300 mt-1">
              {fireCalculations.yearsToFire <= 0
                ? language === 'ar' ? '🎉 تم تحقيق الهدف!' : '🎉 Target Achieved!'
                : `${fireCalculations.yearsToFire} ${language === 'ar' ? 'سنة متبقية' : 'Years to Freedom'}`}
            </div>
          </div>
        </div>
      </div>

      {/* FIRE Archetype Selector */}
      <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-3">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          {language === 'ar' ? 'اختر نمط الاستقلال المالي المناسب لك (FIRE Archetype):' : 'Select Your Target FIRE Lifestyle Model:'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Lean FIRE */}
          <button
            type="button"
            onClick={() => setFireType('lean')}
            className={`p-4 rounded-2xl border text-start transition-all cursor-pointer space-y-2 ${
              fireType === 'lean'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-slate-800'
                : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <Zap className={`w-4 h-4 ${fireType === 'lean' ? 'text-amber-400' : 'text-slate-700'}`} />
              <div className="font-bold text-xs">
                {language === 'ar' ? 'التقاعد الاقتصادي (Lean FIRE)' : 'Lean FIRE (Essential)'}
              </div>
            </div>
            <p className={`text-[11px] leading-relaxed ${fireType === 'lean' ? 'text-gray-300' : 'text-gray-500'}`}>
              {language === 'ar'
                ? 'يغطي النفقات الحتمية والمعيشة الأساسية فقط للتحرر السريع.'
                : 'Covers essential living & obligations only for rapid independence.'}
            </p>
            <div className="font-mono text-xs font-black pt-1">
              ~{Math.round(obligationsThird + personalThird * 0.5).toLocaleString()} {currSym}/mo
            </div>
          </button>

          {/* Standard FIRE */}
          <button
            type="button"
            onClick={() => setFireType('standard')}
            className={`p-4 rounded-2xl border text-start transition-all cursor-pointer space-y-2 ${
              fireType === 'standard'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-slate-800'
                : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className={`w-4 h-4 ${fireType === 'standard' ? 'text-emerald-400' : 'text-emerald-700'}`} />
              <div className="font-bold text-xs">
                {language === 'ar' ? 'الاستقلال المعياري (Standard FIRE)' : 'Standard FIRE (100%)'}
              </div>
            </div>
            <p className={`text-[11px] leading-relaxed ${fireType === 'standard' ? 'text-gray-300' : 'text-gray-500'}`}>
              {language === 'ar'
                ? 'يستبدل 100% من نمط معيشتك والتزاماتك الحالية بالكامل.'
                : 'Fully replaces 100% of current living standard and comforts.'}
            </p>
            <div className="font-mono text-xs font-black pt-1">
              ~{Math.round(personalThird + obligationsThird).toLocaleString()} {currSym}/mo
            </div>
          </button>

          {/* Fat FIRE */}
          <button
            type="button"
            onClick={() => setFireType('fat')}
            className={`p-4 rounded-2xl border text-start transition-all cursor-pointer space-y-2 ${
              fireType === 'fat'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-slate-800'
                : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <Crown className={`w-4 h-4 ${fireType === 'fat' ? 'text-amber-400' : 'text-amber-600'}`} />
              <div className="font-bold text-xs">
                {language === 'ar' ? 'الاستقلال الوفير (Fat FIRE)' : 'Fat FIRE (Abundant)'}
              </div>
            </div>
            <p className={`text-[11px] leading-relaxed ${fireType === 'fat' ? 'text-gray-300' : 'text-gray-500'}`}>
              {language === 'ar'
                ? 'دخل سلبي فائض (150%) للسفر الفاخر والرفاهية والوقف الخيري.'
                : '150%+ of income for upscale lifestyle, travel, and philanthropy.'}
            </p>
            <div className="font-mono text-xs font-black pt-1">
              ~{Math.round(totalIncome * 1.5).toLocaleString()} {currSym}/mo
            </div>
          </button>

          {/* Coast FIRE */}
          <button
            type="button"
            onClick={() => setFireType('coast')}
            className={`p-4 rounded-2xl border text-start transition-all cursor-pointer space-y-2 ${
              fireType === 'coast'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-slate-800'
                : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <Coffee className={`w-4 h-4 ${fireType === 'coast' ? 'text-emerald-400' : 'text-emerald-700'}`} />
              <div className="font-bold text-xs">
                {language === 'ar' ? 'استثمار ساحلي (Coast FIRE)' : 'Coast FIRE (Compounding)'}
              </div>
            </div>
            <p className={`text-[11px] leading-relaxed ${fireType === 'coast' ? 'text-gray-300' : 'text-gray-500'}`}>
              {language === 'ar'
                ? 'ادخار مبلغ كافٍ ينمو ذاتياً حتى التقاعد بينما تعمل لمتعتك.'
                : 'Reach a threshold where savings compound untouched for retirement.'}
            </p>
            <div className="font-mono text-xs font-black pt-1">
              {fireCalculations.coastFireTargetToday.toLocaleString()} {currSym} {language === 'ar' ? 'اليوم' : 'now'}
            </div>
          </button>
        </div>
      </div>

      {/* Main Grid: Parameters vs Milestone Projections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Investment Parameters Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900">
                {language === 'ar' ? 'معاملات المحفظة ومعدل التراكم' : 'Portfolio & Compounding Parameters'}
              </h3>
              <button
                onClick={() => {
                  setCurrentNetWorth(15000);
                  setMonthlyContribution(investmentsThird);
                  setExpectedAnnualReturn(8.0);
                  setInflationRate(2.5);
                  setSafeWithdrawalRate(4.0);
                }}
                className="text-xs text-gray-500 hover:text-black flex items-center gap-1 cursor-pointer transition-colors"
                title={language === 'ar' ? 'استعادة الافتراضات' : 'Reset defaults'}
              >
                <RefreshCw className="w-3 h-3" />
                <span>{language === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>

            {/* Current Net Worth Invested */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'رأس المال المستثمر حالياً:' : 'Current Invested Net Worth:'}</span>
                <span className="font-mono text-black font-black">
                  {currentNetWorth.toLocaleString()} {currSym}
                </span>
              </label>
              <input
                type="number"
                min="0"
                step="500"
                value={currentNetWorth}
                onChange={(e) => setCurrentNetWorth(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black font-semibold"
              />
            </div>

            {/* Monthly Investment Contribution (from 1/3 vault) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'الاستثمار الشهري المستمر (⅓ الاستثمار):' : 'Monthly Contribution (⅓ Investment Vault):'}</span>
                <span className="font-mono text-emerald-700 font-black">
                  {monthlyContribution.toLocaleString()} {currSym}/mo
                </span>
              </label>
              <input
                type="number"
                min="0"
                step="50"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black font-semibold"
              />
            </div>

            {/* Expected Annual Return Rate (%) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'العائد السنوي المتوقع على الاستثمارات (%):' : 'Expected Annual ROI (%):'}</span>
                <span className="font-mono font-bold text-gray-900">{expectedAnnualReturn}%</span>
              </label>
              <input
                type="range"
                min="3"
                max="16"
                step="0.5"
                value={expectedAnnualReturn}
                onChange={(e) => setExpectedAnnualReturn(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-semibold">
                <span>3% (تحفظي)</span>
                <span>8% (مؤشرات عالمية S&P 500)</span>
                <span>15%+ (عقارات ونمو)</span>
              </div>
            </div>

            {/* Annual Inflation Rate (%) */}
            <div className="space-y-1.5 pt-2 border-t border-gray-100">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'معدل التضخم السنوي المقدر (%):' : 'Expected Inflation Rate (%):'}</span>
                <span className="font-mono font-bold text-gray-900">{inflationRate}%</span>
              </label>
              <input
                type="range"
                min="1"
                max="8"
                step="0.5"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            {/* Safe Withdrawal Rate (SWR) */}
            <div className="space-y-1.5 pt-2 border-t border-gray-100">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>{language === 'ar' ? 'معدل السحب الآمن السنوي (SWR):' : 'Safe Withdrawal Rate (SWR):'}</span>
                <span className="font-mono font-bold text-gray-900">{safeWithdrawalRate}%</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[3.0, 3.5, 4.0].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setSafeWithdrawalRate(rate)}
                    className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      safeWithdrawalRate === rate
                        ? 'bg-black text-white border-black'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {rate}% {rate === 4.0 ? (language === 'ar' ? '(قاعدة 4%)' : '(4% Rule)') : ''}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Outcomes, Progress, and Timeline Chart */}
        <div className="lg:col-span-7 space-y-5">
          {/* Progress & Milestone Countdown Card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {language === 'ar' ? 'تاريخ الوصول المتوقع' : 'Target Milestone Horizon'}
                </span>
                <h3 className="text-lg font-black text-gray-900 mt-0.5">
                  {fireCalculations.yearsToFire <= 0
                    ? language === 'ar' ? '🌟 محققة بالكامل الآن!' : '🌟 Financial Freedom Reached!'
                    : fireCalculations.fireDate.toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
                        year: 'numeric',
                        month: 'long',
                      })}
                </h3>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-center font-mono">
                <div className="text-[10px] uppercase font-bold text-amber-700">
                  {language === 'ar' ? 'الوقت المتبقي' : 'Timeline'}
                </div>
                <div className="text-sm font-black mt-0.5">
                  {fireCalculations.yearsToFire} {language === 'ar' ? 'سنة' : 'Years'}
                </div>
              </div>
            </div>

            {/* Target Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-gray-800">
                <span>{language === 'ar' ? 'نسبة إنجاز المحفظة من هدف الحرية المالية:' : 'Nest Egg Target Progress:'}</span>
                <span className="font-mono font-black text-black">{fireCalculations.currentProgressPercent}%</span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-gray-100 overflow-hidden relative border border-gray-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${fireCalculations.currentProgressPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-gray-500">
                <span>{currentNetWorth.toLocaleString()} {currSym} {language === 'ar' ? '(الحالي)' : '(Current)'}</span>
                <span>{fireCalculations.fireTargetNumber.toLocaleString()} {currSym} {language === 'ar' ? '(المستهدف)' : '(Target)'}</span>
              </div>
            </div>

            {/* 3 Outcome Metric Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="text-[11px] font-bold text-gray-500">
                  {language === 'ar' ? 'الدخل السلبي الشهري المستدام' : 'Monthly Passive SWR'}
                </div>
                <div className="text-base font-black text-emerald-700 mt-1 font-mono">
                  {activeMonthlySpendTarget.toLocaleString()} {currSym}
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  {language === 'ar' ? 'دون استنزاف رأس المال' : 'Without touching principal'}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="text-[11px] font-bold text-gray-500">
                  {language === 'ar' ? 'العائد الحقيقي بعد التضخم' : 'Real Return (Net Inflation)'}
                </div>
                <div className="text-base font-black text-gray-900 mt-1 font-mono">
                  +{fireCalculations.realAnnualReturn}%
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  {language === 'ar' ? 'النمو الفعلي للقوة الشرائية' : 'Pure purchasing power gain'}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="text-[11px] font-bold text-gray-500">
                  {language === 'ar' ? 'مضاعف الإنفاق السنوي' : 'Annual Expense Multiple'}
                </div>
                <div className="text-base font-black text-gray-900 mt-1 font-mono">
                  {(100 / safeWithdrawalRate).toFixed(0)}x
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  {language === 'ar' ? `على أساس SWR ${safeWithdrawalRate}%` : `Based on ${safeWithdrawalRate}% SWR`}
                </div>
              </div>
            </div>

            {/* Compounding Milestones Table */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{language === 'ar' ? 'معالم النمو التراكمي عبر السنوات' : 'Compounding Growth Milestone Trajectory'}</span>
                </h4>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-gray-200 max-h-56 overflow-y-auto">
                <table className="w-full text-xs text-start">
                  <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200 sticky top-0">
                    <tr>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'السنة' : 'Year'}</th>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'إجمالي ما دفعته (أصل)' : 'Principal Invested'}</th>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'قيمة المحفظة المركبة' : 'Compound Portfolio Value'}</th>
                      <th className="p-2.5 text-start">{language === 'ar' ? 'حالة الحرية' : 'Milestone'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {fireCalculations.timelineData.map((row) => (
                      <tr key={row.year} className="hover:bg-gray-50 transition-colors">
                        <td className="p-2.5 font-bold text-gray-900">
                          {row.year === 0 ? (language === 'ar' ? 'الآن (البداية)' : 'Now (Year 0)') : `${language === 'ar' ? 'سنة' : 'Year'} ${row.year}`}
                        </td>
                        <td className="p-2.5 font-mono text-gray-600">
                          {row.principal.toLocaleString()} {currSym}
                        </td>
                        <td className="p-2.5 font-mono font-black text-gray-900">
                          {row.compoundBalance.toLocaleString()} {currSym}
                        </td>
                        <td className="p-2.5">
                          {row.isFireReached ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                              <Sparkles className="w-3 h-3 text-emerald-600" />
                              {language === 'ar' ? '🎉 حرية مالية (FIRE)' : '🎉 Freedom (FIRE)'}
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold text-gray-400">
                              {((row.compoundBalance / fireCalculations.fireTargetNumber) * 100).toFixed(0)}%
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
