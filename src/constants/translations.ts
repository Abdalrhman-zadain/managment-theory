export const TRANSLATIONS = {
  ar: {
    appTitle: 'نظام الأثلاث',
    appSubtitle: 'من العجز إلى الاستقرار والوفرة المالية',
    tagline: 'أي دخل يدخل لك يُقسم فوراً إلى ثلاثة أثلاث متساوية',
    goldenQuote: 'لا تعمل من أجل المال، اجعل المال والأصول تعمل من أجلك.',
    callToActionBanner: 'ابدأ من اليوم، بخطوة صغيرة والتزم بها... وستتغير حياتك للأفضل.',
    
    // Navigation & Tabs
    dashboardTab: 'لوحة التحكم والميزانية',
    incomeSplitterTab: 'حاسبة وتقسيم الدخل',
    personalVaultTab: '⅓ الشخصي',
    obligationsVaultTab: '⅓ الالتزامات والديون',
    investmentVaultTab: '⅓ الاستثمار والأصول',
    rulesGuardianTab: 'حارس القواعد الـ 6',
    simulatorTab: 'محاكي الثروة (2-4 سنوات)',
    transactionsTab: 'سجل العمليات',
    devSpecTab: 'مواصفات Prisma & NestJS',

    // The 3 Thirds
    personal: {
      title: '⅓ الشخصي',
      subtitle: 'مصاريف المعيشة والراحة',
      slogan: 'استمتع بحياتك بوعي',
      description: 'أكل - شرب - ملابس - ترفيه - سفر - هوايات...',
      budgetLabel: 'المخصص المتاح',
      spentLabel: 'المصروف الفعلي',
      remainingLabel: 'المتبقي للصرف',
      burnRate: 'معدل الاستهلاك',
      categories: {
        food: 'أكل وشرب ومقاهي',
        clothing: 'ملابس ومظهر',
        entertainment: 'ترفيه واشتراكات',
        travel: 'سفر وعطلات',
        hobbies: 'هوايات وتطوير شخصي',
        other: 'متفرقات شخصية',
      }
    },
    obligations: {
      title: '⅓ الالتزامات',
      subtitle: 'لتغطية النفقات الأساسية',
      slogan: 'استقرار اليوم = راحة الغد',
      description: 'إيجار - فواتير - أقساط - ديون (يُمنع استخدامه لغير هذه الأغراض)',
      budgetLabel: 'مخصص الالتزامات',
      paidLabel: 'المدفوع للالتزامات',
      surplusLabel: 'فائض الالتزامات (مخصص تسديد ديون / طوارئ)',
      debtClearedProgress: 'نسبة التخلص من الديون',
      ruleNotice: 'تنبيه القاعدة 4: الفائض لا يتحول لمصاريف شخصية أبداً، بل لتسريع سداد الديون وبناء صندوق الأمان.',
      categories: {
        rent: 'إيجار السكن',
        utilities: 'فواتير وكهرباء وماء وإنترنت',
        loans: 'أقساط وقروض بنكية',
        installments: 'أقساط سلع وأجهزة',
        family: 'التزامات أسرية ودعم',
        insurance: 'تأمين وصيانة دورية',
      }
    },
    investment: {
      title: '⅓ الاستثمار',
      subtitle: 'لبناء الأصول والمستقبل',
      slogan: 'ادفع لنفسك أولاً',
      description: 'لا يُصرف إلا في استثمار يدر دخلاً إضافياً وأصولاً منتجة',
      budgetLabel: 'مخصص الاستثمار الشهري',
      investedLabel: 'إجمالي المحفظة الحالية',
      cashFlowLabel: 'التدفق المالي الشهري الناتج (Passive Income)',
      ruleNotice: 'تنبيه القاعدة 2: الحساب مقفل تماماً لأي شراء استهلاكي. المال هنا يبني أصولك فقط.',
      categories: {
        stocks: 'أسهم وتوزيعات أرباح',
        index_funds: 'صناديق المؤشرات ETF',
        real_estate: 'صناديق ريت العقارية وأصول',
        business: 'مشروع تجاري ودخل جانبي',
        gold: 'ذهب وأصول تحوط',
        crypto: 'أصول رقمية',
        savings_yield: 'وديعة أو مرابحة عوائد',
      }
    },

    // Metrics & Headers
    totalMonthlyIncome: 'إجمالي الدخل الشهري',
    monthlySalaryExample: 'مثال تطبيقي: راتب 350 دينار',
    allocatedPerThird: 'حصة كل ثلث (33.33%)',
    quickAddIncome: 'إضافة دخل جديد',
    quickAddExpense: 'تسجيل عملية جديدة',
    systemHealthScore: 'مؤشر الانضباط المالي بالنظام',
    systemHealthHealthy: 'ممتاز - ملتزم بنظام الأثلاث',
    systemHealthWarning: 'تنبيه - تجاوز في أحد الأثلاث',
    systemHealthDanger: 'خطر - خلط بين الحسابات',

    // Rules
    rulesSectionTitle: 'القواعد الرئيسية للنجاح في نظام الأثلاث',
    rulesList: [
      {
        id: 1,
        title: 'افصل الحسابات ولا تخلط بينها',
        desc: 'تعامل مع دخلك كـ 3 حسابات أو محافظ مستقلة تماماً لا تتداخل.',
      },
      {
        id: 2,
        title: 'لا تمسس حساب الاستثمار',
        desc: 'لا يخرج منه أي مبلغ إلا لاستثمار حقيقي يدر دخلاً وأصولاً تنمو.',
      },
      {
        id: 3,
        title: 'اعتبر أن مالك المتاح للصرف هو الثلث الشخصي فقط',
        desc: 'إذا نفذ ثلثك الشخصي، قلل مصاريفك فوراً ولا تسحب من الالتزامات أو الاستثمار.',
      },
      {
        id: 4,
        title: 'فائض الالتزامات لا يتحول لمصاريف شخصية',
        desc: 'تراكم الفائض يُستخدم فقط لتسديد الديون مبكراً وتقليل الأقساط.',
      },
      {
        id: 5,
        title: 'عند زيادة دخلك، أعد التقسيم من جديد',
        desc: 'كلما زاد دخلك ارتفع مستوى معيشتك واستثمارك معاً بتوازن رياضي.',
      },
      {
        id: 6,
        title: 'الصبر والانضباط سر النجاح',
        desc: 'التغيير الحقيقي وتراكم الثروة يحتاج من سنتين إلى أربع سنوات.',
      }
    ],

    // Why it works
    whyItWorksTitle: 'لماذا يعمل هذا النظام؟',
    benefits: [
      'يجعلك تعيش دون عجز مالي',
      'يبني لك أصولاً ودخلاً إضافياً مستمراً',
      'يساعدك على التخلص الجذري من الديون',
      'يرفع مستوى معيشتك مع الوقت بأمان تام'
    ],

    // Simulator
    simulatorTitle: 'محاكي تراكم الثروة ونمو الأصول',
    simulatorSubtitle: 'شاهد كيف يبني ثلث الاستثمار (33.3%) ثروتك خلال 1 إلى 10 سنوات عند استثماره بعائد سنوي مركب',
    expectedReturnRate: 'معدل العائد السنوي المتوقع المتوازن (%):',
    projectionPeriod: 'فترة المحاكاة (سنوات):',
    projectedWealth: 'القيمة التراكمية المتوقعة للأصول',
    passiveIncomeGenerated: 'الدخل الشهري الإضافي المقدر',
    totalInvestedCapital: 'إجمالي رأس المال المدخر',
    compoundGrowthProfit: 'أرباح النمو المركب الإضافية',

    // Modals & Forms
    addTransactionTitle: 'تسجيل عملية جديدة',
    editTransactionTitle: 'تعديل العملية',
    titleField: 'الوصف / اسم المعاملة',
    amountField: 'المبلغ',
    selectThirdField: 'توجيه العملية للثلث المناسب',
    selectCategoryField: 'التصنيف',
    dateField: 'التاريخ',
    notesField: 'ملاحظات إضافية',
    saveBtn: 'حفظ وتحديث الميزانية',
    cancelBtn: 'إلغاء',
    deleteBtn: 'حذف',
    searchPlaceholder: 'بحث في المعاملات...',
    allThirds: 'جميع الأثلاث',
    resetDemoData: 'إعادة ضبط البيانات النموذجية',

    // Developer Architecture Spec
    devSpecTitle: 'مواصفات التطوير (NestJS + Prisma + Next.js)',
    devSpecSubtitle: 'بنية جاهزة للنسخ لتطبيق نظام الأثلاث في مشروعك Full-Stack',
    prismaSchemaTab: 'Prisma Schema (PostgreSQL)',
    nestDtoTab: 'NestJS Architecture & DTOs',
    nextIntegrationTab: 'Next.js Frontend Client Code',
  },
  en: {
    appTitle: 'Rule of Thirds',
    appSubtitle: 'From Deficit to Stability & Financial Abundance',
    tagline: 'Any incoming income is immediately split into three equal thirds',
    goldenQuote: "Don't work for money, make money and assets work for you.",
    callToActionBanner: 'Start today with a small step and stay committed... your life will transform for the better.',
    
    // Navigation & Tabs
    dashboardTab: 'Dashboard & Overview',
    incomeSplitterTab: 'Income Splitter & Calculator',
    personalVaultTab: '⅓ Personal Vault',
    obligationsVaultTab: '⅓ Obligations & Debt',
    investmentVaultTab: '⅓ Investments & Assets',
    rulesGuardianTab: '6 Golden Rules Guardian',
    simulatorTab: 'Wealth Simulator (2-4 Yrs)',
    transactionsTab: 'Transactions Ledger',
    devSpecTab: 'Prisma & NestJS Architecture',

    // The 3 Thirds
    personal: {
      title: '⅓ Personal',
      subtitle: 'Living Expenses & Lifestyle',
      slogan: 'Enjoy your life mindfully',
      description: 'Food - Drinks - Clothing - Fun - Travel - Hobbies...',
      budgetLabel: 'Allocated Budget',
      spentLabel: 'Actual Spent',
      remainingLabel: 'Remaining Allowance',
      burnRate: 'Burn Rate',
      categories: {
        food: 'Food & Dining & Cafes',
        clothing: 'Clothes & Style',
        entertainment: 'Entertainment & Subs',
        travel: 'Travel & Holidays',
        hobbies: 'Hobbies & Self-dev',
        other: 'Personal Misc',
      }
    },
    obligations: {
      title: '⅓ Obligations',
      subtitle: 'Essential Fixed Commitments',
      slogan: 'Today’s stability = Tomorrow’s peace',
      description: 'Rent - Utilities - Loans - Debt (strictly reserved)',
      budgetLabel: 'Obligation Budget',
      paidLabel: 'Total Paid',
      surplusLabel: 'Obligations Surplus (Debt Snowball)',
      debtClearedProgress: 'Debt Payoff Progress',
      ruleNotice: 'Rule 4 Alert: Surplus is strictly prohibited from turning into personal spending. Roll it into debt payoff or emergency reserves.',
      categories: {
        rent: 'Rent & Housing',
        utilities: 'Electricity, Water & Internet',
        loans: 'Bank Loans & Cards',
        installments: 'Equipment & Appliance Installments',
        family: 'Family Support',
        insurance: 'Insurance & Maintenance',
      }
    },
    investment: {
      title: '⅓ Investment',
      subtitle: 'Building Wealth & Future Assets',
      slogan: 'Pay yourself first',
      description: 'Never spent except in assets producing additional cash flow',
      budgetLabel: 'Monthly Investment Allotment',
      investedLabel: 'Current Portfolio Value',
      cashFlowLabel: 'Monthly Generated Passive Cash Flow',
      ruleNotice: 'Rule 2 Alert: Account is locked for consumer spending. Capital here works to compound assets.',
      categories: {
        stocks: 'Dividend & Growth Stocks',
        index_funds: 'Index Funds & ETFs',
        real_estate: 'Real Estate & REITs',
        business: 'Side Business & Ventures',
        gold: 'Gold & Hedge Assets',
        crypto: 'Digital Assets',
        savings_yield: 'High-Yield Deposit',
      }
    },

    // Metrics & Headers
    totalMonthlyIncome: 'Total Monthly Income',
    monthlySalaryExample: 'Practical Example: 350 JOD Salary',
    allocatedPerThird: 'Per-Third Allocation (33.33%)',
    quickAddIncome: 'Add Income Stream',
    quickAddExpense: 'Log Transaction',
    systemHealthScore: 'Rule of Thirds Compliance',
    systemHealthHealthy: 'Excellent - Adhering to the 3 Thirds',
    systemHealthWarning: 'Caution - One bucket exceeded limit',
    systemHealthDanger: 'Warning - Account mingling detected',

    // Rules
    rulesSectionTitle: 'The 6 Core Rules for Success in the Rule of Thirds',
    rulesList: [
      {
        id: 1,
        title: 'Separate accounts and never mix them',
        desc: 'Treat your income as 3 distinct, non-overlapping accounts/vaults.',
      },
      {
        id: 2,
        title: 'Never touch the investment account',
        desc: 'No money leaves this account except for income-generating assets.',
      },
      {
        id: 3,
        title: 'Your only spendable discretionary cash is the Personal Third',
        desc: 'If your personal third runs out, cut expenses immediately without borrowing from other thirds.',
      },
      {
        id: 4,
        title: 'Obligations surplus never becomes personal spending',
        desc: 'Accumulated surplus must be used to eliminate debts and reduce obligations.',
      },
      {
        id: 5,
        title: 'When income increases, recalculate the split immediately',
        desc: 'As your income rises, both your lifestyle and investments grow in mathematical harmony.',
      },
      {
        id: 6,
        title: 'Patience and discipline are the key to success',
        desc: 'True wealth accumulation and compounding takes between 2 to 4 years of consistency.',
      }
    ],

    // Why it works
    whyItWorksTitle: 'Why Does This System Work?',
    benefits: [
      'Eliminates monthly financial deficits',
      'Builds real assets and extra passive income',
      'Rapidly frees you from recurring debt traps',
      'Steadily and safely upgrades your standard of living'
    ],

    // Simulator
    simulatorTitle: 'Wealth & Asset Compounding Simulator',
    simulatorSubtitle: 'See how allocating 1/3 (33.3%) to investments compounds your net worth over 1 to 10 years with compounding returns',
    expectedReturnRate: 'Expected Annual Return Rate (%):',
    projectionPeriod: 'Projection Horizon (Years):',
    projectedWealth: 'Projected Total Asset Value',
    passiveIncomeGenerated: 'Estimated Monthly Passive Cash Flow',
    totalInvestedCapital: 'Total Invested Principal',
    compoundGrowthProfit: 'Compounded Growth Return',

    // Modals & Forms
    addTransactionTitle: 'Log New Transaction',
    editTransactionTitle: 'Edit Transaction',
    titleField: 'Description / Payee',
    amountField: 'Amount',
    selectThirdField: 'Target Third / Bucket',
    selectCategoryField: 'Category',
    dateField: 'Date',
    notesField: 'Additional Notes',
    saveBtn: 'Save & Update Budget',
    cancelBtn: 'Cancel',
    deleteBtn: 'Delete',
    searchPlaceholder: 'Search transactions...',
    allThirds: 'All Thirds',
    resetDemoData: 'Reset to Infographic Example Data',

    // Developer Architecture Spec
    devSpecTitle: 'Architecture Specs (NestJS + Prisma + Next.js)',
    devSpecSubtitle: 'Copy-pasteable production-ready backend and data models for your full-stack app',
    prismaSchemaTab: 'Prisma Schema (PostgreSQL)',
    nestDtoTab: 'NestJS Architecture & DTOs',
    nextIntegrationTab: 'Next.js Frontend Client Code',
  }
};
