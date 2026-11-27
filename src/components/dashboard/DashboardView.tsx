import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Database,
  FolderOpen,
  GraduationCap,
  Layers,
  Play,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { CATEGORY_META, Question, QuestionCategory, UnifiedBankState } from '../../types/qudrat';
import { toArabicDigits } from '../../utils/arabicNumbers';
import { BankAuditReport } from '../../utils/dedup';
import { NavTab } from '../layout/AppShell';

interface DashboardViewProps {
  questions: Question[];
  unifiedBank: UnifiedBankState;
  audit: BankAuditReport;
  solvedMap: Record<string, boolean>;
  isAdmin?: boolean;
  onNavigate: (tab: NavTab) => void;
  onJumpToCategory: (cat: QuestionCategory) => void;
  onSelectPack?: (packId: string) => void;
  onStartFullExam: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  questions,
  unifiedBank,
  audit,
  solvedMap,
  isAdmin = false,
  onNavigate,
  onJumpToCategory,
  onSelectPack,
  onStartFullExam,
}) => {
  const solvedCount = Object.keys(solvedMap).length;
  const correctCount = Object.values(solvedMap).filter(Boolean).length;
  const accuracy = solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : 0;
  const sortedPacks = [...unifiedBank.packs].sort((a, b) => Number(a.code) - Number(b.code));

  return (
    <div className="space-y-6">
      {/* Light-First Clean Educational Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-cyan-500/30 bg-gradient-to-l from-white via-sky-50/70 to-cyan-50/80 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950 text-slate-900 dark:text-white p-6 sm:p-8 shadow-sm">
        <div className="pointer-events-none absolute -left-16 -top-16 w-64 h-64 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute right-1/3 -bottom-20 w-72 h-72 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/25 dark:border-cyan-400/30 text-cyan-700 dark:text-cyan-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              منصة مِحور القدرات • {toArabicDigits(unifiedBank.stats.totalPacks)} نموذج تدريبي
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug text-slate-900 dark:text-white">
              تدريب ذكي ومنظّم لاختبار القدرات العامة
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              تدرّب على نماذج القدرات المصنّفة مع الشرح المفصّل وطرق الحل السريع وتحليل الإجابات، واختبر جاهزيتك بمحاكاة واقعية للوقت والأداء.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartFullExam}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-l from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all"
              >
                <Play className="w-4 h-4" />
                بدء المحاكاة الاختبارية
              </button>
              <button
                type="button"
                onClick={() => onNavigate('foundations')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-l from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-sm shadow-md shadow-emerald-500/20 transition-all"
              >
                <GraduationCap className="w-4 h-4" />
                قسم التأسيس
              </button>
              <button
                type="button"
                onClick={() => onNavigate('bank')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white dark:bg-white/10 hover:bg-slate-100 dark:hover:bg-white/15 border border-slate-200 dark:border-white/20 text-slate-800 dark:text-white font-bold text-sm transition-all shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                تصفح بنك الأسئلة
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500/15 dark:bg-emerald-500/20 hover:bg-emerald-500/25 border border-emerald-500/30 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-200 font-bold text-sm transition-all"
                >
                  <Database className="w-4 h-4" />
                  لوحة المدير
                </button>
              )}
            </div>
          </div>

          {/* Side Quick-Access Card for Models */}
          <div className="shrink-0 w-full lg:w-80 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/85 dark:bg-slate-950/60 backdrop-blur-md p-4 space-y-2.5 shadow-sm">
            <div className="text-xs font-bold text-cyan-700 dark:text-cyan-300 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5" />
                وصول سريع للنماذج
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {toArabicDigits(sortedPacks.length)} نماذج
              </span>
            </div>
            <div className="space-y-1.5 max-h-48 overflow-y-auto pl-0.5">
              {sortedPacks.map((pack) => (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => (onSelectPack ? onSelectPack(pack.id) : onNavigate('bank'))}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/90 hover:border-cyan-500/50 hover:bg-cyan-50/70 dark:hover:bg-cyan-500/10 transition-colors text-right"
                >
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    نموذج {toArabicDigits(pack.code)}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                    {toArabicDigits(pack.stats.totalSlots)} سؤال
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">إجمالي الأسئلة</span>
            <BookOpen className="w-4 h-4 text-cyan-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {toArabicDigits(unifiedBank.stats.uniqueQuestions)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            عبر {toArabicDigits(unifiedBank.stats.totalPacks)} نموذج تدريبي
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">النماذج المتوفرة</span>
            <Layers className="w-4 h-4 text-violet-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {toArabicDigits(unifiedBank.stats.totalPacks)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            مرتبة ومصنفة بالكامل
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">تقدمك التدريبي</span>
            <TrendingUp className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {toArabicDigits(solvedCount)} / {toArabicDigits(questions.length)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            إجابات صحيحة: {toArabicDigits(correctCount)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">نسبة الدقة</span>
            <Target className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {toArabicDigits(accuracy)}٪
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            من الأسئلة التي قمت بحلها
          </p>
        </div>
      </section>

      {/* Taxonomy Breakdown */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">التصنيف الموضوعي لبنك الأسئلة</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              اختر أي مجال للانتقال المباشر إلى أسئلته المصنفة وحلولها النموذجية
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(Object.keys(CATEGORY_META) as QuestionCategory[]).map((catKey) => {
            const meta = CATEGORY_META[catKey];
            const count = audit.categoryCounts[catKey] ?? 0;
            const pct = questions.length > 0 ? Math.round((count / questions.length) * 100) : 0;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => onJumpToCategory(catKey)}
                className="group text-right rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-cyan-500/50 p-5 transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${meta.badgeClass}`}>
                    {meta.label}
                  </span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {toArabicDigits(count)} سؤال
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {meta.description}
                </p>
                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-3">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, backgroundColor: meta.accentColor }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  <span>{toArabicDigits(pct)}٪ من البنك</span>
                  <span className="inline-flex items-center gap-1 group-hover:-translate-x-1 transition-transform">
                    تصفح الأسئلة
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
