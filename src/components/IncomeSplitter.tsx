import React, { useState } from 'react';
import { 
  Calculator, 
  Plus, 
  Trash2, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Split
} from 'lucide-react';
import { CurrencyCode, IncomeSource } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency, calculateThirds } from '../lib/formatters';

interface IncomeSplitterProps {
  incomeSources: IncomeSource[];
  onUpdateIncomes: (sources: IncomeSource[]) => void;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const IncomeSplitter: React.FC<IncomeSplitterProps> = ({
  incomeSources,
  onUpdateIncomes,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const totalIncome = incomeSources.reduce((sum, s) => sum + s.amount, 0);
  const thirds = calculateThirds(totalIncome);

  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState<string>('');
  const [newRecurring, setNewRecurring] = useState<'monthly' | 'one-time'>('monthly');

  const presets = [350, 500, 750, 1000, 1500, 2500];

  const handleAddSource = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(newAmount);
    if (!newTitle.trim() || isNaN(amountNum) || amountNum <= 0) return;

    const newSource: IncomeSource = {
      id: `inc-${Date.now()}`,
      title: newTitle.trim(),
      amount: amountNum,
      date: new Date().toISOString().split('T')[0],
      recurring: newRecurring,
    };

    onUpdateIncomes([...incomeSources, newSource]);
    setNewTitle('');
    setNewAmount('');
  };

  const handleRemoveSource = (id: string) => {
    if (incomeSources.length <= 1) {
      onUpdateIncomes(incomeSources.filter((s) => s.id !== id));
    } else {
      onUpdateIncomes(incomeSources.filter((s) => s.id !== id));
    }
  };

  const handleApplyPreset = (presetAmount: number) => {
    onUpdateIncomes([
      {
        id: 'inc-preset',
        title: language === 'ar' ? `راتب ${presetAmount} ${currency}` : `Salary ${presetAmount} ${currency}`,
        amount: presetAmount,
        date: new Date().toISOString().split('T')[0],
        recurring: 'monthly',
        notes: presetAmount === 350 ? 'مثال الإنفوجرافيك النموذجي' : undefined,
      },
    ]);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 text-[#1a1a1a] flex items-center justify-center font-bold">
            <Split className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1a1a1a] tracking-tight">{t.incomeSplitterTab}</h3>
            <p className="text-xs text-gray-500">
              {language === 'ar' 
                ? 'أي دخل شهري أو إضافي يُقسّم فورياً بنسبة متساوية 33.33% لكل وعاء' 
                : 'Any incoming income is automatically split into three equal 33.33% vaults'}
            </p>
          </div>
        </div>

        {/* Preset quick buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs text-gray-400 font-medium">
            {language === 'ar' ? 'أمثلة سريعة:' : 'Presets:'}
          </span>
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => handleApplyPreset(p)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                totalIncome === p
                  ? 'bg-black text-white border-black shadow-xs'
                  : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200'
              }`}
            >
              {p} {currency} {p === 350 ? (language === 'ar' ? '★ (النموذج)' : '★ (Ref)') : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Main Income Allocation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Third 1 */}
        <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700">
              {t.personal.title} (33.33%)
            </span>
            <span className="text-[10px] bg-white text-gray-700 border border-gray-200 px-2 py-0.5 rounded-md font-medium">
              {language === 'ar' ? 'معيشة وراحة' : 'Lifestyle'}
            </span>
          </div>
          <div className="my-3">
            <span className="text-2xl font-bold text-[#1a1a1a]">
              {formatCurrency(thirds.personal, currency, language)}
            </span>
          </div>
          <p className="text-[11px] text-gray-500 leading-snug">
            {language === 'ar' ? 'للطعام، الفسح، الملابس والهوايات فقط دون زيادة.' : 'Strictly for groceries, cafes, apparel & hobbies.'}
          </p>
        </div>

        {/* Third 2 */}
        <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700">
              {t.obligations.title} (33.33%)
            </span>
            <span className="text-[10px] bg-white text-gray-700 border border-gray-200 px-2 py-0.5 rounded-md font-medium">
              {language === 'ar' ? 'التزامات وثوابت' : 'Essentials'}
            </span>
          </div>
          <div className="my-3">
            <span className="text-2xl font-bold text-[#1a1a1a]">
              {formatCurrency(thirds.obligations, currency, language)}
            </span>
          </div>
          <p className="text-[11px] text-gray-500 leading-snug">
            {language === 'ar' ? 'للإيجار والفواتير والأقساط، وفائضها يذهب لسداد الديون.' : 'For rent, utilities & loans. Surplus accelerates debt payoff.'}
          </p>
        </div>

        {/* Third 3 */}
        <div className="bg-gray-50/70 border border-gray-200 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700">
              {t.investment.title} (33.33%)
            </span>
            <span className="text-[10px] bg-white text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md font-semibold">
              {language === 'ar' ? 'أصول وثروة' : 'Assets'}
            </span>
          </div>
          <div className="my-3">
            <span className="text-2xl font-bold text-[#1a1a1a]">
              {formatCurrency(thirds.investment, currency, language)}
            </span>
          </div>
          <p className="text-[11px] text-gray-500 leading-snug">
            {language === 'ar' ? 'يتحول فوراً لأصول منتجة للدخل ومحفظة متنامية.' : 'Deployed immediately into income-producing assets & ETFs.'}
          </p>
        </div>
      </div>

      {/* Income Streams List & Add Form */}
      <div className="pt-2">
        <h4 className="text-sm font-bold text-[#1a1a1a] mb-3 flex items-center justify-between">
          <span>{language === 'ar' ? 'مصادر الدخل النشطة حالياً:' : 'Active Income Sources:'}</span>
          <span className="text-xs font-semibold text-[#1a1a1a] bg-gray-100 px-2.5 py-1 rounded-md border border-gray-200">
            {language === 'ar' ? 'المجموع:' : 'Total:'} {formatCurrency(totalIncome, currency, language)}
          </span>
        </h4>

        <div className="space-y-2 mb-4">
          {incomeSources.map((source) => (
            <div
              key={source.id}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50/70 border border-gray-200"
            >
              <div>
                <span className="text-sm font-bold text-[#1a1a1a]">{source.title}</span>
                <span className="text-xs text-gray-500 mx-2">
                  ({source.recurring === 'monthly' ? (language === 'ar' ? 'شهري' : 'Monthly') : (language === 'ar' ? 'مرة واحدة' : 'One-time')})
                </span>
                {source.notes && <span className="text-xs text-gray-400 block sm:inline"> - {source.notes}</span>}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-[#1a1a1a]">
                  {formatCurrency(source.amount, currency, language)}
                </span>
                {incomeSources.length > 1 && (
                  <button
                    onClick={() => handleRemoveSource(source.id)}
                    className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                    title={language === 'ar' ? 'حذف هذا المصدر' : 'Remove source'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Inline Add Income Source Form */}
        <form onSubmit={handleAddSource} className="bg-gray-50/50 border border-dashed border-gray-300 rounded-xl p-3.5 flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            placeholder={language === 'ar' ? 'اسم مصدر الدخل (مثال: راتب، عمل حر)' : 'Income title (e.g. Salary, Freelance)'}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="flex-1 w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-black focus:outline-none"
            required
          />
          <div className="w-full sm:w-36 flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2">
            <input
              type="number"
              step="any"
              placeholder="0.00"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              className="w-full text-xs sm:text-sm focus:outline-none font-bold text-[#1a1a1a]"
              required
            />
            <span className="text-xs text-gray-400 font-medium">{currency}</span>
          </div>
          <select
            value={newRecurring}
            onChange={(e) => setNewRecurring(e.target.value as any)}
            className="w-full sm:w-28 text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 font-medium text-gray-700 cursor-pointer"
          >
            <option value="monthly">{language === 'ar' ? 'شهري' : 'Monthly'}</option>
            <option value="one-time">{language === 'ar' ? 'مرة واحدة' : 'One-time'}</option>
          </select>
          <button
            type="submit"
            className="w-full sm:w-auto px-4 py-2 bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'ar' ? 'إضافة دخل' : 'Add Income'}</span>
          </button>
        </form>
      </div>

      {/* Rule #5 Callout Banner */}
      <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 flex items-start gap-2.5 text-xs text-gray-700">
        <Sparkles className="w-4 h-4 text-gray-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-[#1a1a1a]">{language === 'ar' ? 'تطبيق القاعدة الخامسة للنجاح:' : 'Rule #5 Implementation:'} </span>
          <span>
            {language === 'ar'
              ? 'عندما يرتفع دخلك من أي زيادة أو ترقية، أعد التقسيم فوراً. هذا يضمن أن يرتفع مستوى معيشتك واستثمارك معاً دون الوقوع في فخ التضخم المعيشي!'
              : 'Whenever your income increases from bonuses or promotions, split it immediately. This guarantees that your lifestyle and investments grow together safely!'}
          </span>
        </div>
      </div>
    </div>
  );
};
