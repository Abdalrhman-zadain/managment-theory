import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Split, 
  Layers, 
  ShieldCheck, 
  TrendingUp, 
  Receipt, 
  Code2, 
  Info,
  Sparkles,
  Award,
  Flame,
  SlidersHorizontal,
  Calendar,
  FileText,
  Target,
  Compass,
  HeartHandshake,
  ShieldAlert
} from 'lucide-react';
import { 
  CurrencyCode, 
  ThirdCategory, 
  IncomeSource, 
  Transaction, 
  ObligationItem, 
  InvestmentAsset,
  DebtItem,
  PersonalSubBudget,
  RecurringBill,
  SmartGoal,
  LifeDomainAssessment,
  HolisticLifeGoal
} from './types';
import { TRANSLATIONS } from './constants/translations';
import { 
  INITIAL_INCOME_SOURCES, 
  INITIAL_TRANSACTIONS, 
  INITIAL_OBLIGATIONS, 
  INITIAL_INVESTMENTS,
  INITIAL_DEBTS,
  INITIAL_SUB_BUDGETS,
  INITIAL_RECURRING_BILLS,
  INITIAL_SMART_GOALS,
  INITIAL_LIFE_ASSESSMENTS,
  INITIAL_HOLISTIC_GOALS
} from './constants/initialData';
import { auditSixRules, calculateThirds } from './lib/formatters';

// Components
import { Header } from './components/Header';
import { OverviewHero } from './components/OverviewHero';
import { IncomeSplitter } from './components/IncomeSplitter';
import { VaultTabs } from './components/VaultTabs';
import { RulesGuardian } from './components/RulesGuardian';
import { WealthSimulator } from './components/WealthSimulator';
import { TransactionList } from './components/TransactionList';
import { AddTransactionModal } from './components/AddTransactionModal';
import { AddIncomeModal } from './components/AddIncomeModal';
import { PrismaNestSpecModal } from './components/PrismaNestSpecModal';
import { InfographicModal } from './components/InfographicModal';
import { DebtPlanner } from './components/DebtPlanner';
import { SubBudgetAllocator } from './components/SubBudgetAllocator';
import { RecurringBillsTracker } from './components/RecurringBillsTracker';
import { FinancialReportModal } from './components/FinancialReportModal';
import { SmartGoalsPlanner } from './components/SmartGoalsPlanner';
import { LifeWheelHolisticGoals } from './components/LifeWheelHolisticGoals';
import { DataBackupModal } from './components/DataBackupModal';
import { EmergencyRunwaySimulator } from './components/EmergencyRunwaySimulator';
import { ZakatCharityCalculator } from './components/ZakatCharityCalculator';
import { FireCompassPlanner } from './components/FireCompassPlanner';
import { OnboardingTourModal } from './components/OnboardingTourModal';

export default function App() {
  // Language & Currency State
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [currency, setCurrency] = useState<CurrencyCode>('JOD');

  // Navigation Tab State
  const [currentNav, setCurrentNav] = useState<
    'dashboard' | 'income' | 'vaults' | 'life_domains' | 'smart_goals' | 'debt_planner' | 'sub_budgets' | 'recurring_bills' | 'emergency_runway' | 'zakat_charity' | 'fire_compass' | 'rules' | 'simulator' | 'transactions'
  >('dashboard');
  const [selectedVaultTab, setSelectedVaultTab] = useState<ThirdCategory>('personal');

  // Modals state
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  // Data States with LocalStorage Persistence
  const [incomeSources, setIncomeSources] = useState<IncomeSource[]>(() => {
    const saved = localStorage.getItem('thuluth_incomes');
    return saved ? JSON.parse(saved) : INITIAL_INCOME_SOURCES;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('thuluth_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [obligations, setObligations] = useState<ObligationItem[]>(() => {
    const saved = localStorage.getItem('thuluth_obligations');
    return saved ? JSON.parse(saved) : INITIAL_OBLIGATIONS;
  });

  const [investments, setInvestments] = useState<InvestmentAsset[]>(() => {
    const saved = localStorage.getItem('thuluth_investments');
    return saved ? JSON.parse(saved) : INITIAL_INVESTMENTS;
  });

  const [debts, setDebts] = useState<DebtItem[]>(() => {
    const saved = localStorage.getItem('thuluth_debts');
    return saved ? JSON.parse(saved) : INITIAL_DEBTS;
  });

  const [subBudgets, setSubBudgets] = useState<PersonalSubBudget[]>(() => {
    const saved = localStorage.getItem('thuluth_sub_budgets');
    return saved ? JSON.parse(saved) : INITIAL_SUB_BUDGETS;
  });

  const [recurringBills, setRecurringBills] = useState<RecurringBill[]>(() => {
    const saved = localStorage.getItem('thuluth_recurring_bills');
    return saved ? JSON.parse(saved) : INITIAL_RECURRING_BILLS;
  });

  const [smartGoals, setSmartGoals] = useState<SmartGoal[]>(() => {
    const saved = localStorage.getItem('thuluth_smart_goals');
    return saved ? JSON.parse(saved) : INITIAL_SMART_GOALS;
  });

  const [lifeAssessments, setLifeAssessments] = useState<LifeDomainAssessment[]>(() => {
    const saved = localStorage.getItem('thuluth_life_assessments');
    return saved ? JSON.parse(saved) : INITIAL_LIFE_ASSESSMENTS;
  });

  const [holisticGoals, setHolisticGoals] = useState<HolisticLifeGoal[]>(() => {
    const saved = localStorage.getItem('thuluth_holistic_goals');
    return saved ? JSON.parse(saved) : INITIAL_HOLISTIC_GOALS;
  });

  // Modals state
  const [isAddTxOpen, setIsAddTxOpen] = useState(false);
  const [txDefaultThird, setTxDefaultThird] = useState<ThirdCategory>('personal');
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState(false);
  const [isDevSpecOpen, setIsDevSpecOpen] = useState(false);
  const [isInfographicOpen, setIsInfographicOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('thuluth_incomes', JSON.stringify(incomeSources));
  }, [incomeSources]);

  useEffect(() => {
    localStorage.setItem('thuluth_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('thuluth_obligations', JSON.stringify(obligations));
  }, [obligations]);

  useEffect(() => {
    localStorage.setItem('thuluth_investments', JSON.stringify(investments));
  }, [investments]);

  useEffect(() => {
    localStorage.setItem('thuluth_debts', JSON.stringify(debts));
  }, [debts]);

  useEffect(() => {
    localStorage.setItem('thuluth_sub_budgets', JSON.stringify(subBudgets));
  }, [subBudgets]);

  useEffect(() => {
    localStorage.setItem('thuluth_recurring_bills', JSON.stringify(recurringBills));
  }, [recurringBills]);

  useEffect(() => {
    localStorage.setItem('thuluth_smart_goals', JSON.stringify(smartGoals));
  }, [smartGoals]);

  useEffect(() => {
    localStorage.setItem('thuluth_life_assessments', JSON.stringify(lifeAssessments));
  }, [lifeAssessments]);

  useEffect(() => {
    localStorage.setItem('thuluth_holistic_goals', JSON.stringify(holisticGoals));
  }, [holisticGoals]);

  // Adjust document HTML direction & lang
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  // Computed metrics
  const totalIncome = useMemo(
    () => incomeSources.reduce((sum, s) => sum + s.amount, 0),
    [incomeSources]
  );

  const thirds = useMemo(() => calculateThirds(totalIncome), [totalIncome]);

  const obligationsPaid = useMemo(() => {
    return transactions
      .filter((t) => t.third === 'obligations')
      .reduce((sum, tx) => sum + tx.amount, 0);
  }, [transactions]);

  const obligationsSurplus = Math.max(0, thirds.obligations - obligationsPaid);

  const personalTransactions = useMemo(() => {
    return transactions.filter((t) => t.third === 'personal');
  }, [transactions]);

  const rulesAudit = useMemo(
    () => auditSixRules(totalIncome, transactions, obligations, investments, language),
    [totalIncome, transactions, obligations, investments, language]
  );

  // Handlers
  const handleResetDemoData = () => {
    if (window.confirm(language === 'ar' ? 'هل تريد استعادة البيانات النموذجية (مثال 350 دينار)؟' : 'Reset to infographic demo dataset?')) {
      setIncomeSources(INITIAL_INCOME_SOURCES);
      setTransactions(INITIAL_TRANSACTIONS);
      setObligations(INITIAL_OBLIGATIONS);
      setInvestments(INITIAL_INVESTMENTS);
      setDebts(INITIAL_DEBTS);
      setSubBudgets(INITIAL_SUB_BUDGETS);
      setRecurringBills(INITIAL_RECURRING_BILLS);
      setSmartGoals(INITIAL_SMART_GOALS);
      setLifeAssessments(INITIAL_LIFE_ASSESSMENTS);
      setHolisticGoals(INITIAL_HOLISTIC_GOALS);
    }
  };

  const handleRestoreAllData = (data: {
    incomeSources?: IncomeSource[];
    transactions?: Transaction[];
    debts?: DebtItem[];
    subBudgets?: PersonalSubBudget[];
    recurringBills?: RecurringBill[];
    smartGoals?: SmartGoal[];
    lifeAssessments?: LifeDomainAssessment[];
    holisticGoals?: HolisticLifeGoal[];
    currency?: CurrencyCode;
  }) => {
    if (data.incomeSources) setIncomeSources(data.incomeSources);
    if (data.transactions) setTransactions(data.transactions);
    if (data.debts) setDebts(data.debts);
    if (data.subBudgets) setSubBudgets(data.subBudgets);
    if (data.recurringBills) setRecurringBills(data.recurringBills);
    if (data.smartGoals) setSmartGoals(data.smartGoals);
    if (data.lifeAssessments) setLifeAssessments(data.lifeAssessments);
    if (data.holisticGoals) setHolisticGoals(data.holisticGoals);
    if (data.currency) setCurrency(data.currency);
  };

  const handleAddTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const tx: Transaction = {
      ...newTx,
      id: `tx-${Date.now()}`,
    };
    setTransactions([tx, ...transactions]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const handleAddIncome = (newInc: Omit<IncomeSource, 'id'>) => {
    const inc: IncomeSource = {
      ...newInc,
      id: `inc-${Date.now()}`,
    };
    setIncomeSources([...incomeSources, inc]);
  };

  const handleOpenAddTransaction = (thirdDefault: ThirdCategory = 'personal') => {
    setTxDefaultThird(thirdDefault);
    setIsAddTxOpen(true);
  };

  const handleSelectThirdFromHero = (third: ThirdCategory) => {
    setSelectedVaultTab(third);
    setCurrentNav('vaults');
  };

  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] flex flex-col font-sans">
      {/* Top Header */}
      <Header
        language={language}
        setLanguage={setLanguage}
        currency={currency}
        setCurrency={setCurrency}
        onOpenAddIncome={() => setIsAddIncomeOpen(true)}
        onOpenAddTransaction={() => handleOpenAddTransaction('personal')}
        onOpenDevSpec={() => setIsDevSpecOpen(true)}
        onOpenInfographic={() => setIsInfographicOpen(true)}
        onOpenFinancialReport={() => setIsReportOpen(true)}
        onOpenBackup={() => setIsBackupOpen(true)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onResetData={handleResetDemoData}
        healthScore={rulesAudit.score}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        
        {/* Navigation Tabs Bar */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-1.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setCurrentNav('dashboard')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'dashboard'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>{t.dashboardTab}</span>
          </button>

          <button
            onClick={() => setCurrentNav('income')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'income'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <Split className="w-4 h-4" />
            <span>{t.incomeSplitterTab}</span>
          </button>

          <button
            onClick={() => setCurrentNav('vaults')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'vaults'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{language === 'ar' ? 'الأوعية الثلاثة بالتفصيل' : 'The 3 Dedicated Vaults'}</span>
          </button>

          <button
            onClick={() => setCurrentNav('emergency_runway')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'emergency_runway'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-emerald-500" />
            <span>{language === 'ar' ? 'مدرج الطوارئ' : 'Emergency Runway'}</span>
          </button>

          <button
            onClick={() => setCurrentNav('zakat_charity')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'zakat_charity'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <HeartHandshake className="w-4 h-4 text-emerald-600" />
            <span>{language === 'ar' ? 'الزكاة والعطاء' : 'Zakat & Sadaqah'}</span>
          </button>

          <button
            onClick={() => setCurrentNav('fire_compass')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'fire_compass'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <Compass className="w-4 h-4 text-amber-500" />
            <span>{language === 'ar' ? 'بوصلة الحرية (FIRE)' : 'FIRE Compass'}</span>
          </button>

          <button
            onClick={() => setCurrentNav('life_domains')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'life_domains'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <Compass className="w-4 h-4 text-emerald-500" />
            <span>{t.lifeDomainsTab}</span>
            <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.2 rounded-md font-bold">
              12
            </span>
          </button>

          <button
            onClick={() => setCurrentNav('smart_goals')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'smart_goals'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <Target className="w-4 h-4 text-rose-500" />
            <span>{t.smartGoalsTab}</span>
            <span className="text-[10px] bg-rose-50 text-rose-800 border border-rose-200 px-1.5 py-0.2 rounded-md font-bold">
              {smartGoals.filter((g) => !g.isCompleted).length}
            </span>
          </button>

          <button
            onClick={() => setCurrentNav('debt_planner')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'debt_planner'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <Flame className="w-4 h-4 text-amber-500" />
            <span>{t.debtPlannerTab}</span>
            <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.2 rounded-md font-bold">
              {debts.length}
            </span>
          </button>

          <button
            onClick={() => setCurrentNav('sub_budgets')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'sub_budgets'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
            <span>{t.subBudgetsTab}</span>
          </button>

          <button
            onClick={() => setCurrentNav('recurring_bills')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'recurring_bills'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <Calendar className="w-4 h-4 text-sky-500" />
            <span>{t.recurringBillsTab}</span>
            <span className="text-[10px] bg-sky-50 text-sky-800 border border-sky-200 px-1.5 py-0.2 rounded-md font-bold">
              {recurringBills.filter((b) => !b.isPaid).length} {language === 'ar' ? 'مستحق' : 'due'}
            </span>
          </button>

          <button
            onClick={() => setCurrentNav('rules')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'rules'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t.rulesGuardianTab}</span>
            <span className="text-[10px] bg-gray-100 text-gray-800 border border-gray-200 px-1.5 py-0.2 rounded-md font-bold">
              {rulesAudit.score}%
            </span>
          </button>

          <button
            onClick={() => setCurrentNav('simulator')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'simulator'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>{t.simulatorTab}</span>
          </button>

          <button
            onClick={() => setCurrentNav('transactions')}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentNav === 'transactions'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>{t.transactionsTab}</span>
            <span className="text-[10px] bg-gray-100 text-gray-800 border border-gray-200 px-1.5 py-0.2 rounded-md font-bold">
              {transactions.length}
            </span>
          </button>
        </div>

        {/* Dynamic Nav View Rendering */}
        {currentNav === 'dashboard' && (
          <div className="space-y-6">
            {/* The 3 Core Pillars Overview Hero */}
            <OverviewHero
              totalIncome={totalIncome}
              transactions={transactions}
              obligations={obligations}
              investments={investments}
              currency={currency}
              language={language}
              onSelectThird={handleSelectThirdFromHero}
              onOpenAddTransaction={handleOpenAddTransaction}
              onOpenIncomeSplitter={() => setCurrentNav('income')}
            />

            {/* Quick Rules Guard Summary & Wealth Simulator Glance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Rules Guardian Snapshot */}
              <RulesGuardian
                rulesStatus={rulesAudit}
                language={language}
                onNavigateToTab={(tab) => setCurrentNav(tab as any)}
              />

              {/* Wealth Compounding Simulator Snapshot */}
              <WealthSimulator
                totalIncome={totalIncome}
                currency={currency}
                language={language}
              />
            </div>

            {/* Recent Transactions Snapshot */}
            <TransactionList
              transactions={transactions}
              onDeleteTransaction={handleDeleteTransaction}
              onOpenAddTransaction={handleOpenAddTransaction}
              currency={currency}
              language={language}
            />
          </div>
        )}

        {currentNav === 'income' && (
          <IncomeSplitter
            incomeSources={incomeSources}
            onUpdateIncomes={setIncomeSources}
            currency={currency}
            language={language}
          />
        )}

        {currentNav === 'vaults' && (
          <VaultTabs
            activeTab={selectedVaultTab}
            onTabChange={setSelectedVaultTab}
            totalIncome={totalIncome}
            transactions={transactions}
            obligations={obligations}
            investments={investments}
            debts={debts}
            subBudgets={subBudgets}
            recurringBills={recurringBills}
            onUpdateObligations={setObligations}
            onUpdateInvestments={setInvestments}
            onUpdateDebts={setDebts}
            onUpdateSubBudgets={setSubBudgets}
            onUpdateRecurringBills={setRecurringBills}
            onAddTransaction={handleAddTransaction}
            onOpenAddTransaction={handleOpenAddTransaction}
            currency={currency}
            language={language}
          />
        )}

        {currentNav === 'emergency_runway' && (
          <EmergencyRunwaySimulator
            totalIncome={totalIncome}
            obligationsThird={thirds.obligations}
            personalThird={thirds.personal}
            currency={currency}
            language={language}
          />
        )}

        {currentNav === 'zakat_charity' && (
          <ZakatCharityCalculator
            currency={currency}
            language={language}
            onAddCharityTransaction={(tx) => handleAddTransaction(tx)}
          />
        )}

        {currentNav === 'fire_compass' && (
          <FireCompassPlanner
            totalIncome={totalIncome}
            investmentsThird={thirds.investments}
            personalThird={thirds.personal}
            obligationsThird={thirds.obligations}
            currency={currency}
            language={language}
          />
        )}

        {currentNav === 'life_domains' && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6">
            <LifeWheelHolisticGoals
              assessments={lifeAssessments}
              goals={holisticGoals}
              onUpdateAssessments={setLifeAssessments}
              onUpdateGoals={setHolisticGoals}
              currency={currency}
              language={language}
            />
          </div>
        )}

        {currentNav === 'smart_goals' && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6">
            <SmartGoalsPlanner
              goals={smartGoals}
              onUpdateGoals={setSmartGoals}
              currency={currency}
              language={language}
              thirdsBreakdown={thirds}
            />
          </div>
        )}

        {currentNav === 'debt_planner' && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6">
            <DebtPlanner
              debts={debts}
              onUpdateDebts={setDebts}
              obligationsSurplus={obligationsSurplus}
              currency={currency}
              language={language}
            />
          </div>
        )}

        {currentNav === 'sub_budgets' && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6">
            <SubBudgetAllocator
              subBudgets={subBudgets}
              onUpdateSubBudgets={setSubBudgets}
              personalThirdAllowance={thirds.personal}
              personalTransactions={personalTransactions}
              currency={currency}
              language={language}
            />
          </div>
        )}

        {currentNav === 'recurring_bills' && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6">
            <RecurringBillsTracker
              bills={recurringBills}
              onUpdateBills={setRecurringBills}
              onAddTransaction={handleAddTransaction}
              currency={currency}
              language={language}
            />
          </div>
        )}

        {currentNav === 'rules' && (
          <RulesGuardian
            rulesStatus={rulesAudit}
            language={language}
            onNavigateToTab={(tab) => setCurrentNav(tab as any)}
          />
        )}

        {currentNav === 'simulator' && (
          <WealthSimulator
            totalIncome={totalIncome}
            currency={currency}
            language={language}
          />
        )}

        {currentNav === 'transactions' && (
          <TransactionList
            transactions={transactions}
            onDeleteTransaction={handleDeleteTransaction}
            onOpenAddTransaction={handleOpenAddTransaction}
            currency={currency}
            language={language}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12 py-6 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#1a1a1a]">{t.appTitle}</span>
            <span>•</span>
            <span>{t.appSubtitle}</span>
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <button
              onClick={() => setIsReportOpen(true)}
              className="hover:text-black transition-colors cursor-pointer flex items-center gap-1 font-medium text-emerald-700"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'توليد تقرير التدقيق (PDF)' : 'Audit PDF Report'}</span>
            </button>
            <span>•</span>
            <button
              onClick={() => setIsInfographicOpen(true)}
              className="hover:text-black transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'مبادئ النظام' : 'Rule Principles'}
            </button>
            <span>•</span>
            <button
              onClick={() => setIsDevSpecOpen(true)}
              className="hover:text-black transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'بنية Prisma & NestJS' : 'Prisma & NestJS Spec'}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AddTransactionModal
        isOpen={isAddTxOpen}
        onClose={() => setIsAddTxOpen(false)}
        onAddTransaction={handleAddTransaction}
        defaultThird={txDefaultThird}
        currency={currency}
        language={language}
      />

      <AddIncomeModal
        isOpen={isAddIncomeOpen}
        onClose={() => setIsAddIncomeOpen(false)}
        onAddIncome={handleAddIncome}
        currency={currency}
        language={language}
      />

      <PrismaNestSpecModal
        isOpen={isDevSpecOpen}
        onClose={() => setIsDevSpecOpen(false)}
        language={language}
      />

      <InfographicModal
        isOpen={isInfographicOpen}
        onClose={() => setIsInfographicOpen(false)}
        language={language}
      />

      <FinancialReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        totalIncome={totalIncome}
        incomeSources={incomeSources}
        transactions={transactions}
        obligations={obligations}
        investments={investments}
        debts={debts}
        smartGoals={smartGoals}
        subBudgets={subBudgets}
        recurringBills={recurringBills}
        lifeAssessments={lifeAssessments}
        holisticGoals={holisticGoals}
        rulesAudit={rulesAudit}
        currency={currency}
        language={language}
      />

      <DataBackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
        incomeSources={incomeSources}
        transactions={transactions}
        debts={debts}
        subBudgets={subBudgets}
        recurringBills={recurringBills}
        smartGoals={smartGoals}
        lifeAssessments={lifeAssessments}
        holisticGoals={holisticGoals}
        currency={currency}
        language={language}
        onRestoreAllData={handleRestoreAllData}
      />

      <OnboardingTourModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        currency={currency}
        onChangeCurrency={setCurrency}
        language={language}
        onAddInitialIncome={handleAddIncome}
        totalIncome={totalIncome}
      />
    </div>
  );
}
