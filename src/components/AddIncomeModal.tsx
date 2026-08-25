import React, { useState } from 'react';
import { X, Plus, DollarSign, Split } from 'lucide-react';
import { IncomeSource, CurrencyCode } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { calculateThirds, formatCurrency } from '../lib/formatters';

interface AddIncomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddIncome: (income: Omit<IncomeSource, 'id'>) => void;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const AddIncomeModal: React.FC<AddIncomeModalProps> = ({
  isOpen,
  onClose,
  onAddIncome,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [recurring, setRecurring] = useState<'monthly' | 'one-time'>('monthly');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const parsedAmount = parseFloat(amount) || 0;
  const previewThirds = calculateThirds(parsedAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || parsedAmount <= 0) return;

    onAddIncome({
      title: title.trim(),
      amount: parsedAmount,
      date: new Date().toISOString().split('T')[0],
      recurring,
      notes: notes.trim() || undefined,
    });

    setTitle('');
    setAmount('');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div 
        className="bg-white rounded-2xl max-w-md w-full shadow-xl border border-gray-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm">
              <Split className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1a1a1a] tracking-tight">{t.quickAddIncome}</h3>
              <p className="text-xs text-gray-500">
                {language === 'ar' ? 'يُقسّم فورياً بنسبة الثلث 33.3% لكل وعاء' : 'Automatically split into equal 33.3% thirds'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
              {language === 'ar' ? 'اسم مصدر الدخل' : 'Income Title'} *
            </label>
            <input
              type="text"
              placeholder={language === 'ar' ? 'مثال: راتب إضافي، مكافأة، أرباح مشروع' : 'e.g. Primary Salary, Freelance, Dividend'}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                {t.amountField} *
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="any"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 font-bold focus:ring-1 focus:ring-black focus:outline-none text-[#1a1a1a]"
                  required
                />
                <span className={`text-xs font-medium text-gray-400 absolute top-1/2 -translate-y-1/2 ${language === 'ar' ? 'left-3' : 'right-3'}`}>
                  {currency}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                {language === 'ar' ? 'نوع التكرار' : 'Recurring Type'}
              </label>
              <select
                value={recurring}
                onChange={(e) => setRecurring(e.target.value as any)}
                className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none font-medium text-gray-700 cursor-pointer"
              >
                <option value="monthly">{language === 'ar' ? 'شهري ثابت' : 'Monthly Recurring'}</option>
                <option value="one-time">{language === 'ar' ? 'مرة واحدة (مكافأة)' : 'One-time (Bonus)'}</option>
              </select>
            </div>
          </div>

          {/* Instant Split Preview */}
          {parsedAmount > 0 && (
            <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl space-y-2">
              <span className="text-[11px] font-semibold text-gray-600 block">
                {language === 'ar' ? 'معاينة التقسيم الفوري لهذا المبلغ:' : 'Instant 1/3 Split Preview:'}
              </span>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-white border border-gray-200 p-2.5 rounded-lg text-[#1a1a1a] font-semibold shadow-xs">
                  <div className="text-[10px] text-gray-500 font-normal">⅓ {language === 'ar' ? 'الشخصي' : 'Personal'}</div>
                  <div className="mt-0.5">{formatCurrency(previewThirds.personal, currency, language)}</div>
                </div>
                <div className="bg-white border border-gray-200 p-2.5 rounded-lg text-[#1a1a1a] font-semibold shadow-xs">
                  <div className="text-[10px] text-gray-500 font-normal">⅓ {language === 'ar' ? 'الالتزامات' : 'Obligations'}</div>
                  <div className="mt-0.5">{formatCurrency(previewThirds.obligations, currency, language)}</div>
                </div>
                <div className="bg-white border border-gray-200 p-2.5 rounded-lg text-[#1a1a1a] font-semibold shadow-xs">
                  <div className="text-[10px] text-emerald-700 font-normal">⅓ {language === 'ar' ? 'الاستثمار' : 'Investment'}</div>
                  <div className="mt-0.5 text-emerald-800">{formatCurrency(previewThirds.investment, currency, language)}</div>
                </div>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer"
            >
              {t.cancelBtn}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              {language === 'ar' ? 'إضافة وتقسيم الدخل' : 'Add & Split Income'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
