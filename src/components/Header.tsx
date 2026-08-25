import React from 'react';
import { 
  PieChart, 
  PlusCircle, 
  RotateCcw, 
  Languages, 
  Coins, 
  Code2, 
  Sparkles,
  Info,
  Layers,
  Printer,
  FileText,
  Database
} from 'lucide-react';
import { CurrencyCode } from '../types';
import { CURRENCIES } from '../constants/currencies';
import { TRANSLATIONS } from '../constants/translations';

interface HeaderProps {
  language: 'ar' | 'en';
  setLanguage: (lang: 'ar' | 'en') => void;
  currency: CurrencyCode;
  setCurrency: (curr: CurrencyCode) => void;
  onOpenAddIncome: () => void;
  onOpenAddTransaction: () => void;
  onOpenDevSpec: () => void;
  onOpenInfographic: () => void;
  onOpenFinancialReport: () => void;
  onOpenBackup: () => void;
  onOpenOnboarding: () => void;
  onResetData: () => void;
  healthScore: number;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  setLanguage,
  currency,
  setCurrency,
  onOpenAddIncome,
  onOpenAddTransaction,
  onOpenDevSpec,
  onOpenInfographic,
  onOpenFinancialReport,
  onOpenBackup,
  onOpenOnboarding,
  onResetData,
  healthScore,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
      {/* Top minimal status bar */}
      <div className="bg-[#111111] text-gray-300 px-4 sm:px-6 py-2 text-xs font-medium flex items-center justify-between">
        <div className="flex items-center gap-2 max-w-4xl truncate">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-white font-semibold">{t.tagline}</span>
          <span className="hidden md:inline text-gray-400">• {t.goldenQuote}</span>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenOnboarding}
            className="flex items-center gap-1 text-amber-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{language === 'ar' ? 'الجولة التعريفية' : 'Guided Tour'}</span>
          </button>
          <button
            onClick={onOpenFinancialReport}
            className="flex items-center gap-1 text-emerald-400 hover:text-white bg-neutral-800 hover:bg-neutral-700 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span>{language === 'ar' ? 'تقرير التدقيق (PDF)' : 'Audit Report (PDF)'}</span>
          </button>
          <button
            onClick={onOpenInfographic}
            className="flex items-center gap-1 text-gray-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-gray-400" />
            <span>{language === 'ar' ? 'فكرة النظام' : 'System Rules'}</span>
          </button>
          <button
            onClick={onOpenDevSpec}
            className="flex items-center gap-1 text-gray-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5 text-gray-400" />
            <span>{language === 'ar' ? 'بنية Prisma' : 'Prisma Spec'}</span>
          </button>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-black rounded-lg text-white flex items-center justify-center font-bold text-sm tracking-tighter shadow-xs">
            ⅓
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-[#1a1a1a] tracking-tight">{t.appTitle}</h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-gray-100 text-gray-700 border border-gray-200">
                {language === 'ar' ? 'نظام الأثلاث المالي' : 'FINANCE.OS'}
              </span>
            </div>
            <p className="text-xs text-gray-400 hidden sm:block">{t.appSubtitle}</p>
          </div>
        </div>

        {/* Action Controls & Utilities */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-2.5">
          {/* Currency selector */}
          <div className="relative">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="appearance-none bg-gray-50 hover:bg-gray-100 text-[#1a1a1a] text-xs sm:text-sm font-medium rounded-lg px-3 py-2 pr-7 pl-3 border border-gray-200 cursor-pointer focus:outline-none focus:ring-1 focus:ring-black transition-colors"
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({language === 'ar' ? c.symbolAr : c.symbolEn})
                </option>
              ))}
            </select>
            <Coins className={`w-3.5 h-3.5 text-gray-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${language === 'ar' ? 'left-2.5' : 'right-2.5'}`} />
          </div>

          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors cursor-pointer"
            title="تبديل اللغة / Switch Language"
          >
            <Languages className="w-3.5 h-3.5 text-gray-500" />
            <span>{language === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          {/* Data Backup & Restore */}
          <button
            onClick={onOpenBackup}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors cursor-pointer"
            title={language === 'ar' ? 'النسخ الاحتياطي وتصدير البيانات' : 'Data Backup & Export'}
          >
            <Database className="w-3.5 h-3.5 text-gray-600" />
            <span className="hidden md:inline">{language === 'ar' ? 'النسخ الاحتياطي' : 'Backup'}</span>
          </button>

          {/* Reset Demo Data */}
          <button
            onClick={onResetData}
            className="p-2 text-gray-400 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors cursor-pointer"
            title={t.resetDemoData}
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Quick Action: Add Income */}
          <button
            onClick={onOpenAddIncome}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-gray-800 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5 text-gray-600" />
            <span>{t.quickAddIncome}</span>
          </button>

          {/* Quick Action: Add Transaction */}
          <button
            onClick={onOpenAddTransaction}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 active:bg-neutral-900 rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{t.quickAddExpense}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
