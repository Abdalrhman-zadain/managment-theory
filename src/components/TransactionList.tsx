import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Trash2, 
  ShoppingBag, 
  Building2, 
  TrendingUp, 
  Download, 
  PlusCircle 
} from 'lucide-react';
import { Transaction, ThirdCategory, CurrencyCode } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency } from '../lib/formatters';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
  onOpenAddTransaction: (thirdDefault?: ThirdCategory) => void;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  onDeleteTransaction,
  onOpenAddTransaction,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedThird, setSelectedThird] = useState<ThirdCategory | 'all'>('all');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.notes && tx.notes.toLowerCase().includes(searchTerm.toLowerCase())) ||
      tx.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesThird = selectedThird === 'all' || tx.third === selectedThird;
    return matchesSearch && matchesThird;
  });

  const getThirdBadge = (third: ThirdCategory) => {
    switch (third) {
      case 'personal':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-gray-100 text-gray-800 border border-gray-200">
            <ShoppingBag className="w-3 h-3 text-gray-600" />
            <span>⅓ {language === 'ar' ? 'شخصي' : 'Personal'}</span>
          </span>
        );
      case 'obligations':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-gray-100 text-gray-800 border border-gray-200">
            <Building2 className="w-3 h-3 text-gray-600" />
            <span>⅓ {language === 'ar' ? 'التزامات' : 'Obligations'}</span>
          </span>
        );
      case 'investment':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-gray-100 text-emerald-800 border border-emerald-200">
            <TrendingUp className="w-3 h-3 text-emerald-700" />
            <span>⅓ {language === 'ar' ? 'استثمار' : 'Investment'}</span>
          </span>
        );
    }
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Title', 'Amount', 'Date', 'Third', 'Category', 'Notes'];
    const rows = transactions.map((t) => [
      t.id,
      `"${t.title.replace(/"/g, '""')}"`,
      t.amount,
      t.date,
      t.third,
      t.category,
      `"${(t.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `thuluth_transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 sm:p-7 space-y-5">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-[#1a1a1a] tracking-tight">{t.transactionsTab}</h3>
          <p className="text-xs text-gray-500">
            {language === 'ar'
              ? `إجمالي ${transactions.length} عمليات موزعة على الأثلاث الثلاثة`
              : `Total ${transactions.length} transactions across the 3 Thirds`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'تصدير CSV' : 'Export CSV'}</span>
          </button>
          <button
            onClick={() => onOpenAddTransaction()}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-black hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t.quickAddExpense}</span>
          </button>
        </div>
      </div>

      {/* Filter and search bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs sm:text-sm bg-gray-50/70 border border-gray-200 rounded-xl px-3.5 py-2 pl-9 pr-9 focus:ring-1 focus:ring-black focus:outline-none"
          />
          <Search className={`w-4 h-4 text-gray-400 absolute top-1/2 -translate-y-1/2 ${language === 'ar' ? 'left-3' : 'right-3'}`} />
        </div>

        {/* Third Filter Tabs */}
        <div className="flex items-center gap-1 bg-gray-100/80 p-1 rounded-xl">
          <button
            onClick={() => setSelectedThird('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              selectedThird === 'all' ? 'bg-white text-[#1a1a1a] shadow-xs border border-gray-200' : 'text-gray-500 hover:text-[#1a1a1a]'
            }`}
          >
            {t.allThirds}
          </button>
          <button
            onClick={() => setSelectedThird('personal')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              selectedThird === 'personal' ? 'bg-white text-[#1a1a1a] shadow-xs border border-gray-200' : 'text-gray-500 hover:text-[#1a1a1a]'
            }`}
          >
            ⅓ {language === 'ar' ? 'الشخصي' : 'Personal'}
          </button>
          <button
            onClick={() => setSelectedThird('obligations')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              selectedThird === 'obligations' ? 'bg-white text-[#1a1a1a] shadow-xs border border-gray-200' : 'text-gray-500 hover:text-[#1a1a1a]'
            }`}
          >
            ⅓ {language === 'ar' ? 'الالتزامات' : 'Obligations'}
          </button>
          <button
            onClick={() => setSelectedThird('investment')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              selectedThird === 'investment' ? 'bg-white text-[#1a1a1a] shadow-xs border border-gray-200' : 'text-gray-500 hover:text-[#1a1a1a]'
            }`}
          >
            ⅓ {language === 'ar' ? 'الاستثمار' : 'Investment'}
          </button>
        </div>
      </div>

      {/* Transactions Table / List */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-10 px-4">
            <p className="text-sm font-medium text-gray-500">
              {language === 'ar' ? 'لم يتم العثور على أي عمليات مطابقة' : 'No matching transactions found'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredTransactions.map((tx) => (
              <div
                key={tx.id}
                className="p-3.5 sm:p-4 hover:bg-gray-50/70 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="hidden sm:block">{getThirdBadge(tx.third)}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#1a1a1a]">{tx.title}</span>
                      <span className="sm:hidden">{getThirdBadge(tx.third)}</span>
                    </div>
                    <div className="text-xs text-gray-400 flex items-center gap-2 mt-0.5">
                      <span>{tx.date}</span>
                      <span>•</span>
                      <span className="capitalize">{tx.category}</span>
                      {tx.notes && (
                        <>
                          <span>•</span>
                          <span className="truncate max-w-xs">{tx.notes}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm sm:text-base font-bold text-[#1a1a1a]">
                    {formatCurrency(tx.amount, currency, language)}
                  </span>
                  <button
                    onClick={() => onDeleteTransaction(tx.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 transition-colors rounded-lg cursor-pointer"
                    title={t.deleteBtn}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
