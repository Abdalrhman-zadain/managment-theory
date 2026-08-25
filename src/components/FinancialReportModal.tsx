import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  PieChart, 
  DollarSign, 
  Calendar,
  Layers,
  ArrowRight,
  Zap,
  Building2,
  Lock
} from 'lucide-react';
import { 
  IncomeSource, 
  Transaction, 
  ObligationItem, 
  InvestmentAsset, 
  DebtItem, 
  PersonalSubBudget,
  RecurringBill,
  SmartGoal,
  LifeDomainAssessment,
  HolisticLifeGoal,
  CurrencyCode 
} from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency, calculateThirds } from '../lib/formatters';

interface FinancialReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalIncome: number;
  incomeSources: IncomeSource[];
  transactions: Transaction[];
  obligations: ObligationItem[];
  investments: InvestmentAsset[];
  debts: DebtItem[];
  smartGoals?: SmartGoal[];
  subBudgets?: PersonalSubBudget[];
  recurringBills?: RecurringBill[];
  lifeAssessments?: LifeDomainAssessment[];
  holisticGoals?: HolisticLifeGoal[];
  rulesAudit: {
    score: number;
    compliantCount: number;
    totalRules: number;
    results: any[];
  };
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const FinancialReportModal: React.FC<FinancialReportModalProps> = ({
  isOpen,
  onClose,
  totalIncome,
  incomeSources,
  transactions,
  obligations,
  investments,
  debts,
  smartGoals = [],
  subBudgets = [],
  recurringBills = [],
  lifeAssessments = [],
  holisticGoals = [],
  rulesAudit,
  currency,
  language,
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language];
  const rt = t.financialReport;
  const thirds = calculateThirds(totalIncome);

  const personalSpent = transactions
    .filter(tx => tx.third === 'personal')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const obligationsPaid = transactions
    .filter(tx => tx.third === 'obligations')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const obligationsSurplus = Math.max(0, thirds.obligations - obligationsPaid);
  const totalPortfolioValue = investments.reduce((sum, a) => sum + a.currentValue, 0);
  const totalMonthlyCashFlow = investments.reduce((sum, a) => sum + a.monthlyCashFlow, 0);
  const totalDebtRemaining = debts.reduce((sum, d) => sum + d.currentBalance, 0);

  // Determine Letter Grade
  let letterGrade = 'A+';
  let gradeColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
  if (rulesAudit.score >= 90) {
    letterGrade = 'A+';
  } else if (rulesAudit.score >= 80) {
    letterGrade = 'A';
  } else if (rulesAudit.score >= 70) {
    letterGrade = 'B';
    gradeColor = 'text-sky-700 bg-sky-50 border-sky-200';
  } else if (rulesAudit.score >= 55) {
    letterGrade = 'C';
    gradeColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else {
    letterGrade = 'D';
    gradeColor = 'text-red-700 bg-red-50 border-red-200';
  }

  const currentDateStr = new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/40 backdrop-blur-xs overflow-y-auto print:p-0 print:bg-white print:static">
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[92vh] print:max-h-none print:shadow-none print:border-none print:w-full print:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (Hidden on Print) */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-gray-200 bg-gray-50/80 print:hidden shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm">
              ⅓
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1a1a1a]">{rt.title}</h3>
              <p className="text-[11px] text-gray-500">{rt.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{rt.printBtn}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Document Body */}
        <div id="printable-financial-report" className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#1a1a1a] print:p-0 print:overflow-visible">
          {/* Official Letterhead */}
          <div className="border-b-2 border-black pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl font-black tracking-tighter bg-black text-white px-2 py-0.5 rounded-lg">
                  ⅓ THULUTH
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  Financial OS Audit
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1a1a1a] mt-2">
                {rt.title}
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">
                {t.tagline}
              </p>
            </div>

            <div className="text-left sm:text-right text-xs space-y-1">
              <div>
                <span className="text-gray-400">{rt.reportDate}: </span>
                <strong className="text-gray-800">{currentDateStr}</strong>
              </div>
              <div>
                <span className="text-gray-400">{language === 'ar' ? 'العملة المعيارية' : 'Currency'}: </span>
                <strong className="text-gray-800">{currency}</strong>
              </div>
              <div className="text-[10px] text-gray-400 font-mono">
                REF: THULUTH-AUDIT-{Date.now().toString().slice(-6)}
              </div>
            </div>
          </div>

          {/* Executive Summary & Grade Box */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Grade Badge */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
              <span className="text-xs text-gray-500 font-medium">{rt.healthGradeTitle}</span>
              <div className={`text-4xl sm:text-5xl font-black my-2 px-4 py-1 rounded-2xl border ${gradeColor}`}>
                {letterGrade}
              </div>
              <div className="text-xs font-bold text-gray-700">
                {rulesAudit.score}% {language === 'ar' ? 'مؤشر الالتزام' : 'Compliance Index'}
              </div>
              <span className="text-[11px] text-gray-400 mt-1">
                {rulesAudit.compliantCount} / {rulesAudit.totalRules} {language === 'ar' ? 'قواعد مكتملة' : 'Rules passed'}
              </span>
            </div>

            {/* Income & Core Splits */}
            <div className="md:col-span-2 bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-xs text-gray-500 font-medium block">{rt.monthlyIncome}</span>
                <div className="text-2xl font-black text-[#1a1a1a] mt-0.5">
                  {formatCurrency(totalIncome, currency, language)}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-200 text-center text-xs">
                <div className="bg-white p-2.5 rounded-xl border border-gray-200 shadow-xs">
                  <div className="text-[10px] text-gray-500 font-medium">⅓ {language === 'ar' ? 'الشخصي' : 'Personal'}</div>
                  <div className="font-bold text-[#1a1a1a] mt-0.5">{formatCurrency(thirds.personal, currency, language)}</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-gray-200 shadow-xs">
                  <div className="text-[10px] text-gray-500 font-medium">⅓ {language === 'ar' ? 'الالتزامات' : 'Obligations'}</div>
                  <div className="font-bold text-[#1a1a1a] mt-0.5">{formatCurrency(thirds.obligations, currency, language)}</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-gray-200 shadow-xs">
                  <div className="text-[10px] text-emerald-800 font-medium">⅓ {language === 'ar' ? 'الاستثمار' : 'Investment'}</div>
                  <div className="font-bold text-emerald-800 mt-0.5">{formatCurrency(thirds.investment, currency, language)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Vault Distribution Table */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#1a1a1a] tracking-tight">{rt.spendingAudit}</h3>
            <div className="border border-gray-200 rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left rtl:text-right">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
                  <tr>
                    <th className="p-3">{language === 'ar' ? 'الوعاء المالي' : 'Financial Vault'}</th>
                    <th className="p-3 text-right rtl:text-left">{language === 'ar' ? 'المخصص (33.3%)' : 'Allocated (33.3%)'}</th>
                    <th className="p-3 text-right rtl:text-left">{language === 'ar' ? 'المنفذ فعلياً' : 'Actual Executed'}</th>
                    <th className="p-3 text-right rtl:text-left">{language === 'ar' ? 'المتبقي / الفائض' : 'Remaining / Surplus'}</th>
                    <th className="p-3 text-center">{language === 'ar' ? 'الحالة' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-3 font-bold text-[#1a1a1a]">⅓ {t.personal.title}</td>
                    <td className="p-3 text-right rtl:text-left font-medium">{formatCurrency(thirds.personal, currency, language)}</td>
                    <td className="p-3 text-right rtl:text-left font-bold">{formatCurrency(personalSpent, currency, language)}</td>
                    <td className={`p-3 text-right rtl:text-left font-bold ${(thirds.personal - personalSpent) < 0 ? 'text-red-600' : 'text-emerald-700'}`}>
                      {formatCurrency(thirds.personal - personalSpent, currency, language)}
                    </td>
                    <td className="p-3 text-center">
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold border ${
                        personalSpent <= thirds.personal ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-800 border-red-200'
                      }`}>
                        {personalSpent <= thirds.personal ? (language === 'ar' ? 'منضبط' : 'Compliant') : (language === 'ar' ? 'تجاوز' : 'Over Limit')}
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-[#1a1a1a]">⅓ {t.obligations.title}</td>
                    <td className="p-3 text-right rtl:text-left font-medium">{formatCurrency(thirds.obligations, currency, language)}</td>
                    <td className="p-3 text-right rtl:text-left font-bold">{formatCurrency(obligationsPaid, currency, language)}</td>
                    <td className="p-3 text-right rtl:text-left font-bold text-sky-800">
                      {formatCurrency(obligationsSurplus, currency, language)} ({language === 'ar' ? 'فائض' : 'surplus'})
                    </td>
                    <td className="p-3 text-center">
                      <span className="text-[10px] px-2 py-0.5 rounded-md font-semibold bg-sky-50 text-sky-800 border border-sky-200">
                        {language === 'ar' ? 'مغطى بالكامل' : 'Covered'}
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-emerald-900">⅓ {t.investment.title}</td>
                    <td className="p-3 text-right rtl:text-left font-medium text-emerald-900">{formatCurrency(thirds.investment, currency, language)}</td>
                    <td className="p-3 text-right rtl:text-left font-bold text-emerald-900">{formatCurrency(thirds.investment, currency, language)}</td>
                    <td className="p-3 text-right rtl:text-left font-bold text-emerald-900">
                      {formatCurrency(totalMonthlyCashFlow, currency, language)} / {language === 'ar' ? 'تدفق شهري' : 'mo cashflow'}
                    </td>
                    <td className="p-3 text-center">
                      <span className="text-[10px] px-2 py-0.5 rounded-md font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {language === 'ar' ? 'بناء أصول' : 'Compounding'}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Assets & Debts Summary Split */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Assets */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1a1a1a]">{rt.netWorthSummary}</span>
                <span className="text-xs font-bold text-emerald-800">{formatCurrency(totalPortfolioValue, currency, language)}</span>
              </div>
              <p className="text-[11px] text-gray-500">
                {investments.length} {language === 'ar' ? 'أصول مدرة للدخل والنمو المركب' : 'income-generating compounding assets'}
              </p>
              <div className="pt-2 border-t border-gray-200 space-y-1">
                {investments.slice(0, 3).map(ast => (
                  <div key={ast.id} className="flex items-center justify-between text-[11px] text-gray-700">
                    <span className="truncate max-w-[180px]">{ast.name}</span>
                    <strong className="font-semibold">{formatCurrency(ast.currentValue, currency, language)}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Debts */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1a1a1a]">{rt.debtFreedomSummary}</span>
                <span className="text-xs font-bold text-red-700">{formatCurrency(totalDebtRemaining, currency, language)}</span>
              </div>
              <p className="text-[11px] text-gray-500">
                {debts.length} {language === 'ar' ? 'التزامات قائمة قيد التصفية بكرة الثلج' : 'active debts in snowball payoff'}
              </p>
              <div className="pt-2 border-t border-gray-200 space-y-1">
                {debts.slice(0, 3).map(debt => (
                  <div key={debt.id} className="flex items-center justify-between text-[11px] text-gray-700">
                    <span className="truncate max-w-[180px]">{debt.name}</span>
                    <strong className="font-semibold">{formatCurrency(debt.currentBalance, currency, language)}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SMART Goals & Targets Summary */}
          {smartGoals.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#1a1a1a] tracking-tight flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-rose-500" />
                  <span>{language === 'ar' ? 'الأهداف المالية الذكية (SMART Goals)' : 'SMART Financial Goals'}</span>
                </h3>
                <span className="text-xs text-gray-500 font-medium">
                  {smartGoals.filter(g => g.isCompleted).length} / {smartGoals.length} {language === 'ar' ? 'مكتمل' : 'Achieved'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {smartGoals.slice(0, 4).map((goal) => {
                  const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
                  return (
                    <div key={goal.id} className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#1a1a1a] truncate max-w-[160px]">{goal.title}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                          goal.isCompleted ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                        }`}>
                          {pct}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${goal.isCompleted ? 'bg-emerald-500' : 'bg-rose-500'}`} 
                          style={{ width: `${pct}%` }} 
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-gray-500">
                        <span>{formatCurrency(goal.currentAmount, currency, language)} / {formatCurrency(goal.targetAmount, currency, language)}</span>
                        <span>{goal.targetMonths} {language === 'ar' ? 'شهر' : 'mo'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 12 Life Dimensions Holistic Balance Summary */}
          {lifeAssessments.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#1a1a1a] tracking-tight">
                  {language === 'ar' ? 'مؤشر توازن أبعاد الحياة الـ 12' : '12 Life Dimensions Holistic Balance Index'}
                </h3>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  {Math.round((lifeAssessments.reduce((acc, c) => acc + c.satisfactionScore, 0) / (lifeAssessments.length * 10)) * 100)}% {language === 'ar' ? 'معدل التناغم' : 'Harmony Score'}
                </span>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-2 text-xs">
                <div className="flex items-center justify-between text-gray-600">
                  <span>{language === 'ar' ? 'أهداف الأبعاد المنجزة:' : 'Achieved Holistic Goals:'}</span>
                  <span className="font-bold text-gray-900">
                    {holisticGoals.filter(g => g.isCompleted).length} / {holisticGoals.length} {language === 'ar' ? 'أهداف' : 'goals'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>{language === 'ar' ? 'الأبعاد ذات الأولوية القصوى:' : 'High Priority Domains:'}</span>
                  <span className="font-bold text-rose-700">
                    {lifeAssessments.filter(a => a.priorityLevel === 'high').length} {language === 'ar' ? 'أبعاد تحت التركيز' : 'domains under focus'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 6 Golden Rules Audit Summary */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#1a1a1a] tracking-tight">
              {language === 'ar' ? 'فحص الالتزام بالقواعد الست لنظام الأثلاث' : 'The 6 Core Rules Compliance Audit'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {rulesAudit.results.map((r) => (
                <div key={r.id} className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-start justify-between gap-2 text-xs">
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-md bg-black text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {r.id}
                    </span>
                    <div>
                      <span className="font-bold text-[#1a1a1a] block">{language === 'ar' ? r.titleAr : r.titleEn}</span>
                      <span className="text-[11px] text-gray-500 block">{language === 'ar' ? r.statusTextAr : r.statusTextEn}</span>
                    </div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold border shrink-0 ${
                    r.isCompliant ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}>
                    {r.isCompliant ? (language === 'ar' ? 'ملتزم ✓' : 'Passed ✓') : (language === 'ar' ? 'يحتاج ضبط' : 'Needs Action')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Official Signoff */}
          <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
            <span>{rt.officialSignoff}</span>
            <div className="flex items-center gap-1 text-gray-500 font-semibold">
              <ShieldCheck className="w-4 h-4 text-black" />
              <span>Verified Rule of Thirds Auditor</span>
            </div>
          </div>
        </div>

        {/* Footer Actions (Hidden on Print) */}
        <div className="p-4 bg-gray-50/80 border-t border-gray-200 flex items-center justify-end gap-2 print:hidden shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer"
          >
            {rt.closeBtn}
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>{rt.printBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
