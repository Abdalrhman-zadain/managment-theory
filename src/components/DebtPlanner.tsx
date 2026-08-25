import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, 
  Flame, 
  TrendingDown, 
  ArrowRight, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  Calendar, 
  Coins, 
  Percent, 
  Info,
  DollarSign
} from 'lucide-react';
import { DebtItem, DebtStrategy, CurrencyCode } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency } from '../lib/formatters';

interface DebtPlannerProps {
  debts: DebtItem[];
  onUpdateDebts: (debts: DebtItem[]) => void;
  obligationsSurplus: number;
  currency: CurrencyCode;
  language: 'ar' | 'en';
  onRecordPayment?: (debt: DebtItem, amount: number) => void;
}

export const DebtPlanner: React.FC<DebtPlannerProps> = ({
  debts,
  onUpdateDebts,
  obligationsSurplus,
  currency,
  language,
  onRecordPayment,
}) => {
  const t = TRANSLATIONS[language];
  const dt = t.debtPlanner;

  const [strategy, setStrategy] = useState<DebtStrategy>('snowball');
  const [extraPayment, setExtraPayment] = useState<number>(Math.round(obligationsSurplus));
  const [showAddModal, setShowAddModal] = useState(false);

  // New Debt Form State
  const [name, setName] = useState('');
  const [totalBalance, setTotalBalance] = useState('');
  const [currentBalance, setCurrentBalance] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [minPayment, setMinPayment] = useState('');
  const [dueDay, setDueDay] = useState('');
  const [creditor, setCreditor] = useState('');
  const [notes, setNotes] = useState('');

  // Total metrics
  const totalDebtBalance = debts.reduce((sum, d) => sum + d.currentBalance, 0);
  const totalOriginalDebt = debts.reduce((sum, d) => sum + d.totalBalance, 0);
  const totalMinPayment = debts.reduce((sum, d) => sum + d.minimumPayment, 0);
  const totalPaidOff = Math.max(0, totalOriginalDebt - totalDebtBalance);
  const overallProgress = totalOriginalDebt > 0 ? (totalPaidOff / totalOriginalDebt) * 100 : 100;

  // Sorted debts based on strategy
  const sortedDebts = useMemo(() => {
    return [...debts].sort((a, b) => {
      if (strategy === 'snowball') {
        return a.currentBalance - b.currentBalance; // Lowest balance first
      } else {
        return b.interestRate - a.interestRate; // Highest interest first
      }
    });
  }, [debts, strategy]);

  // Payoff calculation simulation
  const payoffSimulation = useMemo(() => {
    if (totalDebtBalance <= 0 || (totalMinPayment + extraPayment) <= 0) {
      return { months: 0, totalInterest: 0, interestSaved: 0, monthlySchedule: [] };
    }

    // Baseline (minimum payments only)
    let baseMonths = 0;
    let baseInterest = 0;
    let baseBalances = debts.map(d => ({ ...d }));
    
    // Simulate baseline
    for (let m = 1; m <= 360; m++) {
      let active = false;
      baseBalances.forEach(d => {
        if (d.currentBalance > 0) {
          active = true;
          const monthlyInterest = (d.currentBalance * (d.interestRate / 100)) / 12;
          baseInterest += monthlyInterest;
          const principalPay = Math.min(d.currentBalance, Math.max(0, d.minimumPayment - monthlyInterest));
          d.currentBalance = Math.max(0, d.currentBalance - principalPay);
        }
      });
      if (!active) {
        baseMonths = m - 1;
        break;
      }
      if (m === 360) baseMonths = 360;
    }

    // Accelerated simulation (with extraPayment directed to target debt)
    let accelMonths = 0;
    let accelInterest = 0;
    let accelBalances = sortedDebts.map(d => ({ ...d }));
    const monthlySchedule: { month: number; remainingTotal: number; activeTarget: string }[] = [];

    for (let m = 1; m <= 360; m++) {
      let monthlyExtraRemaining = extraPayment;
      let totalRemainingThisMonth = 0;
      let targetName = '';

      // 1. Pay minimums & interest on all
      accelBalances.forEach(d => {
        if (d.currentBalance > 0) {
          const monthlyInterest = (d.currentBalance * (d.interestRate / 100)) / 12;
          accelInterest += monthlyInterest;
          const pay = Math.min(d.currentBalance, d.minimumPayment);
          d.currentBalance = Math.max(0, d.currentBalance + monthlyInterest - pay);
        }
      });

      // 2. Roll extra payment into the #1 priority debt
      for (const d of accelBalances) {
        if (d.currentBalance > 0 && monthlyExtraRemaining > 0) {
          targetName = d.name;
          const applyAmount = Math.min(d.currentBalance, monthlyExtraRemaining);
          d.currentBalance -= applyAmount;
          monthlyExtraRemaining -= applyAmount;
          if (monthlyExtraRemaining <= 0) break;
        }
      }

      totalRemainingThisMonth = accelBalances.reduce((sum, d) => sum + d.currentBalance, 0);
      
      if (m % 3 === 0 || totalRemainingThisMonth === 0 || m === 1) {
        monthlySchedule.push({
          month: m,
          remainingTotal: totalRemainingThisMonth,
          activeTarget: targetName || 'All Cleared',
        });
      }

      if (totalRemainingThisMonth <= 0) {
        accelMonths = m;
        break;
      }
      if (m === 360) accelMonths = 360;
    }

    const interestSaved = Math.max(0, baseInterest - accelInterest);

    return {
      months: accelMonths,
      totalInterest: accelInterest,
      interestSaved,
      baselineMonths: baseMonths,
      monthlySchedule,
    };
  }, [debts, sortedDebts, totalDebtBalance, totalMinPayment, extraPayment]);

  // Projected debt-free date
  const projectedFreeDate = useMemo(() => {
    if (payoffSimulation.months <= 0) return 'اليوم / Now';
    const date = new Date();
    date.setMonth(date.getMonth() + payoffSimulation.months);
    return date.toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
      month: 'long',
      year: 'numeric',
    });
  }, [payoffSimulation.months, language]);

  const handleAddDebt = (e: React.FormEvent) => {
    e.preventDefault();
    const orig = parseFloat(totalBalance);
    const curr = parseFloat(currentBalance) || orig;
    const rate = parseFloat(interestRate) || 0;
    const minP = parseFloat(minPayment) || 0;
    const due = parseInt(dueDay) || undefined;

    if (!name.trim() || isNaN(orig) || orig <= 0) return;

    const newDebt: DebtItem = {
      id: `debt-${Date.now()}`,
      name: name.trim(),
      totalBalance: orig,
      currentBalance: curr,
      interestRate: rate,
      minimumPayment: minP,
      dueDateDay: due,
      creditor: creditor.trim() || undefined,
      notes: notes.trim() || undefined,
      dateCreated: new Date().toISOString().split('T')[0],
    };

    onUpdateDebts([...debts, newDebt]);
    setName('');
    setTotalBalance('');
    setCurrentBalance('');
    setInterestRate('');
    setMinPayment('');
    setDueDay('');
    setCreditor('');
    setNotes('');
    setShowAddModal(false);
  };

  const handleDeleteDebt = (id: string) => {
    onUpdateDebts(debts.filter(d => d.id !== id));
  };

  const handleMarkPaid = (debt: DebtItem) => {
    const updated = debts.map(d => d.id === debt.id ? { ...d, currentBalance: 0 } : d);
    onUpdateDebts(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header & Strategy Switcher */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center font-bold text-sm">
              <Flame className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#1a1a1a] tracking-tight">{dt.title}</h2>
              <p className="text-xs text-gray-500">{dt.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-stretch md:self-auto flex-wrap">
          {/* Strategy Toggle */}
          <div className="bg-gray-100 p-1 rounded-xl flex items-center gap-1 border border-gray-200">
            <button
              onClick={() => setStrategy('snowball')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                strategy === 'snowball'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-gray-600 hover:text-black'
              }`}
              title={dt.snowballDesc}
            >
              ⚡ {dt.snowballStrategy}
            </button>
            <button
              onClick={() => setStrategy('avalanche')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                strategy === 'avalanche'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-gray-600 hover:text-black'
              }`}
              title={dt.avalancheDesc}
            >
              🌊 {dt.avalancheStrategy}
            </button>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>{dt.addDebtBtn}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{dt.totalDebt}</span>
          <div className="text-lg sm:text-xl font-bold text-[#1a1a1a] mt-1">
            {formatCurrency(totalDebtBalance, currency, language)}
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {debts.length} {dt.activeDebtsCount}
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{dt.minMonthlyPayments}</span>
          <div className="text-lg sm:text-xl font-bold text-[#1a1a1a] mt-1">
            {formatCurrency(totalMinPayment, currency, language)}
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {language === 'ar' ? 'أقساط أساسية ثابتة' : 'Fixed minimum commitments'}
          </span>
        </div>

        <div className="bg-[#111111] text-white rounded-2xl p-4 border border-neutral-800 shadow-xs">
          <span className="text-xs text-gray-400 font-medium block">{dt.monthsToDebtFree}</span>
          <div className="text-xl sm:text-2xl font-black text-white mt-1 flex items-baseline gap-1.5">
            <span>{payoffSimulation.months}</span>
            <span className="text-xs font-normal text-gray-400">{language === 'ar' ? 'شهراً' : 'months'}</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-semibold mt-0.5 block">
            📅 {projectedFreeDate}
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{dt.interestSaved}</span>
          <div className="text-lg sm:text-xl font-bold text-emerald-700 mt-1">
            {formatCurrency(payoffSimulation.interestSaved, currency, language)}
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {language === 'ar' ? 'وفر بفضل تسريع السداد' : 'Saved vs standard minimums'}
          </span>
        </div>
      </div>

      {/* Rule #4 Surplus Accelerator Controller */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-900">{dt.extraPaymentPrompt}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                {language === 'ar' ? 'القاعدة 4: توجيه الفائض' : 'Rule 4: Surplus Injection'}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              {language === 'ar' 
                ? `فائض ثلث الالتزامات المتاح حالياً: ${formatCurrency(obligationsSurplus, currency, language)} / شهر` 
                : `Current available ⅓ Obligations Surplus: ${formatCurrency(obligationsSurplus, currency, language)} / mo`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setExtraPayment(Math.round(obligationsSurplus))}
              className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'تطبيق الفائض بالكامل' : 'Use Full Surplus'}
            </button>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="5"
                value={extraPayment}
                onChange={(e) => setExtraPayment(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-28 text-sm font-bold bg-white border border-gray-200 rounded-xl px-3 py-1.5 focus:ring-1 focus:ring-black focus:outline-none text-[#1a1a1a]"
              />
              <span className={`text-xs font-semibold text-gray-400 absolute top-1/2 -translate-y-1/2 ${language === 'ar' ? 'left-2.5' : 'right-2.5'}`}>
                {currency}
              </span>
            </div>
          </div>
        </div>

        <input
          type="range"
          min="0"
          max={Math.max(200, Math.round(obligationsSurplus * 3))}
          step="5"
          value={extraPayment}
          onChange={(e) => setExtraPayment(parseFloat(e.target.value) || 0)}
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
        />
      </div>

      {/* Debts Priority Sequence List */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-[#1a1a1a] tracking-tight">{dt.payoffOrder}</h3>
            <p className="text-xs text-gray-500">
              {strategy === 'snowball' ? dt.snowballDesc : dt.avalancheDesc}
            </p>
          </div>
          <span className="text-xs font-semibold text-gray-500">
            {language === 'ar' ? `التقدم العام: ${overallProgress.toFixed(0)}%` : `Overall: ${overallProgress.toFixed(0)}%`}
          </span>
        </div>

        {sortedDebts.length === 0 ? (
          <div className="p-10 text-center text-gray-400">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500 mb-2" />
            <p className="text-sm font-bold text-[#1a1a1a]">{language === 'ar' ? 'تهانينا! لا توجد ديون مسجلة حالياً' : 'Congratulations! No debts currently registered'}</p>
            <p className="text-xs text-gray-400 mt-1">{language === 'ar' ? 'حافظ على استقلاليتك المالية والتزم بالقواعد الـ 6' : 'Maintain your freedom and stick to the 6 Rules'}</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {sortedDebts.map((debt, index) => {
              const isFirstPriority = index === 0 && debt.currentBalance > 0;
              const paidPercent = debt.totalBalance > 0 ? ((debt.totalBalance - debt.currentBalance) / debt.totalBalance) * 100 : 100;
              const isFullyPaid = debt.currentBalance <= 0;

              return (
                <div 
                  key={debt.id} 
                  className={`p-4 sm:p-5 transition-colors ${
                    isFullyPaid 
                      ? 'bg-gray-50/50 opacity-70' 
                      : isFirstPriority 
                      ? 'bg-amber-50/30' 
                      : 'hover:bg-gray-50/60'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                        isFullyPaid 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : isFirstPriority 
                          ? 'bg-black text-white' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {isFullyPaid ? <CheckCircle2 className="w-4 h-4" /> : `#${index + 1}`}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-xs sm:text-sm font-bold text-[#1a1a1a]">{debt.name}</h4>
                          {isFirstPriority && (
                            <span className="text-[10px] px-2 py-0.5 rounded-md bg-black text-white font-semibold flex items-center gap-1">
                              <Zap className="w-3 h-3 text-amber-400" />
                              {language === 'ar' ? 'الهدف الحالي للتركيز' : 'Current Target'}
                            </span>
                          )}
                          {debt.creditor && (
                            <span className="text-[10px] px-2 py-0.2 rounded-md bg-gray-100 text-gray-600 font-medium">
                              {debt.creditor}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-1 flex-wrap">
                          <span>{dt.minPayment}: <strong className="text-gray-800">{formatCurrency(debt.minimumPayment, currency, language)}</strong>/mo</span>
                          <span>•</span>
                          <span>{dt.interestRate}: <strong className="text-gray-800">{debt.interestRate}%</strong></span>
                          {debt.dueDateDay && (
                            <>
                              <span>•</span>
                              <span>{dt.dueDay}: <strong className="text-gray-800">{debt.dueDateDay}</strong></span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Balance & Actions */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 self-stretch sm:self-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                      <div className="text-left sm:text-right">
                        <span className="text-xs text-gray-400 block">{dt.currentBalance}</span>
                        <span className="text-sm sm:text-base font-bold text-[#1a1a1a]">
                          {formatCurrency(debt.currentBalance, currency, language)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {!isFullyPaid && (
                          <button
                            onClick={() => handleMarkPaid(debt)}
                            className="p-1.5 text-xs text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors cursor-pointer font-semibold"
                            title={dt.markPaidOff}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteDebt(debt.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
                      <span>{language === 'ar' ? 'سُدد منه' : 'Paid off'}: {formatCurrency(Math.max(0, debt.totalBalance - debt.currentBalance), currency, language)}</span>
                      <span>{paidPercent.toFixed(0)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${isFullyPaid ? 'bg-emerald-500' : 'bg-black'}`}
                        style={{ width: `${Math.min(100, Math.max(0, paidPercent))}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Debt Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div 
            className="bg-white rounded-2xl max-w-md w-full shadow-xl border border-gray-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a1a] tracking-tight">{dt.addDebtBtn}</h3>
                  <p className="text-xs text-gray-500">{language === 'ar' ? 'تسجيل قرض أو بطاقة أو قسط جديد' : 'Register loan, card, or installment'}</p>
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddDebt} className="p-6 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                  {dt.debtName} *
                </label>
                <input
                  required
                  placeholder={language === 'ar' ? 'مثال: قرض السيارة، قسط الهاتف، بطاقة فيزا' : 'e.g. Car Loan, Credit Card, Device EMI'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                    {dt.originalBalance} *
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="1000.00"
                    value={totalBalance}
                    onChange={(e) => setTotalBalance(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                    {dt.currentBalance}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder={totalBalance || '1000.00'}
                    value={currentBalance}
                    onChange={(e) => setCurrentBalance(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                    {dt.interestRate}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="0.0"
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                    {dt.minPayment}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="50.00"
                    value={minPayment}
                    onChange={(e) => setMinPayment(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                    {dt.dueDay}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    placeholder="25"
                    value={dueDay}
                    onChange={(e) => setDueDay(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                  {dt.creditor}
                </label>
                <input
                  placeholder={language === 'ar' ? 'اسم البنك أو المتجر' : 'Bank name or institution'}
                  value={creditor}
                  onChange={(e) => setCreditor(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs"
                >
                  {t.saveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
