import { IncomeSource, Transaction, InvestmentAsset, ObligationItem } from '../types';

export const INITIAL_INCOME_SOURCES: IncomeSource[] = [
  {
    id: 'inc-1',
    title: 'الراتب الأساسي (Monthly Base Salary)',
    amount: 350,
    date: new Date().toISOString().split('T')[0],
    recurring: 'monthly',
    notes: 'الراتب الشهري الأساسي (مثال الإنفوجرافيك: 350 دينار)',
  },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  // Personal (Target budget: ~116.66)
  {
    id: 'tx-1',
    title: 'مشتريات بقالة وتموين الأسبوع (Groceries)',
    amount: 32.50,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'personal',
    category: 'food',
    notes: 'طعام ومستلزمات البيت',
  },
  {
    id: 'tx-2',
    title: 'لقاء قهوة وتطوير كتب (Coffee & Cafe)',
    amount: 8.50,
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'personal',
    category: 'food',
  },
  {
    id: 'tx-3',
    title: 'اشتراك منصة تعليمية وكتب (Education & Hobbies)',
    amount: 14.00,
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'personal',
    category: 'hobbies',
  },
  {
    id: 'tx-4',
    title: 'ملابس صيفية أساسية (Clothing)',
    amount: 25.00,
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'personal',
    category: 'clothing',
  },

  // Obligations (Target budget: ~116.67)
  {
    id: 'tx-5',
    title: 'مساهمة إيجار السكن (Rent share)',
    amount: 60.00,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'obligations',
    category: 'rent',
  },
  {
    id: 'tx-6',
    title: 'فاتورة الكهرباء والماء والإنترنت (Utilities)',
    amount: 22.00,
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'obligations',
    category: 'utilities',
  },
  {
    id: 'tx-7',
    title: 'سداد قسط ديون مبكر (Debt Snowball Paydown)',
    amount: 18.00,
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'obligations',
    category: 'loans',
    notes: 'تطبيق القاعدة 4: توجيه الفائض لسداد الديون سريعاً',
  },

  // Investment (Target budget: ~116.67)
  {
    id: 'tx-8',
    title: 'شراء حصة في صندوق مؤشرات نمو (S&P/Global ETF)',
    amount: 60.00,
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'investment',
    category: 'index_funds',
    notes: 'شراء أصول شهرية بانتظام (DCA)',
  },
  {
    id: 'tx-9',
    title: 'إيداع في صندوق ريت عقاري ذو توزيعات (REIT Dividend)',
    amount: 36.67,
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'investment',
    category: 'real_estate',
  },
  {
    id: 'tx-10',
    title: 'شراء جرام ذهب ادخاري (Gold Hedge)',
    amount: 20.00,
    date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    third: 'investment',
    category: 'gold',
  },
];

export const INITIAL_OBLIGATIONS: ObligationItem[] = [
  {
    id: 'obl-1',
    name: 'حصة إيجار السكن (Monthly Rent)',
    category: 'rent',
    allocatedMonthly: 60.00,
    actualPaid: 60.00,
    status: 'paid',
  },
  {
    id: 'obl-2',
    name: 'فواتير الطاقة والمياه والإنترنت (Utilities)',
    category: 'bills',
    allocatedMonthly: 25.00,
    actualPaid: 22.00,
    status: 'paid',
  },
  {
    id: 'obl-3',
    name: 'قسط قرض شخصي متبقي (Personal Loan Payoff)',
    category: 'loan',
    allocatedMonthly: 20.00,
    actualPaid: 18.00,
    remainingDebtTotal: 340.00,
    status: 'paid',
  },
  {
    id: 'obl-4',
    name: 'صندوق طوارئ وفائض التزامات (Obligation Buffer)',
    category: 'insurance',
    allocatedMonthly: 11.67,
    actualPaid: 0.00,
    status: 'surplus',
  },
];

export const INITIAL_INVESTMENTS: InvestmentAsset[] = [
  {
    id: 'ast-1',
    name: 'صناديق المؤشرات العالمية (Global Index Fund / ETF)',
    assetType: 'index_funds',
    investedAmount: 1420.00,
    currentValue: 1610.00,
    monthlyCashFlow: 8.50,
    dateStarted: '2024-01-15',
    yieldPercent: 13.3,
  },
  {
    id: 'ast-2',
    name: 'صندوق عقاري مدر للدخل الشهري (Real Estate REIT)',
    assetType: 'real_estate',
    investedAmount: 950.00,
    currentValue: 1040.00,
    monthlyCashFlow: 6.20,
    dateStarted: '2024-05-10',
    yieldPercent: 9.4,
  },
  {
    id: 'ast-3',
    name: 'سبائك ذهب تحوطية (Gold Bullion Reserve)',
    assetType: 'gold',
    investedAmount: 480.00,
    currentValue: 535.00,
    monthlyCashFlow: 0.00,
    dateStarted: '2024-03-01',
    yieldPercent: 11.4,
  },
  {
    id: 'ast-4',
    name: 'حصة في متجر إلكتروني مصغر (Micro E-commerce Venture)',
    assetType: 'business',
    investedAmount: 600.00,
    currentValue: 780.00,
    monthlyCashFlow: 35.00,
    dateStarted: '2024-08-01',
    yieldPercent: 30.0,
  },
];
