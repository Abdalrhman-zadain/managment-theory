import React, { useState, useMemo } from 'react';
import { 
  HeartPulse, 
  GraduationCap, 
  Users, 
  Coins, 
  BookOpen, 
  Sparkles, 
  HandHeart, 
  Home, 
  Compass, 
  Smartphone, 
  Scale, 
  Leaf, 
  CheckCircle2, 
  Circle, 
  Plus, 
  TrendingUp, 
  Sliders, 
  Calendar, 
  Tag, 
  HelpCircle,
  Award,
  ChevronRight,
  ChevronLeft,
  X,
  Target
} from 'lucide-react';
import { 
  LifeDomainKey, 
  LifeDomainAssessment, 
  HolisticLifeGoal, 
  CurrencyCode, 
  ThirdCategory 
} from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { formatCurrency } from '../lib/formatters';

interface LifeWheelHolisticGoalsProps {
  assessments: LifeDomainAssessment[];
  goals: HolisticLifeGoal[];
  onUpdateAssessments: (newAssessments: LifeDomainAssessment[]) => void;
  onUpdateGoals: (newGoals: HolisticLifeGoal[]) => void;
  currency: CurrencyCode;
  language: 'ar' | 'en';
}

interface DomainConfig {
  key: LifeDomainKey;
  number: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  badgeColor: string;
}

const DOMAINS_CONFIG: DomainConfig[] = [
  {
    key: 'health_wellness',
    number: 1,
    icon: HeartPulse,
    color: '#ef4444',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-700',
    badgeColor: 'bg-red-100 text-red-800',
  },
  {
    key: 'career_education',
    number: 2,
    icon: GraduationCap,
    color: '#3b82f6',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
    badgeColor: 'bg-blue-100 text-blue-800',
  },
  {
    key: 'relationships_family',
    number: 3,
    icon: Users,
    color: '#ec4899',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    textColor: 'text-pink-700',
    badgeColor: 'bg-pink-100 text-pink-800',
  },
  {
    key: 'financial_stability',
    number: 4,
    icon: Coins,
    color: '#10b981',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    textColor: 'text-emerald-700',
    badgeColor: 'bg-emerald-100 text-emerald-800',
  },
  {
    key: 'personal_development',
    number: 5,
    icon: BookOpen,
    color: '#8b5cf6',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-700',
    badgeColor: 'bg-purple-100 text-purple-800',
  },
  {
    key: 'spirituality_religion',
    number: 6,
    icon: Sparkles,
    color: '#eab308',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
    badgeColor: 'bg-amber-100 text-amber-800',
  },
  {
    key: 'social_community',
    number: 7,
    icon: HandHeart,
    color: '#f97316',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-700',
    badgeColor: 'bg-orange-100 text-orange-800',
  },
  {
    key: 'home_lifestyle',
    number: 8,
    icon: Home,
    color: '#06b6d4',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    textColor: 'text-cyan-700',
    badgeColor: 'bg-cyan-100 text-cyan-800',
  },
  {
    key: 'travel_adventure',
    number: 9,
    icon: Compass,
    color: '#14b8a6',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
    textColor: 'text-teal-700',
    badgeColor: 'bg-teal-100 text-teal-800',
  },
  {
    key: 'technology_digital',
    number: 10,
    icon: Smartphone,
    color: '#6366f1',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-700',
    badgeColor: 'bg-indigo-100 text-indigo-800',
  },
  {
    key: 'legal_legacy',
    number: 11,
    icon: Scale,
    color: '#64748b',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-200',
    textColor: 'text-slate-700',
    badgeColor: 'bg-slate-100 text-slate-800',
  },
  {
    key: 'environmental_stewardship',
    number: 12,
    icon: Leaf,
    color: '#84cc16',
    bgColor: 'bg-lime-50',
    borderColor: 'border-lime-200',
    textColor: 'text-lime-700',
    badgeColor: 'bg-lime-100 text-lime-800',
  },
];

export const LifeWheelHolisticGoals: React.FC<LifeWheelHolisticGoalsProps> = ({
  assessments,
  goals,
  onUpdateAssessments,
  onUpdateGoals,
  currency,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const isRTL = language === 'ar';

  const [activeTab, setActiveTab] = useState<'wheel' | 'goals'>('wheel');
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<LifeDomainKey | 'all'>('all');
  const [isAddGoalModalOpen, setIsAddGoalModalOpen] = useState(false);
  const [preselectedDomain, setPreselectedDomain] = useState<LifeDomainKey>('health_wellness');
  const [hoveredDomain, setHoveredDomain] = useState<LifeDomainKey | null>(null);

  // Form State for new goal
  const [newTitle, setNewTitle] = useState('');
  const [newDomain, setNewDomain] = useState<LifeDomainKey>('health_wellness');
  const [newDescription, setNewDescription] = useState('');
  const [newActionSteps, setNewActionSteps] = useState('');
  const [newCost, setNewCost] = useState('');
  const [newLinkedThird, setNewLinkedThird] = useState<ThirdCategory | 'none'>('personal');
  const [newTargetDate, setNewTargetDate] = useState('');
  const [newImpact, setNewImpact] = useState<number>(2);
  const [newKeyBenefits, setNewKeyBenefits] = useState('');

  // Calculate Overall Life Balance Index
  const balanceStats = useMemo(() => {
    const totalScores = assessments.reduce((acc, curr) => acc + curr.satisfactionScore, 0);
    const averageScore = assessments.length > 0 ? (totalScores / (assessments.length * 10)) * 100 : 0;
    const completedGoalsCount = goals.filter((g) => g.isCompleted).length;
    const totalGoalsCount = goals.length;
    const highPriorityCount = assessments.filter((a) => a.priorityLevel === 'high').length;
    
    return {
      averagePercentage: Math.round(averageScore),
      completedGoalsCount,
      totalGoalsCount,
      highPriorityCount,
    };
  }, [assessments, goals]);

  // Radar Chart Nodes and Polygon Calculation (12-Spoke Polar Coordinates)
  const radarData = useMemo(() => {
    const cx = 190;
    const cy = 190;
    const maxRadius = 130;
    const stepCount = 5; // 2, 4, 6, 8, 10

    const nodes = DOMAINS_CONFIG.map((cfg, idx) => {
      const angle = (idx * 2 * Math.PI) / 12 - Math.PI / 2;
      const assessment = assessments.find((a) => a.domain === cfg.key) || { satisfactionScore: 5 };
      const score = Math.max(1, Math.min(10, assessment.satisfactionScore));
      const r = (score / 10) * maxRadius;

      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);

      const labelRadius = maxRadius + 22;
      const lx = cx + labelRadius * Math.cos(angle);
      const ly = cy + labelRadius * Math.sin(angle);

      const maxPointX = cx + maxRadius * Math.cos(angle);
      const maxPointY = cy + maxRadius * Math.sin(angle);

      return {
        ...cfg,
        score,
        angle,
        x,
        y,
        lx,
        ly,
        maxPointX,
        maxPointY,
      };
    });

    const polygonPoints = nodes.map((n) => `${n.x.toFixed(1)},${n.y.toFixed(1)}`).join(' ');

    // Sorted rankings
    const sortedAssessments = [...assessments].sort((a, b) => b.satisfactionScore - a.satisfactionScore);
    const topFlourishing = sortedAssessments.slice(0, 3);
    const topFocusNeeded = [...assessments].sort((a, b) => {
      if (a.priorityLevel === 'high' && b.priorityLevel !== 'high') return -1;
      if (b.priorityLevel === 'high' && a.priorityLevel !== 'high') return 1;
      return a.satisfactionScore - b.satisfactionScore;
    }).slice(0, 3);

    return {
      cx,
      cy,
      maxRadius,
      stepCount,
      nodes,
      polygonPoints,
      topFlourishing,
      topFocusNeeded,
    };
  }, [assessments]);

  // Update a specific domain score or priority
  const handleScoreChange = (domainKey: LifeDomainKey, score: number) => {
    const updated = assessments.map((item) => {
      if (item.domain === domainKey) {
        return { ...item, satisfactionScore: score };
      }
      return item;
    });
    onUpdateAssessments(updated);
  };

  const handlePriorityChange = (domainKey: LifeDomainKey, priority: 'high' | 'medium' | 'low') => {
    const updated = assessments.map((item) => {
      if (item.domain === domainKey) {
        return { ...item, priorityLevel: priority };
      }
      return item;
    });
    onUpdateAssessments(updated);
  };

  const handleNoteChange = (domainKey: LifeDomainKey, note: string) => {
    const updated = assessments.map((item) => {
      if (item.domain === domainKey) {
        return { ...item, currentStatusNote: note };
      }
      return item;
    });
    onUpdateAssessments(updated);
  };

  // Toggle goal completion
  const handleToggleGoal = (id: string) => {
    const updated = goals.map((g) => {
      if (g.id === id) {
        return { ...g, isCompleted: !g.isCompleted };
      }
      return g;
    });
    onUpdateGoals(updated);
  };

  // Add new holistic goal
  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const actionStepsArray = newActionSteps
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const newGoalItem: HolisticLifeGoal = {
      id: `holistic-${Date.now()}`,
      domain: newDomain,
      title: newTitle.trim(),
      description: newDescription.trim(),
      actionSteps: actionStepsArray.length > 0 ? actionStepsArray : ['تنفيذ الخطوة الأولى مباشرة'],
      financialCostMonthly: parseFloat(newCost) || 0,
      linkedThird: newLinkedThird,
      targetDate: newTargetDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      isCompleted: false,
      satisfactionImpact: newImpact,
      keyBenefits: newKeyBenefits.trim() || undefined,
    };

    onUpdateGoals([newGoalItem, ...goals]);
    setIsAddGoalModalOpen(false);

    // Reset fields
    setNewTitle('');
    setNewDescription('');
    setNewActionSteps('');
    setNewCost('');
    setNewKeyBenefits('');
  };

  const filteredGoals = useMemo(() => {
    if (selectedDomainFilter === 'all') return goals;
    return goals.filter((g) => g.domain === selectedDomainFilter);
  }, [goals, selectedDomainFilter]);

  // Open modal with preselected domain
  const handleOpenAddGoalForDomain = (domainKey: LifeDomainKey) => {
    setNewDomain(domainKey);
    setPreselectedDomain(domainKey);
    setIsAddGoalModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white p-6 sm:p-8 rounded-3xl shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.lifeDomains.totalDomains}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-white">
              {t.lifeDomains.title}
            </h1>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-3xl">
              {t.lifeDomains.subtitle}
            </p>
          </div>

          {/* Quick Balance Index KPI Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <div className="text-[11px] text-gray-400 font-medium">{t.lifeDomains.balanceScore}</div>
              <div className="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">
                {balanceStats.averagePercentage}%
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5">
                {language === 'ar' ? 'متوسط الرضا العام' : 'Average Fulfillment'}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <div className="text-[11px] text-gray-400 font-medium">
                {language === 'ar' ? 'أهداف الأبعاد المنجزة' : 'Achieved Goals'}
              </div>
              <div className="text-xl sm:text-2xl font-black text-blue-400 mt-0.5">
                {balanceStats.completedGoalsCount} / {balanceStats.totalGoalsCount}
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5">
                {language === 'ar' ? 'خطط عمل مكتملة' : 'Action items done'}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
              <div className="text-[11px] text-gray-400 font-medium">{t.lifeDomains.highPriority}</div>
              <div className="text-xl sm:text-2xl font-black text-rose-400 mt-0.5">
                {balanceStats.highPriorityCount} {language === 'ar' ? 'أبعاد' : 'Domains'}
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5">
                {language === 'ar' ? 'تحتاج تركيزاً عاجلاً' : 'Needs urgent focus'}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs flex flex-col justify-center">
              <button
                onClick={() => {
                  setNewDomain('health_wellness');
                  setIsAddGoalModalOpen(true);
                }}
                className="w-full py-2.5 px-3 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.lifeDomains.addHolisticGoal}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Wise Reminder Tip */}
      <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-2xl flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
          {t.lifeDomains.tipBanner}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3 flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('wheel')}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'wheel'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>{t.lifeDomains.assessmentTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('goals')}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'goals'
                ? 'bg-black text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            <Target className="w-4 h-4 text-rose-500" />
            <span>{t.lifeDomains.goalsTab}</span>
            <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 py-0.2 rounded-full font-bold">
              {goals.length}
            </span>
          </button>
        </div>

        {activeTab === 'goals' && (
          <div className="flex items-center gap-1 overflow-x-auto max-w-full pb-1 text-xs">
            <button
              onClick={() => setSelectedDomainFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedDomainFilter === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t.lifeDomains.allDomains}
            </button>
            {DOMAINS_CONFIG.map((cfg) => {
              const dInfo = t.lifeDomains.domains[cfg.key];
              const isSelected = selectedDomainFilter === cfg.key;
              return (
                <button
                  key={cfg.key}
                  onClick={() => setSelectedDomainFilter(cfg.key)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                    isSelected
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <cfg.icon className="w-3 h-3" />
                  <span className="truncate max-w-[110px]">{cfg.number}. {dInfo.name.split('(')[0]}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* VIEW 1: Wheel & 12 Dimensions Assessment Grid */}
      {activeTab === 'wheel' && (
        <div className="space-y-6">
          {/* Visual Interactive Wheel of Life Radar Chart Banner */}
          <div className="bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* SVG Interactive Wheel */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
              <div className="text-center mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-gray-500">
                  {language === 'ar' ? 'عجلة التوازن الحياتي الشاملة' : 'Interactive Wheel of Life Balance'}
                </span>
                <p className="text-[11px] text-gray-400">
                  {language === 'ar' ? 'انقر على أي نقطة لتسليط الضوء على البُعد' : 'Hover or click on any spoke to inspect aspect'}
                </p>
              </div>

              <div className="relative w-[340px] h-[340px] sm:w-[380px] sm:h-[380px] flex items-center justify-center">
                <svg viewBox="0 0 380 380" className="w-full h-full select-none overflow-visible">
                  <defs>
                    <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                    </radialGradient>
                  </defs>

                  {/* Concentric Grid Circles (levels 2, 4, 6, 8, 10) */}
                  {[2, 4, 6, 8, 10].map((level) => {
                    const r = (level / 10) * radarData.maxRadius;
                    return (
                      <g key={level}>
                        <circle
                          cx={radarData.cx}
                          cy={radarData.cy}
                          r={r}
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="1"
                          strokeDasharray={level < 10 ? '3 3' : 'none'}
                        />
                        <text
                          x={radarData.cx + 4}
                          y={radarData.cy - r + 3}
                          fontSize="9"
                          fill="#9ca3af"
                          fontWeight="bold"
                        >
                          {level}
                        </text>
                      </g>
                    );
                  })}

                  {/* 12 Spokes */}
                  {radarData.nodes.map((node) => (
                    <line
                      key={node.key}
                      x1={radarData.cx}
                      y1={radarData.cy}
                      x2={node.maxPointX}
                      y2={node.maxPointY}
                      stroke={hoveredDomain === node.key ? node.color : '#e5e7eb'}
                      strokeWidth={hoveredDomain === node.key ? '2' : '1'}
                      strokeDasharray="2 2"
                    />
                  ))}

                  {/* Dynamic Fulfillment Filled Polygon */}
                  <polygon
                    points={radarData.polygonPoints}
                    fill="url(#radarGlow)"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    className="transition-all duration-300"
                  />

                  {/* Nodes on Polygon */}
                  {radarData.nodes.map((node) => {
                    const isHovered = hoveredDomain === node.key;
                    const dInfo = t.lifeDomains.domains[node.key];
                    return (
                      <g
                        key={node.key}
                        className="cursor-pointer transition-transform duration-200"
                        onMouseEnter={() => setHoveredDomain(node.key)}
                        onMouseLeave={() => setHoveredDomain(null)}
                        onClick={() => {
                          const elem = document.getElementById(`domain-card-${node.key}`);
                          if (elem) elem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                      >
                        {/* Outer Label / Number Badge */}
                        <circle
                          cx={node.lx}
                          cy={node.ly}
                          r={isHovered ? 13 : 11}
                          fill={isHovered ? node.color : '#ffffff'}
                          stroke={node.color}
                          strokeWidth="2"
                          className="shadow-sm transition-all"
                        />
                        <text
                          x={node.lx}
                          y={node.ly + 3.5}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="900"
                          fill={isHovered ? '#ffffff' : node.color}
                        >
                          {node.number}
                        </text>

                        {/* Vertex Point */}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isHovered ? 6 : 4}
                          fill={node.color}
                          stroke="#ffffff"
                          strokeWidth="1.5"
                        />
                      </g>
                    );
                  })}

                  {/* Center Dot */}
                  <circle cx={radarData.cx} cy={radarData.cy} r="3" fill="#6b7280" />
                </svg>
              </div>
            </div>

            {/* Radar Insights & Domain Quick Stats */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'تحليل التوازن الشامل' : 'Holistic Balance Breakdown'}</span>
                </div>
                <h3 className="text-lg font-black text-gray-900 leading-snug">
                  {balanceStats.averagePercentage >= 75
                    ? language === 'ar'
                      ? '🌟 تناغم حياتي مرتفع وممتاز'
                      : '🌟 High Life Harmony & Fulfillment'
                    : balanceStats.averagePercentage >= 50
                    ? language === 'ar'
                      ? '⚖️ توازن معتدل مع فرص للتطوير'
                      : '⚖️ Moderate Balance with Growth Potential'
                    : language === 'ar'
                    ? '⚠️ يحتاج إلى إعادة توجيه الطاقة والتركيز'
                    : '⚠️ Requires Energy Realignment & Focus'}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mt-1">
                  {language === 'ar'
                    ? 'عجلة الحياة لا تدور بسلاسة إذا كان أحد الأضلاع قصيراً جداً. الهدف ليس الوصول لـ 10 في كل شيء معاً، بل تجنب الفجوات الحادة وتحقيق نمو متوازن مستدام.'
                    : 'The wheel does not roll smoothly with flat edges. The goal is not perfection everywhere simultaneously, but eliminating severe deficits through balanced third-rule planning.'}
                </p>
              </div>

              {/* Top Flourishing vs Top Focus Areas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {/* Top Flourishing */}
                <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                  <div className="text-[11px] font-bold text-emerald-900 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{language === 'ar' ? 'أعلى 3 أبعاد ازدهاراً:' : 'Top 3 Flourishing Domains:'}</span>
                  </div>
                  <div className="space-y-1.5">
                    {radarData.topFlourishing.map((item) => {
                      const cfg = DOMAINS_CONFIG.find((c) => c.key === item.domain)!;
                      const dInfo = t.lifeDomains.domains[item.domain];
                      return (
                        <div
                          key={item.domain}
                          className="flex items-center justify-between text-xs bg-white/80 p-1.5 rounded-lg border border-emerald-100"
                        >
                          <div className="flex items-center gap-1.5 truncate max-w-[140px]">
                            <cfg.icon className="w-3 h-3 text-emerald-700 shrink-0" />
                            <span className="font-semibold text-gray-800 truncate">
                              {dInfo.name.split('(')[0]}
                            </span>
                          </div>
                          <span className="font-black text-emerald-700 text-xs">
                            {item.satisfactionScore}/10
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Focus Needed */}
                <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2">
                  <div className="text-[11px] font-bold text-rose-900 flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-rose-600" />
                    <span>{language === 'ar' ? 'أبعاد تحت التركيز العاجل:' : 'Focus Priority Domains:'}</span>
                  </div>
                  <div className="space-y-1.5">
                    {radarData.topFocusNeeded.map((item) => {
                      const cfg = DOMAINS_CONFIG.find((c) => c.key === item.domain)!;
                      const dInfo = t.lifeDomains.domains[item.domain];
                      return (
                        <div
                          key={item.domain}
                          className="flex items-center justify-between text-xs bg-white/80 p-1.5 rounded-lg border border-rose-100"
                        >
                          <div className="flex items-center gap-1.5 truncate max-w-[140px]">
                            <cfg.icon className="w-3 h-3 text-rose-700 shrink-0" />
                            <span className="font-semibold text-gray-800 truncate">
                              {dInfo.name.split('(')[0]}
                            </span>
                          </div>
                          <button
                            onClick={() => handleOpenAddGoalForDomain(item.domain)}
                            className="text-[10px] font-bold text-rose-800 hover:text-white hover:bg-rose-600 px-1.5 py-0.5 rounded-md transition-all cursor-pointer"
                          >
                            + {language === 'ar' ? 'هدف' : 'Goal'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DOMAINS_CONFIG.map((cfg) => {
              const dInfo = t.lifeDomains.domains[cfg.key];
              const assessment = assessments.find((a) => a.domain === cfg.key) || {
                domain: cfg.key,
                satisfactionScore: 5,
                priorityLevel: 'medium' as const,
                currentStatusNote: '',
              };
              const domainGoals = goals.filter((g) => g.domain === cfg.key);
              const completedCount = domainGoals.filter((g) => g.isCompleted).length;
              const isHovered = hoveredDomain === cfg.key;

              return (
                <div
                  id={`domain-card-${cfg.key}`}
                  key={cfg.key}
                  className={`p-5 rounded-2xl border ${cfg.borderColor} ${cfg.bgColor} shadow-xs transition-all duration-200 hover:shadow-md ${
                    isHovered ? 'ring-2 ring-black scale-[1.01]' : ''
                  } flex flex-col justify-between space-y-4`}
                >
                  {/* Card Header */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center shadow-xs text-white"
                          style={{ backgroundColor: cfg.color }}
                        >
                          <cfg.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                            #{cfg.number}
                          </div>
                          <h2 className="text-sm font-bold text-gray-900 leading-tight">
                            {dInfo.name}
                          </h2>
                        </div>
                      </div>

                      {/* Priority Tag */}
                      <select
                        value={assessment.priorityLevel}
                        onChange={(e) =>
                          handlePriorityChange(cfg.key, e.target.value as 'high' | 'medium' | 'low')
                        }
                        className={`text-[10px] font-bold px-2 py-1 rounded-lg border outline-hidden cursor-pointer transition-all ${
                          assessment.priorityLevel === 'high'
                            ? 'bg-rose-100 text-rose-800 border-rose-300'
                            : assessment.priorityLevel === 'medium'
                            ? 'bg-amber-100 text-amber-800 border-amber-300'
                            : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        }`}
                      >
                        <option value="high">{t.lifeDomains.highPriority}</option>
                        <option value="medium">{t.lifeDomains.mediumPriority}</option>
                        <option value="low">{t.lifeDomains.lowPriority}</option>
                      </select>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {dInfo.desc}
                    </p>

                    <div className="text-[11px] font-semibold text-gray-500 italic bg-white/60 p-2 rounded-lg border border-gray-200/50">
                      💡 {dInfo.prompt}
                    </div>
                  </div>

                  {/* Interactive Score Slider */}
                  <div className="space-y-2 pt-2 border-t border-gray-200/60">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-gray-700">{t.lifeDomains.satisfactionLabel}</span>
                      <div className="flex items-center gap-1 font-black text-sm text-gray-900">
                        <span className="text-lg" style={{ color: cfg.color }}>
                          {assessment.satisfactionScore}
                        </span>
                        <span className="text-gray-400">/ 10</span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={assessment.satisfactionScore}
                      onChange={(e) => handleScoreChange(cfg.key, parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                    />

                    {/* Progress Visual Bar */}
                    <div className="w-full bg-white/80 h-2 rounded-full overflow-hidden border border-gray-200/60">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${assessment.satisfactionScore * 10}%`,
                          backgroundColor: cfg.color,
                        }}
                      />
                    </div>
                  </div>

                  {/* Active Goals Badge & Add Action */}
                  <div className="pt-2 flex items-center justify-between border-t border-gray-200/60 text-xs">
                    <div className="text-gray-600 font-medium text-[11px] flex items-center gap-1">
                      <Target className="w-3.5 h-3.5 text-gray-500" />
                      <span>
                        {domainGoals.length} {language === 'ar' ? 'أهداف' : 'goals'} ({completedCount}{' '}
                        {language === 'ar' ? 'منجز' : 'done'})
                      </span>
                    </div>

                    <button
                      onClick={() => handleOpenAddGoalForDomain(cfg.key)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-900 hover:text-black bg-white px-2 py-1 rounded-md border border-gray-300 hover:border-black transition-all cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>{language === 'ar' ? 'هدف جديد' : 'New Goal'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: Domain Action Goals Roadmap */}
      {activeTab === 'goals' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-200">
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold text-gray-900">
                {selectedDomainFilter === 'all'
                  ? language === 'ar'
                    ? 'جميع أهداف أبعاد الحياة الـ 12'
                    : 'All 12 Life Domain Action Goals'
                  : t.lifeDomains.domains[selectedDomainFilter]?.name}
              </h2>
              <p className="text-xs text-gray-500">
                {language === 'ar'
                  ? 'خطط عمل واضحة قابلة للتنفيذ مرتبطة بنظام الأثلاث المالي لتحقيق النجاح الشامل'
                  : 'Actionable milestones linked to the Rule of Thirds for complete life balance'}
              </p>
            </div>

            <button
              onClick={() => {
                setNewDomain(selectedDomainFilter === 'all' ? 'health_wellness' : selectedDomainFilter);
                setIsAddGoalModalOpen(true);
              }}
              className="py-2 px-3 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.lifeDomains.addHolisticGoal}</span>
            </button>
          </div>

          {filteredGoals.length === 0 ? (
            <div className="p-12 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-300 space-y-3">
              <Compass className="w-10 h-10 text-gray-400 mx-auto" />
              <div className="text-sm font-bold text-gray-700">
                {language === 'ar' ? 'لا توجد أهداف مسجلة في هذا البُعد حالياً' : 'No goals recorded in this domain yet'}
              </div>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                {language === 'ar'
                  ? 'ابدأ بصياغة خطة عمل واضحة بخطوة صغيرة وتكلفة شهرية محددة ضمن الأثلاث'
                  : 'Start by defining a concrete action step with a monthly allocation'}
              </p>
              <button
                onClick={() => {
                  setNewDomain(selectedDomainFilter === 'all' ? 'health_wellness' : selectedDomainFilter);
                  setIsAddGoalModalOpen(true);
                }}
                className="mt-2 py-2 px-4 bg-black text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                {t.lifeDomains.addHolisticGoal}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredGoals.map((goal) => {
                const domainCfg = DOMAINS_CONFIG.find((c) => c.key === goal.domain) || DOMAINS_CONFIG[0];
                const domainInfo = t.lifeDomains.domains[goal.domain];

                return (
                  <div
                    key={goal.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      goal.isCompleted
                        ? 'bg-gray-50/80 border-gray-300 opacity-80'
                        : 'bg-white border-gray-200 shadow-xs hover:border-gray-300 hover:shadow-sm'
                    } flex flex-col justify-between space-y-4`}
                  >
                    {/* Goal Header */}
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${domainCfg.badgeColor}`}
                          >
                            <domainCfg.icon className="w-3 h-3" />
                            <span>{domainInfo?.name.split('(')[0] || goal.domain}</span>
                          </span>

                          {goal.linkedThird !== 'none' && (
                            <span className="text-[10px] bg-gray-100 text-gray-800 font-semibold px-2 py-0.5 rounded-md border border-gray-200">
                              {goal.linkedThird === 'personal'
                                ? t.personalVaultTab
                                : goal.linkedThird === 'obligations'
                                ? t.obligationsVaultTab
                                : t.investmentVaultTab}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => handleToggleGoal(goal.id)}
                          className="text-gray-400 hover:text-emerald-600 transition-colors cursor-pointer"
                          title={language === 'ar' ? 'تبديل حالة الإنجاز' : 'Toggle Completion'}
                        >
                          {goal.isCompleted ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <Circle className="w-5 h-5 text-gray-300 hover:text-gray-500" />
                          )}
                        </button>
                      </div>

                      <h3
                        className={`text-sm font-bold text-gray-900 ${
                          goal.isCompleted ? 'line-through text-gray-500' : ''
                        }`}
                      >
                        {goal.title}
                      </h3>

                      <p className="text-xs text-gray-600 leading-relaxed">
                        {goal.description}
                      </p>
                    </div>

                    {/* Action Steps */}
                    {goal.actionSteps && goal.actionSteps.length > 0 && (
                      <div className="space-y-1.5 bg-gray-50 p-3 rounded-xl border border-gray-200">
                        <div className="text-[11px] font-bold text-gray-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-gray-500" />
                          <span>{t.lifeDomains.actionSteps}:</span>
                        </div>
                        <ul className="space-y-1 text-xs text-gray-600">
                          {goal.actionSteps.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-gray-400 font-bold text-[10px] mt-0.5">•</span>
                              <span className={goal.isCompleted ? 'line-through text-gray-400' : ''}>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Key Benefits */}
                    {goal.keyBenefits && (
                      <div className="text-[11px] text-gray-600 bg-emerald-50/60 border border-emerald-200/50 p-2.5 rounded-xl font-medium">
                        ✨ <span className="font-bold text-emerald-900">{language === 'ar' ? 'الأثر المتوقع:' : 'Expected Impact:'}</span>{' '}
                        {goal.keyBenefits}
                      </div>
                    )}

                    {/* Footer Info */}
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                      <div className="flex items-center gap-3">
                        {goal.financialCostMonthly > 0 && (
                          <div className="font-bold text-gray-900">
                            {formatCurrency(goal.financialCostMonthly, currency, language)} / {language === 'ar' ? 'شهر' : 'mo'}
                          </div>
                        )}
                        {goal.targetDate && (
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            <span>{goal.targetDate}</span>
                          </div>
                        )}
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          goal.isCompleted
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {goal.isCompleted
                          ? language === 'ar'
                            ? 'منجز بنجاح ✓'
                            : 'Achieved ✓'
                          : language === 'ar'
                          ? 'قيد التنفيذ'
                          : 'In Progress'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* CREATE HOLISTIC GOAL MODAL */}
      {isAddGoalModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-5 border border-gray-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    {t.lifeDomains.addHolisticGoal}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {language === 'ar' ? 'حدد خطة عمل واضحة وتكلفة شهرية متوافقة مع الأثلاث' : 'Define actionable steps aligned with the Rule of Thirds'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAddGoalModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateGoal} className="space-y-4">
              {/* Life Domain Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {language === 'ar' ? 'البُعد الحياتي المستهدف (Domain)' : 'Life Domain Aspect'}
                </label>
                <select
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value as LifeDomainKey)}
                  className="w-full px-3 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-hidden font-semibold"
                >
                  {DOMAINS_CONFIG.map((cfg) => {
                    const dInfo = t.lifeDomains.domains[cfg.key];
                    return (
                      <option key={cfg.key} value={cfg.key}>
                        {cfg.number}. {dInfo.name}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Goal Title */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {language === 'ar' ? 'عنوان الهدف الواضح' : 'Goal Title'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={
                    language === 'ar'
                      ? 'مثال: فحص طبي دوري، قراءة 10 كتب، رحلة استجمام عائلية...'
                      : 'e.g. Annual health checkup, read 10 books, family retreat...'
                  }
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-hidden"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {language === 'ar' ? 'تفاصيل ورؤية الهدف' : 'Goal Description & Vision'}
                </label>
                <textarea
                  rows={2}
                  placeholder={
                    language === 'ar'
                      ? 'ما الذي ستكسبه بالضبط من تحقيق هذا الهدف وكيف يغير نمط حياتك؟'
                      : 'What will you achieve and how will it enhance your well-being?'
                  }
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-hidden resize-none"
                />
              </div>

              {/* Action Steps (1 per line) */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {t.lifeDomains.actionSteps} ({language === 'ar' ? 'خطوة في كل سطر' : 'one per line'})
                </label>
                <textarea
                  rows={3}
                  placeholder={
                    language === 'ar'
                      ? 'الخطوة 1: التسجيل وحجز الموعد\nالخطوة 2: تخصيص 30 دقيقة يومياً\nالخطوة 3: التقييم والمتابعة'
                      : 'Step 1: Booking & Registration\nStep 2: 30 minutes daily practice\nStep 3: Monthly review'
                  }
                  value={newActionSteps}
                  onChange={(e) => setNewActionSteps(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-hidden font-mono"
                />
              </div>

              {/* Budget Allocation & Rule Linking */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {t.lifeDomains.financialCost} ({currency})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={newCost}
                    onChange={(e) => setNewCost(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {t.lifeDomains.linkedThirdVault}
                  </label>
                  <select
                    value={newLinkedThird}
                    onChange={(e) => setNewLinkedThird(e.target.value as ThirdCategory | 'none')}
                    className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-hidden font-semibold"
                  >
                    <option value="personal">{t.personalVaultTab}</option>
                    <option value="obligations">{t.obligationsVaultTab}</option>
                    <option value="investment">{t.investmentVaultTab}</option>
                    <option value="none">{language === 'ar' ? 'بدون تكلفة (عادة/نشاط)' : 'No cost (Habit/Practice)'}</option>
                  </select>
                </div>
              </div>

              {/* Target Date */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {language === 'ar' ? 'تاريخ الإنجاز المستهدف' : 'Target Date'}
                </label>
                <input
                  type="date"
                  value={newTargetDate}
                  onChange={(e) => setNewTargetDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-hidden"
                />
              </div>

              {/* Expected Positive Impact */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {language === 'ar' ? 'الأثر المتوقع والقيمة المضافة' : 'Expected Benefits'}
                </label>
                <input
                  type="text"
                  placeholder={
                    language === 'ar'
                      ? 'مثال: راحة نفسية، زيادة الإنتاجية، وقاية صحية...'
                      : 'e.g. Peace of mind, higher energy, health protection...'
                  }
                  value={newKeyBenefits}
                  onChange={(e) => setNewKeyBenefits(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black outline-hidden"
                />
              </div>

              {/* Buttons */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddGoalModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-gray-800 rounded-xl hover:bg-gray-100 cursor-pointer"
                >
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-black hover:bg-gray-800 rounded-xl shadow-xs cursor-pointer"
                >
                  {language === 'ar' ? 'حفظ وتثبيت الهدف' : 'Save Goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
