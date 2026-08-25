import React from 'react';
import { 
  ShoppingBag, 
  Building2, 
  TrendingUp, 
  ShieldCheck, 
  Wallet, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertTriangle,
  Sparkles,
  Zap
} from 'lucide-react';
import { CurrencyCode, ThirdCategory, Transaction, ObligationItem, InvestmentAsset } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency, calculateThirds } from '../lib/formatters';

interface OverviewHeroProps {
  totalIncome: number;
  transactions: Transaction[];
  obligations: ObligationItem[];
  investments: InvestmentAsset[];
  currency: CurrencyCode;
  language: 'ar' | 'en';
  onSelectThird: (third: ThirdCategory) => void;
  onOpenAddTransaction: (thirdDefault?: ThirdCategory) => void;
  onOpenIncomeSplitter: () => void;
}

export const OverviewHero: React.FC<OverviewHeroProps> = ({
  totalIncome,
  transactions,
  obligations,
  investments,
  currency,
  language,
  onSelectThird,
  onOpenAddTransaction,
  onOpenIncomeSplitter,
}) => {
  const t = TRANSLATIONS[language];
  const thirds = calculateThirds(totalIncome);

  // Calculate actuals
  const personalSpent = transactions
    .filter((tx) => tx.third === 'personal')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const obligationsPaid = transactions
    .filter((tx) => tx.third === 'obligations')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const investmentAllocated = transactions
    .filter((tx) => tx.third === 'investment')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalPortfolioValue = investments.reduce((sum, a) => sum + a.currentValue, 0);
  const totalMonthlyPassiveIncome = investments.reduce((sum, a) => sum + a.monthlyCashFlow, 0);

  const personalRemaining = Math.max(0, thirds.personal - personalSpent);
  const personalBurnPercent = Math.min(100, Math.round((personalSpent / (thirds.personal || 1)) * 100));

  const obligationsSurplus = Math.max(0, thirds.obligations - obligationsPaid);
  const obligationsProgress = Math.min(100, Math.round((obligationsPaid / (thirds.obligations || 1)) * 100));

  const investmentProgress = Math.min(100, Math.round((investmentAllocated / (thirds.investment || 1)) * 100));

  return (
    <div className="space-y-6">
      {/* Mathematical Equality Minimalist Hero Strip */}
      <div className="bg-[#111111] text-white rounded-2xl p-5 sm:p-6 shadow-xs border border-neutral-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neutral-800 text-white rounded-xl border border-neutral-700 flex items-center justify-center font-bold text-sm">
              ⅓
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold">
                  {language === 'ar' ? 'المعادلة الذهبية لنظام الأثلاث' : 'THE GOLDEN 1/3 EQUATION'}
                </span>
                <span className="bg-neutral-800 text-gray-300 text-[10px] px-2 py-0.5 rounded-md font-medium border border-neutral-700">
                  {language === 'ar' ? 'تقسيم فوري متساوٍ' : 'Instant 3-Way Split'}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5 tracking-tight">
                {t.tagline}
              </h2>
            </div>
          </div>

          <button
            onClick={onOpenIncomeSplitter}
            className="flex items-center gap-1.5 px-4 py-2 bg-white text-[#111111] hover:bg-gray-100 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer shrink-0 shadow-xs"
          >
            <span>{language === 'ar' ? 'تعديل أو محاكاة الدخل' : 'Adjust / Simulate Income'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Dynamic Formula Display Cards */}
        <div className="mt-5 pt-5 border-t border-neutral-800 grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          {/* Total */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-3.5 flex flex-col justify-center">
            <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">
              {language === 'ar' ? 'المجموع الشهري' : 'Total Income'}
            </span>
            <span className="text-lg sm:text-2xl font-bold text-white mt-1">
              {formatCurrency(totalIncome, currency, language)}
            </span>
            <span className="text-[10px] text-gray-400 mt-0.5">{language === 'ar' ? '100% الدخل الكلي' : '100% Monthly'}</span>
          </div>

          {/* Equal 1: Personal */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-3.5 flex flex-col justify-center">
            <div className="flex items-center justify-center gap-1 text-gray-300 text-xs font-semibold">
              <span>⅓ {language === 'ar' ? 'الشخصي' : 'Personal'}</span>
            </div>
            <span className="text-base sm:text-xl font-bold text-white mt-1">
              {formatCurrency(thirds.personal, currency, language)}
            </span>
            <span className="text-[10px] text-gray-400 mt-0.5">
              {language === 'ar' ? '33.3% مصاريف المعيشة' : '33.3% Discretionary'}
            </span>
          </div>

          {/* Equal 2: Obligations */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-3.5 flex flex-col justify-center">
            <div className="flex items-center justify-center gap-1 text-gray-300 text-xs font-semibold">
              <span>⅓ {language === 'ar' ? 'الالتزامات' : 'Obligations'}</span>
            </div>
            <span className="text-base sm:text-xl font-bold text-white mt-1">
              {formatCurrency(thirds.obligations, currency, language)}
            </span>
            <span className="text-[10px] text-gray-400 mt-0.5">
              {language === 'ar' ? '33.3% فواتير وديون' : '33.3% Commitments'}
            </span>
          </div>

          {/* Equal 3: Investments */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-3.5 flex flex-col justify-center">
            <div className="flex items-center justify-center gap-1 text-emerald-400 text-xs font-semibold">
              <span>⅓ {language === 'ar' ? 'الاستثمار' : 'Investment'}</span>
            </div>
            <span className="text-base sm:text-xl font-bold text-white mt-1">
              {formatCurrency(thirds.investment, currency, language)}
            </span>
            <span className="text-[10px] text-emerald-400/80 mt-0.5">
              {language === 'ar' ? '33.3% بناء الأصول' : '33.3% Wealth Assets'}
            </span>
          </div>
        </div>
      </div>

      {/* The 3 Core Pillars Minimalist Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* ========================================================= */}
        {/* PILLAR 1: 1/3 PERSONAL (الثلث الشخصي) */}
        {/* ========================================================= */}
        <div className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 shadow-xs transition-all flex flex-col justify-between overflow-hidden">
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 text-[#1a1a1a] flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1a1a1a] tracking-tight">
                    {t.personal.title}
                  </h3>
                  <p className="text-xs font-medium text-gray-500">
                    {t.personal.subtitle}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                33.33%
              </span>
            </div>

            {/* Slogan Banner */}
            <div className="mt-4 p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-center">
              <span className="text-xs text-gray-600">
                {language === 'ar' ? 'شعارك: ' : 'Slogan: '}
                <span className="text-[#1a1a1a] font-bold">{t.personal.slogan}</span>
              </span>
            </div>

            {/* Description */}
            <p className="mt-3 text-xs text-gray-500 leading-relaxed bg-gray-50/50 p-2.5 rounded-lg border border-gray-100">
              {t.personal.description}
            </p>

            {/* Financial Metrics */}
            <div className="mt-5 space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-gray-500 font-medium">{t.personal.budgetLabel}</span>
                <span className="text-lg font-bold text-[#1a1a1a]">
                  {formatCurrency(thirds.personal, currency, language)}
                </span>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-gray-600">{t.personal.spentLabel}: {formatCurrency(personalSpent, currency, language)}</span>
                  <span className={personalSpent > thirds.personal ? 'text-red-600 font-bold' : 'text-[#1a1a1a] font-semibold'}>
                    {personalBurnPercent}%
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${
                      personalSpent > thirds.personal ? 'bg-red-500' : 'bg-black'
                    }`}
                    style={{ width: `${personalBurnPercent}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-gray-100 text-xs">
                <span className="text-gray-500">{t.personal.remainingLabel}:</span>
                <span className={`font-bold ${personalRemaining <= 0 ? 'text-red-600' : 'text-[#1a1a1a]'}`}>
                  {formatCurrency(personalRemaining, currency, language)}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-4 bg-gray-50/80 border-t border-gray-200 flex gap-2">
            <button
              onClick={() => onOpenAddTransaction('personal')}
              className="flex-1 py-2 px-3 text-xs font-semibold text-white bg-black hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Wallet className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'تسجيل مصروف' : 'Log Expense'}</span>
            </button>
            <button
              onClick={() => onSelectThird('personal')}
              className="py-2 px-3 text-xs font-medium text-gray-700 hover:text-black bg-white hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'التفاصيل' : 'Details'}
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PILLAR 2: 1/3 OBLIGATIONS (ثلث الالتزامات) */}
        {/* ========================================================= */}
        <div className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 shadow-xs transition-all flex flex-col justify-between overflow-hidden">
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 text-[#1a1a1a] flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1a1a1a] tracking-tight">
                    {t.obligations.title}
                  </h3>
                  <p className="text-xs font-medium text-gray-500">
                    {t.obligations.subtitle}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                33.33%
              </span>
            </div>

            {/* Slogan Banner */}
            <div className="mt-4 p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-center">
              <span className="text-xs text-gray-600">
                {language === 'ar' ? 'شعارك: ' : 'Slogan: '}
                <span className="text-[#1a1a1a] font-bold">{t.obligations.slogan}</span>
              </span>
            </div>

            {/* Description */}
            <p className="mt-3 text-xs text-gray-500 leading-relaxed bg-gray-50/50 p-2.5 rounded-lg border border-gray-100">
              {t.obligations.description}
            </p>

            {/* Financial Metrics */}
            <div className="mt-5 space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-gray-500 font-medium">{t.obligations.budgetLabel}</span>
                <span className="text-lg font-bold text-[#1a1a1a]">
                  {formatCurrency(thirds.obligations, currency, language)}
                </span>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-gray-600">{t.obligations.paidLabel}: {formatCurrency(obligationsPaid, currency, language)}</span>
                  <span className="text-[#1a1a1a] font-semibold">{obligationsProgress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-neutral-800 rounded-full transition-all"
                    style={{ width: `${obligationsProgress}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-gray-100 text-xs">
                <span className="text-gray-500">{t.obligations.surplusLabel}:</span>
                <span className="font-bold text-[#1a1a1a] bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200">
                  {formatCurrency(obligationsSurplus, currency, language)}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-4 bg-gray-50/80 border-t border-gray-200 flex gap-2">
            <button
              onClick={() => onOpenAddTransaction('obligations')}
              className="flex-1 py-2 px-3 text-xs font-semibold text-white bg-black hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'سداد التزام / دين' : 'Pay Commitment'}</span>
            </button>
            <button
              onClick={() => onSelectThird('obligations')}
              className="py-2 px-3 text-xs font-medium text-gray-700 hover:text-black bg-white hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'جدول الديون' : 'Debt Plan'}
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PILLAR 3: 1/3 INVESTMENT (ثلث الاستثمار) */}
        {/* ========================================================= */}
        <div className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 shadow-xs transition-all flex flex-col justify-between overflow-hidden">
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 text-[#1a1a1a] flex items-center justify-center font-bold">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1a1a1a] tracking-tight">
                    {t.investment.title}
                  </h3>
                  <p className="text-xs font-medium text-gray-500">
                    {t.investment.subtitle}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                33.33%
              </span>
            </div>

            {/* Slogan Banner */}
            <div className="mt-4 p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-center">
              <span className="text-xs text-gray-600">
                {language === 'ar' ? 'شعارك: ' : 'Slogan: '}
                <span className="text-[#1a1a1a] font-bold">{t.investment.slogan}</span>
              </span>
            </div>

            {/* Description */}
            <p className="mt-3 text-xs text-gray-500 leading-relaxed bg-gray-50/50 p-2.5 rounded-lg border border-gray-100">
              {t.investment.description}
            </p>

            {/* Financial Metrics */}
            <div className="mt-5 space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-gray-500 font-medium">{t.investment.budgetLabel}</span>
                <span className="text-lg font-bold text-[#1a1a1a]">
                  {formatCurrency(thirds.investment, currency, language)}
                </span>
              </div>

              {/* Monthly Cash Flow badge */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-2.5">
                <div className="flex justify-between items-center text-xs font-medium text-gray-700">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-gray-500" />
                    <span>{language === 'ar' ? 'دخل شهري سلبي ناتج:' : 'Monthly Passive Inflow:'}</span>
                  </span>
                  <span className="text-[#1a1a1a] text-xs sm:text-sm font-bold">
                    +{formatCurrency(totalMonthlyPassiveIncome, currency, language)}/mo
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-gray-100 text-xs">
                <span className="text-gray-500">{t.investment.investedLabel}:</span>
                <span className="font-bold text-[#1a1a1a] text-sm">
                  {formatCurrency(totalPortfolioValue, currency, language)}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-4 bg-gray-50/80 border-t border-gray-200 flex gap-2">
            <button
              onClick={() => onOpenAddTransaction('investment')}
              className="flex-1 py-2 px-3 text-xs font-semibold text-white bg-black hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'شراء أصل' : 'Buy Asset'}</span>
            </button>
            <button
              onClick={() => onSelectThird('investment')}
              className="py-2 px-3 text-xs font-medium text-gray-700 hover:text-black bg-white hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'المحفظة' : 'Portfolio'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
