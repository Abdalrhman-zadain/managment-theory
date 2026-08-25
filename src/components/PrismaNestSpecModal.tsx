import React, { useState } from 'react';
import { X, Copy, Check, Database, Server, Laptop, Code2, Terminal } from 'lucide-react';
import { TRANSLATIONS } from '../constants/translations';

interface PrismaNestSpecModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'ar' | 'en';
}

export const PrismaNestSpecModal: React.FC<PrismaNestSpecModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'prisma' | 'nest' | 'next'>('prisma');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const prismaSchemaCode = `// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum ThirdType {
  PERSONAL     // ⅓ مصاريف المعيشة والراحة
  OBLIGATIONS  // ⅓ النفقات الأساسية والديون
  INVESTMENT   // ⅓ بناء الأصول والمستقبل
}

enum RecurringType {
  MONTHLY
  ONE_TIME
  WEEKLY
}

enum ObligationStatus {
  PENDING
  PAID
  SURPLUS_LOCKED
}

model User {
  id           String        @id @default(uuid())
  email        String        @unique
  name         String?
  currency     String        @default("JOD")
  incomes      Income[]
  transactions Transaction[]
  obligations  Obligation[]
  investments  Investment[]
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
}

model Income {
  id          String        @id @default(uuid())
  userId      String
  user        User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  title       String
  amount      Decimal       @db.Decimal(12, 2)
  recurring   RecurringType @default(MONTHLY)
  date        DateTime      @default(now())
  notes       String?
  createdAt   DateTime      @default(now())
}

model Transaction {
  id          String    @id @default(uuid())
  userId      String
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  title       String
  amount      Decimal   @db.Decimal(12, 2)
  third       ThirdType // Enforcing strict bucket separation (Rule #1)
  category    String
  date        DateTime  @default(now())
  notes       String?
  createdAt   DateTime  @default(now())
}

model Obligation {
  id                 String           @id @default(uuid())
  userId             String
  user               User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  name               String
  category           String
  allocatedMonthly   Decimal          @db.Decimal(12, 2)
  actualPaid         Decimal          @default(0) @db.Decimal(12, 2)
  remainingDebtTotal Decimal?         @db.Decimal(12, 2)
  status             ObligationStatus @default(PENDING)
  createdAt          DateTime         @default(now())
}

model Investment {
  id               String   @id @default(uuid())
  userId           String
  user             User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  name             String
  assetType        String   // 'stocks' | 'real_estate' | 'index_funds' | 'business' | 'gold'
  investedAmount   Decimal  @db.Decimal(12, 2)
  currentValue     Decimal  @db.Decimal(12, 2)
  monthlyCashFlow  Decimal  @default(0) @db.Decimal(12, 2) // Passive cash flow (Rule #2)
  yieldPercent     Decimal? @db.Decimal(5, 2)
  createdAt        DateTime @default(now())
}`;

  const nestCode = `// src/budget/budget.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ThirdType } from '@prisma/client';

@Injectable()
export class BudgetService {
  constructor(private prisma: PrismaService) {}

  async calculateRuleOfThirds(userId: string) {
    const incomes = await this.prisma.income.findMany({ where: { userId } });
    const totalIncome = incomes.reduce((sum, inc) => sum + Number(inc.amount), 0);

    const thirdShare = totalIncome / 3;
    const personal = Number((Math.floor(thirdShare * 100) / 100).toFixed(2));
    const obligations = Number(((totalIncome - personal) / 2).toFixed(2));
    const investment = Number((totalIncome - personal - obligations).toFixed(2));

    const transactions = await this.prisma.transaction.findMany({ where: { userId } });
    const personalSpent = transactions
      .filter((t) => t.third === ThirdType.PERSONAL)
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const obligationsPaid = transactions
      .filter((t) => t.third === ThirdType.OBLIGATIONS)
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const investmentAllocated = transactions
      .filter((t) => t.third === ThirdType.INVESTMENT)
      .reduce((sum, t) => sum + Number(t.amount), 0);

    // Rule 4: Surplus of obligations
    const obligationsSurplus = Math.max(0, obligations - obligationsPaid);

    // Rule 3: Personal discretionary budget guard
    const isPersonalOverspent = personalSpent > personal;

    return {
      totalIncome,
      allocations: {
        personal: { target: personal, spent: personalSpent, remaining: Math.max(0, personal - personalSpent), isOverspent: isPersonalOverspent },
        obligations: { target: obligations, paid: obligationsPaid, surplus: obligationsSurplus },
        investment: { target: investment, allocated: investmentAllocated, isCompliant: investmentAllocated >= investment * 0.8 },
      },
    };
  }

  // Guardrail: Prohibit withdrawing investment for consumer spending (Rule #2)
  async createTransaction(userId: string, data: any) {
    if (data.third === ThirdType.INVESTMENT && data.isConsumerSpending) {
      throw new BadRequestException('Rule #2 Violation: Investment vault is strictly locked for non-asset expenses.');
    }
    return this.prisma.transaction.create({
      data: { ...data, userId },
    });
  }
}`;

  const nextCode = `// app/dashboard/page.tsx (Next.js 14/15 App Router)
'use client';
import { useQuery, useMutation } from '@tanstack/react-query';
import axios from 'axios';

export default function DashboardPage() {
  const { data: budgetData, isLoading, refetch } = useQuery({
    queryKey: ['ruleOfThirdsBudget'],
    queryFn: async () => {
      const res = await axios.get('/api/budget/thirds-summary');
      return res.data;
    },
  });

  if (isLoading) return <div>جاري تحميل ميزانية نظام الأثلاث...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {/* ⅓ Personal Vault */}
      <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200">
        <h3 className="font-bold text-amber-900">⅓ الشخصي (Lifestyle)</h3>
        <p className="text-2xl font-black text-amber-950 mt-2">
          {budgetData?.allocations.personal.target} د.أ
        </p>
        <p className="text-xs text-amber-700 mt-1">المصروف: {budgetData?.allocations.personal.spent} د.أ</p>
      </div>

      {/* ⅓ Obligations Vault */}
      <div className="p-6 rounded-2xl bg-sky-50 border border-sky-200">
        <h3 className="font-bold text-sky-900">⅓ الالتزامات (Obligations)</h3>
        <p className="text-2xl font-black text-sky-950 mt-2">
          {budgetData?.allocations.obligations.target} د.أ
        </p>
        <p className="text-xs text-sky-700 mt-1">الفائض المحمي: {budgetData?.allocations.obligations.surplus} د.أ</p>
      </div>

      {/* ⅓ Investment Vault */}
      <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-300">
        <h3 className="font-bold text-emerald-900">⅓ الاستثمار (Assets)</h3>
        <p className="text-2xl font-black text-emerald-950 mt-2">
          {budgetData?.allocations.investment.target} د.أ
        </p>
        <p className="text-xs text-emerald-700 mt-1">يُصرف فقط في أصول تدر دخلاً</p>
      </div>
    </div>
  );
}`;

  const currentCode =
    activeTab === 'prisma' ? prismaSchemaCode : activeTab === 'nest' ? nestCode : nextCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
      <div 
        className="bg-slate-900 text-slate-100 rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-800 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{t.devSpecTitle}</h3>
              <p className="text-xs text-slate-400">{t.devSpecSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab navigation */}
        <div className="flex items-center justify-between px-6 py-2.5 bg-slate-950/60 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('prisma')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'prisma' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{t.prismaSchemaTab}</span>
            </button>
            <button
              onClick={() => setActiveTab('nest')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'nest' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Server className="w-3.5 h-3.5" />
              <span>{t.nestDtoTab}</span>
            </button>
            <button
              onClick={() => setActiveTab('next')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'next' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>{t.nextIntegrationTab}</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ الكود' : 'Copy Code')}</span>
          </button>
        </div>

        {/* Code display */}
        <div className="flex-1 p-6 overflow-y-auto font-mono text-xs text-slate-300 leading-relaxed bg-slate-950/90 selection:bg-emerald-800 selection:text-white">
          <pre className="whitespace-pre-wrap">{currentCode}</pre>
        </div>
      </div>
    </div>
  );
};
