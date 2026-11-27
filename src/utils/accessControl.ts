import { NormalizedPackManifest, NormalizedQuestion, Question } from '../types/qudrat';

export const FREE_QUESTIONS_PER_PACK = 10;
export const WHATSAPP_DISPLAY = '0545841974';
export const WHATSAPP_INTL = '+966545841974';
export const WHATSAPP_WA_DIGITS = '966545841974';

export function buildWhatsAppRequestUrl(opts?: {
  contextLabel?: string;
  userEmail?: string | null;
  userUid?: string | null;
}): string {
  const lines = [
    'السلام عليكم، أرغب في طلب تفعيل العضوية الكاملة في منصة مِحور القدرات لفتح جميع أسئلة النماذج والحلول السريعة.',
  ];
  if (opts?.contextLabel) {
    lines.push(`المحتوى المطلوب: ${opts.contextLabel}`);
  }
  if (opts?.userEmail) {
    lines.push(`البريد الإلكتروني: ${opts.userEmail}`);
  }
  if (opts?.userUid) {
    lines.push(`معرّف الحساب (UID): ${opts.userUid}`);
  }
  return `https://wa.me/${WHATSAPP_WA_DIGITS}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function isQuestionUnlocked(
  question: Question | NormalizedQuestion,
  hasFullAccess: boolean,
  activePack?: NormalizedPackManifest | null
): boolean {
  if (hasFullAccess) return true;
  if (activePack) {
    const ref = activePack.questionRefs.find((r) => r.questionId === question.id);
    if (ref) {
      return ref.slotNumber <= FREE_QUESTIONS_PER_PACK;
    }
  }
  const num =
    'origin' in question && question.origin
      ? question.origin.originalNumber
      : question.originalNumber;
  return num <= FREE_QUESTIONS_PER_PACK;
}
