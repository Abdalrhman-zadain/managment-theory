export type ThirdCategory = 'personal' | 'obligations' | 'investment';

export type CurrencyCode = 'JOD' | 'USD' | 'SAR' | 'AED' | 'KWD' | 'EGP' | 'EUR' | 'GBP';

export interface CurrencyInfo {
  code: CurrencyCode;
  symbolAr: string;
  symbolEn: string;
  nameAr: string;
  nameEn: string;
  rateToUSD: number; // for reference/conversions
}

export interface IncomeSource {
  id: string;
  title: string;
  amount: number;
  date: string;
  recurring: 'monthly' | 'one-time' | 'weekly';
  notes?: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  third: ThirdCategory;
  category: string;
  subCategory?: string;
  notes?: string;
  isRecurring?: boolean;
}

export interface InvestmentAsset {
  id: string;
  name: string;
  assetType: 'stocks' | 'real_estate' | 'business' | 'gold' | 'crypto' | 'index_funds' | 'savings_yield';
  investedAmount: number;
  currentValue: number;
  monthlyCashFlow: number; // income generated (Rule #2)
  dateStarted: string;
  yieldPercent: number;
}

export interface ObligationItem {
  id: string;
  name: string;
  category: 'rent' | 'bills' | 'loan' | 'installments' | 'family_support' | 'insurance';
  allocatedMonthly: number;
  actualPaid: number;
  remainingDebtTotal?: number;
  dueDate?: string;
  status: 'paid' | 'pending' | 'surplus';
}

export interface RuleCheckStatus {
  id: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  iconName: string;
  isCompliant: boolean;
  statusTextAr: string;
  statusTextEn: string;
  actionRecommendationAr: string;
  actionRecommendationEn: string;
}
