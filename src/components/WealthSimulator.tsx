import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  Calendar, 
  DollarSign, 
  Layers, 
  ArrowUpRight,
  Clock
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { CurrencyCode } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency, calculateThirds } from '../lib/formatters';

interface WealthSimulatorProps {
  totalIncome: number;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const WealthSimulator: React.FC<WealthSimulatorProps> = ({
  totalIncome,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const thirds = calculateThirds(totalIncome);
  const monthlyInvestment = thirds.investment || 116.67;

  const [annualRate, setAnnualRate] = useState<number>(10); // 10% average market return
  const [horizonYears, setHorizonYears] = useState<number>(4); // Default 4 years from Rule #6!

  // Compute compound growth table
  const projectionData = useMemo(() => {
    const data = [];
    const monthlyRate = annualRate / 100 / 12;
    let accumulatedValue = 0;
    let totalInvestedPrincipal = 0;

    for (let month = 1; month <= horizonYears * 12; month++) {
      totalInvestedPrincipal += monthlyInvestment;
      accumulatedValue = (accumulatedValue + monthlyInvestment) * (1 + monthlyRate);

      if (month % 12 === 0 || month === 1 || month === 6) {
        const yearFraction = (month / 12).toFixed(1);
        const label =
          month % 12 === 0
            ? language === 'ar'
              ? `سنة ${month / 12}`
              : `Yr ${month / 12}`
            : language === 'ar'
            ? `شهر ${month}`
            : `Mo ${month}`;

        data.push({
          month,
          label,
          principal: Math.round(totalInvestedPrincipal),
          totalWealth: Math.round(accumulatedValue),
          compoundGain: Math.round(accumulatedValue - totalInvestedPrincipal),
          passiveMonthly: Math.round((accumulatedValue * 0.08) / 12), // 8% safe withdrawal/dividend
        });
      }
    }
    return data;
  }, [monthlyInvestment, annualRate, horizonYears, language]);

  const finalYearData = projectionData[projectionData.length - 1] || {
    principal: 0,
    totalWealth: 0,
    compoundGain: 0,
    passiveMonthly: 0,
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 text-[#1a1a1a] flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1a1a1a] tracking-tight">{t.simulatorTitle}</h3>
            <p className="text-xs text-gray-500">{t.simulatorSubtitle}</p>
          </div>
        </div>

        {/* 2-4 years badge based on Rule #6 */}
        <div className="bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs font-semibold text-gray-700 shrink-0">
          <Clock className="w-4 h-4 text-gray-500" />
          <span>{language === 'ar' ? 'القاعدة 6: نافذة التحول (2 - 4 سنوات)' : 'Rule #6: Wealth Window (2-4 Yrs)'}</span>
        </div>
      </div>

      {/* Control sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50/70 p-4 rounded-xl border border-gray-200">
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-[#1a1a1a] mb-1.5">
            <span>{t.expectedReturnRate}</span>
            <span className="text-[#1a1a1a] font-bold bg-white px-2 py-0.5 rounded border border-gray-200">
              {annualRate}%
            </span>
          </div>
          <input
            type="range"
            min="4"
            max="25"
            step="0.5"
            value={annualRate}
            onChange={(e) => setAnnualRate(parseFloat(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-gray-400 mt-1">
            <span>4% (تحوط/وديعة)</span>
            <span>10% (مؤشرات عالمية S&P)</span>
            <span>20% (مشاريع/نمو)</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center text-xs font-bold text-[#1a1a1a] mb-1.5">
            <span>{t.projectionPeriod}</span>
            <span className="text-[#1a1a1a] font-bold bg-white px-2 py-0.5 rounded border border-gray-200">
              {horizonYears} {language === 'ar' ? 'سنوات' : 'Years'}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            {[1, 2, 3, 4, 5, 10].map((yr) => (
              <button
                key={yr}
                onClick={() => setHorizonYears(yr)}
                className={`flex-1 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  horizonYears === yr
                    ? 'bg-black text-white border-black shadow-xs'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200'
                }`}
              >
                {yr} {language === 'ar' ? 'س' : 'Y'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-3.5">
          <span className="text-[11px] text-gray-500 font-medium block">{t.totalInvestedCapital}</span>
          <span className="text-base sm:text-xl font-bold text-[#1a1a1a] mt-1 block">
            {formatCurrency(finalYearData.principal, currency, language)}
          </span>
          <span className="text-[10px] text-gray-400">
            {formatCurrency(monthlyInvestment, currency, language)} × {horizonYears * 12} {language === 'ar' ? 'شهر' : 'mo'}
          </span>
        </div>

        <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-3.5">
          <span className="text-[11px] text-gray-500 font-medium block">{t.compoundGrowthProfit}</span>
          <span className="text-base sm:text-xl font-bold text-emerald-800 mt-1 block">
            +{formatCurrency(finalYearData.compoundGain, currency, language)}
          </span>
          <span className="text-[10px] text-emerald-700 font-medium">{language === 'ar' ? 'أرباح تراكمية' : 'Compound Gain'}</span>
        </div>

        <div className="bg-[#111111] text-white rounded-xl p-3.5 border border-neutral-800">
          <span className="text-[11px] text-gray-400 font-medium block">{t.projectedWealth}</span>
          <span className="text-base sm:text-xl font-bold text-white mt-1 block">
            {formatCurrency(finalYearData.totalWealth, currency, language)}
          </span>
          <span className="text-[10px] text-gray-400">{language === 'ar' ? 'قيمة الأصول الإجمالية' : 'Total Asset Base'}</span>
        </div>

        <div className="bg-[#111111] text-white rounded-xl p-3.5 border border-neutral-800">
          <span className="text-[11px] text-gray-400 font-medium block">{t.passiveIncomeGenerated}</span>
          <span className="text-base sm:text-xl font-bold text-emerald-400 mt-1 block">
            +{formatCurrency(finalYearData.passiveMonthly, currency, language)}/{language === 'ar' ? 'ش' : 'mo'}
          </span>
          <span className="text-[10px] text-gray-400">{language === 'ar' ? 'تدفق شهري سلبي مستمر' : 'Passive Monthly Cash Flow'}</span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 sm:h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={projectionData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="wealthGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="principalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748b" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#64748b" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
            <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v}`} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111111',
                borderColor: '#262626',
                borderRadius: '0.75rem',
                color: '#fff',
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Area
              type="monotone"
              dataKey="totalWealth"
              name={language === 'ar' ? 'إجمالي الأصول والثروة' : 'Total Asset Wealth'}
              stroke="#059669"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#wealthGrad)"
            />
            <Area
              type="monotone"
              dataKey="principal"
              name={language === 'ar' ? 'رأس المال المودع (1/3 الدخل)' : 'Principal Invested (1/3)'}
              stroke="#94a3b8"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              fillOpacity={1}
              fill="url(#principalGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
