import React, { useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  CopyCheck,
  Eye,
  Filter,
  GitCompare,
  GraduationCap,
  Image as ImageIcon,
  Lock,
  LogIn,
  MessageCircle,
  RotateCcw,
  Search,
} from 'lucide-react';
import { QuestionFocusSelection } from '../../types/foundations';
import {
  CATEGORY_META,
  ChoiceKey,
  DifficultyLevel,
  NormalizedPackManifest,
  NormalizedQuestion,
  QuestionCategory,
} from '../../types/qudrat';
import {
  buildWhatsAppRequestUrl,
  FREE_QUESTIONS_PER_PACK,
  isQuestionUnlocked,
  WHATSAPP_DISPLAY,
  WHATSAPP_INTL,
} from '../../utils/accessControl';
import { normalizeArabic, toArabicDigits } from '../../utils/arabicNumbers';
import { LockedQuestionCard } from '../common/LockedQuestionCard';
import { QuestionCard } from './QuestionCard';

interface QuestionBankViewProps {
  packs: NormalizedPackManifest[];
  questions: NormalizedQuestion[];
  initialCategory?: QuestionCategory | 'all';
  selectedPackId?: string;
  onChangePack?: (packId: string) => void;
  focusedSelection?: QuestionFocusSelection | null;
  onClearFocusSelection?: () => void;
  onReturnToFoundations?: (lessonId?: string) => void;
  bookmarks: string[];
  isAdmin?: boolean;
  hasFullAccess?: boolean;
  currentUser?: User | null;
  onOpenAuth?: () => void;
  onToggleBookmark: (id: string) => void;
  onRecordAnswer: (id: string, isCorrect: boolean) => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  packs,
  questions,
  initialCategory = 'all',
  selectedPackId,
  onChangePack,
  focusedSelection = null,
  onClearFocusSelection,
  onReturnToFoundations,
  bookmarks,
  isAdmin = false,
  hasFullAccess = false,
  currentUser = null,
  onOpenAuth,
  onToggleBookmark,
  onRecordAnswer,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [internalPack, setInternalPack] = useState<string>(selectedPackId ?? 'all');
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | 'all'>(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [visualOnly, setVisualOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [recurringOnly, setRecurringOnly] = useState(false);
  const [similarOnly, setSimilarOnly] = useState(false);
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(null);
  const [showAllSolutions, setShowAllSolutions] = useState(false);
  const [answers, setAnswers] = useState<Record<string, ChoiceKey>>({});
  const [copiedFocusLink, setCopiedFocusLink] = useState(false);

  useEffect(() => {
    if (selectedPackId !== undefined) {
      setInternalPack(selectedPackId);
    }
  }, [selectedPackId]);

  const selectedPack = selectedPackId !== undefined ? selectedPackId : internalPack;
  const handlePackSelect = (nextPack: string) => {
    setInternalPack(nextPack);
    onChangePack?.(nextPack);
  };

  const activePackManifest = useMemo(
    () => (selectedPack === 'all' ? null : packs.find((p) => p.id === selectedPack) ?? null),
    [packs, selectedPack]
  );

  const packSlotOrder = useMemo(() => {
    if (!activePackManifest) return null;
    const map = new Map<string, number>();
    for (const ref of activePackManifest.questionRefs) {
      map.set(ref.questionId, ref.slotNumber);
    }
    return map;
  }, [activePackManifest]);

  const focusOrderMap = useMemo(() => {
    if (!focusedSelection || focusedSelection.questionIds.length === 0) return null;
    const map = new Map<string, number>();
    focusedSelection.questionIds.forEach((id, idx) => map.set(id, idx));
    return map;
  }, [focusedSelection]);

  const filtered = useMemo(() => {
    const normQuery = normalizeArabic(searchQuery);
    const list = questions.filter((q) => {
      if (focusOrderMap && !focusOrderMap.has(q.id)) return false;
      if (focusedQuestionId) {
        const target = questions.find((item) => item.id === focusedQuestionId);
        const linkedIds = new Set(target?.similarLinks.map((l) => l.questionId) ?? []);
        if (q.id !== focusedQuestionId && !linkedIds.has(q.id)) return false;
      }
      if (!focusOrderMap && packSlotOrder && !packSlotOrder.has(q.id)) return false;
      if (selectedCategory !== 'all' && q.category !== selectedCategory) return false;
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
      if (visualOnly && !q.diagramId) return false;
      if (bookmarkedOnly && !bookmarks.includes(q.id)) return false;
      if (recurringOnly && q.appearances.length < 2) return false;
      if (similarOnly && q.similarLinks.length === 0) return false;
      if (normQuery) {
        const appearancesText = q.appearances
          .map((a) => `${a.packCode} ${a.originalNumber}`)
          .join(' ');
        const hay = normalizeArabic(
          `${q.originalNumber} ${appearancesText} ${q.prompt} ${q.subSkill} ${q.keywords.join(' ')} ${q.comparisonValues?.first ?? ''} ${q.comparisonValues?.second ?? ''}`
        );
        if (!hay.includes(normQuery)) return false;
      }
      return true;
    });

    if (focusOrderMap) {
      return [...list].sort(
        (a, b) => (focusOrderMap.get(a.id) ?? 9999) - (focusOrderMap.get(b.id) ?? 9999)
      );
    }

    if (packSlotOrder) {
      return [...list].sort(
        (a, b) => (packSlotOrder.get(a.id) ?? 9999) - (packSlotOrder.get(b.id) ?? 9999)
      );
    }
    return list;
  }, [
    questions,
    focusOrderMap,
    focusedQuestionId,
    packSlotOrder,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    visualOnly,
    bookmarkedOnly,
    recurringOnly,
    similarOnly,
    bookmarks,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    handlePackSelect('all');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setVisualOnly(false);
    setBookmarkedOnly(false);
    setRecurringOnly(false);
    setSimilarOnly(false);
    setFocusedQuestionId(null);
    onClearFocusSelection?.();
  };

  const handleCopyFocusUrl = () => {
    if (!focusedSelection || typeof window === 'undefined') return;
    const hash =
      focusedSelection.questionIds.length === 1
        ? `#/q/${focusedSelection.questionIds[0]}`
        : `#/set/${focusedSelection.questionIds.join(',')}`;
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedFocusLink(true);
    window.setTimeout(() => setCopiedFocusLink(false), 1800);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {activePackManifest
              ? `نموذج ${toArabicDigits(activePackManifest.code)}`
              : 'بنك الأسئلة الموحّد والمصنف'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {activePackManifest
              ? `عرض ${toArabicDigits(filtered.length)} سؤالاً مرتبة حسب تسلسل النموذج مع الحلول النموذجية وطرق الحل السريع`
              : `عرض ${toArabicDigits(filtered.length)} سؤالاً من أصل ${toArabicDigits(questions.length)} مع تتبع النماذج والمسائل المتشابهة`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAllSolutions((s) => !s)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs font-bold transition-all ${
            showAllSolutions
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
          }`}
        >
          <Eye className="w-4 h-4" />
          {showAllSolutions ? 'إظهار الحلول: مفعّل افتراضياً' : 'فتح الحلول النموذجية للكل'}
        </button>
      </div>

      {focusedSelection && (
        <div className="rounded-2xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-800 dark:text-cyan-100">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
            <span>
              {focusedSelection.title} ({toArabicDigits(filtered.length)} سؤال)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyFocusUrl}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/10"
            >
              {copiedFocusLink ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedFocusLink ? 'تم نسخ الرابط' : 'نسخ الرابط المباشر'}
            </button>
            {focusedSelection.fromFoundations && onReturnToFoundations && (
              <button
                type="button"
                onClick={() => onReturnToFoundations(focusedSelection.lessonId)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                العودة لقسم التأسيس
              </button>
            )}
            {onClearFocusSelection && (
              <button
                type="button"
                onClick={onClearFocusSelection}
                className="underline hover:text-cyan-600 px-1"
              >
                عرض جميع الأسئلة
              </button>
            )}
          </div>
        </div>
      )}

      {focusedQuestionId && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold text-amber-800 dark:text-amber-200">
          <span>عرض السؤال المختار مع المسائل المتشابهة المرتبطة به للمقارنة المباشرة</span>
          <button
            type="button"
            onClick={() => setFocusedQuestionId(null)}
            className="underline hover:text-amber-500"
          >
            إلغاء التركيز وعرض الكل
          </button>
        </div>
      )}

      {/* Filters Toolbar */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 space-y-3 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بنص السؤال، رقم النموذج، أو المهارة (مثلاً: خماسي، جذر، متوسط)..."
              className="w-full pr-10 pl-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as QuestionCategory | 'all')}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">كل التصنيفات ({toArabicDigits(questions.length)})</option>
            {(Object.keys(CATEGORY_META) as QuestionCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_META[cat].label}
              </option>
            ))}
          </select>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value as DifficultyLevel | 'all')}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">جميع المستويات</option>
            <option value="easy">أساسي</option>
            <option value="medium">متوسط</option>
            <option value="hard">متقدم</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
              <Filter className="w-3.5 h-3.5" />
              مرشحات سريعة:
            </span>
            <select
              value={selectedPack}
              onChange={(e) => handlePackSelect(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold"
            >
              <option value="all">كل النماذج ({toArabicDigits(packs.length)})</option>
              {[...packs]
                .sort((a, b) => Number(a.code) - Number(b.code))
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    نموذج {toArabicDigits(p.code)} ({toArabicDigits(p.stats.totalSlots)} سؤال)
                  </option>
                ))}
            </select>

            <button
              type="button"
              onClick={() => setVisualOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                visualOnly
                  ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              ذات الرسومات فقط
            </button>

            <button
              type="button"
              onClick={() => setSimilarOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                similarOnly
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              لها مسائل مشابهة
            </button>

            <button
              type="button"
              onClick={() => setRecurringOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                recurringOnly
                  ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <CopyCheck className="w-3.5 h-3.5" />
              المتكررة عبر النماذج
            </button>

            <button
              type="button"
              onClick={() => setBookmarkedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                bookmarkedOnly
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              المحفوظة ({toArabicDigits(bookmarks.length)})
            </button>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-cyan-500 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            إعادة تعيين
          </button>
        </div>
      </div>

      {/* Question List */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center space-y-2">
          <p className="text-base font-bold text-slate-700 dark:text-slate-200">
            لا توجد أسئلة مطابقة لمعايير البحث الحالية
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-bold text-cyan-500 hover:underline"
          >
            عرض جميع الأسئلة
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {!hasFullAccess &&
            filtered.some((q) => !isQuestionUnlocked(q, false, activePackManifest)) && (
              <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-l from-emerald-50/90 via-white to-amber-50/70 dark:from-emerald-950/30 dark:via-slate-900 dark:to-amber-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Lock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      أول {toArabicDigits(FREE_QUESTIONS_PER_PACK)} أسئلة من كل نموذج متاحة مجاناً بالكامل
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      لفتح بقية الأسئلة ({toArabicDigits(filtered.filter((q) => !isQuestionUnlocked(q, false, activePackManifest)).length)} سؤالاً إضافياً في العرض الحالي) اطلب التفعيل عبر الواتساب: <span dir="ltr" className="font-bold">{WHATSAPP_INTL}</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={buildWhatsAppRequestUrl({
                      contextLabel: activePackManifest
                        ? `نموذج ${toArabicDigits(activePackManifest.code)}`
                        : 'فتح جميع أسئلة النماذج',
                      userEmail: currentUser?.email,
                      userUid: currentUser?.uid,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>طلب عبر واتساب ({WHATSAPP_DISPLAY})</span>
                  </a>
                  {!currentUser && onOpenAuth && (
                    <button
                      type="button"
                      onClick={onOpenAuth}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
                    >
                      <LogIn className="w-3.5 h-3.5 text-cyan-600" />
                      تسجيل الدخول
                    </button>
                  )}
                </div>
              </div>
            )}

          {filtered.map((q) =>
            isQuestionUnlocked(q, hasFullAccess, activePackManifest) ? (
              <QuestionCard
                key={`${q.id}-${showAllSolutions ? 'open' : 'closed'}`}
                question={q}
                selectedChoice={answers[q.id]}
                onSelectChoice={(choice) => {
                  setAnswers((prev) => ({ ...prev, [q.id]: choice }));
                  onRecordAnswer(q.id, choice === q.correctAnswer);
                }}
                bookmarked={bookmarks.includes(q.id)}
                onToggleBookmark={() => onToggleBookmark(q.id)}
                showSolutionDefault={showAllSolutions}
                isAdmin={isAdmin}
                onSelectSimilarQuestion={(targetId) => setFocusedQuestionId(targetId)}
              />
            ) : (
              <LockedQuestionCard
                key={`locked-${q.id}`}
                question={q}
                userEmail={currentUser?.email}
                userUid={currentUser?.uid}
                isSignedIn={Boolean(currentUser)}
                onOpenAuth={() => onOpenAuth?.()}
              />
            )
          )}
        </div>
      )}
    </div>
  );
};
