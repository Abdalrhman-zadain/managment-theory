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

export type DebtStrategy = 'snowball' | 'avalanche';

export interface DebtItem {
  id: string;
  name: string;
  totalBalance: number;
  currentBalance: number;
  interestRate: number; // annual % (e.g. 5.5)
  minimumPayment: number;
  dueDateDay?: number; // 1-31
  creditor?: string;
  notes?: string;
  dateCreated: string;
}

export interface PersonalSubBudget {
  id: string;
  categoryKey: string; // e.g., 'food', 'clothing', 'hobbies', 'entertainment', 'travel', 'other'
  customName?: string;
  monthlyCap: number;
}

export interface RecurringBill {
  id: string;
  name: string;
  amount: number;
  dueDay: number; // 1-31
  category: 'rent' | 'utilities' | 'loans' | 'installments' | 'family' | 'insurance' | 'subscription';
  isPaid: boolean;
  paidDate?: string;
  autoPay?: boolean;
  notes?: string;
}

export type SmartGoalCategory = 
  | 'emergency_fund' 
  | 'debt_freedom' 
  | 'investment_asset' 
  | 'passive_income' 
  | 'skill_development' 
  | 'major_purchase';

export interface SmartGoal {
  id: string;
  title: string;
  // S - Specific
  specificGoal: string;
  category: SmartGoalCategory;
  thirdVault: ThirdCategory | 'general';
  
  // M - Measurable
  targetAmount: number;
  currentAmount: number;
  unitLabel?: string; // e.g. JOD / shares / %
  
  // A - Achievable
  monthlyContribution: number;
  achievablePlan: string;
  
  // R - Relevant (Realistic)
  relevanceRationale: string;
  ruleAlignment: number; // 1 to 6 (Rule #1, #2, #3, #4, #5, #6)
  
  // T - Time-Bound
  startDate: string;
  targetDeadline: string; // YYYY-MM-DD
  
  // Status
  isCompleted: boolean;
  completedDate?: string;
}

// 12 Key Aspects of Life (Life Wheel & Holistic Domains)
export type LifeDomainKey = 
  | 'health_wellness'
  | 'career_education'
  | 'relationships_family'
  | 'financial_stability'
  | 'personal_development'
  | 'spirituality_religion'
  | 'social_community'
  | 'home_lifestyle'
  | 'travel_adventure'
  | 'technology_digital'
  | 'legal_legacy'
  | 'environmental_stewardship';

export interface LifeDomainAssessment {
  domain: LifeDomainKey;
  satisfactionScore: number; // 1 to 10
  priorityLevel: 'high' | 'medium' | 'low';
  currentStatusNote: string;
}

export interface HolisticLifeGoal {
  id: string;
  domain: LifeDomainKey;
  title: string;
  description: string;
  actionSteps: string[];
  financialCostMonthly: number;
  linkedThird: ThirdCategory | 'none';
  targetDate?: string;
  isCompleted: boolean;
  satisfactionImpact: number; // +1 to +3
  keyBenefits?: string;
}

export interface ZakatCalculationInput {
  cashInHand: number;
  bankBalances: number;
  stocksTradingValue: number;
  goldSilverValue: number;
  businessGoods: number;
  receivablesLoansOwed: number;
  deductibleImmediateDebts: number;
  goldPricePerGram: number; // For Nisab calculation (85g gold)
  silverPricePerGram: number; // (595g silver)
  nisabStandard: 'gold' | 'silver';
}

export interface FirePlanningInput {
  currentInvestedAssets: number;
  monthlyInvestment: number;
  annualReturnRate: number; // in %
  annualInflationRate: number; // in %
  safeWithdrawalRate: number; // in % (usually 3.5% or 4%)
  desiredMonthlySpend: number;
  fireType: 'lean' | 'standard' | 'fat' | 'coast';
}

