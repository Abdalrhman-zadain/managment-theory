import React, { useState } from 'react';
import { 
  Target, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Plus, 
  Calendar, 
  Shield, 
  Sparkles, 
  Flame, 
  ArrowUpRight, 
  SlidersHorizontal,
  ChevronRight,
  Award,
  Layers,
  HelpCircle,
  X
} from 'lucide-react';
import { SmartGoal, CurrencyCode, ThirdCategory, SmartGoalCategory } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency } from '../lib/formatters';

interface SmartGoalsPlannerProps {
  goals: SmartGoal[];
  onUpdateGoals: (goals: SmartGoal[]) => void;
  currency: CurrencyCode;
  language: 'ar' | 'en';
  thirdsBreakdown?: {
    personal: number;
    obligations: number;
    investment: number;
  };
}

export const SmartGoalsPlanner: React.FC<SmartGoalsPlannerProps> = ({
  goals,
  onUpdateGoals,
  currency,
  language,
  thirdsBreakdown,
}) => {
  const t = TRANSLATIONS[language];
  const gT = t.smartGoals;

  // Filter states
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [vaultFilter, setVaultFilter] = useState<'all' | ThirdCategory>('all');
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [depositModalGoal, setDepositModalGoal] = useState<SmartGoal | null>(null);
  const [depositAmount, setDepositAmount] = useState<string>('');

  // Form states for new SMART goal
  const [newTitle, setNewTitle] = useState('');
  const [newSpecific, setNewSpecific] = useState('');
  const [newCategory, setNewCategory] = useState<SmartGoalCategory>('emergency_fund');
  const [newVault, setNewVault] = useState<ThirdCategory>('obligations');
  const [newTargetAmount, setNewTargetAmount] = useState('');
  const [newCurrentAmount, setNewCurrentAmount] = useState('');
  const [newMonthlyContrib, setNewMonthlyContrib] = useState('');
  const [newAchievablePlan, setNewAchievablePlan] = useState('');
  const [newRationale, setNewRationale] = useState('');
  const [newRuleAlignment, setNewRuleAlignment] = useState<number>(4);
  const [newDeadline, setNewDeadline] = useState('');

  // Metrics
  const totalGoalsCount = goals.length;
  const completedGoalsCount = goals.filter((g) => g.isCompleted).length;
  const activeGoalsCount = goals.filter((g) => !g.isCompleted).length;
  const overallAvgProgress = totalGoalsCount > 0
    ? Math.round(
        goals.reduce((sum, g) => sum + Math.min(100, (g.currentAmount / (g.targetAmount || 1)) * 100), 0) /
          totalGoalsCount
      )
    : 0;

  // Filtered goals
  const filteredGoals = goals.filter((goal) => {
    if (statusFilter === 'active' && goal.isCompleted) return false;
    if (statusFilter === 'completed' && !goal.isCompleted) return false;
    if (vaultFilter !== 'all' && goal.thirdVault !== vaultFilter) return false;
    return true;
  });

  // Calculate timeline & status
  const calculateGoalTimeStatus = (goal: SmartGoal) => {
    const today = new Date();
    const deadline = new Date(goal.targetDeadline);
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffMonths = Math.ceil(diffDays / 30);

    const progressPct = goal.targetAmount > 0 
      ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))
      : 0;

    let status: 'completed' | 'ahead' | 'on_track' | 'overdue' = 'on_track';
    if (goal.isCompleted || progressPct >= 100) {
      status = 'completed';
    } else if (diffDays < 0) {
      status = 'overdue';
    } else if (progressPct >= 70 && diffMonths > 3) {
      status = 'ahead';
    }

    // Projected months remaining at monthly pace
    const remainingAmount = Math.max(0, goal.targetAmount - goal.currentAmount);
    const monthsAtPace = goal.monthlyContribution > 0 
      ? Math.ceil(remainingAmount / goal.monthlyContribution)
      : null;

    return {
      diffDays,
      diffMonths,
      progressPct,
      status,
      remainingAmount,
      monthsAtPace,
    };
  };

  // Toggle complete
  const handleToggleComplete = (id: string) => {
    const updated = goals.map((g) => {
      if (g.id === id) {
        const nextCompleted = !g.isCompleted;
        return {
          ...g,
          isCompleted: nextCompleted,
          completedDate: nextCompleted ? new Date().toISOString().split('T')[0] : undefined,
          currentAmount: nextCompleted ? Math.max(g.currentAmount, g.targetAmount) : g.currentAmount,
        };
      }
      return g;
    });
    onUpdateGoals(updated);
  };

  // Delete goal
  const handleDeleteGoal = (id: string) => {
    if (confirm(language === 'ar' ? 'هل أنت متأكد من حذف هذا الهدف؟' : 'Delete this goal?')) {
      onUpdateGoals(goals.filter((g) => g.id !== id));
    }
  };

  // Quick contribution deposit
  const handleOpenDepositModal = (goal: SmartGoal) => {
    setDepositModalGoal(goal);
    setDepositAmount(goal.monthlyContribution > 0 ? goal.monthlyContribution.toString() : '');
  };

  const handleApplyDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositModalGoal || !depositAmount) return;
    const addAmt = parseFloat(depositAmount) || 0;
    if (addAmt <= 0) return;

    const updated = goals.map((g) => {
      if (g.id === depositModalGoal.id) {
        const nextAmt = g.currentAmount + addAmt;
        const isNowComplete = nextAmt >= g.targetAmount;
        return {
          ...g,
          currentAmount: nextAmt,
          isCompleted: isNowComplete ? true : g.isCompleted,
          completedDate: isNowComplete && !g.isCompleted ? new Date().toISOString().split('T')[0] : g.completedDate,
        };
      }
      return g;
    });

    onUpdateGoals(updated);
    setDepositModalGoal(null);
    setDepositAmount('');
  };

  // Add new SMART goal
  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newTargetAmount || !newDeadline) return;

    const goal: SmartGoal = {
      id: `smart-${Date.now()}`,
      title: newTitle,
      specificGoal: newSpecific || newTitle,
      category: newCategory,
      thirdVault: newVault,
      targetAmount: parseFloat(newTargetAmount) || 0,
      currentAmount: parseFloat(newCurrentAmount) || 0,
      monthlyContribution: parseFloat(newMonthlyContrib) || 0,
      achievablePlan: newAchievablePlan || (language === 'ar' ? 'خطة ادخار شهرية منضبطة' : 'Monthly disciplined plan'),
      relevanceRationale: newRationale || (language === 'ar' ? 'تحقيق الاستقرار المالي وتعزيز قواعد الأثلاث' : 'Reinforce financial stability'),
      ruleAlignment: newRuleAlignment,
      startDate: new Date().toISOString().split('T')[0],
      targetDeadline: newDeadline,
      isCompleted: false,
    };

    onUpdateGoals([goal, ...goals]);
    setIsAddModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setNewTitle('');
    setNewSpecific('');
    setNewCategory('emergency_fund');
    setNewVault('obligations');
    setNewTargetAmount('');
    setNewCurrentAmount('');
    setNewMonthlyContrib('');
    setNewAchievablePlan('');
    setNewRationale('');
    setNewRuleAlignment(4);
    setNewDeadline('');
  };

  // Apply quick template
  const handleApplyTemplate = (templateKey: 'emergency' | 'debt' | 'invest' | 'skill') => {
    if (templateKey === 'emergency') {
      setNewTitle(language === 'ar' ? 'تأسيس صندوق الطوارئ والأمان المالي' : 'Build 3-Month Emergency Safety Fund');
      setNewSpecific(language === 'ar' ? 'توفير سيولة نقدية تغطي 3 أشهر من النفقات الأساسية لتفادي الاقتراض عند الأزمات' : 'Liquid cash reserve for 3 months of essential obligations');
      setNewCategory('emergency_fund');
      setNewVault('obligations');
      setNewTargetAmount('400');
      setNewCurrentAmount('50');
      setNewMonthlyContrib('35');
      setNewAchievablePlan(language === 'ar' ? 'اقتطاع شهري مباشر من فائض ثلث الالتزامات المحمي بالقاعدة 4' : 'Direct monthly transfer from Obligations surplus (Rule 4)');
      setNewRationale(language === 'ar' ? 'صمام الأمان الأساسي لحماية الأسرة من أي ديون طارئة (القاعدة #4)' : 'Essential safety net to prevent taking on new debt (Rule #4)');
      setNewRuleAlignment(4);
      setNewDeadline(new Date(Date.now() + 10 * 30 * 86400000).toISOString().split('T')[0]);
    } else if (templateKey === 'debt') {
      setNewTitle(language === 'ar' ? 'تصفية ديون بطاقة الائتمان بالكامل' : 'Zero Credit Card Debt Payoff');
      setNewSpecific(language === 'ar' ? 'سداد كامل رصيد البطاقة البنكية ووقف الفوائد المتراكمة نهائياً' : 'Pay remaining credit card balance to 0 and halt interest');
      setNewCategory('debt_freedom');
      setNewVault('obligations');
      setNewTargetAmount('250');
      setNewCurrentAmount('50');
      setNewMonthlyContrib('30');
      setNewAchievablePlan(language === 'ar' ? 'استخدام طريقة كرة الثلج ودفعات معجلة شهرية' : 'Debt snowball accelerated monthly payments');
      setNewRationale(language === 'ar' ? 'تحرير التدفق النقدي الشهري المستنزف في الأقساط (القاعدة #4)' : 'Free up monthly cash flow and eliminate interest drain (Rule #4)');
      setNewRuleAlignment(4);
      setNewDeadline(new Date(Date.now() + 7 * 30 * 86400000).toISOString().split('T')[0]);
    } else if (templateKey === 'invest') {
      setNewTitle(language === 'ar' ? 'بناء محفظة أسهم ريت وتوزيعات أرباح' : 'Build Dividend REIT Growth Portfolio');
      setNewSpecific(language === 'ar' ? 'شراء وتجميع 200 سهم مدر لأرباح ربع سنوية في سوق المال' : 'Accumulate 200 dividend-paying asset shares');
      setNewCategory('investment_asset');
      setNewVault('investment');
      setNewTargetAmount('600');
      setNewCurrentAmount('150');
      setNewMonthlyContrib('50');
      setNewAchievablePlan(language === 'ar' ? 'استقطاع شهري إجباري من ثلث الاستثمار المخصص للأصول (القاعدة #2)' : 'Forced monthly asset accumulation from Investment Third (Rule #2)');
      setNewRationale(language === 'ar' ? 'توليد تدفق نقدي سلبي دائم وإعادة استثمار العوائد تلقائياً (القاعدة #2 و #5)' : 'Generate recurring passive dividends and reinvest (Rule #2 & #5)');
      setNewRuleAlignment(2);
      setNewDeadline(new Date(Date.now() + 12 * 30 * 86400000).toISOString().split('T')[0]);
    } else if (templateKey === 'skill') {
      setNewTitle(language === 'ar' ? 'شهادة مهنية متقدمة لرفع الدخل' : 'Advanced Professional Certification');
      setNewSpecific(language === 'ar' ? 'الحصول على شهادة تخصصية لرفع القيمة السوقية في العمل وزيادة الراتب 20%' : 'Obtain high-value accreditation to boost career income by 20%');
      setNewCategory('skill_development');
      setNewVault('personal');
      setNewTargetAmount('150');
      setNewCurrentAmount('30');
      setNewMonthlyContrib('25');
      setNewAchievablePlan(language === 'ar' ? 'توفير المبلغ ضمن سقف التطوير الذاتي في الثلث الشخصي (القاعدة #3)' : 'Budgeted within Personal Third self-growth cap (Rule #3)');
      setNewRationale(language === 'ar' ? 'الاستثمار في النفس هو أعلى عائد لزيادة الدخل الإجمالي (القاعدة #1)' : 'Investing in skills expands total gross income (Rule #1)');
      setNewRuleAlignment(1);
      setNewDeadline(new Date(Date.now() + 5 * 30 * 86400000).toISOString().split('T')[0]);
    }
  };

  const getVaultBadge = (vault: ThirdCategory | 'general') => {
    if (vault === 'personal') {
      return {
        label: language === 'ar' ? '⅓ الشخصي' : 'Personal ⅓',
        classes: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      };
    }
    if (vault === 'obligations') {
      return {
        label: language === 'ar' ? '⅓ الالتزامات' : 'Obligations ⅓',
        classes: 'bg-amber-50 text-amber-900 border-amber-200',
      };
    }
    if (vault === 'investment') {
      return {
        label: language === 'ar' ? '⅓ الاستثمار' : 'Investment ⅓',
        classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      };
    }
    return {
      label: language === 'ar' ? 'شامل' : 'General',
      classes: 'bg-gray-100 text-gray-700 border-gray-200',
    };
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50 border border-gray-200 rounded-2xl p-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-black text-white rounded-lg">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#1a1a1a]">{gT.title}</h3>
          </div>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl leading-relaxed">
            {gT.subtitle}
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setIsAddModalOpen(true);
          }}
          className="px-4 py-2.5 bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 cursor-pointer shadow-xs shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{gT.addGoalBtn}</span>
        </button>
      </div>

      {/* SMART Framework 5-Pillar Visual Breakdown Bar */}
      <div className="bg-[#111111] text-white rounded-2xl p-5 border border-neutral-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
              {gT.frameworkBannerTitle}
            </h4>
          </div>
          <span className="text-[11px] text-gray-400">
            {gT.frameworkBannerSubtitle}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-1">
          {/* Specific */}
          <div className="p-3 bg-neutral-900/90 rounded-xl border border-neutral-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-300 font-extrabold text-xs flex items-center justify-center border border-rose-500/30">
                  S
                </span>
                <span className="text-xs font-bold text-gray-200">{gT.s_specific}</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                {gT.s_desc}
              </p>
            </div>
          </div>

          {/* Measurable */}
          <div className="p-3 bg-neutral-900/90 rounded-xl border border-neutral-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-xs flex items-center justify-center border border-amber-500/30">
                  M
                </span>
                <span className="text-xs font-bold text-gray-200">{gT.m_measurable}</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                {gT.m_desc}
              </p>
            </div>
          </div>

          {/* Achievable */}
          <div className="p-3 bg-neutral-900/90 rounded-xl border border-neutral-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-xs flex items-center justify-center border border-emerald-500/30">
                  A
                </span>
                <span className="text-xs font-bold text-gray-200">{gT.a_achievable}</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                {gT.a_desc}
              </p>
            </div>
          </div>

          {/* Relevant */}
          <div className="p-3 bg-neutral-900/90 rounded-xl border border-neutral-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-300 font-extrabold text-xs flex items-center justify-center border border-sky-500/30">
                  R
                </span>
                <span className="text-xs font-bold text-gray-200">{gT.r_relevant}</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                {gT.r_desc}
              </p>
            </div>
          </div>

          {/* Time-Bound */}
          <div className="p-3 bg-neutral-900/90 rounded-xl border border-neutral-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 font-extrabold text-xs flex items-center justify-center border border-purple-500/30">
                  T
                </span>
                <span className="text-xs font-bold text-gray-200">{gT.t_timebound}</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                {gT.t_desc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-gray-50/80 border border-gray-200 rounded-xl p-4">
          <span className="text-xs text-gray-500 font-medium">{gT.totalGoals}</span>
          <div className="text-xl font-bold text-[#1a1a1a] mt-1">{totalGoalsCount}</div>
          <span className="text-[11px] text-gray-400">{language === 'ar' ? 'أهداف ذكية نشطة' : 'configured milestones'}</span>
        </div>

        <div className="bg-gray-50/80 border border-gray-200 rounded-xl p-4">
          <span className="text-xs text-gray-500 font-medium">{gT.activeGoals}</span>
          <div className="text-xl font-bold text-amber-700 mt-1">{activeGoalsCount}</div>
          <span className="text-[11px] text-gray-400">{language === 'ar' ? 'تستقبل استقطاعاً شهرياً' : 'actively funded'}</span>
        </div>

        <div className="bg-gray-50/80 border border-gray-200 rounded-xl p-4">
          <span className="text-xs text-gray-500 font-medium">{gT.completedGoals}</span>
          <div className="text-xl font-bold text-emerald-800 mt-1">{completedGoalsCount}</div>
          <span className="text-[11px] text-gray-400">{language === 'ar' ? 'تحققت بنسبة 100%' : '100% fulfilled'}</span>
        </div>

        <div className="bg-gray-50/80 border border-gray-200 rounded-xl p-4">
          <span className="text-xs text-gray-500 font-medium">{gT.overallProgress}</span>
          <div className="text-xl font-bold text-[#1a1a1a] mt-1">{overallAvgProgress}%</div>
          <div className="w-full bg-gray-200 h-1.5 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-black h-full transition-all duration-500" 
              style={{ width: `${overallAvgProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-200 pb-3">
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              statusFilter === 'all' ? 'bg-white text-black shadow-xs' : 'text-gray-600 hover:text-black'
            }`}
          >
            {gT.filterAll} ({totalGoalsCount})
          </button>
          <button
            onClick={() => setStatusFilter('active')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              statusFilter === 'active' ? 'bg-white text-black shadow-xs' : 'text-gray-600 hover:text-black'
            }`}
          >
            {gT.filterActive} ({activeGoalsCount})
          </button>
          <button
            onClick={() => setStatusFilter('completed')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              statusFilter === 'completed' ? 'bg-white text-black shadow-xs' : 'text-gray-600 hover:text-black'
            }`}
          >
            {gT.filterCompleted} ({completedGoalsCount})
          </button>
        </div>

        {/* Vault Filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setVaultFilter('all')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
              vaultFilter === 'all'
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {language === 'ar' ? 'كافة الأوعية' : 'All Vaults'}
          </button>
          <button
            onClick={() => setVaultFilter('personal')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
              vaultFilter === 'personal'
                ? 'bg-indigo-700 text-white'
                : 'bg-indigo-50 text-indigo-800 border border-indigo-100'
            }`}
          >
            {language === 'ar' ? '⅓ الشخصي' : 'Personal'}
          </button>
          <button
            onClick={() => setVaultFilter('obligations')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
              vaultFilter === 'obligations'
                ? 'bg-amber-800 text-white'
                : 'bg-amber-50 text-amber-900 border border-amber-100'
            }`}
          >
            {language === 'ar' ? '⅓ الالتزامات' : 'Obligations'}
          </button>
          <button
            onClick={() => setVaultFilter('investment')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
              vaultFilter === 'investment'
                ? 'bg-emerald-800 text-white'
                : 'bg-emerald-50 text-emerald-900 border border-emerald-100'
            }`}
          >
            {language === 'ar' ? '⅓ الاستثمار' : 'Investment'}
          </button>
        </div>
      </div>

      {/* Goals List */}
      {filteredGoals.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-200 p-6 space-y-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mx-auto text-gray-500">
            <Target className="w-6 h-6" />
          </div>
          <h5 className="text-sm font-bold text-gray-800">
            {language === 'ar' ? 'لا توجد أهداف مطابقة للمرشحات' : 'No goals matching current filters'}
          </h5>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {language === 'ar'
              ? 'ابدأ بصياغة هدفك المالي الأول وفق معايير SMART وانطلق نحو حريتك المالية.'
              : 'Create your first SMART goal and start executing your journey towards financial freedom.'}
          </p>
          <button
            onClick={() => {
              resetForm();
              setIsAddModalOpen(true);
            }}
            className="px-4 py-2 bg-black text-white text-xs font-semibold rounded-lg hover:bg-neutral-800 cursor-pointer inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{gT.addGoalBtn}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredGoals.map((goal) => {
            const timeCalc = calculateGoalTimeStatus(goal);
            const vaultInfo = getVaultBadge(goal.thirdVault);

            return (
              <div
                key={goal.id}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden shadow-xs hover:border-gray-300 ${
                  goal.isCompleted ? 'border-emerald-200 bg-emerald-50/10' : 'border-gray-200'
                }`}
              >
                <div className="p-5 space-y-4">
                  {/* Card Top: Title, Tags, Status & Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${vaultInfo.classes}`}>
                          {vaultInfo.label}
                        </span>
                        {goal.ruleAlignment && (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-semibold border border-gray-200">
                            {gT.ruleAlignmentBadge} {goal.ruleAlignment}
                          </span>
                        )}
                        {goal.isCompleted ? (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold border border-emerald-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{gT.statusCompleted}</span>
                          </span>
                        ) : timeCalc.status === 'overdue' ? (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 font-bold border border-rose-200">
                            {gT.statusOverdue}
                          </span>
                        ) : (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 font-semibold border border-sky-200 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{timeCalc.diffDays} {language === 'ar' ? 'يوم متبقي' : 'days left'}</span>
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-[#1a1a1a] flex items-center gap-2">
                        {goal.title}
                      </h4>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2 shrink-0">
                      {!goal.isCompleted && (
                        <button
                          onClick={() => handleOpenDepositModal(goal)}
                          className="px-3 py-1.5 bg-black hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{gT.quickDeposit}</span>
                        </button>
                      )}
                      <button
                        onClick={() => handleToggleComplete(goal.id)}
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          goal.isCompleted
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-gray-500 border-gray-200 hover:text-black hover:bg-gray-50'
                        }`}
                        title={goal.isCompleted ? 'Reopen' : 'Mark complete'}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteGoal(goal.id)}
                        className="p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar and Quantitative Figures (M - Measurable) */}
                  <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-200 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="text-gray-500">{gT.currentAmountLabel}: </span>
                        <span className="font-bold text-[#1a1a1a]">
                          {formatCurrency(goal.currentAmount, currency, language)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-gray-500">{gT.targetAmountLabel}: </span>
                        <span className="font-bold text-[#1a1a1a]">
                          {formatCurrency(goal.targetAmount, currency, language)}
                        </span>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          goal.isCompleted
                            ? 'bg-emerald-600'
                            : timeCalc.progressPct > 70
                            ? 'bg-emerald-500'
                            : timeCalc.progressPct > 35
                            ? 'bg-amber-500'
                            : 'bg-black'
                        }`}
                        style={{ width: `${timeCalc.progressPct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-gray-500 pt-0.5">
                      <span>{timeCalc.progressPct}% {language === 'ar' ? 'منجز' : 'completed'}</span>
                      <span>
                        {language === 'ar' ? 'المتبقي لتحقيق الهدف: ' : 'Remaining: '}
                        <strong className="text-gray-800">
                          {formatCurrency(timeCalc.remainingAmount, currency, language)}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* The 5 SMART Criteria Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 pt-1">
                    {/* S - Specific */}
                    <div className="p-3 bg-gray-50/70 rounded-xl border border-gray-200/80">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-4 h-4 rounded bg-rose-100 text-rose-800 font-extrabold text-[10px] flex items-center justify-center">
                          S
                        </span>
                        <span className="text-[11px] font-bold text-gray-700">{language === 'ar' ? 'محدد' : 'Specific'}</span>
                      </div>
                      <p className="text-[11px] text-gray-600 leading-snug line-clamp-3">
                        {goal.specificGoal}
                      </p>
                    </div>

                    {/* M - Measurable */}
                    <div className="p-3 bg-gray-50/70 rounded-xl border border-gray-200/80">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-4 h-4 rounded bg-amber-100 text-amber-800 font-extrabold text-[10px] flex items-center justify-center">
                          M
                        </span>
                        <span className="text-[11px] font-bold text-gray-700">{language === 'ar' ? 'قابل للقياس' : 'Measurable'}</span>
                      </div>
                      <div className="text-xs font-bold text-[#1a1a1a]">
                        {formatCurrency(goal.targetAmount, currency, language)}
                      </div>
                      <span className="text-[10px] text-gray-500 block mt-0.5">
                        {formatCurrency(goal.currentAmount, currency, language)} {language === 'ar' ? 'مسجل حالياً' : 'achieved'}
                      </span>
                    </div>

                    {/* A - Achievable */}
                    <div className="p-3 bg-gray-50/70 rounded-xl border border-gray-200/80">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-4 h-4 rounded bg-emerald-100 text-emerald-800 font-extrabold text-[10px] flex items-center justify-center">
                          A
                        </span>
                        <span className="text-[11px] font-bold text-gray-700">{language === 'ar' ? 'قابل للتحقيق' : 'Achievable'}</span>
                      </div>
                      <div className="text-xs font-bold text-emerald-800">
                        {formatCurrency(goal.monthlyContribution, currency, language)} / {language === 'ar' ? 'شهر' : 'mo'}
                      </div>
                      <span className="text-[10px] text-gray-500 block mt-0.5">
                        {timeCalc.monthsAtPace !== null
                          ? `${timeCalc.monthsAtPace} ${language === 'ar' ? 'شهر للهدف' : 'mos to goal'}`
                          : goal.achievablePlan}
                      </span>
                    </div>

                    {/* R - Relevant */}
                    <div className="p-3 bg-gray-50/70 rounded-xl border border-gray-200/80">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-4 h-4 rounded bg-sky-100 text-sky-800 font-extrabold text-[10px] flex items-center justify-center">
                          R
                        </span>
                        <span className="text-[11px] font-bold text-gray-700">{language === 'ar' ? 'واقعي ومرتبط' : 'Relevant'}</span>
                      </div>
                      <p className="text-[11px] text-gray-600 leading-snug line-clamp-3">
                        {goal.relevanceRationale}
                      </p>
                    </div>

                    {/* T - Time-Bound */}
                    <div className="p-3 bg-gray-50/70 rounded-xl border border-gray-200/80">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-4 h-4 rounded bg-purple-100 text-purple-800 font-extrabold text-[10px] flex items-center justify-center">
                          T
                        </span>
                        <span className="text-[11px] font-bold text-gray-700">{language === 'ar' ? 'محدد بزمن' : 'Time-Bound'}</span>
                      </div>
                      <div className="text-xs font-bold text-[#1a1a1a]">
                        {goal.targetDeadline}
                      </div>
                      <span className="text-[10px] text-gray-500 block mt-0.5">
                        {goal.isCompleted
                          ? (language === 'ar' ? 'تم الإنجاز!' : 'Completed!')
                          : timeCalc.diffDays > 0
                          ? `${timeCalc.diffDays} ${language === 'ar' ? 'يوم متبقي' : 'days left'}`
                          : (language === 'ar' ? 'تجاوز الموعد' : 'Overdue')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE SMART GOAL MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl max-w-2xl w-full p-6 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-black text-white rounded-lg">
                  <Target className="w-4 h-4" />
                </div>
                <h4 className="text-base font-bold text-[#1a1a1a]">
                  {language === 'ar' ? 'صياغة هدف مالي وفق إطار SMART' : 'Create SMART Financial Goal'}
                </h4>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-gray-400 hover:text-black rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Templates Selector */}
            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-2">
              <span className="text-[11px] font-bold text-gray-600 block">
                {language === 'ar' ? 'قوالب جاهزة سريعة مستندة لنظام الأثلاث:' : 'Quick Rule of Thirds Templates:'}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => handleApplyTemplate('emergency')}
                  className="px-2.5 py-1.5 text-[11px] font-medium bg-white hover:bg-gray-100 text-gray-800 rounded-lg border border-gray-200 text-center transition-colors cursor-pointer"
                >
                  🛡️ {language === 'ar' ? 'صندوق الطوارئ' : 'Emergency Fund'}
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyTemplate('debt')}
                  className="px-2.5 py-1.5 text-[11px] font-medium bg-white hover:bg-gray-100 text-gray-800 rounded-lg border border-gray-200 text-center transition-colors cursor-pointer"
                >
                  💳 {language === 'ar' ? 'تصفية الديون' : 'Debt Zero'}
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyTemplate('invest')}
                  className="px-2.5 py-1.5 text-[11px] font-medium bg-white hover:bg-gray-100 text-gray-800 rounded-lg border border-gray-200 text-center transition-colors cursor-pointer"
                >
                  📈 {language === 'ar' ? 'محفظة الأصول' : 'Asset Portfolio'}
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyTemplate('skill')}
                  className="px-2.5 py-1.5 text-[11px] font-medium bg-white hover:bg-gray-100 text-gray-800 rounded-lg border border-gray-200 text-center transition-colors cursor-pointer"
                >
                  📚 {language === 'ar' ? 'تطوير المهارات' : 'Skill Upgrade'}
                </button>
              </div>
            </div>

            <form onSubmit={handleCreateGoal} className="space-y-4">
              {/* Pillar S: Specific */}
              <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/20 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-rose-500 text-white font-extrabold text-xs flex items-center justify-center">
                    S
                  </span>
                  <span className="text-xs font-bold text-rose-950">
                    {language === 'ar' ? '1. التحديد الدقيق والواضح (Specific)' : '1. Specific & Focused'}
                  </span>
                </div>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder={language === 'ar' ? 'عنوان الهدف (مثال: بناء صندوق أمان مالي 3 أشهر)' : 'Goal Title'}
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                    required
                  />
                  <textarea
                    rows={2}
                    placeholder={language === 'ar' ? 'الوصف التفصيلي الدقيق للهدف وما الذي تريد تحقيقه بالضبط...' : 'Detailed specific description of the outcome...'}
                    value={newSpecific}
                    onChange={(e) => setNewSpecific(e.target.value)}
                    className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-gray-500 block mb-1">
                        {language === 'ar' ? 'الوعاء المالي الممول للهدف:' : 'Funding Vault:'}
                      </label>
                      <select
                        value={newVault}
                        onChange={(e) => setNewVault(e.target.value as ThirdCategory)}
                        className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                      >
                        <option value="obligations">{language === 'ar' ? '⅓ الالتزامات (طوارئ وديون)' : '⅓ Obligations Vault'}</option>
                        <option value="investment">{language === 'ar' ? '⅓ الاستثمار (أصول ونمو)' : '⅓ Investment Vault'}</option>
                        <option value="personal">{language === 'ar' ? '⅓ الشخصي (تطوير ذاتي)' : '⅓ Personal Vault'}</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 block mb-1">
                        {language === 'ar' ? 'تصنيف الهدف:' : 'Category:'}
                      </label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value as SmartGoalCategory)}
                        className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                      >
                        <option value="emergency_fund">{language === 'ar' ? 'صندوق طوارئ وأمان' : 'Emergency Fund'}</option>
                        <option value="debt_freedom">{language === 'ar' ? 'تصفية قسط أو دين' : 'Debt Freedom'}</option>
                        <option value="investment_asset">{language === 'ar' ? 'شراء أصل استثماري' : 'Investment Asset'}</option>
                        <option value="passive_income">{language === 'ar' ? 'هدف دخل سلبي' : 'Passive Income'}</option>
                        <option value="skill_development">{language === 'ar' ? 'تطوير مهارة مهنية' : 'Skill Development'}</option>
                        <option value="major_purchase">{language === 'ar' ? 'شراء مخطط له' : 'Major Purchase'}</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pillar M: Measurable */}
              <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/20 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-amber-500 text-white font-extrabold text-xs flex items-center justify-center">
                    M
                  </span>
                  <span className="text-xs font-bold text-amber-950">
                    {language === 'ar' ? '2. القابلية للقياس الرقمي (Measurable)' : '2. Measurable Target Numbers'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-gray-600 block mb-1">
                      {language === 'ar' ? 'المبلغ الرقمي المستهدف الكلي:' : 'Total Target Amount:'}
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 500"
                      value={newTargetAmount}
                      onChange={(e) => setNewTargetAmount(e.target.value)}
                      className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-600 block mb-1">
                      {language === 'ar' ? 'المبلغ المحقق حالياً (الرصيد المبدئي):' : 'Current Progress:'}
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 100"
                      value={newCurrentAmount}
                      onChange={(e) => setNewCurrentAmount(e.target.value)}
                      className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Pillar A: Achievable */}
              <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/20 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center">
                    A
                  </span>
                  <span className="text-xs font-bold text-emerald-950">
                    {language === 'ar' ? '3. خطة التحقيق والواقعية (Achievable)' : '3. Achievable Monthly Pace'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-gray-600 block mb-1">
                      {language === 'ar' ? 'الاستقطاع الشهري المخصص:' : 'Monthly Contribution Amount:'}
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 35"
                      value={newMonthlyContrib}
                      onChange={(e) => setNewMonthlyContrib(e.target.value)}
                      className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-600 block mb-1">
                      {language === 'ar' ? 'مصدر وخطة التمويل:' : 'Funding Mechanism:'}
                    </label>
                    <input
                      type="text"
                      placeholder={language === 'ar' ? 'مثال: اقتطاع تلقائي من فائض الالتزامات' : 'e.g. Automatic transfer from surplus'}
                      value={newAchievablePlan}
                      onChange={(e) => setNewAchievablePlan(e.target.value)}
                      className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Pillar R: Relevant */}
              <div className="p-3.5 rounded-xl border border-sky-200 bg-sky-50/20 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-sky-600 text-white font-extrabold text-xs flex items-center justify-center">
                    R
                  </span>
                  <span className="text-xs font-bold text-sky-950">
                    {language === 'ar' ? '4. الارتباط بالقواعد والأهداف الكبرى (Relevant)' : '4. Relevant & Rule Alignment'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-gray-600 block mb-1">
                      {language === 'ar' ? 'لماذا هذا الهدف مهم لمستقبلك المالي؟' : 'Why this goal matters:'}
                    </label>
                    <input
                      type="text"
                      placeholder={language === 'ar' ? 'مثال: يحميني من القروض ويحرر السيولة' : 'Rationale'}
                      value={newRationale}
                      onChange={(e) => setNewRationale(e.target.value)}
                      className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-600 block mb-1">
                      {language === 'ar' ? 'القاعدة الداعمة (1-6):' : 'Supported Rule #:'}
                    </label>
                    <select
                      value={newRuleAlignment}
                      onChange={(e) => setNewRuleAlignment(parseInt(e.target.value))}
                      className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-black focus:outline-none"
                    >
                      <option value={1}>{language === 'ar' ? 'القاعدة 1 (تقسيم الدخل)' : 'Rule 1 (Instant Split)'}</option>
                      <option value={2}>{language === 'ar' ? 'القاعدة 2 (حظر استهلاك الاستثمار)' : 'Rule 2 (No Investment Drain)'}</option>
                      <option value={3}>{language === 'ar' ? 'القاعدة 3 (سقف المصروف الشخصي)' : 'Rule 3 (Personal Ceiling)'}</option>
                      <option value={4}>{language === 'ar' ? 'القاعدة 4 (توجيه فائض الالتزامات)' : 'Rule 4 (Surplus for Debt/Safety)'}</option>
                      <option value={5}>{language === 'ar' ? 'القاعدة 5 (إعادة استثمار العوائد)' : 'Rule 5 (Reinvest Inflows)'}</option>
                      <option value={6}>{language === 'ar' ? 'القاعدة 6 (الانتقال للوفرة)' : 'Rule 6 (Shift to Abundance)'}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Pillar T: Time-Bound */}
              <div className="p-3.5 rounded-xl border border-purple-200 bg-purple-50/20 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded bg-purple-600 text-white font-extrabold text-xs flex items-center justify-center">
                    T
                  </span>
                  <span className="text-xs font-bold text-purple-950">
                    {language === 'ar' ? '5. التقييد بمدى زمني وتاريخ استحقاق (Time-Bound)' : '5. Time-Bound Concrete Deadline'}
                  </span>
                </div>
                <div>
                  <label className="text-[10px] text-gray-600 block mb-1">
                    {language === 'ar' ? 'تاريخ الموعد النهائي المستهدف:' : 'Target Completion Deadline:'}
                  </label>
                  <input
                    type="date"
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(e.target.value)}
                    className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-black bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs"
                >
                  {language === 'ar' ? 'حفظ وتثبيت الهدف الذكي' : 'Save SMART Goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK PROGRESS DEPOSIT MODAL */}
      {depositModalGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-700" />
                <h4 className="text-base font-bold text-[#1a1a1a]">
                  {language === 'ar' ? 'تسجيل إيداع / تقدم في الهدف' : 'Log Goal Contribution'}
                </h4>
              </div>
              <button
                onClick={() => setDepositModalGoal(null)}
                className="p-1 text-gray-400 hover:text-black rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 space-y-1">
              <span className="text-xs font-bold text-[#1a1a1a] block">{depositModalGoal.title}</span>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{language === 'ar' ? 'المحقق حالياً:' : 'Current:'} {formatCurrency(depositModalGoal.currentAmount, currency, language)}</span>
                <span>{language === 'ar' ? 'المستهدف:' : 'Target:'} {formatCurrency(depositModalGoal.targetAmount, currency, language)}</span>
              </div>
            </div>

            <form onSubmit={handleApplyDeposit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-1">
                  {language === 'ar' ? 'مبلغ الإيداع / الإنجاز الجديد:' : 'Deposit Amount:'}
                </label>
                <input
                  type="number"
                  step="any"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder="e.g. 50"
                  className="w-full text-sm bg-white border border-gray-300 rounded-xl p-3 focus:ring-1 focus:ring-black focus:outline-none font-bold"
                  required
                  autoFocus
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDepositModalGoal(null)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-black hover:bg-neutral-800 rounded-xl cursor-pointer shadow-xs"
                >
                  {language === 'ar' ? 'تأكيد وحفظ التقدم' : 'Confirm Deposit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
