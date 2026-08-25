import React, { useState, useRef } from 'react';
import { 
  X, 
  Download, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  FileJson, 
  FileSpreadsheet, 
  Database,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import { 
  IncomeSource, 
  Transaction, 
  DebtItem, 
  PersonalSubBudget, 
  RecurringBill, 
  SmartGoal, 
  LifeDomainAssessment, 
  HolisticLifeGoal, 
  CurrencyCode 
} from '../types';
import { TRANSLATIONS } from '../constants/translations';

interface DataBackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  incomeSources: IncomeSource[];
  transactions: Transaction[];
  debts: DebtItem[];
  subBudgets: PersonalSubBudget[];
  recurringBills: RecurringBill[];
  smartGoals: SmartGoal[];
  lifeAssessments: LifeDomainAssessment[];
  holisticGoals: HolisticLifeGoal[];
  currency: CurrencyCode;
  language: 'ar' | 'en';
  onRestoreAllData: (data: {
    incomeSources?: IncomeSource[];
    transactions?: Transaction[];
    debts?: DebtItem[];
    subBudgets?: PersonalSubBudget[];
    recurringBills?: RecurringBill[];
    smartGoals?: SmartGoal[];
    lifeAssessments?: LifeDomainAssessment[];
    holisticGoals?: HolisticLifeGoal[];
    currency?: CurrencyCode;
  }) => void;
}

export const DataBackupModal: React.FC<DataBackupModalProps> = ({
  isOpen,
  onClose,
  incomeSources,
  transactions,
  debts,
  subBudgets,
  recurringBills,
  smartGoals,
  lifeAssessments,
  holisticGoals,
  currency,
  language,
  onRestoreAllData,
}) => {
  const t = TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  if (!isOpen) return null;

  // Export full system state as JSON
  const handleExportJSON = () => {
    const backupData = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      app: 'Thuluth Rule of Thirds Financial Dashboard',
      data: {
        currency,
        incomeSources,
        transactions,
        debts,
        subBudgets,
        recurringBills,
        smartGoals,
        lifeAssessments,
        holisticGoals,
      },
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    const dateStr = new Date().toISOString().split('T')[0];
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `thuluth-backup-${dateStr}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Export transactions ledger as CSV
  const handleExportTransactionsCSV = () => {
    const headers = ['ID', 'Date', 'Description', 'Amount', 'VaultThird', 'Category', 'Note'];
    const rows = transactions.map((t) => [
      t.id,
      t.date,
      `"${(t.description || '').replace(/"/g, '""')}"`,
      t.amount,
      t.thirdCategory,
      `"${(t.subCategory || '').replace(/"/g, '""')}"`,
      `"${(t.note || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    const dateStr = new Date().toISOString().split('T')[0];
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `thuluth-transactions-${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Handle JSON file import
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);

        const dataToRestore = parsed.data || parsed;

        if (!dataToRestore || typeof dataToRestore !== 'object') {
          throw new Error(language === 'ar' ? 'ملف النسخة الاحتياطية غير صالح' : 'Invalid backup format');
        }

        onRestoreAllData({
          incomeSources: dataToRestore.incomeSources,
          transactions: dataToRestore.transactions,
          debts: dataToRestore.debts,
          subBudgets: dataToRestore.subBudgets,
          recurringBills: dataToRestore.recurringBills,
          smartGoals: dataToRestore.smartGoals,
          lifeAssessments: dataToRestore.lifeAssessments,
          holisticGoals: dataToRestore.holisticGoals,
          currency: dataToRestore.currency,
        });

        setImportStatus({
          success: true,
          message: language === 'ar' ? 'تمت استعادة البيانات بنجاح!' : 'Data restored successfully!',
        });

        setTimeout(() => {
          onClose();
        }, 1200);
      } catch (err: any) {
        setImportStatus({
          success: false,
          message: err.message || (language === 'ar' ? 'حدث خطأ أثناء قراءة الملف' : 'Error reading backup file'),
        });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6 border border-gray-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900">
                {language === 'ar' ? 'إدارة النسخ الاحتياطي وتصدير البيانات' : 'Data Backup & Export Manager'}
              </h3>
              <p className="text-xs text-gray-500">
                {language === 'ar' ? 'احفظ بياناتك محلياً أو استعدها في أي وقت' : 'Export local backup or restore anytime'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Alert */}
        {importStatus && (
          <div
            className={`p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
              importStatus.success
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {importStatus.success ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{importStatus.message}</span>
          </div>
        )}

        {/* Export Options */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {language === 'ar' ? 'خيارات التصدير (Export)' : 'Export Options'}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* JSON Full Backup */}
            <button
              onClick={handleExportJSON}
              className="p-4 rounded-2xl border border-gray-200 hover:border-black bg-gray-50/60 hover:bg-gray-50 transition-all text-start space-y-2 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <FileJson className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-900">
                  {language === 'ar' ? 'نسخة احتياطية كاملة (JSON)' : 'Full System Backup (JSON)'}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">
                  {language === 'ar' ? 'يشمل الأثلاث، الأهداف الـ 12، المعاملات، والديون' : 'Includes all thirds, goals, debts, and assessments'}
                </div>
              </div>
            </button>

            {/* Transactions CSV */}
            <button
              onClick={handleExportTransactionsCSV}
              className="p-4 rounded-2xl border border-gray-200 hover:border-black bg-gray-50/60 hover:bg-gray-50 transition-all text-start space-y-2 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-900">
                  {language === 'ar' ? 'سجل المعاملات (CSV / Excel)' : 'Transactions Ledger (CSV)'}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">
                  {language === 'ar' ? `${transactions.length} معاملة مصنفة جاهزة لجداول البيانات` : `${transactions.length} entries for Excel/Sheets`}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Restore Section */}
        <div className="space-y-3 pt-2 border-t border-gray-100">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {language === 'ar' ? 'استعادة من ملف نسخة سابقة (Restore)' : 'Restore from Backup'}
          </h4>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".json"
            className="hidden"
          />

          <div
            onClick={() => fileInputRef.current?.click()}
            className="p-5 border-2 border-dashed border-gray-300 hover:border-black rounded-2xl bg-gray-50/50 hover:bg-gray-50 transition-all text-center cursor-pointer space-y-2"
          >
            <Upload className="w-6 h-6 text-gray-500 mx-auto" />
            <div className="text-xs font-bold text-gray-800">
              {language === 'ar' ? 'انقر لتحديد ملف النسخة الاحتياطية (JSON)' : 'Click to select JSON backup file'}
            </div>
            <p className="text-[11px] text-gray-400">
              {language === 'ar' ? 'سيتم تحديث وتعبئة كافة البيانات المحفوظة في التطبيق فوراً' : 'Will update local storage and dashboard state immediately'}
            </p>
          </div>
        </div>

        {/* Security Note */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-2 text-[11px] text-slate-600">
          <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <span>
            {language === 'ar'
              ? 'تخزن جميع البيانات محلياً على متصفحك بشكل آمن وخاص. لا يتم إرسال أرقامك المالية لأي خوادم خارجية.'
              : 'All your financial figures are saved privately on your local browser.'}
          </span>
        </div>
      </div>
    </div>
  );
};
