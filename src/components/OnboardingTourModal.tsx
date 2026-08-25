import React, { useState } from 'react';
import { 
  X, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Wallet, 
  DollarSign, 
  Compass, 
  Layers, 
  Activity,
  Award,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { CurrencyCode, IncomeSource, LifeDomainAssessment } from '../types';
import { CURRENCIES } from '../constants/currencies';
import { TRANSLATIONS } from '../constants/translations';

interface OnboardingTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onChangeCurrency: (c: CurrencyCode) => void;
  language: 'ar' | 'en';
  onAddInitialIncome?: (source: Omit<IncomeSource, 'id'>) => void;
  totalIncome: number;
}

export const OnboardingTourModal: React.FC<OnboardingTourModalProps> = ({
  isOpen,
  onClose,
  currency,
  onChangeCurrency,
  language,
  onAddInitialIncome,
  totalIncome,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [userIncome, setUserIncome] = useState<number>(totalIncome > 0 ? totalIncome : 1500);
  const [incomeLabel, setIncomeLabel] = useState<string>(language === 'ar' ? 'الراتب / الدخل الأساسي' : 'Primary Income');

  if (!isOpen) return null;

  const t = TRANSLATIONS[language];
  const curr = CURRENCIES[currency];
  const currSym = language === 'ar' ? curr.symbolAr : curr.symbolEn;

  const personalShare = userIncome / 3;
  const obligationsShare = userIncome / 3;
  const investmentShare = userIncome / 3;

  const handleFinish = () => {
    if (onAddInitialIncome && totalIncome === 0 && userIncome > 0) {
      onAddInitialIncome({
        title: incomeLabel.trim() || (language === 'ar' ? 'الدخل الشهري' : 'Monthly Income'),
        amount: userIncome,
        date: new Date().toISOString().split('T')[0],
        recurring: 'monthly',
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 border border-gray-200 relative overflow-hidden flex flex-col max-h-[90vh]">
        {/* Step Indicator & Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center font-black">
              {currentStep}/5
            </div>
            <div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                {language === 'ar' ? 'جولة التهيئة وبدء الرحلة' : 'Guided Onboarding Tour'}
              </div>
              <h3 className="text-base font-black text-gray-900">
                {currentStep === 1 && (language === 'ar' ? 'مرحباً بك في فلسفة نظام الأثلاث' : 'Welcome to the Rule of Thirds')}
                {currentStep === 2 && (language === 'ar' ? 'تحديد العملة والدخل الشهري' : 'Set Currency & Income Streams')}
                {currentStep === 3 && (language === 'ar' ? 'فصل خزائن الأثلاث الثلاثة' : 'Splitting Your 3 Master Vaults')}
                {currentStep === 4 && (language === 'ar' ? 'توازن أبعاد الحياة الـ 12' : '12 Life Domains Balance')}
                {currentStep === 5 && (language === 'ar' ? 'تفعيل حارس القواعد الذهبية الـ 6' : 'Activate 6 Golden Rules')}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Step Content */}
        <div className="overflow-y-auto flex-1 pr-1 space-y-5">
          {/* STEP 1: Philosophy */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'القاعدة الذهبية المحورية' : 'Core Financial Paradigm'}</span>
                </div>
                <blockquote className="text-sm font-semibold text-gray-100 leading-relaxed italic">
                  "{t.goldenQuote}"
                </blockquote>
                <p className="text-[11px] text-gray-400">
                  {language === 'ar'
                    ? 'نظام الأثلاث يحولك من نمط العيش من الراتب إلى الراتب، إلى صانع أصول ومتحكم بمستقبلك المالي.'
                    : 'The Rule of Thirds transitions you from paycheck-to-paycheck stress into compounding asset ownership.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-center space-y-1">
                  <div className="text-xl">🛍️</div>
                  <div className="text-xs font-black text-gray-900">{language === 'ar' ? '⅓ الشخصي' : '⅓ Personal'}</div>
                  <div className="text-[11px] text-gray-500">{language === 'ar' ? 'المعيشة والرفاهية المنضبطة' : 'Living & Lifestyle'}</div>
                </div>
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-center space-y-1">
                  <div className="text-xl">🛡️</div>
                  <div className="text-xs font-black text-gray-900">{language === 'ar' ? '⅓ الالتزامات' : '⅓ Obligations'}</div>
                  <div className="text-[11px] text-gray-500">{language === 'ar' ? 'الديون والفواتير والطوارئ' : 'Bills, Debt & Buffer'}</div>
                </div>
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-center space-y-1">
                  <div className="text-xl">📈</div>
                  <div className="text-xs font-black text-gray-900">{language === 'ar' ? '⅓ الاستثمار' : '⅓ Investment'}</div>
                  <div className="text-[11px] text-gray-500">{language === 'ar' ? 'الأصول والتدفقات السلبية' : 'Assets & Wealth Growth'}</div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Currency & Income */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700">
                  {language === 'ar' ? 'اختر عملتك الأساسية:' : 'Select Primary Currency:'}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
                    const cInfo = CURRENCIES[code];
                    const isSelected = currency === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onChangeCurrency(code)}
                        className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-black text-white border-black shadow-xs'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        <div className="text-xs font-black">{code}</div>
                        <div className="text-[10px] opacity-75 mt-0.5">
                          {language === 'ar' ? cInfo.symbolAr : cInfo.symbolEn}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-gray-100">
                <label className="text-xs font-bold text-gray-700">
                  {language === 'ar' ? 'إجمالي دخلك الشهري المتوقع:' : 'Expected Monthly Total Income:'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="100"
                    step="50"
                    value={userIncome}
                    onChange={(e) => setUserIncome(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 text-base rounded-2xl border border-gray-200 focus:ring-2 focus:ring-black font-mono font-black"
                  />
                  <span className="absolute end-4 top-3.5 text-xs font-bold text-gray-400">
                    {currSym}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: The 3 Vaults Instant Split */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <p className="text-xs text-gray-600">
                {language === 'ar'
                  ? 'بمجرد استلام أي دخل، يتم تقسيمه فوراً إلى 3 أجزاء متساوية (33.3% لكل ثلث) لمنع الخلط بين المعيشة والاستثمار:'
                  : 'Every incoming income stream is split automatically into 3 strict 33.3% shares:'}
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-200 text-amber-900 flex items-center justify-center font-black text-xs">
                      ⅓
                    </div>
                    <div>
                      <div className="text-xs font-bold text-amber-950">
                        {language === 'ar' ? 'ثلث الاحتياجات الشخصية (33.3%)' : 'Personal Living Vault (33.3%)'}
                      </div>
                      <div className="text-[10px] text-amber-800">
                        {language === 'ar' ? 'الطعام، الملابس، النزهات، والمصاريف اليومية' : 'Groceries, leisure & personal needs'}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-black text-amber-950 text-sm">
                    {personalShare.toFixed(1)} {currSym}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-rose-200 text-rose-900 flex items-center justify-center font-black text-xs">
                      ⅓
                    </div>
                    <div>
                      <div className="text-xs font-bold text-rose-950">
                        {language === 'ar' ? 'ثلث الالتزامات والديون (33.3%)' : 'Obligations & Debt Vault (33.3%)'}
                      </div>
                      <div className="text-[10px] text-rose-800">
                        {language === 'ar' ? 'الإيجار، الأقساط، الفواتير، وفائضها يذهب لصندوق الطوارئ' : 'Rent, bills, loan payments & buffer'}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-black text-rose-950 text-sm">
                    {obligationsShare.toFixed(1)} {currSym}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-200 text-emerald-900 flex items-center justify-center font-black text-xs">
                      ⅓
                    </div>
                    <div>
                      <div className="text-xs font-bold text-emerald-950">
                        {language === 'ar' ? 'ثلث الاستثمار وبناء الأصول (33.3%)' : 'Investment & Wealth Vault (33.3%)'}
                      </div>
                      <div className="text-[10px] text-emerald-800">
                        {language === 'ar' ? 'شراء أسهم، عقار، تجارة، وتطوير المهارات المدرة للدخل' : 'Stocks, real estate, cash-flowing assets'}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-black text-emerald-950 text-sm">
                    {investmentShare.toFixed(1)} {currSym}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: 12 Life Dimensions */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-1 text-xs text-blue-900">
                <div className="font-bold flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-blue-700" />
                  <span>{language === 'ar' ? 'أبعاد الحياة الـ 12 وعجلة التوازن' : 'Holistic 12 Life Aspects'}</span>
                </div>
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  {language === 'ar'
                    ? 'المال وسيلة لخدمة جودة حياتك الإنسانية. يمكنك تقييم رضاك في أبعاد الصحة، الأسرة، الروحانيات، والأثر الاجتماعي، وربط أهدافك المالية بخزائن الأثلاث.'
                    : 'Money is a tool for human flourishing. Balance your health, spirituality, relationships, and career with polar radar assessments and SMART roadmap goals.'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {[
                  'الصحة والعافية',
                  'المسار المهني',
                  'العلاقات والأسرة',
                  'الاستقرار المالي',
                  'التطوير الذاتي',
                  'الروحانيات والعبادة',
                  'الأثر والعطاء',
                  'المنزل ونمط الحياة',
                  'السفر والتجارب',
                  'التقنية والإنتاجية',
                  'التخطيط والإرث',
                  'الاستدامة والبيئة',
                ].map((item, idx) => (
                  <div key={idx} className="p-2 rounded-xl bg-gray-50 border border-gray-200 text-center font-semibold text-gray-700 text-[11px]">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: Activate 6 Golden Rules */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs text-emerald-900">
                <div className="font-bold flex items-center gap-1.5 text-emerald-950">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>{language === 'ar' ? 'حارس القواعد الـ 6 جاهز لحمايتك!' : '6 Golden Rules Guardian is Active!'}</span>
                </div>
                <p className="text-[11px] text-emerald-800 leading-relaxed">
                  {language === 'ar'
                    ? 'يقوم النظام تلقائياً بتدقيق نفقاتك وديونك وصندوق طوارئك لمنع أي انحراف عن القواعد المالية الذهبية.'
                    : 'The automated auditor will actively monitor your budget health and alert you before falling into recurring debt traps.'}
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{language === 'ar' ? 'القاعدة 1: لا تصرف على الكماليات إلا من أرباح الأصول' : 'Rule 1: Fund luxury only from asset profits'}</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{language === 'ar' ? 'القاعدة 3: سدد الديون الاستهلاكية أولاً بأول' : 'Rule 3: Rapidly eliminate consumer debt'}</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{language === 'ar' ? 'القاعدة 5: صندوق الطوارئ 3 إلى 6 أشهر لحمايتك من الاقتراض' : 'Rule 5: Maintain 3-6 months emergency reserve'}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4 shrink-0">
          {currentStep > 1 ? (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {language === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{language === 'ar' ? 'السابق' : 'Previous'}</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="px-6 py-2.5 rounded-xl bg-black text-white hover:bg-gray-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
            >
              <span>{language === 'ar' ? 'التالي' : 'Next'}</span>
              {language === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{language === 'ar' ? 'ابدأ الآن وتصفح لوحة التحكم' : 'Launch Dashboard'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
