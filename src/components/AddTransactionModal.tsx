import React, { useState, useEffect } from 'react';
import { 
  X, 
  PlusCircle, 
  ShoppingBag, 
  Building2, 
  TrendingUp, 
  Sparkles,
  Lock,
  Coins
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Transaction, ThirdCategory, CurrencyCode } from '../types';
import { TRANSLATIONS } from '../constants/translations';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  defaultThird?: ThirdCategory;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  isOpen,
  onClose,
  onAddTransaction,
  defaultThird = 'personal',
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [third, setThird] = useState<ThirdCategory>(defaultThird);
  const [category, setCategory] = useState('food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isOpen) {
      setThird(defaultThird);
      if (defaultThird === 'personal') setCategory('food');
      if (defaultThird === 'obligations') setCategory('bills');
      if (defaultThird === 'investment') setCategory('index_funds');
    }
  }, [isOpen, defaultThird]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    if (!title.trim() || isNaN(amountNum) || amountNum <= 0) return;

    onAddTransaction({
      title: title.trim(),
      amount: amountNum,
      third,
      category,
      date,
      notes: notes.trim() || undefined,
    });

    if (third === 'investment') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#10b981', '#059669', '#34d399'],
      });
    }

    // Reset & close
    setTitle('');
    setAmount('');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div 
        className="bg-white rounded-2xl max-w-lg w-full shadow-xl border border-gray-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm">
              +
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1a1a1a] tracking-tight">{t.addTransactionTitle}</h3>
              <p className="text-xs text-gray-500">
                {language === 'ar' ? 'توجيه العملية لأحد الأثلاث الثلاثة' : 'Assign operation to the correct Third'}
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Third selector pill buttons */}
          <div>
            <label className="block text-xs font-semibold text-[#1a1a1a] mb-2">
              {t.selectThirdField} *
            </label>
            <div className="grid grid-cols-3 gap-2">
              {/* Personal */}
              <button
                type="button"
                onClick={() => {
                  setThird('personal');
                  setCategory('food');
                }}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  third === 'personal'
                    ? 'border-black bg-gray-50 text-[#1a1a1a] shadow-xs'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                }`}
              >
                <ShoppingBag className={`w-4 h-4 ${third === 'personal' ? 'text-[#1a1a1a]' : 'text-gray-400'}`} />
                <span className="text-xs font-bold">⅓ {language === 'ar' ? 'الشخصي' : 'Personal'}</span>
                <span className="text-[10px] text-gray-500 font-medium">{language === 'ar' ? 'معيشة وراحة' : 'Lifestyle'}</span>
              </button>

              {/* Obligations */}
              <button
                type="button"
                onClick={() => {
                  setThird('obligations');
                  setCategory('bills');
                }}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  third === 'obligations'
                    ? 'border-black bg-gray-50 text-[#1a1a1a] shadow-xs'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                }`}
              >
                <Building2 className={`w-4 h-4 ${third === 'obligations' ? 'text-[#1a1a1a]' : 'text-gray-400'}`} />
                <span className="text-xs font-bold">⅓ {language === 'ar' ? 'الالتزامات' : 'Obligations'}</span>
                <span className="text-[10px] text-gray-500 font-medium">{language === 'ar' ? 'إيجار وديون' : 'Fixed/Debt'}</span>
              </button>

              {/* Investment */}
              <button
                type="button"
                onClick={() => {
                  setThird('investment');
                  setCategory('index_funds');
                }}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  third === 'investment'
                    ? 'border-black bg-gray-50 text-[#1a1a1a] shadow-xs'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                }`}
              >
                <TrendingUp className={`w-4 h-4 ${third === 'investment' ? 'text-[#1a1a1a]' : 'text-gray-400'}`} />
                <span className="text-xs font-bold">⅓ {language === 'ar' ? 'الاستثمار' : 'Investment'}</span>
                <span className="text-[10px] text-emerald-800 font-semibold">{language === 'ar' ? 'بناء الأصول' : 'Assets'}</span>
              </button>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
              {t.titleField} *
            </label>
            <input
              type="text"
              placeholder={
                third === 'personal'
                  ? (language === 'ar' ? 'مثال: مشتريات سوبرماركت، مطعم' : 'e.g. Groceries, Cafe')
                  : third === 'obligations'
                  ? (language === 'ar' ? 'مثال: قسط البنك، فاتورة كهرباء' : 'e.g. Rent, Electric Bill, Loan')
                  : (language === 'ar' ? 'مثال: شراء أسهم مؤشرات، ذهب' : 'e.g. ETF Shares, REITs, Gold')
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
              required
            />
          </div>

          {/* Amount and Date */}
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
                {t.dateField} *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
              {t.selectCategoryField}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none font-medium text-gray-700 cursor-pointer"
            >
              {third === 'personal' && (
                <>
                  <option value="food">{t.personal.categories.food}</option>
                  <option value="clothing">{t.personal.categories.clothing}</option>
                  <option value="entertainment">{t.personal.categories.entertainment}</option>
                  <option value="travel">{t.personal.categories.travel}</option>
                  <option value="hobbies">{t.personal.categories.hobbies}</option>
                  <option value="other">{t.personal.categories.other}</option>
                </>
              )}
              {third === 'obligations' && (
                <>
                  <option value="rent">{t.obligations.categories.rent}</option>
                  <option value="utilities">{t.obligations.categories.utilities}</option>
                  <option value="loans">{t.obligations.categories.loans}</option>
                  <option value="installments">{t.obligations.categories.installments}</option>
                  <option value="family">{t.obligations.categories.family}</option>
                  <option value="insurance">{t.obligations.categories.insurance}</option>
                </>
              )}
              {third === 'investment' && (
                <>
                  <option value="index_funds">{t.investment.categories.index_funds}</option>
                  <option value="stocks">{t.investment.categories.stocks}</option>
                  <option value="real_estate">{t.investment.categories.real_estate}</option>
                  <option value="business">{t.investment.categories.business}</option>
                  <option value="gold">{t.investment.categories.gold}</option>
                  <option value="crypto">{t.investment.categories.crypto}</option>
                  <option value="savings_yield">{t.investment.categories.savings_yield}</option>
                </>
              )}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
              {t.notesField}
            </label>
            <input
              type="text"
              placeholder={language === 'ar' ? 'ملاحظات وتفاصيل إضافية...' : 'Optional notes...'}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2 focus:ring-1 focus:ring-black focus:outline-none"
            />
          </div>

          {/* Modal Actions */}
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
              {t.saveBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
