import React from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Lock, 
  Hand, 
  Wallet, 
  Coins, 
  TrendingUp, 
  Calendar,
  Sparkles,
  Award,
  ArrowRight
} from 'lucide-react';
import { TRANSLATIONS } from '../constants/translations';
import { RuleCheckStatus } from '../types';

interface RulesGuardianProps {
  rulesStatus: {
    score: number;
    rules: RuleCheckStatus[];
    summaryStatus: 'healthy' | 'warning' | 'danger';
  };
  language: 'ar' | 'en';
  onNavigateToTab?: (tab: string) => void;
}

export const RulesGuardian: React.FC<RulesGuardianProps> = ({
  rulesStatus,
  language,
  onNavigateToTab,
}) => {
  const t = TRANSLATIONS[language];

  const ruleIcons = [
    <Lock key="1" className="w-5 h-5 text-emerald-600" />,
    <Hand key="2" className="w-5 h-5 text-emerald-600" />,
    <Wallet key="3" className="w-5 h-5 text-amber-600" />,
    <Coins key="4" className="w-5 h-5 text-sky-600" />,
    <TrendingUp key="5" className="w-5 h-5 text-emerald-600" />,
    <Calendar key="6" className="w-5 h-5 text-emerald-600" />,
  ];

  return (
    <div className="space-y-6">
      {/* Health Score & Banner */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 sm:p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl ${
              rulesStatus.score >= 85
                ? 'bg-black text-white'
                : rulesStatus.score >= 65
                ? 'bg-gray-800 text-white'
                : 'bg-red-600 text-white'
            }`}>
              {rulesStatus.score}%
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] tracking-tight">{t.systemHealthScore}</h3>
                <span className={`text-xs px-2.5 py-0.5 rounded-md font-semibold border ${
                  rulesStatus.score >= 85
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : rulesStatus.score >= 65
                    ? 'bg-gray-100 text-gray-800 border-gray-200'
                    : 'bg-red-50 text-red-800 border-red-200'
                }`}>
                  {rulesStatus.score >= 85
                    ? t.systemHealthHealthy
                    : rulesStatus.score >= 65
                    ? t.systemHealthWarning
                    : t.systemHealthDanger}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                {language === 'ar'
                  ? 'مراجعة حية ودائمة لمدى التزامك بالقواعد الـ 6 لضمان الانتقال من العجز إلى الوفرة'
                  : 'Live audit of your adherence to the 6 Core Rules for moving from deficit to financial abundance'}
              </p>
            </div>
          </div>

          {/* Golden Badge */}
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700">
            <Award className="w-4 h-4 text-gray-700" />
            <span>{language === 'ar' ? 'نظام منضبط ضد التراجع' : 'Discipline Guaranteed'}</span>
          </div>
        </div>
      </div>

      {/* The 6 Rules Grid (Direct translation of Infographic) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-base font-bold text-[#1a1a1a] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gray-700" />
            <span>{t.rulesSectionTitle}</span>
          </h4>
          <span className="text-xs font-medium text-gray-500">
            6 {language === 'ar' ? 'قواعد ذهبية' : 'Golden Rules'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.rulesList.map((rule, idx) => {
            const audit = rulesStatus.rules[idx];
            return (
              <div
                key={rule.id}
                className={`bg-white rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between ${
                  audit?.isCompliant
                    ? 'border-gray-200 hover:border-gray-300 shadow-xs'
                    : 'border-amber-300 bg-amber-50/20'
                }`}
              >
                <div>
                  {/* Top row: number badge & title */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm shrink-0">
                      {rule.id}
                    </div>
                    <div className="flex-1">
                      <h5 className="text-sm font-bold text-[#1a1a1a] leading-snug">
                        {rule.title}
                      </h5>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                        {rule.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Audit Status pill */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>
                      {language === 'ar' ? audit?.statusTextAr : audit?.statusTextEn}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Why does this system work? Infographic Section */}
      <div className="bg-[#111111] text-white rounded-2xl p-5 sm:p-7 border border-neutral-800">
        <div className="flex items-center gap-2.5 text-gray-300 mb-3">
          <Sparkles className="w-5 h-5" />
          <h4 className="text-base font-bold text-white">{t.whyItWorksTitle}</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          {t.benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-2.5 bg-neutral-900 border border-neutral-800 rounded-xl p-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-gray-200">{benefit}</span>
            </div>
          ))}
        </div>

        {/* Motivational Call To Action Banner */}
        <div className="mt-6 pt-5 border-t border-neutral-800 text-center">
          <p className="text-sm sm:text-base font-semibold text-gray-200">
            {t.callToActionBanner}
          </p>
        </div>
      </div>
    </div>
  );
};
