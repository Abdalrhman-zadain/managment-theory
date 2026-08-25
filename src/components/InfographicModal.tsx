import React from 'react';
import { X, Sparkles, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import { TRANSLATIONS } from '../constants/translations';

interface InfographicModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'ar' | 'en';
}

export const InfographicModal: React.FC<InfographicModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const t = TRANSLATIONS[language];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div 
        className="bg-white rounded-2xl max-w-3xl w-full shadow-xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-[#111111] text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white text-black flex items-center justify-center font-bold text-sm">
              ⅓
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">{t.appTitle}</h3>
              <p className="text-xs text-gray-400">{t.appSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Main Rule Header */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-center">
            <h4 className="text-lg font-bold text-[#1a1a1a]">
              {t.tagline}
            </h4>
            <p className="text-xs text-gray-500 mt-1">
              {language === 'ar'
                ? 'أي دخل شهري أو إضافي يُقسّم فورياً إلى 3 أثلاث متساوية (33.33% لكل ثلث)'
                : 'Any income stream is immediately divided into three equal 33.33% vaults'}
            </p>
          </div>

          {/* The 3 Thirds */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-xs">
              <span className="text-xs font-bold text-[#1a1a1a] block">{t.personal.title}</span>
              <span className="text-[11px] text-gray-500 font-medium block mt-0.5">{t.personal.subtitle}</span>
              <div className="bg-gray-100 text-gray-800 text-[10px] font-semibold px-2 py-1 rounded-md mt-2 text-center border border-gray-200">
                {t.personal.slogan}
              </div>
              <p className="text-[11px] text-gray-600 mt-2 leading-relaxed">{t.personal.description}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-xs">
              <span className="text-xs font-bold text-[#1a1a1a] block">{t.obligations.title}</span>
              <span className="text-[11px] text-gray-500 font-medium block mt-0.5">{t.obligations.subtitle}</span>
              <div className="bg-gray-100 text-gray-800 text-[10px] font-semibold px-2 py-1 rounded-md mt-2 text-center border border-gray-200">
                {t.obligations.slogan}
              </div>
              <p className="text-[11px] text-gray-600 mt-2 leading-relaxed">{t.obligations.description}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-xs">
              <span className="text-xs font-bold text-[#1a1a1a] block">{t.investment.title}</span>
              <span className="text-[11px] text-emerald-800 font-medium block mt-0.5">{t.investment.subtitle}</span>
              <div className="bg-gray-100 text-emerald-900 text-[10px] font-semibold px-2 py-1 rounded-md mt-2 text-center border border-emerald-200">
                {t.investment.slogan}
              </div>
              <p className="text-[11px] text-gray-600 mt-2 leading-relaxed">{t.investment.description}</p>
            </div>
          </div>

          {/* The 6 Rules List */}
          <div>
            <h5 className="text-sm font-bold text-[#1a1a1a] mb-3">{t.rulesSectionTitle}</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.rulesList.map((r) => (
                <div key={r.id} className="p-3.5 bg-gray-50/70 border border-gray-200 rounded-xl flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-black text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {r.id}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#1a1a1a] block">{r.title}</span>
                    <span className="text-[11px] text-gray-600 block mt-0.5 leading-relaxed">{r.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Golden Quote */}
          <div className="bg-[#111111] text-white p-5 rounded-2xl text-center border border-neutral-800">
            <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wider block">
              {language === 'ar' ? 'القاعدة الذهبية الدائمة:' : 'The Golden Law of Wealth:'}
            </span>
            <p className="text-sm sm:text-base font-semibold text-white mt-1.5">
              "{t.goldenQuote}"
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50/70 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer shadow-xs"
          >
            {language === 'ar' ? 'فهمت، البدء بالتطبيق' : 'Got it, let’s apply'}
          </button>
        </div>
      </div>
    </div>
  );
};
