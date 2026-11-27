import React from 'react';
import { Lock, LogIn, MessageCircle } from 'lucide-react';
import { CATEGORY_META, NormalizedQuestion, Question } from '../../types/qudrat';
import {
  buildWhatsAppRequestUrl,
  WHATSAPP_DISPLAY,
  WHATSAPP_INTL,
} from '../../utils/accessControl';
import { toArabicDigits } from '../../utils/arabicNumbers';

interface LockedQuestionCardProps {
  question: Question | NormalizedQuestion;
  userEmail?: string | null;
  userUid?: string | null;
  isSignedIn: boolean;
  onOpenAuth: () => void;
}

/**
 * Displays only safe metadata + WhatsApp unlock CTA for questions beyond the free first-10 limit.
 * Intentionally never renders question prompt, choices, diagrams, or solution.
 */
export const LockedQuestionCard: React.FC<LockedQuestionCardProps> = ({
  question,
  userEmail = null,
  userUid = null,
  isSignedIn,
  onOpenAuth,
}) => {
  const catMeta = CATEGORY_META[question.category];
  const origin =
    'origin' in question && question.origin
      ? question.origin
      : {
          packCode: question.packId.replace(/^pack-/, ''),
          originalNumber: question.originalNumber,
        };

  const whatsappUrl = buildWhatsAppRequestUrl({
    contextLabel: `نموذج ${toArabicDigits(origin.packCode)} • سؤال ${toArabicDigits(origin.originalNumber)}`,
    userEmail,
    userUid,
  });

  return (
    <article className="rounded-3xl border border-dashed border-amber-500/40 bg-gradient-to-l from-amber-50/70 via-white to-emerald-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/20 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-amber-500/15">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-700 text-white text-xs font-extrabold">
            <Lock className="w-3 h-3" />
            نموذج {toArabicDigits(origin.packCode)} • س{toArabicDigits(origin.originalNumber)}
          </span>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${catMeta.badgeClass}`}>
            {catMeta.label}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {question.subSkill}
          </span>
        </div>

        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
          يتطلب التفعيل
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
            السؤال {toArabicDigits(origin.originalNumber)} من نموذج {toArabicDigits(origin.packCode)} متاح بعد التفعيل
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            أول ١٠ أسئلة من كل نموذج متاحة مجاناً بالكامل، وبقية الأسئلة مع الحلول السريعة تتطلب طلب التفعيل عبر الواتساب.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-md shadow-emerald-600/20 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>طلب التفعيل واتساب ({WHATSAPP_DISPLAY})</span>
          </a>

          {!isSignedIn && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-cyan-500/50 text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              <LogIn className="w-3.5 h-3.5 text-cyan-600" />
              تسجيل الدخول
            </button>
          )}
        </div>
      </div>

      <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
        رقم الواتساب المعتمد للطلبات: <span dir="ltr">{WHATSAPP_INTL}</span> ({WHATSAPP_DISPLAY})
      </div>
    </article>
  );
};
