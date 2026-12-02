import React, { useState } from 'react';
import { ExternalLink, LogIn, MessageCircle, UserPlus, X } from 'lucide-react';
import {
  signInWithEmail,
  signInWithGooglePopup,
  signUpWithEmail,
} from '../../firebase/authService';
import { isFirebaseConfigured } from '../../firebase/config';
import {
  buildWhatsAppRequestUrl,
  WHATSAPP_DISPLAY,
  WHATSAPP_INTL,
} from '../../utils/accessControl';

const GITHUB_PAGES_FALLBACK_URL = 'https://mathofmemo1234-debug.github.io/qudrat/';

interface StudentAuthModalProps {
  open: boolean;
  onClose: () => void;
}

export const StudentAuthModal: React.FC<StudentAuthModalProps> = ({ open, onClose }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const configured = isFirebaseConfigured();
  const isOnGitHubPages =
    typeof window !== 'undefined' && window.location.hostname === 'mathofmemo1234-debug.github.io';

  const formatAuthError = (err: unknown, fallback: string): string => {
    const raw = err instanceof Error ? err.message : '';
    if (raw.includes('auth/unauthorized-domain')) {
      return 'الدخول بحساب Google يتطلب تفعيل هذا النطاق في Firebase، يمكنك الدخول بالبريد الإلكتروني أو عبر زر «دخول بديل» أدناه.';
    }
    return raw || fallback;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      if (mode === 'login') {
        await signInWithEmail(email.trim(), password);
      } else {
        await signUpWithEmail(email.trim(), password);
      }
      onClose();
    } catch (err) {
      setErrorMsg(formatAuthError(err, 'تعذر إتمام تسجيل الدخول.'));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setErrorMsg(null);
    setLoading(true);
    try {
      await signInWithGooglePopup();
      onClose();
    } catch (err) {
      setErrorMsg(formatAuthError(err, 'تعذر تسجيل الدخول بحساب Google.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
      dir="rtl"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {mode === 'login' ? 'تسجيل الدخول للمنصة' : 'إنشاء حساب متدرب جديد'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              سجّل دخولك لحفظ تقدمك وتفعيل العضوية الكاملة لفتح جميع أسئلة النماذج
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!configured && (
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs font-bold text-amber-800 dark:text-amber-200">
            خدمة تسجيل الدخول السحابية غير مهيأة حالياً في هذه النسخة المحلية.
          </div>
        )}

        {errorMsg && (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-bold text-rose-700 dark:text-rose-300">
            {errorMsg}
          </div>
        )}

        <button
          type="button"
          disabled={!configured || loading}
          onClick={handleGoogle}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-bold text-slate-800 dark:text-white transition-colors disabled:opacity-50"
        >
          <LogIn className="w-4 h-4 text-cyan-600" />
          المتابعة بحساب Google
        </button>

        <div className="flex items-center gap-3 text-[11px] text-slate-400">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <span>أو بالبريد الإلكتروني</span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="كلمة المرور (٦ أحرف فأكثر)"
            className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <button
            type="submit"
            disabled={!configured || loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-gradient-to-l from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-sm shadow-md disabled:opacity-50"
          >
            {mode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            {mode === 'login' ? 'دخول' : 'إنشاء الحساب'}
          </button>
        </form>

        <div className="flex items-center justify-between text-xs pt-1">
          <button
            type="button"
            onClick={() => {
              setMode((m) => (m === 'login' ? 'signup' : 'login'));
              setErrorMsg(null);
            }}
            className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            {mode === 'login' ? 'ليس لديك حساب؟ أنشئ حساباً جديداً' : 'لديك حساب بالفعل؟ تسجيل الدخول'}
          </button>
        </div>

        {!isOnGitHubPages && (
          <a
            href={GITHUB_PAGES_FALLBACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/15 text-xs font-extrabold text-indigo-700 dark:text-indigo-300 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>دخول بديل (رابط المنصة المباشر على GitHub)</span>
          </a>
        )}

        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 space-y-2 text-xs">
          <p className="font-bold text-emerald-900 dark:text-emerald-200">
            لطلب الاشتراك وفتح جميع أسئلة النماذج:
          </p>
          <a
            href={buildWhatsAppRequestUrl({ contextLabel: 'طلب تفعيل حساب في منصة مِحور القدرات' })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>واتساب: {WHATSAPP_DISPLAY} ({WHATSAPP_INTL})</span>
          </a>
        </div>
      </div>
    </div>
  );
};
