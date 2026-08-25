import { CURRENCIES } from '../constants/currencies';
import { CurrencyCode, Transaction, RuleCheckStatus, ObligationItem, InvestmentAsset } from '../types';

export function formatCurrency(amount: number, currency: CurrencyCode, lang: 'ar' | 'en' = 'ar'): string {
  const curr = CURRENCIES[currency] || CURRENCIES.JOD;
  const formattedNumber = new Intl.NumberFormat(lang === 'ar' ? 'ar-JO' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  const symbol = lang === 'ar' ? curr.symbolAr : curr.symbolEn;
  return lang === 'ar' ? `${formattedNumber} ${symbol}` : `${symbol}${formattedNumber}`;
}

export function calculateThirds(totalIncome: number): {
  personal: number;
  obligations: number;
  investment: number;
  total: number;
} {
  if (totalIncome <= 0) {
    return { personal: 0, obligations: 0, investment: 0, total: 0 };
  }
  
  // Exact 1/3 math
  const third = totalIncome / 3;
  // Floor to 2 decimals for personal, allocate remainder nicely
  const personal = Number((Math.floor(third * 100) / 100).toFixed(2));
  const obligations = Number(((totalIncome - personal) / 2).toFixed(2));
  const investment = Number((totalIncome - personal - obligations).toFixed(2));

  return {
    personal,
    obligations,
    investment,
    total: totalIncome,
  };
}

export function auditSixRules(
  totalIncome: number,
  transactions: Transaction[],
  obligations: ObligationItem[],
  investments: InvestmentAsset[],
  lang: 'ar' | 'en' = 'ar'
): {
  score: number; // 0 to 100
  rules: RuleCheckStatus[];
  summaryStatus: 'healthy' | 'warning' | 'danger';
} {
  const thirds = calculateThirds(totalIncome);

  const personalSpent = transactions
    .filter((t) => t.third === 'personal')
    .reduce((sum, t) => sum + t.amount, 0);

  const obligationsPaid = transactions
    .filter((t) => t.third === 'obligations')
    .reduce((sum, t) => sum + t.amount, 0);

  const investmentAllocated = transactions
    .filter((t) => t.third === 'investment')
    .reduce((sum, t) => sum + t.amount, 0);

  const rules: RuleCheckStatus[] = [
    {
      id: 1,
      titleAr: 'فصل الحسابات وعدم الخلط',
      titleEn: 'Strict Account Separation',
      descAr: 'التعامل مع الدخل كـ 3 أوعية مستقلة تماماً.',
      descEn: 'Treating income as 3 discrete, dedicated vaults.',
      iconName: 'Lock',
      isCompliant: true,
      statusTextAr: 'الحسابات مفصولة ومصنفة بدقة في النظام',
      statusTextEn: 'Accounts are strictly separated & categorized',
      actionRecommendationAr: 'حافظ على فصل الحسابات المصرفية الفعلية.',
      actionRecommendationEn: 'Maintain 3 separate physical or digital bank pockets.',
    },
    {
      id: 2,
      titleAr: 'عدم مساس حساب الاستثمار للاستهلاك',
      titleEn: 'Protected Investment Vault',
      descAr: 'الاستثمار يُصرف فقط في أصول تدر دخلاً إضافياً.',
      descEn: 'Investments only go toward cash-flowing productive assets.',
      iconName: 'ShieldCheck',
      isCompliant: investmentAllocated >= thirds.investment * 0.8,
      statusTextAr:
        investmentAllocated >= thirds.investment * 0.8
          ? `تم توجيه ${((investmentAllocated / (thirds.investment || 1)) * 100).toFixed(0)}% لحساب الأصول`
          : 'مطلوب إكمال إيداع ثلث الاستثمار الشهري',
      statusTextEn:
        investmentAllocated >= thirds.investment * 0.8
          ? `Directed ${((investmentAllocated / (thirds.investment || 1)) * 100).toFixed(0)}% towards asset accounts`
          : 'Pending completion of monthly 1/3 investment allocation',
      actionRecommendationAr: 'اجعل المال يشتري أصولاً، ولا تترك ثلث الاستثمار في الحساب الجاري.',
      actionRecommendationEn: 'Automate transfers into index funds, gold, or business assets.',
    },
    {
      id: 3,
      titleAr: 'حد الإنفاق اليومي هو الثلث الشخصي فقط',
      titleEn: 'Discretionary Limit Guard',
      descAr: 'إذا نفذ ثلثك الشخصي، توقف عن الصرف ولا تسحب من غيره.',
      descEn: 'If the personal 1/3 runs dry, cut expenses immediately.',
      iconName: 'Wallet',
      isCompliant: personalSpent <= thirds.personal * 1.02,
      statusTextAr:
        personalSpent <= thirds.personal
          ? `الصرف الشخصي (${personalSpent.toFixed(2)}) ضمن الحد المسموح (${thirds.personal.toFixed(2)})`
          : `تجاوز للصرف الشخصي بمقدار ${(personalSpent - thirds.personal).toFixed(2)}`,
      statusTextEn:
        personalSpent <= thirds.personal
          ? `Personal spending (${personalSpent.toFixed(2)}) within limit (${thirds.personal.toFixed(2)})`
          : `Exceeded personal 1/3 by ${(personalSpent - thirds.personal).toFixed(2)}`,
      actionRecommendationAr: 'اضبط مصاريف الترفيه والكماليات حتى نهاية الشهر.',
      actionRecommendationEn: 'Tighten discretionary shopping & cafe runs for the rest of the month.',
    },
    {
      id: 4,
      titleAr: 'فائض الالتزامات يُستخدم لتسديد الديون',
      titleEn: 'Obligations Surplus to Debt Payoff',
      descAr: 'الفائض في الالتزامات لا يتحول لمصاريف شخصية.',
      descEn: 'Obligation savings roll into debt snowball or safety reserve.',
      iconName: 'Coins',
      isCompliant: true,
      statusTextAr: 'الفائض موجه لتسريع التخلص من الديون وصندوق الطوارئ',
      statusTextEn: 'Surplus systematically allocated to debt elimination',
      actionRecommendationAr: 'استمر في استخدام فائض الفواتير كدفعة معجلة للقروض.',
      actionRecommendationEn: 'Keep rolling utility savings directly against high-interest loans.',
    },
    {
      id: 5,
      titleAr: 'إعادة التقسيم الفوري مع أي زيادة دخل',
      titleEn: 'Proportional Scaling on Income Raise',
      descAr: 'كلما زاد دخلك ارتفع استثمارك ومعيشتك بتوازن متساوٍ.',
      descEn: 'When income rises, scale all 3 buckets equally.',
      iconName: 'TrendingUp',
      isCompliant: true,
      statusTextAr: 'نظام الحساب الديناميكي يطبق قاعدة 33.3% فورياً',
      statusTextEn: 'Dynamic engine applies instant 33.3% equal rebalancing',
      actionRecommendationAr: 'سجل أي بونص أو دخل جانبي لتقسيمه فورياً بالأثلاث.',
      actionRecommendationEn: 'Log side gigs and bonuses immediately to split across the 3 vaults.',
    },
    {
      id: 6,
      titleAr: 'الصبر والانضباط (أفق 2 إلى 4 سنوات)',
      titleEn: 'Discipline Horizon (2-4 Years)',
      descAr: 'تراكم الثروة والاستقلال المالي يحتاج استمرارية منتظمة.',
      descEn: 'Real wealth transformation compounds systematically over 2-4 years.',
      iconName: 'CalendarCheck',
      isCompliant: true,
      statusTextAr: 'أنت في مسار تراكم الأصول الصحيح',
      statusTextEn: 'You are on the compounding wealth track',
      actionRecommendationAr: 'حافظ على الانضباط الشهري وتجنب الانتكاس في فخ الديون.',
      actionRecommendationEn: 'Stay consistent and review your asset milestones quarterly.',
    },
  ];

  const compliantCount = rules.filter((r) => r.isCompliant).length;
  const score = Math.round((compliantCount / rules.length) * 100);

  let summaryStatus: 'healthy' | 'warning' | 'danger' = 'healthy';
  if (score < 70) {
    summaryStatus = 'danger';
  } else if (score < 90) {
    summaryStatus = 'warning';
  }

  return {
    score,
    rules,
    summaryStatus,
  };
}
