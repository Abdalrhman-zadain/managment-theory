import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Building2, 
  TrendingUp, 
  Plus, 
  CheckCircle2, 
  AlertCircle, 
  Lock, 
  ShieldAlert, 
  ArrowUpRight, 
  Sparkles,
  PieChart as PieIcon,
  Layers,
  DollarSign,
  Flame,
  Calendar,
  SlidersHorizontal
} from 'lucide-react';
import { 
  CurrencyCode, 
  ThirdCategory, 
  Transaction, 
  ObligationItem, 
  InvestmentAsset,
  DebtItem,
  PersonalSubBudget,
  RecurringBill
} from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency, calculateThirds } from '../lib/formatters';
import { DebtPlanner } from './DebtPlanner';
import { SubBudgetAllocator } from './SubBudgetAllocator';
import { RecurringBillsTracker } from './RecurringBillsTracker';

interface VaultTabsProps {
  activeTab: ThirdCategory;
  onTabChange: (tab: ThirdCategory) => void;
  totalIncome: number;
  transactions: Transaction[];
  obligations: ObligationItem[];
  investments: InvestmentAsset[];
  debts: DebtItem[];
  subBudgets: PersonalSubBudget[];
  recurringBills: RecurringBill[];
  onUpdateObligations: (obs: ObligationItem[]) => void;
  onUpdateInvestments: (invs: InvestmentAsset[]) => void;
  onUpdateDebts: (debts: DebtItem[]) => void;
  onUpdateSubBudgets: (subs: PersonalSubBudget[]) => void;
  onUpdateRecurringBills: (bills: RecurringBill[]) => void;
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  onOpenAddTransaction: (thirdDefault?: ThirdCategory) => void;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const VaultTabs: React.FC<VaultTabsProps> = ({
  activeTab,
  onTabChange,
  totalIncome,
  transactions,
  obligations,
  investments,
  debts,
  subBudgets,
  recurringBills,
  onUpdateObligations,
  onUpdateInvestments,
  onUpdateDebts,
  onUpdateSubBudgets,
  onUpdateRecurringBills,
  onAddTransaction,
  onOpenAddTransaction,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const thirds = calculateThirds(totalIncome);

  // Sub-view toggles within vaults
  const [personalSubView, setPersonalSubView] = useState<'overview' | 'subcaps'>('overview');
  const [obligationsSubView, setObligationsSubView] = useState<'overview' | 'debt_planner' | 'recurring_bills'>('overview');

  // Filter transactions
  const personalTxs = transactions.filter((t) => t.third === 'personal');
  const obligationTxs = transactions.filter((t) => t.third === 'obligations');
  const investmentTxs = transactions.filter((t) => t.third === 'investment');

  const personalSpent = personalTxs.reduce((sum, tx) => sum + tx.amount, 0);
  const obligationsPaid = obligationTxs.reduce((sum, tx) => sum + tx.amount, 0);
  const investmentAllocated = investmentTxs.reduce((sum, tx) => sum + tx.amount, 0);

  const totalPortfolioValue = investments.reduce((sum, a) => sum + a.currentValue, 0);
  const totalPrincipalInvested = investments.reduce((sum, a) => sum + a.investedAmount, 0);
  const totalMonthlyCashFlow = investments.reduce((sum, a) => sum + a.monthlyCashFlow, 0);

  const obligationsSurplus = Math.max(0, thirds.obligations - obligationsPaid);

  // New Asset form state
  const [showAddAsset, setShowAddAsset] = useState(false);
  const [assetName, setAssetName] = useState('');
  const [assetType, setAssetType] = useState<InvestmentAsset['assetType']>('index_funds');
  const [assetAmount, setAssetAmount] = useState('');
  const [assetCashFlow, setAssetCashFlow] = useState('');

  // New Obligation form state
  const [showAddObligation, setShowAddObligation] = useState(false);
  const [oblName, setOblName] = useState('');
  const [oblCategory, setOblCategory] = useState<ObligationItem['category']>('bills');
  const [oblAmount, setOblAmount] = useState('');
  const [oblDebtTotal, setOblDebtTotal] = useState('');

  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(assetAmount);
    const cashFlowNum = parseFloat(assetCashFlow) || 0;
    if (!assetName.trim() || isNaN(amountNum) || amountNum <= 0) return;

    const newAsset: InvestmentAsset = {
      id: `ast-${Date.now()}`,
      name: assetName.trim(),
      assetType,
      investedAmount: amountNum,
      currentValue: amountNum,
      monthlyCashFlow: cashFlowNum,
      dateStarted: new Date().toISOString().split('T')[0],
      yieldPercent: Number(((cashFlowNum * 12 / amountNum) * 100).toFixed(1)),
    };

    onUpdateInvestments([...investments, newAsset]);
    setAssetName('');
    setAssetAmount('');
    setAssetCashFlow('');
    setShowAddAsset(false);
  };

  const handleAddObligation = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(oblAmount);
    const debtTotalNum = parseFloat(oblDebtTotal) || undefined;
    if (!oblName.trim() || isNaN(amountNum) || amountNum <= 0) return;

    const newObl: ObligationItem = {
      id: `obl-${Date.now()}`,
      name: oblName.trim(),
      category: oblCategory,
      allocatedMonthly: amountNum,
      actualPaid: 0,
      remainingDebtTotal: debtTotalNum,
      status: 'pending',
    };

    onUpdateObligations([...obligations, newObl]);
    setOblName('');
    setOblAmount('');
    setOblDebtTotal('');
    setShowAddObligation(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
      {/* Vault Tabs Minimalist Navigation Bar */}
      <div className="flex border-b border-gray-200 bg-gray-50/80 p-1.5 gap-1.5">
        <button
          onClick={() => onTabChange('personal')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'personal'
              ? 'bg-white text-[#1a1a1a] shadow-xs border border-gray-200'
              : 'text-gray-500 hover:text-[#1a1a1a] hover:bg-white/60'
          }`}
        >
          <ShoppingBag className={`w-4 h-4 ${activeTab === 'personal' ? 'text-[#1a1a1a]' : 'text-gray-400'}`} />
          <span>{t.personalVaultTab}</span>
        </button>

        <button
          onClick={() => onTabChange('obligations')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'obligations'
              ? 'bg-white text-[#1a1a1a] shadow-xs border border-gray-200'
              : 'text-gray-500 hover:text-[#1a1a1a] hover:bg-white/60'
          }`}
        >
          <Building2 className={`w-4 h-4 ${activeTab === 'obligations' ? 'text-[#1a1a1a]' : 'text-gray-400'}`} />
          <span>{t.obligationsVaultTab}</span>
        </button>

        <button
          onClick={() => onTabChange('investment')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeTab === 'investment'
              ? 'bg-white text-[#1a1a1a] shadow-xs border border-gray-200'
              : 'text-gray-500 hover:text-[#1a1a1a] hover:bg-white/60'
          }`}
        >
          <TrendingUp className={`w-4 h-4 ${activeTab === 'investment' ? 'text-[#1a1a1a]' : 'text-gray-400'}`} />
          <span>{t.investmentVaultTab}</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1 CONTENT: PERSONAL THIRD (⅓ الشخصي) */}
      {/* ========================================================================= */}
      {activeTab === 'personal' && (
        <div className="p-5 sm:p-7 space-y-6">
          {/* Sub-view Switcher */}
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <button
              onClick={() => setPersonalSubView('overview')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                personalSubView === 'overview'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:text-black'
              }`}
            >
              {language === 'ar' ? 'نظرة عامة والمصروفات' : 'Overview & Expense Log'}
            </button>
            <button
              onClick={() => setPersonalSubView('subcaps')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                personalSubView === 'subcaps'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:text-black'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{t.subBudgetsTab}</span>
            </button>
          </div>

          {personalSubView === 'subcaps' ? (
            <SubBudgetAllocator
              subBudgets={subBudgets}
              onUpdateSubBudgets={onUpdateSubBudgets}
              personalThirdAllowance={thirds.personal}
              personalTransactions={personalTxs}
              currency={currency}
              language={language}
            />
          ) : (
            <>
              {/* Header Banner */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                    {language === 'ar' ? 'وعاء مصاريف المعيشة والراحة' : 'Lifestyle & Discretionary Vault'}
                  </span>
                  <h4 className="text-base font-bold text-[#1a1a1a] mt-0.5">
                    {language === 'ar' ? 'شعارك: استمتع بحياتك بوعي' : 'Slogan: Enjoy Your Life Mindfully'}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {t.personal.description}
                  </p>
                </div>
                <button
                  onClick={() => onOpenAddTransaction('personal')}
                  className="px-4 py-2 bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{language === 'ar' ? 'تسجيل مصروف شخصي' : 'Add Personal Expense'}</span>
                </button>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
                  <span className="text-xs text-gray-500 font-medium">{t.personal.budgetLabel}</span>
                  <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                    {formatCurrency(thirds.personal, currency, language)}
                  </div>
                  <span className="text-[11px] text-gray-400">{language === 'ar' ? 'الحد الأقصى المسموح شهرياً' : 'Monthly Allowance Cap'}</span>
                </div>

                <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
                  <span className="text-xs text-gray-500 font-medium">{t.personal.spentLabel}</span>
                  <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                    {formatCurrency(personalSpent, currency, language)}
                  </div>
                  <span className="text-[11px] text-gray-400">{personalTxs.length} {language === 'ar' ? 'عمليات مسجلة' : 'transactions logged'}</span>
                </div>

                <div className={`border rounded-xl p-4 ${
                  personalSpent > thirds.personal ? 'bg-red-50/60 border-red-200' : 'bg-gray-50/70 border-gray-200'
                }`}>
                  <span className="text-xs font-medium text-gray-500">{t.personal.remainingLabel}</span>
                  <div className={`text-xl font-bold mt-1 ${
                    personalSpent > thirds.personal ? 'text-red-600' : 'text-[#1a1a1a]'
                  }`}>
                    {formatCurrency(Math.max(0, thirds.personal - personalSpent), currency, language)}
                  </div>
                  <span className="text-[11px] text-gray-500">
                    {personalSpent > thirds.personal
                      ? (language === 'ar' ? 'تجاوزت المخصص! التزم بالقاعدة 3' : 'Budget exceeded! Follow Rule #3')
                      : (language === 'ar' ? 'متبقي متاح للصرف بوعي' : 'Safe to spend mindfully')}
                  </span>
                </div>
              </div>

              {/* Rule #3 Compliance Card */}
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 flex items-start gap-3">
                <Lock className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
                <div className="text-xs text-gray-700 leading-relaxed">
                  <span className="font-bold text-[#1a1a1a]">{language === 'ar' ? 'القاعدة الذهبية #3:' : 'Golden Rule #3:'} </span>
                  {language === 'ar'
                    ? 'اعتبر أن مالك المتاح للصرف هو الثلث الشخصي فقط. إذا نفذ ثلثك قبل نهاية الشهر، قلل مصاريفك فوراً ولا تسحب فلساً واحداً من حساب الالتزامات أو الاستثمار!'
                    : 'Your only spendable discretionary cash is the Personal Third. If it runs dry before month-end, tighten spending immediately without borrowing from other vaults!'}
                </div>
              </div>

              {/* Personal Transactions List */}
              <div>
                <h5 className="text-sm font-bold text-[#1a1a1a] mb-3">
                  {language === 'ar' ? 'تفاصيل المصاريف الشخصية لهذا الشهر:' : 'Personal Expense Log:'}
                </h5>
                {personalTxs.length === 0 ? (
                  <p className="text-xs text-gray-400 italic p-4 text-center bg-gray-50 rounded-xl border border-gray-100">
                    {language === 'ar' ? 'لا توجد مصاريف شخصية مسجلة بعد' : 'No personal expenses logged yet'}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {personalTxs.map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-50/70 hover:bg-gray-100/70 rounded-xl border border-gray-200 transition-colors">
                        <div>
                          <div className="text-xs font-bold text-[#1a1a1a]">{tx.title}</div>
                          <div className="text-[11px] text-gray-400 flex items-center gap-2 mt-0.5">
                            <span>{tx.date}</span>
                            <span className="bg-white border border-gray-200 text-gray-700 px-1.5 py-0.2 rounded text-[10px]">
                              {tx.category}
                            </span>
                            {tx.notes && <span>{tx.notes}</span>}
                          </div>
                        </div>
                        <span className="text-sm font-bold text-[#1a1a1a]">
                          -{formatCurrency(tx.amount, currency, language)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2 CONTENT: OBLIGATIONS & DEBT (⅓ الالتزامات) */}
      {/* ========================================================================= */}
      {activeTab === 'obligations' && (
        <div className="p-5 sm:p-7 space-y-6">
          {/* Sub-view Switcher */}
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3 flex-wrap">
            <button
              onClick={() => setObligationsSubView('overview')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                obligationsSubView === 'overview'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:text-black'
              }`}
            >
              {language === 'ar' ? 'جدول الالتزامات العام' : 'Obligations Schedule'}
            </button>
            <button
              onClick={() => setObligationsSubView('debt_planner')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                obligationsSubView === 'debt_planner'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:text-black'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.debtPlannerTab}</span>
            </button>
            <button
              onClick={() => setObligationsSubView('recurring_bills')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                obligationsSubView === 'recurring_bills'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:text-black'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.recurringBillsTab}</span>
            </button>
          </div>

          {obligationsSubView === 'debt_planner' ? (
            <DebtPlanner
              debts={debts}
              onUpdateDebts={onUpdateDebts}
              obligationsSurplus={obligationsSurplus}
              currency={currency}
              language={language}
            />
          ) : obligationsSubView === 'recurring_bills' ? (
            <RecurringBillsTracker
              bills={recurringBills}
              onUpdateBills={onUpdateRecurringBills}
              onAddTransaction={onAddTransaction}
              currency={currency}
              language={language}
            />
          ) : (
            <>
              {/* Header Banner */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                    {language === 'ar' ? 'وعاء النفقات الأساسية وسداد الديون' : 'Fixed Commitments & Debt Elimination'}
                  </span>
                  <h4 className="text-base font-bold text-[#1a1a1a] mt-0.5">
                    {language === 'ar' ? 'شعارك: استقرار اليوم = راحة الغد' : 'Slogan: Today’s Stability = Tomorrow’s Peace'}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {t.obligations.description}
                  </p>
                </div>
                <button
                  onClick={() => setShowAddObligation(true)}
                  className="px-4 py-2 bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{language === 'ar' ? 'إضافة بند التزام / دين' : 'Add Obligation Item'}</span>
                </button>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
                  <span className="text-xs text-gray-500 font-medium">{t.obligations.budgetLabel}</span>
                  <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                    {formatCurrency(thirds.obligations, currency, language)}
                  </div>
                  <span className="text-[11px] text-gray-400">{language === 'ar' ? 'مخصص الفواتير والديون' : 'Monthly Commitments Budget'}</span>
                </div>

                <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
                  <span className="text-xs text-gray-500 font-medium">{t.obligations.paidLabel}</span>
                  <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                    {formatCurrency(obligationsPaid, currency, language)}
                  </div>
                  <span className="text-[11px] text-gray-400">{obligationTxs.length} {language === 'ar' ? 'مدفوعات مسددة' : 'payments completed'}</span>
                </div>

                <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
                  <span className="text-xs font-semibold text-gray-600">{t.obligations.surplusLabel}</span>
                  <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                    {formatCurrency(obligationsSurplus, currency, language)}
                  </div>
                  <span className="text-[11px] text-gray-500 font-medium">
                    {language === 'ar' ? '★ محمي بالقاعدة 4 لتسديد الديون' : '★ Locked for Debt Payoff (Rule #4)'}
                  </span>
                </div>
              </div>

              {/* Rule #4 Guardian Box */}
              <div className="p-4 rounded-xl bg-[#111111] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-neutral-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-neutral-800 text-gray-300 rounded-lg">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-300">{language === 'ar' ? 'القاعدة الرابعة الصارمة:' : 'Strict Rule #4:'}</span>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {t.obligations.ruleNotice}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setObligationsSubView('debt_planner')}
                  className="px-3 py-1.5 bg-white hover:bg-gray-100 text-[#111111] font-semibold text-xs rounded-lg transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  {language === 'ar' ? 'فتح مخطط كرة الثلج' : 'Open Debt Snowball Planner'}
                </button>
              </div>

              {/* Obligations & Debts List */}
              <div>
                <h5 className="text-sm font-bold text-[#1a1a1a] mb-3 flex items-center justify-between">
                  <span>{language === 'ar' ? 'بنود الالتزامات والأقساط المستحقة:' : 'Obligations & Debt Schedule:'}</span>
                  <span className="text-xs text-gray-500">
                    {language === 'ar' ? 'المجموع المستهدف: ' : 'Target: '}
                    {formatCurrency(obligations.reduce((s, o) => s + o.allocatedMonthly, 0), currency, language)}
                  </span>
                </h5>

                <div className="space-y-2.5">
                  {obligations.map((obl) => (
                    <div
                      key={obl.id}
                      className="p-3.5 bg-gray-50/70 rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#1a1a1a]">{obl.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white text-gray-700 border border-gray-200 font-medium">
                            {obl.category}
                          </span>
                          {obl.remainingDebtTotal && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-900 text-white font-semibold">
                              {language === 'ar' ? 'إجمالي الدين المتبقي:' : 'Total Debt:'} {formatCurrency(obl.remainingDebtTotal, currency, language)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-gray-700">
                          {formatCurrency(obl.allocatedMonthly, currency, language)} / {language === 'ar' ? 'شهرياً' : 'mo'}
                        </span>
                        <button
                          onClick={() => onOpenAddTransaction('obligations')}
                          className="px-2.5 py-1 text-xs font-semibold bg-white hover:bg-gray-100 text-[#1a1a1a] border border-gray-200 rounded-lg transition-colors cursor-pointer"
                        >
                          {language === 'ar' ? 'تسجيل سداد' : 'Pay'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Obligation Modal / Form inline if open */}
              {showAddObligation && (
                <form onSubmit={handleAddObligation} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
                  <h6 className="text-xs font-bold text-[#1a1a1a]">{language === 'ar' ? 'إضافة بند التزام جديد' : 'New Obligation'}</h6>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder={language === 'ar' ? 'اسم الالتزام (مثال: قسط سيارة)' : 'Obligation Name'}
                      value={oblName}
                      onChange={(e) => setOblName(e.target.value)}
                      className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                      required
                    />
                    <input
                      type="number"
                      placeholder={language === 'ar' ? 'القسط الشهري' : 'Monthly Due'}
                      value={oblAmount}
                      onChange={(e) => setOblAmount(e.target.value)}
                      className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                      required
                    />
                    <input
                      type="number"
                      placeholder={language === 'ar' ? 'إجمالي أصل الدين (اختياري)' : 'Remaining Principal (optional)'}
                      value={oblDebtTotal}
                      onChange={(e) => setOblDebtTotal(e.target.value)}
                      className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddObligation(false)}
                      className="px-3 py-1.5 text-xs text-gray-600 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
                    >
                      {t.cancelBtn}
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-black hover:bg-neutral-800 rounded-lg cursor-pointer shadow-xs"
                    >
                      {t.saveBtn}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3 CONTENT: INVESTMENT & WEALTH (⅓ الاستثمار) */}
      {/* ========================================================================= */}
      {activeTab === 'investment' && (
        <div className="p-5 sm:p-7 space-y-6">
          {/* Header Banner */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                {language === 'ar' ? 'وعاء الثراء وبناء الأصول المدرة للدخل' : 'Wealth Accumulation & Asset Engine'}
              </span>
              <h4 className="text-base font-bold text-[#1a1a1a] mt-0.5">
                {language === 'ar' ? 'شعارك: ادفع لنفسك أولاً' : 'Slogan: Pay Yourself First'}
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                {t.investment.description}
              </p>
            </div>
            <button
              onClick={() => setShowAddAsset(true)}
              className="px-4 py-2 bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'ar' ? 'إضافة أصل استثماري جديد' : 'Add Investment Asset'}</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
              <span className="text-xs text-gray-500 font-medium">{t.investment.budgetLabel}</span>
              <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                {formatCurrency(thirds.investment, currency, language)}
              </div>
              <span className="text-[11px] text-gray-400">{language === 'ar' ? 'التدفق الاستثماري الشهري الثابت' : 'Mandatory Monthly Inflow'}</span>
            </div>

            <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
              <span className="text-xs text-gray-500 font-medium">{t.investment.portfolioValue}</span>
              <div className="text-xl font-bold text-emerald-800 mt-1">
                {formatCurrency(totalPortfolioValue, currency, language)}
              </div>
              <span className="text-[11px] text-gray-400">{investments.length} {language === 'ar' ? 'أصول مدرة للدخل' : 'cash-flowing assets'}</span>
            </div>

            <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
              <span className="text-xs text-gray-500 font-medium">{t.investment.monthlyCashflow}</span>
              <div className="text-xl font-bold text-emerald-800 mt-1">
                +{formatCurrency(totalMonthlyCashFlow, currency, language)}
              </div>
              <span className="text-[11px] text-gray-400">{language === 'ar' ? 'عائد سلبي شهري متجدد' : 'Passive Monthly Cash Flow'}</span>
            </div>
          </div>

          {/* Rules #2 & #5 Guardians */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-700">
              <div className="font-bold text-[#1a1a1a] flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-black" />
                <span>{language === 'ar' ? 'القاعدة #2: حظر الصرف الاستهلاكي' : 'Rule #2: Zero Consumption Drain'}</span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                {language === 'ar'
                  ? 'ثلث الاستثمار يُمنع منعاً باتاً صرفه في مشتريات شخصية. وظيفته الوحيدة شراء أصول تولد سيولة جديدة.'
                  : 'The Investment Third must NEVER be spent on personal purchases. Its only role is buying compounding assets.'}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-700">
              <div className="font-bold text-[#1a1a1a] flex items-center gap-1.5 mb-1">
                <ArrowUpRight className="w-3.5 h-3.5 text-black" />
                <span>{language === 'ar' ? 'القاعدة #5: إعادة استثمار العوائد' : 'Rule #5: Reinvest Inflows'}</span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                {language === 'ar'
                  ? 'أي أرباح أو عوائد تأتي من أصولك الاستثمارية لا تذهب للجيب! تُقسم مجدداً بنظام الأثلاث لمضاعفة الثروة.'
                  : 'Any dividend or cash flow returned by your assets is immediately subjected to the Rule of Thirds.'}
              </p>
            </div>
          </div>

          {/* Investment Portfolio Items */}
          <div>
            <h5 className="text-sm font-bold text-[#1a1a1a] mb-3">
              {language === 'ar' ? 'محفظة الأصول المدرة للدخل الحالية:' : 'Active Compounding Asset Portfolio:'}
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {investments.map((ast) => (
                <div key={ast.id} className="p-4 bg-gray-50/70 rounded-xl border border-gray-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h6 className="text-xs font-bold text-[#1a1a1a]">{ast.name}</h6>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white text-gray-700 border border-gray-200 font-medium">
                        {ast.assetType}
                      </span>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                      <span className="text-xs text-gray-400">{t.investment.portfolioValue}</span>
                      <span className="text-sm font-bold text-[#1a1a1a]">
                        {formatCurrency(ast.currentValue, currency, language)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between text-xs">
                    <span className="text-gray-400">{language === 'ar' ? 'العائد الشهري:' : 'Monthly Inflow:'}</span>
                    <span className="font-bold text-emerald-800">
                      +{formatCurrency(ast.monthlyCashFlow, currency, language)} / {language === 'ar' ? 'شهر' : 'mo'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Asset Form */}
          {showAddAsset && (
            <form onSubmit={handleAddAsset} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
              <h6 className="text-xs font-bold text-[#1a1a1a]">{language === 'ar' ? 'إضافة أصل استثماري جديد' : 'New Asset'}</h6>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder={language === 'ar' ? 'اسم الأصل (مثال: صندوق مؤشرات S&P500)' : 'Asset Name'}
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                  required
                />
                <input
                  type="number"
                  placeholder={language === 'ar' ? 'القيمة المستثمرة' : 'Invested Value'}
                  value={assetAmount}
                  onChange={(e) => setAssetAmount(e.target.value)}
                  className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                  required
                />
                <input
                  type="number"
                  placeholder={language === 'ar' ? 'التدفق النقدي الشهري المتوقع' : 'Expected Monthly Cashflow'}
                  value={assetCashFlow}
                  onChange={(e) => setAssetCashFlow(e.target.value)}
                  className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddAsset(false)}
                  className="px-3 py-1.5 text-xs text-gray-600 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-black hover:bg-neutral-800 rounded-lg cursor-pointer shadow-xs"
                >
                  {t.saveBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
