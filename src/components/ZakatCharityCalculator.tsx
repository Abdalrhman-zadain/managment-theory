import React, { useState, useMemo } from 'react';
import { 
  HeartHandshake, 
  Coins, 
  Scale, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Calendar, 
  DollarSign, 
  ArrowRight, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Bookmark,
  Share2
} from 'lucide-react';
import { CurrencyCode, ThirdCategory, Transaction } from '../types';
import { CURRENCIES } from '../constants/currencies';
import { TRANSLATIONS } from '../constants/translations';

interface ZakatCharityCalculatorProps {
  currency: CurrencyCode;
  language: 'ar' | 'en';
  onAddCharityTransaction?: (tx: Omit<Transaction, 'id'>) => void;
}

interface SadaqahCommitment {
  id: string;
  name: string;
  category: 'orphan' | 'education' | 'water_food' | 'family_kinship' | 'mosque_community' | 'emergency';
  amountMonthly: number;
  isAutomated: boolean;
}

export const ZakatCharityCalculator: React.FC<ZakatCharityCalculatorProps> = ({
  currency,
  language,
  onAddCharityTransaction,
}) => {
  const t = TRANSLATIONS[language];
  const curr = CURRENCIES[currency];
  const currSym = language === 'ar' ? curr.symbolAr : curr.symbolEn;

  // Default Gold and Silver prices per gram by currency for realistic initial Nisab
  const defaultGoldPrices: Record<CurrencyCode, number> = {
    JOD: 56.5,
    USD: 80.0,
    SAR: 300.0,
    AED: 294.0,
    KWD: 24.5,
    EGP: 3850.0,
    EUR: 74.0,
    GBP: 63.0,
  };

  const defaultSilverPrices: Record<CurrencyCode, number> = {
    JOD: 0.7,
    USD: 1.0,
    SAR: 3.75,
    AED: 3.67,
    KWD: 0.31,
    EGP: 48.0,
    EUR: 0.92,
    GBP: 0.78,
  };

  // State: Nisab Settings
  const [nisabStandard, setNisabStandard] = useState<'gold' | 'silver'>('gold');
  const [goldPricePerGram, setGoldPricePerGram] = useState<number>(defaultGoldPrices[currency] || 80);
  const [silverPricePerGram, setSilverPricePerGram] = useState<number>(defaultSilverPrices[currency] || 1);

  // State: Zakatable Assets
  const [cashInHand, setCashInHand] = useState<number>(3500);
  const [bankBalances, setBankBalances] = useState<number>(8500);
  const [stocksTradingValue, setStocksTradingValue] = useState<number>(5000);
  const [goldBullionValue, setGoldBullionValue] = useState<number>(2000);
  const [businessInventory, setBusinessInventory] = useState<number>(0);
  const [receivablesDue, setReceivablesDue] = useState<number>(1200);

  // State: Deductible Immediate Liabilities
  const [immediateDebts, setImmediateDebts] = useState<number>(1500);
  const [unpaidDueBills, setUnpaidDueBills] = useState<number>(500);

  // Sadaqah Ongoing Commitments List
  const [sadaqahList, setSadaqahList] = useState<SadaqahCommitment[]>([
    {
      id: 'sad-1',
      name: language === 'ar' ? 'كفالة يتيم شهرية' : 'Monthly Orphan Sponsorship',
      category: 'orphan',
      amountMonthly: 50,
      isAutomated: true,
    },
    {
      id: 'sad-2',
      name: language === 'ar' ? 'إطعام وسقيا الماء' : 'Water & Food Relief Program',
      category: 'water_food',
      amountMonthly: 30,
      isAutomated: false,
    },
    {
      id: 'sad-3',
      name: language === 'ar' ? 'صدقة الأقربين وصلة الرحم' : 'Family & Kinship Support',
      category: 'family_kinship',
      amountMonthly: 40,
      isAutomated: true,
    },
  ]);

  // Sadaqah Form State
  const [newSadaqahName, setNewSadaqahName] = useState('');
  const [newSadaqahAmount, setNewSadaqahAmount] = useState<number>(25);
  const [newSadaqahCategory, setNewSadaqahCategory] = useState<SadaqahCommitment['category']>('orphan');

  // Calculations
  const calculations = useMemo(() => {
    // Nisab Threshold: 85g Gold or 595g Silver
    const goldNisabThreshold = 85 * goldPricePerGram;
    const silverNisabThreshold = 595 * silverPricePerGram;
    const activeNisabThreshold = nisabStandard === 'gold' ? goldNisabThreshold : silverNisabThreshold;

    // Total Zakatable Gross Assets
    const totalGrossAssets = 
      cashInHand + 
      bankBalances + 
      stocksTradingValue + 
      goldBullionValue + 
      businessInventory + 
      receivablesDue;

    // Total Deductibles
    const totalDeductibles = immediateDebts + unpaidDueBills;

    // Net Zakatable Wealth Pool
    const netZakatableWealth = Math.max(0, totalGrossAssets - totalDeductibles);

    // Is Nisab reached?
    const isNisabReached = netZakatableWealth >= activeNisabThreshold;

    // Zakat Rate: 2.5% (1/40th)
    const annualZakatDue = isNisabReached ? netZakatableWealth * 0.025 : 0;
    const monthlyZakatProvision = annualZakatDue / 12;

    // Monthly Sadaqah Total
    const totalMonthlySadaqah = sadaqahList.reduce((acc, item) => acc + item.amountMonthly, 0);
    const annualSadaqahTotal = totalMonthlySadaqah * 12;

    // Grand Total Giving (Zakat + Sadaqah)
    const annualGrandTotalGiving = annualZakatDue + annualSadaqahTotal;

    return {
      goldNisabThreshold,
      silverNisabThreshold,
      activeNisabThreshold,
      totalGrossAssets,
      totalDeductibles,
      netZakatableWealth,
      isNisabReached,
      annualZakatDue,
      monthlyZakatProvision,
      totalMonthlySadaqah,
      annualSadaqahTotal,
      annualGrandTotalGiving,
    };
  }, [
    nisabStandard,
    goldPricePerGram,
    silverPricePerGram,
    cashInHand,
    bankBalances,
    stocksTradingValue,
    goldBullionValue,
    businessInventory,
    receivablesDue,
    immediateDebts,
    unpaidDueBills,
    sadaqahList,
  ]);

  const handleAddSadaqah = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSadaqahName.trim() || newSadaqahAmount <= 0) return;
    const item: SadaqahCommitment = {
      id: `sad-${Date.now()}`,
      name: newSadaqahName.trim(),
      amountMonthly: newSadaqahAmount,
      category: newSadaqahCategory,
      isAutomated: false,
    };
    setSadaqahList([...sadaqahList, item]);
    setNewSadaqahName('');
    setNewSadaqahAmount(25);
  };

  const handleRemoveSadaqah = (id: string) => {
    setSadaqahList(sadaqahList.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
              <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'ar' ? 'حاسبة الزكاة والصدقات وأثر العطاء' : 'Zakat & Charitable Impact Calculator'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">
              {language === 'ar'
                ? 'تطهير المال ونماء البركة (حق الله في ثروتك)'
                : 'Wealth Purification & Social Giving Engine'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              {language === 'ar'
                ? 'احسب زكاة مالك السنوية (2.5%) بدقة شرعية متناهية وفق معيار النصاب، ونظم صدقاتك الجارية الشهرية لتعزيز بُعد الأثر الاجتماعي.'
                : 'Calculate your annual obligatory Zakat (2.5%) against Nisab thresholds and organize continuous monthly Sadaqah to maximize your social impact.'}
            </p>
          </div>

          {/* Quick Summary Card */}
          <div className="p-4 rounded-2xl bg-emerald-600 text-white shrink-0 text-center min-w-[210px] shadow-sm">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-100">
              {language === 'ar' ? 'إجمالي الزكاة السنوية الواجبة' : 'Annual Zakat Payable'}
            </div>
            <div className="text-2xl sm:text-3xl font-black mt-1 font-mono">
              {calculations.annualZakatDue.toLocaleString(undefined, { maximumFractionDigits: 1 })}{' '}
              <span className="text-sm">{currSym}</span>
            </div>
            <div className="text-[11px] font-medium text-emerald-100 mt-1">
              {language === 'ar'
                ? `مخصص شهري: ${calculations.monthlyZakatProvision.toFixed(1)} ${currSym}/شهر`
                : `Provision: ${calculations.monthlyZakatProvision.toFixed(1)} ${currSym}/mo`}
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Nisab Config & Zakatable Asset Inputs */}
        <div className="lg:col-span-6 space-y-5">
          {/* Card 1: Nisab Standard & Current Market Benchmark */}
          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                  <Scale className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {language === 'ar' ? 'معيار النصاب الشرعي' : 'Nisab Standard & Market Rates'}
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    {language === 'ar' ? 'الحد الأدنى لشرط وجوب الزكاة' : 'Minimum threshold for Zakat obligation'}
                  </p>
                </div>
              </div>
            </div>

            {/* Standard Choice: Gold (85g) vs Silver (595g) */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setNisabStandard('gold')}
                className={`p-3 rounded-2xl border text-start transition-all cursor-pointer ${
                  nisabStandard === 'gold'
                    ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-500/20'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="text-xs font-bold text-gray-900">
                  🟡 {language === 'ar' ? 'نصاب الذهب (85 جرام)' : 'Gold Nisab (85g)'}
                </div>
                <div className="text-[11px] text-gray-500 mt-1 font-mono">
                  {calculations.goldNisabThreshold.toLocaleString()} {currSym}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setNisabStandard('silver')}
                className={`p-3 rounded-2xl border text-start transition-all cursor-pointer ${
                  nisabStandard === 'silver'
                    ? 'bg-slate-100 border-slate-400 ring-2 ring-slate-500/20'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="text-xs font-bold text-gray-900">
                  ⚪ {language === 'ar' ? 'نصاب الفضة (595 جرام)' : 'Silver Nisab (595g)'}
                </div>
                <div className="text-[11px] text-gray-500 mt-1 font-mono">
                  {calculations.silverNisabThreshold.toLocaleString()} {currSym}
                </div>
              </button>
            </div>

            {/* Price Per Gram Adjuster */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center justify-between">
                <span>
                  {nisabStandard === 'gold'
                    ? language === 'ar' ? 'سعر جرام الذهب عيار 24 في السوق:' : 'Gold 24k Price per Gram:'
                    : language === 'ar' ? 'سعر جرام الفضة الخالصة في السوق:' : 'Silver Price per Gram:'}
                </span>
                <span className="font-mono font-bold text-gray-900">
                  {nisabStandard === 'gold' ? goldPricePerGram : silverPricePerGram} {currSym}/g
                </span>
              </label>
              <input
                type="number"
                min="0.1"
                step="0.5"
                value={nisabStandard === 'gold' ? goldPricePerGram : silverPricePerGram}
                onChange={(e) => {
                  const val = Math.max(0.1, Number(e.target.value));
                  if (nisabStandard === 'gold') setGoldPricePerGram(val);
                  else setSilverPricePerGram(val);
                }}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black font-semibold"
              />
            </div>
          </div>

          {/* Card 2: Zakatable Assets Breakdown */}
          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Coins className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  {language === 'ar' ? 'الأموال والأصول الزكوية الخاضعة للحول' : 'Zakatable Assets (Held for 1 Lunar Year)'}
                </h3>
                <p className="text-[11px] text-gray-500">
                  {language === 'ar' ? 'أي أموال فائضة عن الحاجة الأصلية' : 'Surplus funds and liquid assets'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Cash in Hand */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-700">
                  {language === 'ar' ? 'السيولة النقدية باليد:' : 'Cash in Hand / Wallet:'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={cashInHand}
                  onChange={(e) => setCashInHand(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-semibold"
                />
              </div>

              {/* Bank Balances */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-700">
                  {language === 'ar' ? 'أرصدة الحسابات البنكية:' : 'Bank Savings & Checking:'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={bankBalances}
                  onChange={(e) => setBankBalances(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-semibold"
                />
              </div>

              {/* Stocks / Investments */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-700">
                  {language === 'ar' ? 'الأسهم والمحافظ الاستثمارية:' : 'Stocks & Mutual Funds:'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={stocksTradingValue}
                  onChange={(e) => setStocksTradingValue(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-semibold"
                />
              </div>

              {/* Gold Bullion & Non-Personal Jewelry */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-700">
                  {language === 'ar' ? 'السبائك والذهب الاستثماري:' : 'Gold & Silver Bullion:'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={goldBullionValue}
                  onChange={(e) => setGoldBullionValue(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-semibold"
                />
              </div>

              {/* Business Inventory */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-700">
                  {language === 'ar' ? 'عروض التجارة وبضائع البيع:' : 'Trade Goods & Inventory:'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={businessInventory}
                  onChange={(e) => setBusinessInventory(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-semibold"
                />
              </div>

              {/* Loans owed to you */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-700">
                  {language === 'ar' ? 'ديون جيدة لك عند الآخرين:' : 'Good Receivables (Expected):'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={receivablesDue}
                  onChange={(e) => setReceivablesDue(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-semibold"
                />
              </div>
            </div>

            {/* Deductible Short-term Liabilities */}
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <h4 className="text-xs font-bold text-rose-800">
                {language === 'ar' ? 'الخصومات: الديون والفواتير الحالية المستحقة فوراً' : 'Deductibles: Immediate Due Debts & Bills'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-gray-600">
                    {language === 'ar' ? 'أقساط وديون مستحقة الآن:' : 'Immediate Debts Due Now:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={immediateDebts}
                    onChange={(e) => setImmediateDebts(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-semibold text-rose-700"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-gray-600">
                    {language === 'ar' ? 'فواتير غير مدفوعة حالية:' : 'Unpaid Bills Due Today:'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={unpaidDueBills}
                    onChange={(e) => setUnpaidDueBills(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-semibold text-rose-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Calculations Breakdown & Sadaqah Planner */}
        <div className="lg:col-span-6 space-y-5">
          {/* Card 3: Detailed Zakat Assessment Verdict */}
          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900">
                {language === 'ar' ? 'بيان نتيجة وعاء الزكاة والنصاب' : 'Zakat Pool & Nisab Determination'}
              </h3>
              <div
                className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                  calculations.isNisabReached
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {calculations.isNisabReached ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{language === 'ar' ? 'بلغت النصاب (واجبة)' : 'Nisab Reached (Obligatory)'}</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-slate-500" />
                    <span>{language === 'ar' ? 'دون النصاب (غير واجبة)' : 'Below Nisab (No Zakat)'}</span>
                  </>
                )}
              </div>
            </div>

            {/* Breakdown List */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-600">{language === 'ar' ? 'إجمالي الأصول الزكوية:' : 'Gross Zakatable Assets:'}</span>
                <span className="font-mono font-bold text-gray-900">{calculations.totalGrossAssets.toLocaleString()} {currSym}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-600">{language === 'ar' ? 'الخصومات المعتمدة (الديون العاجلة):' : 'Deductible Short-term Debts:'}</span>
                <span className="font-mono font-bold text-rose-600">-{calculations.totalDeductibles.toLocaleString()} {currSym}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-50 bg-gray-50/70 p-2 rounded-xl">
                <span className="font-bold text-gray-900">{language === 'ar' ? 'صافي الوعاء الزكوي الخاضع:' : 'Net Zakatable Wealth Pool:'}</span>
                <span className="font-mono font-black text-gray-900">{calculations.netZakatableWealth.toLocaleString()} {currSym}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-600">{language === 'ar' ? 'قيمة النصاب المعتمدة:' : 'Active Nisab Threshold:'}</span>
                <span className="font-mono font-semibold text-gray-600">{calculations.activeNisabThreshold.toLocaleString()} {currSym}</span>
              </div>
            </div>

            {/* Final Zakat Output Highlights */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white grid grid-cols-2 gap-4">
              <div>
                <div className="text-[11px] text-slate-400 font-bold">
                  {language === 'ar' ? 'الزكاة الواجبة (2.5%):' : 'Total Zakat (2.5%):'}
                </div>
                <div className="text-xl font-black text-emerald-400 mt-1 font-mono">
                  {calculations.annualZakatDue.toLocaleString(undefined, { maximumFractionDigits: 1 })} {currSym}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-bold">
                  {language === 'ar' ? 'الادخار الشهري الموصى به:' : 'Monthly Set-Aside:'}
                </div>
                <div className="text-xl font-black text-white mt-1 font-mono">
                  {calculations.monthlyZakatProvision.toFixed(1)} {currSym}
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Ongoing Sadaqah (Voluntary Charity) Organizer */}
          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {language === 'ar' ? 'خطة الصدقات الجارية الشهرية' : 'Continuous Monthly Sadaqah Planner'}
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    {language === 'ar' ? 'مرتبط بالبُعد الحياتي السابع (الأثر الاجتماعي والعطاء)' : 'Linked to Social & Community Domain'}
                  </p>
                </div>
              </div>
              <div className="text-xs font-black text-purple-900 font-mono bg-purple-50 px-2.5 py-1 rounded-lg">
                {calculations.totalMonthlySadaqah} {currSym}/mo
              </div>
            </div>

            {/* List of Sadaqah Commitments */}
            <div className="space-y-2">
              {sadaqahList.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
                    <div>
                      <div className="font-bold text-gray-900">{item.name}</div>
                      <div className="text-[10px] text-gray-400">
                        {item.category === 'orphan'
                          ? language === 'ar' ? 'كفالة أيتام' : 'Orphan'
                          : item.category === 'water_food'
                          ? language === 'ar' ? 'إغاثة وسقيا' : 'Relief'
                          : language === 'ar' ? 'عطاء مجتمعي' : 'Community'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-black text-gray-900">
                      {item.amountMonthly} {currSym}
                    </span>
                    <button
                      onClick={() => handleRemoveSadaqah(item.id)}
                      className="text-gray-400 hover:text-rose-600 transition-colors cursor-pointer p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add New Sadaqah Form */}
            <form onSubmit={handleAddSadaqah} className="pt-2 border-t border-gray-100 flex flex-wrap gap-2 items-center">
              <input
                type="text"
                placeholder={language === 'ar' ? 'اسم الصدقة أو المبادرة...' : 'Charity or initiative name...'}
                value={newSadaqahName}
                onChange={(e) => setNewSadaqahName(e.target.value)}
                className="flex-1 min-w-[140px] px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black"
              />
              <input
                type="number"
                min="1"
                placeholder={language === 'ar' ? 'المبلغ الشهري' : 'Monthly'}
                value={newSadaqahAmount}
                onChange={(e) => setNewSadaqahAmount(Number(e.target.value))}
                className="w-24 px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-black font-mono font-bold"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-black text-white text-xs font-bold rounded-xl hover:bg-gray-800 transition-colors cursor-pointer"
              >
                + {language === 'ar' ? 'إضافة' : 'Add'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
