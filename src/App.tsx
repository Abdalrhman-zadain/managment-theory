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
  Award
} from 'lucide-react';
import { 
  CurrencyCode, 
  ThirdCategory, 
  IncomeSource, 
  Transaction, 
  ObligationItem, 
  InvestmentAsset 
} from './types';
import { TRANSLATIONS } from './constants/translations';
import { 
  INITIAL_INCOME_SOURCES, 
  INITIAL_TRANSACTIONS, 
  INITIAL_OBLIGATIONS, 
  INITIAL_INVESTMENTS 
} from './constants/initialData';
import { auditSixRules } from './lib/formatters';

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

export default function App() {
  // Language & Currency State
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [currency, setCurrency] = useState<CurrencyCode>('JOD');

  // Navigation Tab State
  const [currentNav, setCurrentNav] = useState<
    'dashboard' | 'income' | 'vaults' | 'rules' | 'simulator' | 'transactions'
  >('dashboard');
  const [selectedVaultTab, setSelectedVaultTab] = useState<ThirdCategory>('personal');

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

  // Modals state
  const [isAddTxOpen, setIsAddTxOpen] = useState(false);
  const [txDefaultThird, setTxDefaultThird] = useState<ThirdCategory>('personal');
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState(false);
  const [isDevSpecOpen, setIsDevSpecOpen] = useState(false);
  const [isInfographicOpen, setIsInfographicOpen] = useState(false);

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
    }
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
            onUpdateObligations={setObligations}
            onUpdateInvestments={setInvestments}
            onOpenAddTransaction={handleOpenAddTransaction}
            currency={currency}
            language={language}
          />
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
    </div>
  );
}
