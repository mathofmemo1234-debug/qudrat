import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CopyCheck,
  Fingerprint,
  GitCompare,
  Layers,
  Lightbulb,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  CATEGORY_META,
  CHOICE_KEYS,
  ChoiceKey,
  DIFFICULTY_META,
  NormalizedQuestion,
  Question,
  SimilarityRelationType,
} from '../../types/qudrat';
import { toArabicDigits } from '../../utils/arabicNumbers';
import { getQuestionFingerprint } from '../../utils/dedup';
import { DiagramRenderer } from '../diagrams/DiagramRenderer';
import { AutoFitLine } from '../math/AutoFitLine';
import { RichArabicText } from '../math/RichArabicText';

interface QuestionCardProps {
  question: Question | NormalizedQuestion;
  selectedChoice?: ChoiceKey;
  onSelectChoice?: (choice: ChoiceKey) => void;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  showSolutionDefault?: boolean;
  examMode?: boolean;
  isAdmin?: boolean;
  onSelectSimilarQuestion?: (questionId: string) => void;
}

const RELATION_LABEL: Record<SimilarityRelationType, { label: string; cls: string }> = {
  same_diagram: {
    label: 'نفس الرسم',
    cls: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  },
  changed_numbers: {
    label: 'تغيير أرقام',
    cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
  similar_concept: {
    label: 'فكرة مشابهة',
    cls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
  },
};

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedChoice,
  onSelectChoice,
  bookmarked = false,
  onToggleBookmark,
  showSolutionDefault = false,
  examMode = false,
  isAdmin = false,
  onSelectSimilarQuestion,
}) => {
  const [localSelected, setLocalSelected] = useState<ChoiceKey | undefined>(undefined);
  const [solutionOpen, setSolutionOpen] = useState(showSolutionDefault);

  const activeChoice = onSelectChoice ? selectedChoice : localSelected;
  const handleChoose = (c: ChoiceKey) => {
    if (onSelectChoice) {
      onSelectChoice(c);
    } else {
      setLocalSelected(c);
    }
  };

  const catMeta = CATEGORY_META[question.category];
  const diffMeta = DIFFICULTY_META[question.difficulty];
  const fingerprint =
    'fingerprint' in question && question.fingerprint
      ? question.fingerprint
      : getQuestionFingerprint(question);
  const origin =
    'origin' in question && question.origin
      ? question.origin
      : {
          packId: question.packId,
          packCode: question.packId.replace(/^pack-/, ''),
          originalNumber: question.originalNumber,
        };
  const appearances =
    'appearances' in question && Array.isArray(question.appearances)
      ? question.appearances
      : [origin];
  const similarLinks =
    'similarLinks' in question && Array.isArray(question.similarLinks)
      ? question.similarLinks
      : [];

  const isAnswered = Boolean(activeChoice);

  return (
    <article className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-5 sm:p-6 shadow-sm transition-all">
      {/* Header Metadata Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold shadow-sm">
            نموذج {toArabicDigits(origin.packCode)} • س{toArabicDigits(origin.originalNumber)}
          </span>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${catMeta.badgeClass}`}>
            {catMeta.label}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {question.subSkill}
          </span>
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${diffMeta.badgeClass}`}>
            {diffMeta.label}
          </span>
          {question.sourceTag && (
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-300 border border-rose-500/25">
              {question.sourceTag}
            </span>
          )}
          {!examMode && appearances.length > 1 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30">
              <CopyCheck className="w-3 h-3" />
              تكرر في {toArabicDigits(appearances.length)} نماذج
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isAdmin && !examMode && (
            <span
              title="البصمة المعيارية الفريدة لمنع الازدواجية"
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-2 py-1 rounded-lg"
            >
              <Fingerprint className="w-3 h-3 text-cyan-500" />
              {fingerprint}
            </span>
          )}
          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              title={bookmarked ? 'إزالة من المحفوظات' : 'حفظ للمراجعة'}
              className={`p-2 rounded-xl border transition-colors ${
                bookmarked
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>
      </div>

      {/* Main Prompt + Optional Diagram */}
      <div className={`grid gap-5 ${question.diagramId ? 'xl:grid-cols-[1fr_minmax(250px,320px)] items-start' : ''}`}>
        <div className="space-y-4 min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-loose min-w-0 overflow-hidden">
            <RichArabicText text={question.prompt} />
          </h3>

          {/* Comparison Cards if comparison question */}
          {question.comparisonValues && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-3.5 min-w-0 overflow-hidden">
                <div className="text-xs font-bold text-cyan-700 dark:text-cyan-300 mb-1.5">
                  القيمة الأولى
                </div>
                <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed min-w-0">
                  {question.comparisonValues.first.includes('[[') || question.comparisonValues.first.length <= 42 ? (
                    <AutoFitLine minScale={0.58}>
                      <RichArabicText text={question.comparisonValues.first} />
                    </AutoFitLine>
                  ) : (
                    <RichArabicText text={question.comparisonValues.first} />
                  )}
                </div>
              </div>
              <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-3.5 min-w-0 overflow-hidden">
                <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1.5">
                  القيمة الثانية
                </div>
                <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed min-w-0">
                  {question.comparisonValues.second.includes('[[') || question.comparisonValues.second.length <= 42 ? (
                    <AutoFitLine minScale={0.58}>
                      <RichArabicText text={question.comparisonValues.second} />
                    </AutoFitLine>
                  ) : (
                    <RichArabicText text={question.comparisonValues.second} />
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Four Choices: أ، ب، ج، د */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {CHOICE_KEYS.map((key) => {
              const isSelected = activeChoice === key;
              const isCorrect = question.correctAnswer === key;

              let btnClass =
                'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 hover:border-cyan-500/50 hover:bg-cyan-500/5';
              let badgeClass =
                'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30';

              if (examMode) {
                if (isSelected) {
                  btnClass =
                    'border-cyan-500 bg-cyan-500/15 text-cyan-900 dark:text-cyan-100 ring-2 ring-cyan-500/30';
                  badgeClass = 'bg-cyan-500 text-white border-cyan-400';
                }
              } else if (isAnswered) {
                if (isCorrect) {
                  btnClass =
                    'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100';
                  badgeClass = 'bg-emerald-500 text-white border-emerald-400';
                } else if (isSelected && !isCorrect) {
                  btnClass = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-100';
                  badgeClass = 'bg-rose-500 text-white border-rose-400';
                }
              }

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleChoose(key)}
                  className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-2xl border text-right transition-all min-w-0 overflow-hidden ${btnClass}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center font-extrabold text-sm shrink-0 ${badgeClass}`}
                    >
                      {key}
                    </span>
                    <div className="min-w-0 flex-1 text-base font-bold">
                      <AutoFitLine minScale={0.56}>
                        <RichArabicText text={question.choices[key]} />
                      </AutoFitLine>
                    </div>
                  </div>

                  {!examMode && isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  )}
                  {!examMode && isAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Diagram Panel */}
        {question.diagramId && (
          <div className="w-full min-w-0">
            <DiagramRenderer diagramId={question.diagramId} />
          </div>
        )}
      </div>

      {/* Origin Appearances & Similar Questions Bar */}
      {!examMode && (appearances.length > 1 || similarLinks.length > 0) && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          {appearances.length > 1 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-300">
                <Layers className="w-3.5 h-3.5" />
                النماذج التي ورد فيها السؤال (المصدر الأصلي نموذج {toArabicDigits(origin.packCode)}):
              </span>
              {appearances.map((ap) => (
                <span
                  key={`${ap.packId}-${ap.originalNumber}`}
                  className="px-2 py-0.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-200 font-semibold"
                >
                  نموذج {toArabicDigits(ap.packCode)} — س{toArabicDigits(ap.originalNumber)}
                </span>
              ))}
            </div>
          )}

          {similarLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-slate-600 dark:text-slate-300">
                <GitCompare className="w-3.5 h-3.5 text-amber-500" />
                مسائل مشابهة:
              </span>
              {similarLinks.slice(0, 4).map((link) => {
                const relMeta = RELATION_LABEL[link.relation];
                return (
                  <button
                    key={link.questionId}
                    type="button"
                    onClick={() => onSelectSimilarQuestion?.(link.questionId)}
                    title={link.reasonAr}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border font-bold transition-transform hover:-translate-y-0.5 ${relMeta.cls}`}
                  >
                    <span>
                      نموذج {toArabicDigits(link.targetOriginCode)} س{toArabicDigits(link.targetOriginNumber)}
                    </span>
                    <span className="opacity-75">• {relMeta.label}</span>
                    <span className="opacity-75">({toArabicDigits(Math.round(link.similarity * 100))}٪)</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Model Solution Section */}
      {!examMode && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setSolutionOpen((v) => !v)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 transition-colors"
          >
            <Lightbulb className="w-4 h-4" />
            <span>{solutionOpen ? 'إخفاء الحل النموذجي' : 'عرض الحل النموذجي بالخطوات'}</span>
            {solutionOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {solutionOpen && (
            <div className="mt-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-full">
                  الإجابة النموذجية: ({question.correctAnswer})
                </span>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <RichArabicText text={question.solutionSummary} />
                </span>
              </div>
              <ol className="space-y-1.5 list-decimal list-inside text-sm text-slate-700 dark:text-slate-200 leading-loose">
                {question.solutionSteps.map((step, i) => (
                  <li key={i}>
                    <RichArabicText text={step} />
                  </li>
                ))}
              </ol>

              {question.fastSolve && (
                <div className="mt-3 pt-3 border-t border-emerald-500/20 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-full">
                      <Zap className="w-3.5 h-3.5" />
                      لاحقة الحل السريع والذكي: {question.fastSolve.strategyName}
                    </span>
                    <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full">
                      الزمن المستهدف: ~{toArabicDigits(question.fastSolve.estimatedSeconds)} ثانية
                    </span>
                  </div>

                  <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-3 text-sm text-slate-800 dark:text-slate-100 leading-loose">
                    <span className="font-extrabold text-amber-700 dark:text-amber-300 ml-1">
                      كيف تحله بذكاء وسرعة:
                    </span>
                    <RichArabicText text={question.fastSolve.shortcut} />
                  </div>

                  <div className="rounded-xl bg-cyan-500/10 border border-cyan-500/20 p-3 text-sm text-slate-800 dark:text-slate-100 leading-loose">
                    <span className="inline-flex items-center gap-1 font-extrabold text-cyan-700 dark:text-cyan-300 ml-1">
                      <Target className="w-3.5 h-3.5" />
                      تحليل الإجابة والبدائل:
                    </span>
                    <RichArabicText text={question.fastSolve.answerAnalysis} />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
};
