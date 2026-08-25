import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Trash2, 
  Zap, 
  Building2, 
  Receipt, 
  Flame,
  Check,
  RotateCcw,
  Sparkles,
  CreditCard
} from 'lucide-react';
import { RecurringBill, CurrencyCode, Transaction } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency } from '../lib/formatters';

interface RecurringBillsTrackerProps {
  bills: RecurringBill[];
  onUpdateBills: (bills: RecurringBill[]) => void;
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const RecurringBillsTracker: React.FC<RecurringBillsTrackerProps> = ({
  bills,
  onUpdateBills,
  onAddTransaction,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const bt = t.recurringBills;
  const oCategories = t.obligations.categories as Record<string, string>;

  const [filter, setFilter] = useState<'all' | 'due' | 'paid'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDay, setDueDay] = useState('1');
  const [category, setCategory] = useState<RecurringBill['category']>('utilities');
  const [autoPay, setAutoPay] = useState(false);
  const [notes, setNotes] = useState('');

  const currentDay = new Date().getDate();

  // Metrics
  const totalCommitments = bills.reduce((sum, b) => sum + b.amount, 0);
  const paidTotal = bills.filter(b => b.isPaid).reduce((sum, b) => sum + b.amount, 0);
  const remainingTotal = Math.max(0, totalCommitments - paidTotal);
  const autoPayCount = bills.filter(b => b.autoPay).length;

  // Classify each bill's status
  const getBillStatus = (bill: RecurringBill) => {
    if (bill.isPaid) return 'paid';
    if (bill.dueDay < currentDay) return 'overdue';
    if (bill.dueDay <= currentDay + 5) return 'dueSoon';
    return 'upcoming';
  };

  const handleTogglePaid = (bill: RecurringBill) => {
    const isNowPaid = !bill.isPaid;
    const updated = bills.map(b => b.id === bill.id ? {
      ...b,
      isPaid: isNowPaid,
      paidDate: isNowPaid ? new Date().toISOString().split('T')[0] : undefined,
    } : b);
    
    onUpdateBills(updated);

    // If marking as paid, log to transactions automatically into Obligations Vault!
    if (isNowPaid) {
      onAddTransaction({
        title: `${bill.name} (${language === 'ar' ? 'سداد فاتورة دورية' : 'Recurring Bill Pay'})`,
        amount: bill.amount,
        date: new Date().toISOString().split('T')[0],
        third: 'obligations',
        category: bill.category,
        notes: bill.notes || (language === 'ar' ? 'تم الدفع عبر جدول الفواتير الدورية' : 'Logged from Recurring Bills Tracker'),
        isRecurring: true,
      });
    }
  };

  const handleAddBill = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    const dayNum = parseInt(dueDay);

    if (!name.trim() || isNaN(amountNum) || amountNum <= 0 || isNaN(dayNum)) return;

    const newBill: RecurringBill = {
      id: `bill-${Date.now()}`,
      name: name.trim(),
      amount: amountNum,
      dueDay: Math.min(31, Math.max(1, dayNum)),
      category,
      isPaid: false,
      autoPay,
      notes: notes.trim() || undefined,
    };

    onUpdateBills([...bills, newBill]);
    setName('');
    setAmount('');
    setDueDay('1');
    setCategory('utilities');
    setAutoPay(false);
    setNotes('');
    setShowAddModal(false);
  };

  const handleDeleteBill = (id: string) => {
    onUpdateBills(bills.filter(b => b.id !== id));
  };

  const filteredBills = bills.filter(b => {
    const st = getBillStatus(b);
    if (filter === 'due') return st === 'dueSoon' || st === 'overdue' || st === 'upcoming';
    if (filter === 'paid') return st === 'paid';
    return true;
  }).sort((a, b) => a.dueDay - b.dueDay);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center font-bold text-sm">
              <Calendar className="w-4 h-4 text-sky-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#1a1a1a] tracking-tight">{bt.title}</h2>
              <p className="text-xs text-gray-500">{bt.subtitle}</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{bt.addBillBtn}</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{bt.totalMonthlyCommitments}</span>
          <div className="text-lg sm:text-xl font-bold text-[#1a1a1a] mt-1">
            {formatCurrency(totalCommitments, currency, language)}
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {bills.length} {language === 'ar' ? 'فواتير مجدولة' : 'scheduled bills'}
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{bt.paidSoFar}</span>
          <div className="text-lg sm:text-xl font-bold text-emerald-700 mt-1">
            {formatCurrency(paidTotal, currency, language)}
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {bills.filter(b => b.isPaid).length} {language === 'ar' ? 'تم سدادها' : 'completed'}
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium block">{bt.remainingToPay}</span>
          <div className="text-lg sm:text-xl font-bold text-amber-700 mt-1">
            {formatCurrency(remainingTotal, currency, language)}
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {bills.filter(b => !b.isPaid).length} {language === 'ar' ? 'متبقي للسداد' : 'due this month'}
          </span>
        </div>

        <div className="bg-[#111111] text-white rounded-2xl p-4 border border-neutral-800 shadow-xs">
          <span className="text-xs text-gray-400 font-medium block">{bt.autopayActive}</span>
          <div className="text-lg sm:text-xl font-bold text-white mt-1 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>{autoPayCount}</span>
            <span className="text-xs font-normal text-gray-400">{language === 'ar' ? 'فواتير' : 'bills'}</span>
          </div>
          <span className="text-[11px] text-gray-400 mt-0.5 block">
            {language === 'ar' ? 'خصم بنكي مباشر' : 'Direct bank auto-debit'}
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-xl w-fit border border-gray-200">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            filter === 'all' ? 'bg-black text-white shadow-xs' : 'text-gray-600 hover:text-black'
          }`}
        >
          {language === 'ar' ? 'جميع الفواتير' : 'All Bills'} ({bills.length})
        </button>
        <button
          onClick={() => setFilter('due')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            filter === 'due' ? 'bg-black text-white shadow-xs' : 'text-gray-600 hover:text-black'
          }`}
        >
          {language === 'ar' ? 'المستحقة وغير المسددة' : 'Unpaid & Due'} ({bills.filter(b => !b.isPaid).length})
        </button>
        <button
          onClick={() => setFilter('paid')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            filter === 'paid' ? 'bg-black text-white shadow-xs' : 'text-gray-600 hover:text-black'
          }`}
        >
          {language === 'ar' ? 'المسددة هذا الشهر' : 'Paid'} ({bills.filter(b => b.isPaid).length})
        </button>
      </div>

      {/* Bills Agenda Table / List */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
        {filteredBills.length === 0 ? (
          <div className="p-10 text-center text-gray-400">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500 mb-2" />
            <p className="text-sm font-bold text-[#1a1a1a]">{language === 'ar' ? 'لا توجد فواتير في هذه الفئة' : 'No bills in this category'}</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredBills.map((bill) => {
              const status = getBillStatus(bill);
              let statusBadge = (
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-medium">
                  {bt.statusUpcoming}
                </span>
              );

              if (status === 'paid') {
                statusBadge = (
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    {bt.statusPaid}
                  </span>
                );
              } else if (status === 'overdue') {
                statusBadge = (
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-red-50 text-red-800 border border-red-200 font-bold flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {bt.statusOverdue}
                  </span>
                );
              } else if (status === 'dueSoon') {
                statusBadge = (
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {bt.statusDueSoon}
                  </span>
                );
              }

              return (
                <div 
                  key={bill.id} 
                  className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                    bill.isPaid ? 'bg-gray-50/40 opacity-75' : 'hover:bg-gray-50/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Due Day Badge */}
                    <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-200 flex flex-col items-center justify-center shrink-0">
                      <span className="text-[9px] font-semibold text-gray-400 uppercase leading-none">
                        {language === 'ar' ? 'يوم' : 'Day'}
                      </span>
                      <span className="text-base font-bold text-[#1a1a1a] leading-none mt-0.5">
                        {bill.dueDay}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-xs sm:text-sm font-bold text-[#1a1a1a]">{bill.name}</h4>
                        {statusBadge}
                        {bill.autoPay && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-gray-100 text-gray-600 font-medium flex items-center gap-1">
                            <Zap className="w-2.5 h-2.5 text-amber-500" />
                            {bt.autoPayBadge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-gray-400 mt-1 flex-wrap">
                        <span>{oCategories[bill.category] || bill.category}</span>
                        {bill.notes && (
                          <>
                            <span>•</span>
                            <span className="truncate max-w-xs">{bill.notes}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions & Amount */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 self-stretch sm:self-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    <div className="text-left sm:text-right">
                      <span className="text-xs text-gray-400 block">{language === 'ar' ? 'القيمة' : 'Amount'}</span>
                      <span className="text-sm sm:text-base font-bold text-[#1a1a1a]">
                        {formatCurrency(bill.amount, currency, language)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleTogglePaid(bill)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                          bill.isPaid 
                            ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' 
                            : 'bg-black hover:bg-neutral-800 text-white shadow-xs'
                        }`}
                      >
                        {bill.isPaid ? (
                          <>
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>{bt.markAsUnpaidBtn}</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>{bt.markAsPaidBtn}</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => handleDeleteBill(bill.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Bill Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div 
            className="bg-white rounded-2xl max-w-md w-full shadow-xl border border-gray-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a1a] tracking-tight">{bt.addBillBtn}</h3>
                  <p className="text-xs text-gray-500">{language === 'ar' ? 'إدراج التزام دوري شهري جديد' : 'Register new monthly commitment'}</p>
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddBill} className="p-6 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                  {bt.billName} *
                </label>
                <input
                  required
                  placeholder={language === 'ar' ? 'مثال: اشتراك نت، إيجار، فاتورة كهرباء' : 'e.g. Fiber Internet, Rent, Electricity'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                    {language === 'ar' ? 'المبلغ' : 'Amount'} *
                  </label>
                  <div className="relative">
                    <input
                      required
                      type="number"
                      min="0.5"
                      step="0.1"
                      placeholder="25.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none font-bold text-[#1a1a1a]"
                    />
                    <span className={`text-xs font-semibold text-gray-400 absolute top-1/2 -translate-y-1/2 ${language === 'ar' ? 'left-3' : 'right-3'}`}>
                      {currency}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                    {bt.dueDayLabel} (1-31) *
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    max="31"
                    placeholder="15"
                    value={dueDay}
                    onChange={(e) => setDueDay(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1">
                  {language === 'ar' ? 'نوع الالتزام' : 'Category'} *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full text-xs sm:text-sm bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-black focus:outline-none cursor-pointer"
                >
                  <option value="rent">{oCategories.rent || 'Rent'}</option>
                  <option value="utilities">{oCategories.utilities || 'Utilities & Bills'}</option>
                  <option value="loans">{oCategories.loans || 'Loans & EMI'}</option>
                  <option value="installments">{oCategories.installments || 'Installments'}</option>
                  <option value="family">{oCategories.family || 'Family Support'}</option>
                  <option value="insurance">{oCategories.insurance || 'Insurance & Maintenance'}</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="autoPayCheckbox"
                  checked={autoPay}
                  onChange={(e) => setAutoPay(e.target.checked)}
                  className="w-4 h-4 rounded text-black focus:ring-black cursor-pointer"
                />
                <label htmlFor="autoPayCheckbox" className="text-xs font-medium text-gray-700 cursor-pointer">
                  {language === 'ar' ? 'مفعل بالسداد البنكي التلقائي (AutoPay)' : 'Direct Auto-Debit / AutoPay enabled'}
                </label>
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
