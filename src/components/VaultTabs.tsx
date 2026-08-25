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
  DollarSign
} from 'lucide-react';
import { 
  CurrencyCode, 
  ThirdCategory, 
  Transaction, 
  ObligationItem, 
  InvestmentAsset 
} from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency, calculateThirds } from '../lib/formatters';

interface VaultTabsProps {
  activeTab: ThirdCategory;
  onTabChange: (tab: ThirdCategory) => void;
  totalIncome: number;
  transactions: Transaction[];
  obligations: ObligationItem[];
  investments: InvestmentAsset[];
  onUpdateObligations: (obs: ObligationItem[]) => void;
  onUpdateInvestments: (invs: InvestmentAsset[]) => void;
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
  onUpdateObligations,
  onUpdateInvestments,
  onOpenAddTransaction,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const thirds = calculateThirds(totalIncome);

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
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2 CONTENT: OBLIGATIONS & DEBT (⅓ الالتزامات) */}
      {/* ========================================================================= */}
      {activeTab === 'obligations' && (
        <div className="p-5 sm:p-7 space-y-6">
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
              onClick={() => onOpenAddTransaction('obligations')}
              className="px-3 py-1.5 bg-white hover:bg-gray-100 text-[#111111] font-semibold text-xs rounded-lg transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              {language === 'ar' ? 'توجيه دفعة معجلة للدين' : 'Pay Extra on Debt'}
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
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3 CONTENT: INVESTMENTS & ASSETS (⅓ الاستثمار) */}
      {/* ========================================================================= */}
      {activeTab === 'investment' && (
        <div className="p-5 sm:p-7 space-y-6">
          {/* Header Banner */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                {language === 'ar' ? 'وعاء بناء الأصول والحرية المالية' : 'Wealth Building & Productive Assets'}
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
              <span>{language === 'ar' ? 'إضافة أصل استثماري' : 'Add Investment Asset'}</span>
            </button>
          </div>

          {/* Minimalist Reminder Box */}
          <div className="bg-[#111111] text-white rounded-xl p-4 flex items-center justify-between gap-4 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-neutral-800 text-gray-300 rounded-lg">
                <Sparkles className="w-4 h-4 text-gray-300" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                  {language === 'ar' ? 'تذكّر دائماً:' : 'Golden Reminder:'}
                </span>
                <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
                  "{t.goldenQuote}"
                </p>
              </div>
            </div>
            <div className="text-right shrink-0 bg-neutral-800 px-3 py-1.5 rounded-lg border border-neutral-700">
              <span className="text-[10px] text-gray-400 block">{language === 'ar' ? 'تدفق شهري سلبي:' : 'Passive Inflow:'}</span>
              <span className="text-sm sm:text-base font-bold text-white">+{formatCurrency(totalMonthlyCashFlow, currency, language)}/mo</span>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
              <span className="text-xs text-gray-500 font-medium">{t.investment.budgetLabel}</span>
              <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                {formatCurrency(thirds.investment, currency, language)}
              </div>
              <span className="text-[11px] text-gray-400">{language === 'ar' ? 'الاستقطاع الإجباري الشهري للأصول' : 'Monthly Forced Asset Acquisition'}</span>
            </div>

            <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
              <span className="text-xs text-gray-500 font-medium">{t.investment.investedLabel}</span>
              <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                {formatCurrency(totalPortfolioValue, currency, language)}
              </div>
              <span className="text-[11px] text-emerald-700 font-semibold">
                +{formatCurrency(Math.max(0, totalPortfolioValue - totalPrincipalInvested), currency, language)} {language === 'ar' ? 'أرباح نمو غير محققة' : 'unrealized gains'}
              </span>
            </div>

            <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4">
              <span className="text-xs text-gray-500 font-medium">{t.investment.cashFlowLabel}</span>
              <div className="text-xl font-bold text-[#1a1a1a] mt-1">
                {formatCurrency(totalMonthlyCashFlow, currency, language)} / {language === 'ar' ? 'شهرياً' : 'mo'}
              </div>
              <span className="text-[11px] text-gray-400">
                {language === 'ar' ? 'أرباح وتوزيعات تضخ دخلاً إضافياً' : 'Monthly dividends & asset cash flow'}
              </span>
            </div>
          </div>

          {/* Assets Grid */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h5 className="text-sm font-bold text-[#1a1a1a]">
                {language === 'ar' ? 'الأصول الاستثمارية المنتجة في محفظتك:' : 'Your Productive Asset Portfolio:'}
              </h5>
              <span className="text-xs text-gray-500">
                {investments.length} {language === 'ar' ? 'أصول نشطة' : 'active assets'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {investments.map((ast) => (
                <div
                  key={ast.id}
                  className="bg-gray-50/70 hover:bg-gray-100/80 border border-gray-200 rounded-xl p-4 transition-colors flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1a1a1a] block">{ast.name}</span>
                      <span className="text-[10px] text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded font-medium mt-1 inline-block">
                        {ast.assetType}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      +{ast.yieldPercent}% {language === 'ar' ? 'عائد' : 'Yield'}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-200 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-400 text-[10px] block">{language === 'ar' ? 'القيمة الحالية:' : 'Current Value:'}</span>
                      <span className="font-bold text-[#1a1a1a]">{formatCurrency(ast.currentValue, currency, language)}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[10px] block">{language === 'ar' ? 'الدخل الشهري:' : 'Monthly Inflow:'}</span>
                      <span className="font-bold text-emerald-800">+{formatCurrency(ast.monthlyCashFlow, currency, language)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Asset Form if open */}
          {showAddAsset && (
            <form onSubmit={handleAddAsset} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
              <h6 className="text-xs font-bold text-[#1a1a1a]">{language === 'ar' ? 'تسجيل أصل استثماري جديد' : 'New Asset'}</h6>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder={language === 'ar' ? 'اسم الأصل (مثال: سهم أرامكو / ريت)' : 'Asset Name'}
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                  required
                />
                <select
                  value={assetType}
                  onChange={(e) => setAssetType(e.target.value as any)}
                  className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                >
                  <option value="index_funds">صناديق مؤشرات ETF</option>
                  <option value="stocks">أسهم وتوزيعات أرباح</option>
                  <option value="real_estate">صناديق ريت عقارية</option>
                  <option value="business">مشروع ودخل جانبي</option>
                  <option value="gold">ذهب ومعادن</option>
                  <option value="savings_yield">ودائع عوائد</option>
                </select>
                <input
                  type="number"
                  placeholder={language === 'ar' ? 'المبلغ المستثمر' : 'Invested Amount'}
                  value={assetAmount}
                  onChange={(e) => setAssetAmount(e.target.value)}
                  className="text-xs bg-white border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                  required
                />
                <input
                  type="number"
                  placeholder={language === 'ar' ? 'الدخل الشهري الناتج (إن وجد)' : 'Monthly Cash Flow'}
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
