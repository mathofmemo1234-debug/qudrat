import React, { useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  Layers,
  Lock,
  Play,
  Search,
  Sparkles,
  Square,
  Zap,
} from 'lucide-react';
import {
  FOUNDATION_LESSONS,
  FOUNDATION_TRACKS,
  resolveLessonQuestions,
} from '../../data/foundations';
import {
  FoundationLesson,
  FoundationTrackId,
  QuestionFocusSelection,
} from '../../types/foundations';
import { CATEGORY_META, NormalizedQuestion } from '../../types/qudrat';
import { isQuestionUnlocked } from '../../utils/accessControl';
import { normalizeArabic, toArabicDigits } from '../../utils/arabicNumbers';
import { DiagramRenderer } from '../diagrams/DiagramRenderer';
import { RichArabicText } from '../math/RichArabicText';

interface FoundationsViewProps {
  questions: NormalizedQuestion[];
  initialLessonId?: string | null;
  completedLessonIds: string[];
  hasFullAccess?: boolean;
  currentUser?: User | null;
  onToggleCompleteLesson: (lessonId: string) => void;
  onOpenQuestionFocus: (selection: QuestionFocusSelection) => void;
  onStartFocusedQuiz: (questions: NormalizedQuestion[], title: string) => void;
}

const LEVEL_META: Record<FoundationLesson['level'], { label: string; cls: string }> = {
  essential: {
    label: 'تأسيس أساسي',
    cls: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  },
  intermediate: {
    label: 'مهارة متوسطة',
    cls: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
  },
  advanced: {
    label: 'مهارة متقدمة',
    cls: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25',
  },
};

function buildShareUrl(hashPath: string): string {
  if (typeof window === 'undefined') return hashPath;
  return `${window.location.origin}${window.location.pathname}${hashPath}`;
}

export const FoundationsView: React.FC<FoundationsViewProps> = ({
  questions,
  initialLessonId = null,
  completedLessonIds,
  hasFullAccess = false,
  onToggleCompleteLesson,
  onOpenQuestionFocus,
  onStartFocusedQuiz,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<FoundationTrackId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLessonId, setActiveLessonId] = useState<string>(
    initialLessonId && FOUNDATION_LESSONS.some((l) => l.id === initialLessonId)
      ? initialLessonId
      : FOUNDATION_LESSONS[0].id
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (initialLessonId && FOUNDATION_LESSONS.some((l) => l.id === initialLessonId)) {
      setActiveLessonId(initialLessonId);
    }
  }, [initialLessonId]);

  const filteredLessons = useMemo(() => {
    const qNorm = normalizeArabic(searchQuery);
    return FOUNDATION_LESSONS.filter((lesson) => {
      if (selectedTrack !== 'all' && lesson.trackId !== selectedTrack) return false;
      if (!qNorm) return true;
      const rulesHay = lesson.rules
        .map((r) => `${r.title} ${r.explanation} ${r.quickTip ?? ''}`)
        .join(' ');
      const hay = normalizeArabic(`${lesson.title} ${lesson.subtitle} ${lesson.summary} ${rulesHay}`);
      return hay.includes(qNorm);
    });
  }, [selectedTrack, searchQuery]);

  const activeLesson = useMemo(() => {
    return (
      filteredLessons.find((l) => l.id === activeLessonId) ??
      FOUNDATION_LESSONS.find((l) => l.id === activeLessonId) ??
      filteredLessons[0] ??
      FOUNDATION_LESSONS[0]
    );
  }, [filteredLessons, activeLessonId]);

  // Reset custom selection when switching lesson
  useEffect(() => {
    setSelectedIds([]);
  }, [activeLesson.id]);

  const linkedQuestions = useMemo(
    () => resolveLessonQuestions(activeLesson, questions),
    [activeLesson, questions]
  );

  const selectedQuestionsList = useMemo(
    () => linkedQuestions.filter((q) => selectedIds.includes(q.id)),
    [linkedQuestions, selectedIds]
  );

  const activeTrackMeta = FOUNDATION_TRACKS[activeLesson.trackId];
  const isCompleted = completedLessonIds.includes(activeLesson.id);
  const completedCount = completedLessonIds.length;
  const progressPct = Math.round((completedCount / FOUNDATION_LESSONS.length) * 100);

  const handleCopy = (key: string, hashPath: string) => {
    const fullUrl = buildShareUrl(hashPath);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(fullUrl).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 1800);
  };

  const toggleSelectQuestion = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === linkedQuestions.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(linkedQuestions.map((q) => q.id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl border border-slate-200 dark:border-cyan-500/30 bg-gradient-to-l from-white via-emerald-50/50 to-cyan-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950 p-6 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              <GraduationCap className="w-4 h-4" />
              قسم التأسيس الشامل • مبني على النماذج المعتمدة والأساسيات المنهجية
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              منهج التأسيس الكمي والربط المباشر بأسئلة النماذج
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              تعلّم القوانين والتكتيكات الذكية في {toArabicDigits(FOUNDATION_LESSONS.length)} وحدة شاملة، ثم انتقل مباشرةً عبر الرابط إلى أي سؤال أو مجموعة أسئلة من النماذج للتطبيق الفوري دون كشف الإجابة مسبقاً.
            </p>
          </div>

          {/* Progress Card */}
          <div className="shrink-0 w-full lg:w-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-950/70 p-4 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600 dark:text-slate-300">إنجاز التأسيس</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {toArabicDigits(completedCount)} / {toArabicDigits(FOUNDATION_LESSONS.length)} درساً ({toArabicDigits(progressPct)}٪)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-l from-emerald-500 to-cyan-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              يغطي جميع أسئلة النماذج المتاحة ({toArabicDigits(questions.length)} سؤالاً) + القواعد الأساسية الشاملة.
            </p>
          </div>
        </div>

        {/* Search & Top Dropdown Selectors (Full-Width Lesson Experience) */}
        <div className="space-y-3 pt-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن قاعدة، قانون، أو موضوع (مثل: فيثاغورس، نسبة، باقي، جذور، ساعة)..."
              className="w-full pr-10 pl-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-4 space-y-1">
              <label
                htmlFor="foundations-track-select"
                className="block text-[11px] font-extrabold text-slate-600 dark:text-slate-300 px-1"
              >
                المسار التأسيسي
              </label>
              <select
                id="foundations-track-select"
                value={selectedTrack}
                onChange={(e) => {
                  const nextTrack = e.target.value as FoundationTrackId | 'all';
                  setSelectedTrack(nextTrack);
                  if (nextTrack !== 'all') {
                    const firstInTrack = FOUNDATION_LESSONS.find((l) => l.trackId === nextTrack);
                    if (firstInTrack) {
                      setActiveLessonId(firstInTrack.id);
                    }
                  }
                }}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="all">
                  جميع المسارات ({toArabicDigits(FOUNDATION_LESSONS.length)} وحدة)
                </option>
                {(Object.keys(FOUNDATION_TRACKS) as FoundationTrackId[]).map((tId) => {
                  const meta = FOUNDATION_TRACKS[tId];
                  const count = FOUNDATION_LESSONS.filter((l) => l.trackId === tId).length;
                  return (
                    <option key={tId} value={tId}>
                      {meta.label} ({toArabicDigits(count)})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="md:col-span-5 space-y-1">
              <label
                htmlFor="foundations-lesson-select"
                className="block text-[11px] font-extrabold text-slate-600 dark:text-slate-300 px-1"
              >
                الوحدة / الدرس التأسيسي ({toArabicDigits(filteredLessons.length)})
              </label>
              <select
                id="foundations-lesson-select"
                value={filteredLessons.length === 0 ? '' : activeLesson.id}
                disabled={filteredLessons.length === 0}
                onChange={(e) => setActiveLessonId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-60"
              >
                {filteredLessons.length === 0 ? (
                  <option value="">لا توجد دروس مطابقة للبحث الحالي</option>
                ) : (
                  filteredLessons.map((lesson, idx) => {
                    const done = completedLessonIds.includes(lesson.id);
                    const qCount = resolveLessonQuestions(lesson, questions).length;
                    return (
                      <option key={lesson.id} value={lesson.id}>
                        {done ? '✓ ' : ''}
                        {toArabicDigits(idx + 1)}. {lesson.title} ({toArabicDigits(qCount)} سؤال)
                      </option>
                    );
                  })
                )}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              {(() => {
                const currentIdx = filteredLessons.findIndex((l) => l.id === activeLesson.id);
                const hasPrev = currentIdx > 0;
                const hasNext = currentIdx >= 0 && currentIdx < filteredLessons.length - 1;
                return (
                  <>
                    <button
                      type="button"
                      disabled={!hasPrev}
                      onClick={() => hasPrev && setActiveLessonId(filteredLessons[currentIdx - 1].id)}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                      السابق
                    </button>
                    <button
                      type="button"
                      disabled={!hasNext}
                      onClick={() => hasNext && setActiveLessonId(filteredLessons[currentIdx + 1].id)}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-xs font-extrabold text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
                    >
                      التالي
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </>
                );
              })()}
            </div>
          </div>

          {filteredLessons.length === 0 && (
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-300 font-semibold">
              <span>لا توجد دروس مطابقة لعبارة البحث الحالية؛ يتم عرض الوحدة الافتراضية أدناه.</span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTrack('all');
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-600 text-white font-bold hover:bg-amber-500"
              >
                إعادة ضبط البحث
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Full-Width Active Lesson Study Content */}
      <div className="space-y-5 min-w-0 w-full">
          {/* Lesson Header Card */}
          <article className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${activeTrackMeta.badgeClass}`}>
                    {activeTrackMeta.label}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${LEVEL_META[activeLesson.level].cls}`}>
                    {LEVEL_META[activeLesson.level].label}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    الوقت المقترح: {toArabicDigits(activeLesson.estimatedMinutes)} دقيقة
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {activeLesson.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {activeLesson.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(`lesson-${activeLesson.id}`, `#/foundations/${activeLesson.id}`)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-cyan-500/40"
                >
                  {copiedKey === `lesson-${activeLesson.id}` ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === `lesson-${activeLesson.id}` ? 'تم نسخ رابط الدرس' : 'رابط الدرس'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleCompleteLesson(activeLesson.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500/40'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isCompleted ? 'تم الإتقان' : 'تحديد كمُتقن'}
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200 leading-loose bg-slate-50/90 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
              <RichArabicText text={activeLesson.summary} />
            </p>

            {/* Rules & Laws Grid */}
            <div className="space-y-4">
              {activeLesson.rules.map((rule, idx) => (
                <div
                  key={`${activeLesson.id}-rule-${idx}`}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-xl bg-cyan-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {toArabicDigits(idx + 1)}
                    </span>
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                      <RichArabicText text={rule.title} />
                    </h4>
                  </div>

                  {rule.formula && (
                    <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-cyan-500/25 px-4 py-3 text-base font-bold text-cyan-800 dark:text-cyan-200 leading-loose overflow-x-auto">
                      <RichArabicText text={rule.formula} />
                    </div>
                  )}

                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-loose">
                    <RichArabicText text={rule.explanation} />
                  </p>

                  {rule.diagramId && (
                    <div className="my-2">
                      <DiagramRenderer diagramId={rule.diagramId} compact />
                    </div>
                  )}

                  {rule.quickTip && (
                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed flex items-start gap-2">
                      <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-extrabold ml-1">تكتيك ذكي:</span>
                        <RichArabicText text={rule.quickTip} />
                      </div>
                    </div>
                  )}

                  {rule.workedExample && (
                    <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/20 px-3.5 py-3 space-y-1.5 text-xs sm:text-sm">
                      <div className="font-bold text-slate-800 dark:text-slate-100">
                        <span className="text-emerald-700 dark:text-emerald-300 font-extrabold ml-1">
                          مثال تطبيقي:
                        </span>
                        <RichArabicText text={rule.workedExample.problem} />
                      </div>
                      <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        <span className="font-extrabold text-cyan-700 dark:text-cyan-300 ml-1">
                          الحل:
                        </span>
                        <RichArabicText text={rule.workedExample.solution} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </article>

          {/* Direct Linked Questions & Custom Selection Hub */}
          <section className="rounded-3xl border border-cyan-500/30 bg-white dark:bg-slate-900/85 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h4 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-500" />
                  التطبيق المباشر على أسئلة النماذج ({toArabicDigits(linkedQuestions.length)} سؤالاً)
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  افتح سؤالاً واحداً أو حدد مجموعة أسئلة من اختيارك للتدريب أو نسخ رابطها المباشر (دون كشف الإجابة مسبقاً)
                </p>
              </div>

              {linkedQuestions.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuestionFocus({
                        questionIds: linkedQuestions.map((q) => q.id),
                        title: `أسئلة درس: ${activeLesson.title}`,
                        fromFoundations: true,
                        lessonId: activeLesson.id,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-sm transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    تدرّب على الكل ({toArabicDigits(linkedQuestions.length)})
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartFocusedQuiz(linkedQuestions, activeLesson.title)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" />
                    اختبار سريع للدرس
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `set-${activeLesson.id}`,
                        `#/set/${linkedQuestions.map((q) => q.id).join(',')}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50"
                  >
                    {copiedKey === `set-${activeLesson.id}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === `set-${activeLesson.id}` ? 'تم النسخ' : 'نسخ رابط المجموعة'}
                  </button>
                </div>
              )}
            </div>

            {/* Trainee Custom Multi-Select Bar */}
            {linkedQuestions.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5">
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-cyan-600"
                >
                  {selectedIds.length === linkedQuestions.length ? (
                    <CheckSquare className="w-4 h-4 text-cyan-600" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400" />
                  )}
                  {selectedIds.length === linkedQuestions.length
                    ? 'إلغاء تحديد الكل'
                    : 'تحديد جميع الأسئلة'}
                </button>

                {selectedIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold text-cyan-700 dark:text-cyan-300">
                      تم تحديد {toArabicDigits(selectedIds.length)} سؤال
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuestionFocus({
                          questionIds: selectedIds,
                          title: `مجموعة مختارة (${toArabicDigits(selectedIds.length)} سؤال) — ${activeLesson.title}`,
                          fromFoundations: true,
                          lessonId: activeLesson.id,
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      فتح المحدد
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onStartFocusedQuiz(
                          selectedQuestionsList,
                          `تدريب مختار (${activeLesson.title})`
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                    >
                      <Play className="w-3.5 h-3.5" />
                      اختبار المحدد
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(`custom-${activeLesson.id}`, `#/set/${selectedIds.join(',')}`)
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200"
                    >
                      {copiedKey === `custom-${activeLesson.id}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedKey === `custom-${activeLesson.id}` ? 'تم النسخ' : 'نسخ رابط المحدد'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Question Link Cards */}
            <div className="space-y-2.5">
              {linkedQuestions.map((q) => {
                const isSelected = selectedIds.includes(q.id);
                const catMeta = CATEGORY_META[q.category];
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border p-3.5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-500/5'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-cyan-500/40'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => toggleSelectQuestion(q.id)}
                        aria-label={`تحديد سؤال ${q.originalNumber}`}
                        className="mt-0.5 text-slate-400 hover:text-cyan-600 shrink-0"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-5 h-5 text-cyan-600" />
                        ) : (
                          <Square className="w-5 h-5" />
                        )}
                      </button>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold">
                            نموذج {toArabicDigits(q.origin.packCode)} • س{toArabicDigits(q.origin.originalNumber)}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${catMeta.badgeClass}`}>
                            {q.subSkill}
                          </span>
                          {q.appearances.length > 1 && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                              <Layers className="w-3 h-3" />
                              {toArabicDigits(q.appearances.length)} نماذج
                            </span>
                          )}
                          {!isQuestionUnlocked(q, hasFullAccess) && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                              <Lock className="w-2.5 h-2.5" />
                              للمشتركين
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                          <RichArabicText text={q.prompt} />
                          {q.comparisonValues && (
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-2">
                              (<RichArabicText text={q.comparisonValues.first} /> مقابل{' '}
                              <RichArabicText text={q.comparisonValues.second} />)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenQuestionFocus({
                            questionIds: [q.id],
                            title: `نموذج ${toArabicDigits(q.origin.packCode)} • سؤال ${toArabicDigits(q.origin.originalNumber)}`,
                            fromFoundations: true,
                            lessonId: activeLesson.id,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-cyan-500/40 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500 hover:text-white text-xs font-bold transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        فتح السؤال
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(`q-${q.id}`, `#/q/${q.id}`)}
                        title="نسخ الرابط المباشر للسؤال"
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-cyan-600 hover:border-cyan-500/40 bg-white dark:bg-slate-800"
                      >
                        {copiedKey === `q-${q.id}` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
      </div>
    </div>
  );
};
