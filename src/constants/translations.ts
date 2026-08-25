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
    debtPlannerTab: 'مخطط تسريع الديون',
    subBudgetsTab: 'الميزانيات الفرعية',
    recurringBillsTab: 'الفواتير والالتزامات',
    rulesGuardianTab: 'حارس القواعد الـ 6',
    simulatorTab: 'محاكي الثروة (2-4 سنوات)',
    transactionsTab: 'سجل العمليات',
    devSpecTab: 'مواصفات Prisma & NestJS',
    financialReportTab: 'تقرير الأداء المالي (PDF)',
    smartGoalsTab: 'الأهداف الذكية SMART',
    lifeDomainsTab: 'أبعاد الحياة الـ 12',
    emergencyRunwayTab: 'محاكي مدرج الطوارئ',
    zakatCharityTab: 'حاسبة الزكاة والصدقات',
    fireCompassTab: 'بوصلة التقاعد والحرية FIRE',

    // 12 Key Aspects of Life (Life Wheel & Holistic Domains)
    lifeDomains: {
      title: 'أبعاد الحياة الـ 12 (12 Key Aspects of Life)',
      subtitle: 'تحديد الأهداف ليس مقتصراً على المال أو العمل؛ بل رؤية شمولية متكاملة لجميع جوانب حياتك وتناغمها مع قيمك وأولوياتك',
      introQuote: 'وضع الأهداف في أبعاد الحياة المختلفة يمنحك الوضوح والتوازن ويمنع إهمال أي جانب حيوي من رحلتك الإنسانية والمالية.',
      tipBanner: 'تذكر: ليس عليك العمل على جميع الأبعاد الـ 12 دفعة واحدة. ابدأ بما هو أكثر إلحاحاً وأهمية في فصلك الحالي من الحياة، وتوسع تدريجياً.',
      balanceScore: 'مؤشر التوازن الشامل (Life Balance Index)',
      totalDomains: '12 بُعداً حياتياً',
      highPriority: 'أولوية عاجلة',
      mediumPriority: 'أولوية متوسطة',
      lowPriority: 'مستقر ومتوازن',
      satisfactionLabel: 'مستوى الرضا الحالي (1-10)',
      addHolisticGoal: 'إضافة هدف حياة متكامل',
      linkedThirdVault: 'ارتباط الهدف المالي بالأثلاث',
      financialCost: 'التكلفة المالية الشهرية',
      actionSteps: 'خطوات العمل التنفيذية',
      allDomains: 'جميع الأبعاد',
      assessmentTab: 'عجلة التقييم والتوازن (Wheel Assessment)',
      goalsTab: 'خريطة أهداف الأبعاد (Domain Goals)',
      filterByDomain: 'تصفية حسب البُعد الحياتي',
      domains: {
        health_wellness: {
          name: 'الصحة والعافية (Health & Wellness)',
          desc: 'اللياقة البدنية، التغذية السليمة، النوم العميق، الفحوصات الدورية، والصحة النفسية.',
          prompt: 'كيف تعتني بجسدك وطاقتك يومياً؟'
        },
        career_education: {
          name: 'المسار المهني والتعليم (Career & Education)',
          desc: 'النمو الوظيفي، الشهادات المهنية، اكتساب مهارات السوق، والتفوق الأكاديمي.',
          prompt: 'ما المهارة أو المنصب القادم الذي تسعى للوصول إليه؟'
        },
        relationships_family: {
          name: 'العلاقات والأسرة (Relationships & Family)',
          desc: 'صلة الرحم، التفاهم الأسري، تربية الأبناء، الصداقات الداعمة، والشراكة العاطفية.',
          prompt: 'كيف تغذي علاقاتك الأكثر أهمية بالمحبة والوقت الجيد؟'
        },
        financial_stability: {
          name: 'الاستقرار المالي (Financial Stability)',
          desc: 'تطبيق نظام الأثلاث، صندوق الطوارئ، التحرر من الديون، وبناء الأصول المنتجة.',
          prompt: 'هل تدير تدفقاتك النقدية وفق خطة محكمة تحميك وتبني ثروتك؟'
        },
        personal_development: {
          name: 'التطوير الذاتي (Personal Development)',
          desc: 'القراءة، إدارة الوقت، الذكاء العاطفي، التفكير النقدي، وتجاوز القيود الفكرية.',
          prompt: 'ما هو الكتاب أو العادة الإيجابية التي ستطور عقليتك هذا الشهر؟'
        },
        spirituality_religion: {
          name: 'الروحانيات والعبادات (Spirituality & Religion)',
          desc: 'الصلة بالله، العبادات اليومية، التفكر، صفاء القلب، والسكينة الروحية.',
          prompt: 'ما هي الورد اليومي والعبادات التي تمنحك السلام الداخلي؟'
        },
        social_community: {
          name: 'الأثر الاجتماعي والعطاء (Social & Community Impact)',
          desc: 'الزكاة والصدقات، العمل التطوعي، خدمة المجتمع، وترك أثر إيجابي في حياة الآخرين.',
          prompt: 'كيف تسهم في تحسين مجتمعك ودعم المحتاجين بخبرتك أو مالك؟'
        },
        home_lifestyle: {
          name: 'المنزل ونمط الحياة (Home & Lifestyle)',
          desc: 'بيئة المعيشة، ترتيب وتنظيم البيت، الهوايات الممتعة، وأسلوب الحياة المريح.',
          prompt: 'كيف تجعل منزلك واحة للراحة والسكينة والإنتاجية؟'
        },
        travel_adventure: {
          name: 'السفر والتجارب (Travel & Adventure)',
          desc: 'استكشاف ثقافات جديدة، رحلات الاستجمام، الطبيعة، وتجارب الحياة التي تصنع الذكريات.',
          prompt: 'ما هي الوجهة أو التجربة التي تتطلع لعيشها قريباً؟'
        },
        technology_digital: {
          name: 'التقنية والحياة الرقمية (Technology & Digital Life)',
          desc: 'التوازن الرقمي (Digital Detox)، أدوات الإنتاجية، أمان البيانات، والاستفادة من الذكاء الاصطناعي.',
          prompt: 'هل تخدمك التكنولوجيا أم تشتتك عن أهدافك الحقيقية؟'
        },
        legal_legacy: {
          name: 'التخطيط القانوني والإرث (Legal & Legacy Planning)',
          desc: 'الوصية، توثيق الحقوق والديون، التأمين المناسب، وبناء إرث قيمي ومالي مستدام.',
          prompt: 'هل وثقت حقوقك ومسؤولياتك لحماية مستقبلك وأسرتك؟'
        },
        environmental_stewardship: {
          name: 'الاستدامة والبيئة (Environmental Stewardship)',
          desc: 'الترشيد في الاستهلاك، تقليل الهدر، الحفاظ على الموارد الطبيعية، وعادات العيش المستدام.',
          prompt: 'كيف تحد من الاستهلاك غير المبرر وتحمي بيئتك ومواردك؟'
        }
      }
    },

    // SMART Goals Framework Translations
    smartGoals: {
      title: 'محرك الأهداف المالية الذكية (SMART Goals Engine)',
      subtitle: 'صياغة أهداف محددة، قابلة للقياس، واقعية، مرتبطة بقواعد الأثلاث، ومقيدة بمدى زمني دقيق',
      frameworkBannerTitle: 'خماسية إطار SMART للأهداف المالية الناجحة',
      frameworkBannerSubtitle: 'باتباع هذا النهج المنظم ستعزز دافعيتك، تتابع تقدمك، وتضاعف فرص نجاحك المالي بشكل حاسم',
      s_specific: 'محدد (Specific)',
      s_desc: 'ما الذي نريد تحقيقه بالضبط؟ هدف واضح، محدد، ومركّز بلا أي غموض.',
      m_measurable: 'قابل للقياس (Measurable)',
      m_desc: 'كيف سنعرف أننا حققنا الهدف؟ مؤشرات كمية، أرقام، ونسب مئوية يمكن تتبعها بدقة.',
      a_achievable: 'قابل للتحقيق (Achievable)',
      a_desc: 'هل الهدف واقعي؟ خطة ادخار/استثمار شهرية ممكنة وضمن قدرة ميزانيتك.',
      r_relevant: 'مرتبط وواقعي (Realistic & Relevant)',
      r_desc: 'هل ينسجم الهدف مع توجهك المالي وقواعد الأثلاث الست لبناء الحرية المالية؟',
      t_timebound: 'محدد بمدى زمني (Time-Bound)',
      t_desc: 'متى يجب أن يتحقق الهدف؟ موعد نهائي حاسم يمنع التسويف ويقود الانضباط.',
      totalGoals: 'إجمالي الأهداف',
      activeGoals: 'قيد التنفيذ',
      completedGoals: 'مكتملة بنجاح',
      overallProgress: 'متوسط الإنجاز العام',
      addGoalBtn: 'صياغة هدف مالي ذكي',
      quickDeposit: 'تسجيل دفعة إنجاز',
      markCompleted: 'تم تحقيق الهدف بنجاح!',
      filterAll: 'جميع الأهداف',
      filterActive: 'قيد الإنجاز',
      filterCompleted: 'المنجزة',
      targetAmountLabel: 'المستهدف الرقمي (Measurable)',
      currentAmountLabel: 'المحقق حتى الآن',
      monthlyPaceLabel: 'الاستقطاع الشهري المخصص (Achievable)',
      rationaleLabel: 'الارتباط بقواعد الأثلاث (Relevant)',
      deadlineLabel: 'تاريخ الاستحقاق النهائي (Time-Bound)',
      statusOnTrack: 'على المسار الصحيح',
      statusAhead: 'متقدم عن الجدول المخطط',
      statusOverdue: 'تجاوز التاريخ المستهدف',
      statusCompleted: 'هدف مكتمل بنجاح',
      estimatedMonthsLeft: 'المدة التقديرية للاكتمال بالوتيرة الحالية:',
      ruleAlignmentBadge: 'مدعوم بالقاعدة رقم',
    },

    // Debt Planner Translations
    debtPlanner: {
      title: 'مخطط تسريع سداد وتصفية الديون',
      subtitle: 'تطبيق عملي للقاعدة 4: توجيه فائض الالتزامات لتسريع التخلص من الأقساط واستعادة راحة البال',
      snowballStrategy: 'طريقة كرة الثلج (Snowball)',
      snowballDesc: 'سداد أصغر رصيد أولاً لبناء الحافز النفسي والإنجاز السريع',
      avalancheStrategy: 'طريقة الشلال (Avalanche)',
      avalancheDesc: 'سداد أعلى نسبة فائدة أولاً لتوفير أكبر قدر من الأموال رياضياً',
      totalDebt: 'إجمالي الديون القائمة',
      activeDebtsCount: 'عدد الالتزامات والأقساط',
      minMonthlyPayments: 'الحد الأدنى للأقساط الشهرية',
      surplusApplied: 'الفائض الموجه لتسريع السداد (القاعدة 4)',
      monthsToDebtFree: 'أشهر حتى التحرر المالي التام من الديون',
      debtFreeDate: 'التاريخ المتوقع لتصفية الديون بالكامل',
      interestSaved: 'الوفر المحقق في الفوائد',
      addDebtBtn: 'إضافة دين / قسط جديد',
      extraPaymentPrompt: 'مبلغ إضافي شهري لتسريع السداد:',
      debtName: 'اسم القسط أو الدائن',
      originalBalance: 'الرصيد الأصلي',
      currentBalance: 'الرصيد المتبقي الحالي',
      interestRate: 'نسبة الفائدة السنوية (%)',
      minPayment: 'القسط الشهري الأدنى',
      dueDay: 'يوم الاستحقاق',
      creditor: 'الجهة الدائنة / البنك',
      payoffOrder: 'ترتيب السداد الموصى به',
      progress: 'نسبة السداد',
      markPaidOff: 'تم السداد بالكامل!',
      quickExtraPay: 'تسجيل دفعة إضافية',
    },

    // Sub-Budgets Translations
    subBudgets: {
      title: 'توزيع الميزانية الفرعية (⅓ الشخصي)',
      subtitle: 'وضع سقوف وحدود ذكية لتفادي استنزاف الثلث الشخصي قبل نهاية الشهر (القاعدة 3)',
      totalCap: 'إجمالي السقوف المحددة',
      availablePersonalThird: 'المتاح من الثلث الشخصي',
      allocatedPercent: 'نسبة التغطية المحددة',
      addCategoryCap: 'تحديد سقف لتصنيف جديد',
      category: 'التصنيف',
      monthlyLimit: 'السقف الشهري',
      spent: 'المصروف',
      remaining: 'المتبقي',
      statusSafe: 'ضمن الحدود',
      statusWarning: 'اقترب من السقف (>80%)',
      statusExceeded: 'تجاوز السقف المحدد!',
      editCaps: 'تعديل السقوف',
      rule3Notice: 'تذكير القاعدة 3: الثلث الشخصي هو مالك المتاح الوحيد للصرف. عند نفاده توقف فوراً عن المصاريف غير الضرورية.',
    },

    // Recurring Bills Translations
    recurringBills: {
      title: 'جدول ومتابعة الفواتير الشهرية الدورية',
      subtitle: 'تتبع مواعيد استحقاق الالتزامات، التنبيهات، والخصم التلقائي من ثلث الالتزامات',
      totalMonthlyCommitments: 'إجمالي الالتزامات الدورية الشهرية',
      paidSoFar: 'المدفوع حتى الآن هذا الشهر',
      remainingToPay: 'المتبقي للسداد',
      autopayActive: 'فواتير على السداد التلقائي',
      addBillBtn: 'إضافة فاتورة دورية جديدة',
      billName: 'اسم الفاتورة أو الخدمة',
      dueDayLabel: 'تاريخ الاستحقاق الشهري',
      statusPaid: 'تم السداد',
      statusDueSoon: 'مستحق قريباً (خلال 5 أيام)',
      statusOverdue: 'متأخر عن الموعد!',
      statusUpcoming: 'قادم لاحقاً هذا الشهر',
      markAsPaidBtn: 'تسجيل كمدفوع (خصم من ⅓ الالتزامات)',
      markAsUnpaidBtn: 'إلغاء حالة السداد',
      autoPayBadge: 'سداد تلقائي',
    },

    // Financial Report Translations
    financialReport: {
      title: 'تقرير الأداء والامتثال المالي الشهري',
      subtitle: 'ملخص شامل مطبوع ومحكّم بالأرقام لنظام الأثلاث والجاهزية للانتقال للوفرة',
      printBtn: 'طباعة التقرير / حفظ كـ PDF',
      closeBtn: 'إغلاق',
      reportDate: 'تاريخ صدور التقرير',
      executiveSummary: 'الملخص التنفيذي والإحصائيات الحيوية',
      monthlyIncome: 'إجمالي الدخل الشهري المفحوص',
      personalThirdAlloc: 'تخصيص الثلث الشخصي (33.3%)',
      obligationsThirdAlloc: 'تخصيص ثلث الالتزامات (33.3%)',
      investmentThirdAlloc: 'تخصيص ثلث الاستثمار (33.3%)',
      healthGradeTitle: 'تقييم الانضباط المالي الشامل',
      healthScoreDesc: 'معدل الالتزام بالقواعد الست لنظام الأثلاث',
      spendingAudit: 'مراجعة وتوزيع المصاريف الفعلية',
      netWorthSummary: 'قيمة الأصول والثروة التراكمية',
      monthlyCashFlowSummary: 'التدفقات الشهرية الناتجة عن الأصول (Passive)',
      debtFreedomSummary: 'حالة تصفية الديون وتسريع السداد',
      officialSignoff: 'هذا التقرير تم توليده رياضياً بناءً على معايير نظام الأثلاث (Rule of Thirds Framework).',
    },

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
    debtPlannerTab: 'Debt Payoff Planner',
    subBudgetsTab: 'Sub-Budgets',
    recurringBillsTab: 'Recurring Bills',
    rulesGuardianTab: '6 Golden Rules Guardian',
    simulatorTab: 'Wealth Simulator (2-4 Yrs)',
    transactionsTab: 'Transactions Ledger',
    devSpecTab: 'Prisma & NestJS Architecture',
    financialReportTab: 'Financial Audit Report (PDF)',
    smartGoalsTab: 'SMART Goals Engine',
    lifeDomainsTab: '12 Life Domains',
    emergencyRunwayTab: 'Emergency Runway Simulator',
    zakatCharityTab: 'Zakat & Charity Calculator',
    fireCompassTab: 'FIRE & Retirement Compass',

    // 12 Key Aspects of Life (Life Wheel & Holistic Domains)
    lifeDomains: {
      title: '12 Key Aspects of Life (Holistic Goal Setting)',
      subtitle: 'Setting goals isn’t just about money or work. Craft a holistic vision of success balanced across your health, relationships, values, and life environment',
      introQuote: 'Goal setting across all 12 domains ensures balance, clarity, and purpose, preventing the neglect of any critical part of your journey.',
      tipBanner: 'Remember: You don’t have to tackle every domain at once. Start with what matters most right now and expand as you grow.',
      balanceScore: 'Life Balance Index',
      totalDomains: '12 Life Domains',
      highPriority: 'High Priority Focus',
      mediumPriority: 'Moderate Balance',
      lowPriority: 'Stable & Thriving',
      satisfactionLabel: 'Current Fulfillment (1-10)',
      addHolisticGoal: 'Add Holistic Life Goal',
      linkedThirdVault: 'Linked Thirds Vault',
      financialCost: 'Monthly Budget Allocated',
      actionSteps: 'Action Steps & Milestones',
      allDomains: 'All Domains',
      assessmentTab: 'Wheel Assessment & Scores',
      goalsTab: 'Domain Action Roadmap',
      filterByDomain: 'Filter by Life Aspect',
      domains: {
        health_wellness: {
          name: 'Health & Wellness',
          desc: 'Physical fitness, clean nutrition, restorative sleep, routine medical checkups, and emotional vitality.',
          prompt: 'How are you nurturing your body, mental health, and physical stamina daily?'
        },
        career_education: {
          name: 'Career & Education',
          desc: 'Professional milestones, accreditations, in-demand market skills, and intellectual mastery.',
          prompt: 'What next milestone or skill will elevate your professional value?'
        },
        relationships_family: {
          name: 'Relationships & Family',
          desc: 'Kinship ties, quality family time, parenting, nourishing friendships, and romantic partnership.',
          prompt: 'How are you actively investing time and empathy in your core relationships?'
        },
        financial_stability: {
          name: 'Financial Stability',
          desc: 'Rule of Thirds execution, emergency buffer, zero consumer debt, and wealth-generating assets.',
          prompt: 'Are your monthly cash flows governed by a disciplined, multiplying structure?'
        },
        personal_development: {
          name: 'Personal Development',
          desc: 'Daily reading habits, time mastery, emotional intelligence, critical thinking, and character growth.',
          prompt: 'Which mindset shift or daily routine will compound your personal growth?'
        },
        spirituality_religion: {
          name: 'Spirituality & Religion',
          desc: 'Faith, daily prayer/devotion, mindfulness, inner tranquility, and ethical alignment.',
          prompt: 'What daily spiritual practice anchors your inner peace and moral compass?'
        },
        social_community: {
          name: 'Social & Community Impact',
          desc: 'Charitable giving (Zakat/Sadaqah), mentoring, community volunteering, and leaving a positive footprint.',
          prompt: 'How are you sharing your resources and expertise to uplift others?'
        },
        home_lifestyle: {
          name: 'Home & Lifestyle',
          desc: 'Living environment, decluttering, relaxing spaces, creative hobbies, and harmonious living.',
          prompt: 'How can your living space become a sanctuary of peace and focus?'
        },
        travel_adventure: {
          name: 'Travel & Adventure',
          desc: 'Cultural exploration, nature expeditions, rejuvenating retreats, and memorable life experiences.',
          prompt: 'What horizon or meaningful journey expands your perspective?'
        },
        technology_digital: {
          name: 'Technology & Digital Life',
          desc: 'Digital detox habits, productivity automation, cybersecurity, and intentional AI tools.',
          prompt: 'Is technology serving your purpose or draining your attention and time?'
        },
        legal_legacy: {
          name: 'Legal & Legacy Planning',
          desc: 'Will & estate documentation, contracts, insurance protection, and transgenerational legacy.',
          prompt: 'Have you safeguarded your rights, family security, and lasting legacy?'
        },
        environmental_stewardship: {
          name: 'Environmental Stewardship',
          desc: 'Mindful consumption, zero waste habits, energy efficiency, and preserving natural resources.',
          prompt: 'How are you minimizing waste and honoring planetary resources?'
        }
      }
    },

    // SMART Goals Framework Translations
    smartGoals: {
      title: 'SMART Financial Goals Engine',
      subtitle: 'Define goals that are Specific, Measurable, Achievable, Relevant to the 6 Rules, and Time-bound',
      frameworkBannerTitle: 'The SMART Financial Goal Framework',
      frameworkBannerSubtitle: 'By following this structured approach, you will boost your motivation, monitor your progress, and dramatically increase your chances of success',
      s_specific: 'Specific (S)',
      s_desc: 'What do we want to achieve? Clearly defined, focused, and free of ambiguity.',
      m_measurable: 'Measurable (M)',
      m_desc: 'How will we know we\'ve achieved it? Quantifiable metrics, target figures, and trackable milestones.',
      a_achievable: 'Achievable (A)',
      a_desc: 'Can we achieve it? Realistic monthly contribution pace supported by your Thirds budget.',
      r_relevant: 'Realistic & Relevant (R)',
      r_desc: 'Does the goal align with our direction, values, and the 6 Golden Rules of Wealth?',
      t_timebound: 'Time-Bound (T)',
      t_desc: 'When should the goal be achieved? Anchored by concrete deadlines to prevent procrastination.',
      totalGoals: 'Total Tracked Goals',
      activeGoals: 'Active Goals',
      completedGoals: 'Completed Goals',
      overallProgress: 'Average Completion',
      addGoalBtn: 'Craft New SMART Goal',
      quickDeposit: 'Log Progress Deposit',
      markCompleted: 'Mark as Goal Achieved!',
      filterAll: 'All Goals',
      filterActive: 'In Progress',
      filterCompleted: 'Completed',
      targetAmountLabel: 'Target Amount (Measurable)',
      currentAmountLabel: 'Current Progress',
      monthlyPaceLabel: 'Monthly Contribution (Achievable)',
      rationaleLabel: 'Rule & Wealth Alignment (Relevant)',
      deadlineLabel: 'Target Deadline (Time-Bound)',
      statusOnTrack: 'On Track',
      statusAhead: 'Ahead of Schedule',
      statusOverdue: 'Past Target Deadline',
      statusCompleted: 'Successfully Achieved',
      estimatedMonthsLeft: 'Projected Time to Completion at Current Pace:',
      ruleAlignmentBadge: 'Reinforced by Rule #',
    },

    // Debt Planner Translations
    debtPlanner: {
      title: 'Debt Elimination & Snowball Payoff Planner',
      subtitle: 'Rule 4 in action: Funnel obligations surplus directly into accelerating debt payoff and reclaiming financial peace',
      snowballStrategy: 'Debt Snowball Method',
      snowballDesc: 'Pay off smallest balances first to build psychological momentum and quick wins',
      avalancheStrategy: 'Debt Avalanche Method',
      avalancheDesc: 'Pay off highest interest rate debts first to mathematically maximize total interest savings',
      totalDebt: 'Total Outstanding Debt',
      activeDebtsCount: 'Active Debt Obligations',
      minMonthlyPayments: 'Total Minimum Monthly Payments',
      surplusApplied: 'Surplus Applied to Speed Payoff (Rule 4)',
      monthsToDebtFree: 'Months Until 100% Debt Freedom',
      debtFreeDate: 'Estimated Total Debt-Free Date',
      interestSaved: 'Projected Total Interest Saved',
      addDebtBtn: 'Add New Debt / Loan',
      extraPaymentPrompt: 'Monthly Extra Debt Accelerator Payment:',
      debtName: 'Debt / Creditor Name',
      originalBalance: 'Original Balance',
      currentBalance: 'Current Balance',
      interestRate: 'Annual Interest Rate (%)',
      minPayment: 'Minimum Monthly Payment',
      dueDay: 'Due Day of Month',
      creditor: 'Bank / Creditor',
      payoffOrder: 'Recommended Payoff Sequence',
      progress: 'Payoff Progress',
      markPaidOff: 'Mark as Fully Paid Off!',
      quickExtraPay: 'Record Extra Payment',
    },

    // Sub-Budgets Translations
    subBudgets: {
      title: 'Personal Vault Sub-Budget Allocations',
      subtitle: 'Set smart sub-caps across lifestyle categories to ensure the Personal Third lasts comfortably (Rule 3)',
      totalCap: 'Total Sub-Caps Allocated',
      availablePersonalThird: 'Available ⅓ Personal Third',
      allocatedPercent: 'Sub-Cap Allocation Ratio',
      addCategoryCap: 'Set Category Cap',
      category: 'Category',
      monthlyLimit: 'Monthly Cap Limit',
      spent: 'Spent',
      remaining: 'Remaining',
      statusSafe: 'Safe & On Track',
      statusWarning: 'Near Cap Limit (>80%)',
      statusExceeded: 'Cap Exceeded!',
      editCaps: 'Edit Sub-Caps',
      rule3Notice: 'Rule 3 Reminder: Your Personal Third is your only spendable cash. When depleted, stop non-essential spending without touching other vaults.',
    },

    // Recurring Bills Translations
    recurringBills: {
      title: 'Recurring Monthly Obligations & Bills Schedule',
      subtitle: 'Track fixed due dates, calendar alerts, and automated deductions from your ⅓ Obligations Vault',
      totalMonthlyCommitments: 'Total Monthly Fixed Commitments',
      paidSoFar: 'Total Paid This Month',
      remainingToPay: 'Remaining Due This Month',
      autopayActive: 'AutoPay Active Bills',
      addBillBtn: 'Add Recurring Bill',
      billName: 'Bill / Service Name',
      dueDayLabel: 'Monthly Due Day',
      statusPaid: 'Paid',
      statusDueSoon: 'Due Soon (within 5 days)',
      statusOverdue: 'Overdue!',
      statusUpcoming: 'Upcoming This Month',
      markAsPaidBtn: 'Mark Paid (Deduct from ⅓ Obligations)',
      markAsUnpaidBtn: 'Mark as Unpaid',
      autoPayBadge: 'AutoPay',
    },

    // Financial Report Translations
    financialReport: {
      title: 'Monthly Financial Performance & Compliance Report',
      subtitle: 'Comprehensive audited summary of Rule of Thirds distribution, financial health grade, and wealth progress',
      printBtn: 'Print / Save as PDF',
      closeBtn: 'Close',
      reportDate: 'Report Issue Date',
      executiveSummary: 'Executive Summary & Key Metrics',
      monthlyIncome: 'Verified Total Monthly Income',
      personalThirdAlloc: 'Personal Third Allocation (33.3%)',
      obligationsThirdAlloc: 'Obligations Third Allocation (33.3%)',
      investmentThirdAlloc: 'Investment Third Allocation (33.3%)',
      healthGradeTitle: 'Overall Financial Discipline Rating',
      healthScoreDesc: 'Compliance index across the 6 Core Rules of Thirds',
      spendingAudit: 'Audited Expense Distribution by Vault',
      netWorthSummary: 'Total Invested Assets & Portfolio Value',
      monthlyCashFlowSummary: 'Monthly Passive Cash Flow Output',
      debtFreedomSummary: 'Debt Elimination & Snowball Status',
      officialSignoff: 'This audited report was mathematically generated under the Rule of Thirds Framework.',
    },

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
