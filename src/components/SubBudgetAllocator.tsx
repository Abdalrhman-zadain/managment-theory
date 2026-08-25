import React, { useState } from 'react';
import { 
  PieChart, 
  Layers, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  Edit3, 
  Trash2, 
  TrendingUp, 
  ShieldCheck,
  Coffee,
  ShoppingBag,
  Film,
  Plane,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { PersonalSubBudget, Transaction, CurrencyCode } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency } from '../lib/formatters';

interface SubBudgetAllocatorProps {
  subBudgets: PersonalSubBudget[];
  onUpdateSubBudgets: (subs: PersonalSubBudget[]) => void;
  personalThirdAllowance: number;
  personalTransactions: Transaction[];
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

const CATEGORY_ICONS: Record<string, any> = {
  food: Coffee,
  clothing: ShoppingBag,
  entertainment: Film,
  travel: Plane,
  hobbies: BookOpen,
  other: Sparkles,
};

export const SubBudgetAllocator: React.FC<SubBudgetAllocatorProps> = ({
  subBudgets,
  onUpdateSubBudgets,
  personalThirdAllowance,
  personalTransactions,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const st = t.subBudgets;
  const pCategories = t.personal.categories as Record<string, string>;

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [catKey, setCatKey] = useState('food');
  const [customName, setCustomName] = useState('');
  const [monthlyCap, setMonthlyCap] = useState('');

  // Total allocated caps
  const totalAllocatedCap = subBudgets.reduce((sum, s) => sum + s.monthlyCap, 0);
  const totalActualPersonalSpent = personalTransactions.reduce((sum, tx) => sum + tx.amount, 0);
  const allocationPercent = personalThirdAllowance > 0 ? (totalAllocatedCap / personalThirdAllowance) * 100 : 0;

  // Compute spending per category
  const categorySpending = personalTransactions.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
    return acc;
  }, {} as Record<string, number>);

  const handleSaveSubBudget = (e: React.FormEvent) => {
    e.preventDefault();
    const capNum = parseFloat(monthlyCap);
    if (isNaN(capNum) || capNum <= 0) return;

    if (editingId) {
      const updated = subBudgets.map(s => s.id === editingId ? {
        ...s,
        categoryKey: catKey,
        customName: customName.trim() || undefined,
        monthlyCap: capNum,
      } : s);
      onUpdateSubBudgets(updated);
      setEditingId(null);
    } else {
      const newSub: PersonalSubBudget = {
        id: `sub-${Date.now()}`,
        categoryKey: catKey,
        customName: customName.trim() || undefined,
        monthlyCap: capNum,
      };
      onUpdateSubBudgets([...subBudgets, newSub]);
    }

    setCatKey('food');
    setCustomName('');
    setMonthlyCap('');
    setShowAddModal(false);
  };

  const handleEdit = (sub: PersonalSubBudget) => {
    setEditingId(sub.id);
    setCatKey(sub.categoryKey);
    setCustomName(sub.customName || '');
    setMonthlyCap(sub.monthlyCap.toString());
    setShowAddModal(true);
  };

  const handleDelete = (id: string) => {
    onUpdateSubBudgets(subBudgets.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center font-bold text-sm">
              <PieChart className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#1a1a1a] tracking-tight">{st.title}</h2>
              <p className="text-xs text-gray-500">{st.subtitle}</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setEditingId(null);
            setCatKey('food');
            setCustomName('');
            setMonthlyCap('');
            setShowAddModal(true);
          }}
          className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{st.addCategoryCap}</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{st.availablePersonalThird}</span>
          <div className="text-lg sm:text-xl font-bold text-[#1a1a1a] mt-1">
            {formatCurrency(personalThirdAllowance, currency, language)}
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {language === 'ar' ? 'سقف المصاريف الشخصية الكلي' : 'Total 1/3 Discretionary Ceiling'}
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{st.totalCap}</span>
          <div className="text-lg sm:text-xl font-bold text-[#1a1a1a] mt-1">
            {formatCurrency(totalAllocatedCap, currency, language)}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-0.5">
            <span>{st.allocatedPercent}:</span>
            <span className={`font-semibold ${totalAllocatedCap > personalThirdAllowance ? 'text-red-600 font-bold' : 'text-emerald-700'}`}>
              {allocationPercent.toFixed(0)}%
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{t.personal.spentLabel}</span>
          <div className="text-lg sm:text-xl font-bold text-[#1a1a1a] mt-1">
            {formatCurrency(totalActualPersonalSpent, currency, language)}
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {language === 'ar' ? 'إجمالي المشتريات المسجلة' : 'Actual recorded expenses'}
          </span>
        </div>
      </div>

      {/* Warning banner if sub-caps exceed 1/3 personal allowance */}
      {totalAllocatedCap > personalThirdAllowance && (
        <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2 text-xs text-amber-900 font-medium">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>{language === 'ar' ? 'تنبيه تجاوز الميزانية:' : 'Budget Allocation Warning:'} </strong>
            {language === 'ar'
              ? `إجمالي السقوف الفرعية (${formatCurrency(totalAllocatedCap, currency, language)}) يتجاوز مخصص الثلث الشخصي (${formatCurrency(personalThirdAllowance, currency, language)}). يرجى خفض أحد السقوف للالتزام بالقاعدة 3.`
              : `Total sub-caps exceed your available Personal Third budget. Please lower some category caps to obey Rule 3.`}
          </div>
        </div>
      )}

      {/* Sub-Budgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subBudgets.map((sub) => {
          const Icon = CATEGORY_ICONS[sub.categoryKey] || Sparkles;
          const label = sub.customName || pCategories[sub.categoryKey] || sub.categoryKey;
          const spent = categorySpending[sub.categoryKey] || 0;
          const remaining = sub.monthlyCap - spent;
          const burnRate = sub.monthlyCap > 0 ? (spent / sub.monthlyCap) * 100 : 0;

          let statusClass = 'bg-emerald-50 text-emerald-800 border-emerald-200';
          let statusText = st.statusSafe;
          let progressBg = 'bg-black';

          if (burnRate >= 100) {
            statusClass = 'bg-red-50 text-red-800 border-red-200 font-bold';
            statusText = st.statusExceeded;
            progressBg = 'bg-red-600';
          } else if (burnRate >= 80) {
            statusClass = 'bg-amber-50 text-amber-800 border-amber-200 font-semibold';
            statusText = st.statusWarning;
            progressBg = 'bg-amber-500';
          }

          return (
            <div 
              key={sub.id} 
              className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-gray-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gray-100 text-gray-800 flex items-center justify-center font-bold">
                      <Icon className="w-4 h-4 text-gray-700" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1a1a1a]">{label}</h4>
                      <span className="text-[11px] text-gray-400">
                        {pCategories[sub.categoryKey] || sub.categoryKey}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleEdit(sub)}
                      className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(sub.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs mt-4 pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-gray-400 block text-[11px]">{st.monthlyLimit}</span>
                    <span className="font-bold text-[#1a1a1a]">{formatCurrency(sub.monthlyCap, currency, language)}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">{st.spent}</span>
                    <span className="font-bold text-[#1a1a1a]">{formatCurrency(spent, currency, language)}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">{st.remaining}</span>
                    <span className={`font-bold ${remaining < 0 ? 'text-red-600' : 'text-emerald-700'}`}>
                      {formatCurrency(remaining, currency, language)}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className={`px-2 py-0.5 rounded-md border text-[10px] ${statusClass}`}>
                    {statusText}
                  </span>
                  <span className="text-gray-500 font-semibold">{burnRate.toFixed(0)}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${progressBg}`}
                    style={{ width: `${Math.min(100, Math.max(0, burnRate))}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rule 3 Footer Banner */}
      <div className="p-4 bg-gray-50/70 border border-gray-200 rounded-2xl text-xs text-gray-600 flex items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-gray-500 shrink-0" />
        <span>{st.rule3Notice}</span>
      </div>

      {/* Add / Edit Sub-Budget Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div 
            className="bg-white rounded-2xl max-w-md w-full shadow-xl border border-gray-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm">
                  <PieChart className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a1a] tracking-tight">
                    {editingId ? (language === 'ar' ? 'تعديل سقف التصنيف' : 'Edit Category Cap') : st.addCategoryCap}
                  </h3>
                  <p className="text-xs text-gray-500">{language === 'ar' ? 'تحديد الحد الأقصى الشهري للصرف' : 'Set monthly cap limit'}</p>
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveSubBudget} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                  {st.category} *
                </label>
                <select
                  value={catKey}
                  onChange={(e) => setCatKey(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none cursor-pointer"
                >
                  <option value="food">{pCategories.food || 'Food & Groceries'}</option>
                  <option value="clothing">{pCategories.clothing || 'Clothing & Style'}</option>
                  <option value="hobbies">{pCategories.hobbies || 'Hobbies & Learning'}</option>
                  <option value="entertainment">{pCategories.entertainment || 'Entertainment & Cafes'}</option>
                  <option value="travel">{pCategories.travel || 'Travel & Leisure'}</option>
                  <option value="other">{pCategories.other || 'Other / Misc'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                  {language === 'ar' ? 'اسم مخصص (اختياري)' : 'Custom Label (Optional)'}
                </label>
                <input
                  placeholder={language === 'ar' ? 'مثال: وجبات خارج المنزل، كتب ومجلات' : 'e.g. Dining Out, Books & Courses'}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                  {st.monthlyLimit} *
                </label>
                <div className="relative">
                  <input
                    required
                    type="number"
                    min="1"
                    step="0.5"
                    placeholder="50.00"
                    value={monthlyCap}
                    onChange={(e) => setMonthlyCap(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none font-bold text-[#1a1a1a]"
                  />
                  <span className={`text-xs font-semibold text-gray-400 absolute top-1/2 -translate-y-1/2 ${language === 'ar' ? 'left-3' : 'right-3'}`}>
                    {currency}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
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
      )}
    </div>
  );
};
