import React, { useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Lock,
  LogIn,
  MessageCircle,
  Play,
  RotateCcw,
  Sliders,
  XCircle,
} from 'lucide-react';
import { CATEGORY_META, ChoiceKey, Question, QuestionCategory } from '../../types/qudrat';
import {
  buildWhatsAppRequestUrl,
  FREE_QUESTIONS_PER_PACK,
  isQuestionUnlocked,
  WHATSAPP_DISPLAY,
  WHATSAPP_INTL,
} from '../../utils/accessControl';
import { toArabicDigits } from '../../utils/arabicNumbers';
import { QuestionCard } from '../bank/QuestionCard';

interface ExamSimulatorViewProps {
  questions: Question[];
  autoStartFull?: boolean;
  onConsumeAutoStart?: () => void;
  customSession?: { questions: Question[]; title: string } | null;
  onConsumeCustomSession?: () => void;
  hasFullAccess?: boolean;
  currentUser?: User | null;
  onOpenAuth?: () => void;
  onRecordAnswer: (id: string, isCorrect: boolean) => void;
}

type ExamPhase = 'setup' | 'running' | 'results';

export const ExamSimulatorView: React.FC<ExamSimulatorViewProps> = ({
  questions,
  autoStartFull = false,
  onConsumeAutoStart,
  customSession = null,
  onConsumeCustomSession,
  hasFullAccess = false,
  currentUser = null,
  onOpenAuth,
  onRecordAnswer,
}) => {
  const unlockedPool = useMemo(
    () => questions.filter((q) => isQuestionUnlocked(q, hasFullAccess)),
    [questions, hasFullAccess]
  );

  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [categoryFilter, setCategoryFilter] = useState<QuestionCategory | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(Math.min(48, unlockedPool.length));
  const [timerEnabled, setTimerEnabled] = useState<boolean>(true);
  const [sessionTitle, setSessionTitle] = useState<string>('');

  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, ChoiceKey>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(48 * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const startSession = (
    cat: QuestionCategory | 'all',
    count: number,
    useTimer: boolean,
    explicitPool?: Question[],
    title = ''
  ) => {
    const rawChosen = explicitPool
      ? explicitPool.filter((q) => isQuestionUnlocked(q, hasFullAccess))
      : (cat === 'all' ? unlockedPool : unlockedPool.filter((q) => q.category === cat)).slice(
          0,
          Math.max(1, Math.min(count, unlockedPool.length))
        );
    const chosen = rawChosen.length > 0 ? rawChosen : unlockedPool.slice(0, 1);
    setExamQuestions(chosen);
    setSessionTitle(title);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged([]);
    setTimerEnabled(useTimer);
    setSecondsLeft(Math.max(1, chosen.length) * 60);
    setElapsedSeconds(0);
    setPhase('running');
  };

  useEffect(() => {
    if (customSession && customSession.questions.length > 0) {
      startSession('all', customSession.questions.length, true, customSession.questions, customSession.title);
      onConsumeCustomSession?.();
      return;
    }
    if (autoStartFull && unlockedPool.length > 0) {
      startSession('all', unlockedPool.length, true);
      onConsumeAutoStart?.();
    }
  }, [autoStartFull, customSession]);

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (timerEnabled) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            finishExam();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timerEnabled]);

  const finishExam = () => {
    for (const q of examQuestions) {
      if (answers[q.id]) {
        onRecordAnswer(q.id, answers[q.id] === q.correctAnswer);
      }
    }
    setPhase('results');
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${toArabicDigits(String(mins).padStart(2, '0'))}:${toArabicDigits(String(rem).padStart(2, '0'))}`;
  };

  const resultsSummary = useMemo(() => {
    let correct = 0;
    const byCat: Record<string, { total: number; correct: number }> = {};
    for (const q of examQuestions) {
      const catEntry = byCat[q.category] ?? { total: 0, correct: 0 };
      catEntry.total++;
      if (answers[q.id] === q.correctAnswer) {
        correct++;
        catEntry.correct++;
      }
      byCat[q.category] = catEntry;
    }
    const pct = examQuestions.length > 0 ? Math.round((correct / examQuestions.length) * 100) : 0;
    return { correct, total: examQuestions.length, pct, byCat };
  }, [examQuestions, answers]);

  if (phase === 'setup') {
    const availableCount =
      categoryFilter === 'all'
        ? unlockedPool.length
        : unlockedPool.filter((q) => q.category === categoryFilter).length;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            محاكي اختبار قياس المحوسب
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            تدرب تحت ظروف الاختبار الحقيقية مع مؤقت زمني، علامة المراجعة، وتقرير تشخيصي دقيق
          </p>
        </div>

        {!hasFullAccess && unlockedPool.length < questions.length && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs">
              <Lock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <div className="font-extrabold text-slate-900 dark:text-white">
                  وضع التجربة المجانية: أول {toArabicDigits(FREE_QUESTIONS_PER_PACK)} أسئلة من كل نموذج ({toArabicDigits(unlockedPool.length)} سؤالاً متاحاً)
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  لفتح المحاكي الكامل لجميع الأسئلة ({toArabicDigits(questions.length)} سؤالاً)، اطلب التفعيل عبر واتساب <span dir="ltr" className="font-bold">{WHATSAPP_INTL}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={buildWhatsAppRequestUrl({
                  contextLabel: 'تفعيل محاكي الاختبار الكامل',
                  userEmail: currentUser?.email,
                  userUid: currentUser?.uid,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                واتساب ({WHATSAPP_DISPLAY})
              </a>
              {!currentUser && onOpenAuth && (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                >
                  <LogIn className="w-3.5 h-3.5 text-cyan-600" />
                  دخول
                </button>
              )}
            </div>
          </div>
        )}

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-6 space-y-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-extrabold text-cyan-600 dark:text-cyan-400">
            <Sliders className="w-4 h-4" />
            إعدادات الجلسة الاختبارية
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">
                المجال المطلوب
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => {
                  const val = e.target.value as QuestionCategory | 'all';
                  setCategoryFilter(val);
                  const maxForCat =
                    val === 'all' ? unlockedPool.length : unlockedPool.filter((q) => q.category === val).length;
                  setQuestionCount(maxForCat);
                }}
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
              >
                <option value="all">الاختبار الشامل (المتاح • {toArabicDigits(unlockedPool.length)})</option>
                {(Object.keys(CATEGORY_META) as QuestionCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_META[cat].label} ({toArabicDigits(unlockedPool.filter((q) => q.category === cat).length)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">
                عدد الأسئلة ({toArabicDigits(Math.min(questionCount, availableCount))})
              </label>
              <input
                type="range"
                min={1}
                max={Math.max(1, availableCount)}
                value={Math.min(questionCount, availableCount)}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full accent-cyan-500 mt-2"
              />
            </div>
          </div>

          <label className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 cursor-pointer">
            <input
              type="checkbox"
              checked={timerEnabled}
              onChange={(e) => setTimerEnabled(e.target.checked)}
              className="w-4 h-4 accent-cyan-500"
            />
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                تفعيل المؤقت القياسي (دقيقة لكل سؤال)
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                الزمن المخصص: {toArabicDigits(Math.min(questionCount, availableCount))} دقيقة
              </div>
            </div>
          </label>

          <button
            type="button"
            onClick={() => startSession(categoryFilter, Math.min(questionCount, availableCount), timerEnabled)}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-l from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-sm shadow-lg shadow-cyan-500/25 transition-all"
          >
            <Play className="w-4 h-4" />
            بدء الاختبار الآن
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-l from-slate-900 to-indigo-950 text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
              <Award className="w-4 h-4" />
              {sessionTitle ? `نتيجة: ${sessionTitle}` : 'تم إنهاء الجلسة الاختبارية'}
            </div>
            <h2 className="text-3xl font-extrabold">
              نتيجتك: {toArabicDigits(resultsSummary.pct)}٪
            </h2>
            <p className="text-sm text-slate-300">
              أجبت إجابة صحيحة على {toArabicDigits(resultsSummary.correct)} من أصل{' '}
              {toArabicDigits(resultsSummary.total)} سؤالاً في زمن {formatTime(elapsedSeconds)}.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 font-bold text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            اختبار جديد
          </button>
        </div>

        {/* Category breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(resultsSummary.byCat).map(([cat, stat]) => {
            const meta = CATEGORY_META[cat as QuestionCategory];
            const pct = Math.round((stat.correct / stat.total) * 100);
            return (
              <div
                key={cat}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${meta.badgeClass}`}>
                    {meta.label}
                  </span>
                  <span className="text-sm font-extrabold">
                    {toArabicDigits(stat.correct)} / {toArabicDigits(stat.total)} ({toArabicDigits(pct)}٪)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: meta.accentColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Question-by-Question Review */}
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            المراجعة الشاملة مع الحلول النموذجية
          </h3>
          {examQuestions.map((q) => {
            const userAns = answers[q.id];
            const ok = userAns === q.correctAnswer;
            return (
              <div key={q.id} className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold">
                  {ok ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      إجابة صحيحة
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                      <XCircle className="w-4 h-4" />
                      {userAns ? `اخترت (${userAns}) — الصحيح (${q.correctAnswer})` : `لم يُجب — الصحيح (${q.correctAnswer})`}
                    </span>
                  )}
                </div>
                <QuestionCard
                  question={q}
                  selectedChoice={userAns}
                  showSolutionDefault={!ok}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Running Phase
  const currentQ = examQuestions[currentIndex];
  const isFlagged = currentQ ? flagged.includes(currentQ.id) : false;

  return (
    <div className="space-y-5">
      {/* Top Exam Status Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-sm font-extrabold text-slate-900 dark:text-white">
            السؤال {toArabicDigits(currentIndex + 1)} من {toArabicDigits(examQuestions.length)}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            تمت الإجابة: {toArabicDigits(Object.keys(answers).length)}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {timerEnabled && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 font-mono text-sm font-bold">
              <Clock className="w-4 h-4" />
              {formatTime(secondsLeft)}
            </span>
          )}
          <button
            type="button"
            onClick={() =>
              setFlagged((prev) =>
                prev.includes(currentQ.id)
                  ? prev.filter((id) => id !== currentQ.id)
                  : [...prev, currentQ.id]
              )
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
              isFlagged
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            {isFlagged ? 'معلّم للمراجعة' : 'علامة مراجعة'}
          </button>
          <button
            type="button"
            onClick={finishExam}
            className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition-colors"
          >
            إنهاء وتصحيح
          </button>
        </div>
      </div>

      {/* Question Card in Exam Mode */}
      {currentQ && (
        <QuestionCard
          question={currentQ}
          selectedChoice={answers[currentQ.id]}
          onSelectChoice={(choice) =>
            setAnswers((prev) => ({ ...prev, [currentQ.id]: choice }))
          }
          examMode
        />
      )}

      {/* Navigation & Palette */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
            السابق
          </button>
          <button
            type="button"
            disabled={currentIndex === examQuestions.length - 1}
            onClick={() => setCurrentIndex((i) => Math.min(examQuestions.length - 1, i + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold disabled:opacity-40"
          >
            التالي
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Question Palette */}
        <div className="flex flex-wrap justify-center gap-1.5 max-w-2xl">
          {examQuestions.map((q, idx) => {
            const answered = Boolean(answers[q.id]);
            const marked = flagged.includes(q.id);
            const active = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-bold border transition-all ${
                  active
                    ? 'border-cyan-500 bg-cyan-500 text-white shadow-sm'
                    : marked
                    ? 'border-amber-500 bg-amber-500/20 text-amber-600 dark:text-amber-300'
                    : answered
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500'
                }`}
              >
                {toArabicDigits(idx + 1)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
