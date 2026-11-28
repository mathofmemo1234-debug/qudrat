import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowUp,
  Atom,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  Compass,
  Copy,
  Database,
  FolderTree,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  LogOut,
  MessageCircle,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Timer,
  Type,
  UserCheck,
} from 'lucide-react';
import { MATH_FONTS, MathFontId, NormalizedPackManifest } from '../../types/qudrat';
import {
  buildWhatsAppRequestUrl,
  WHATSAPP_DISPLAY,
} from '../../utils/accessControl';
import { toArabicDigits } from '../../utils/arabicNumbers';

export type NavTab = 'dashboard' | 'foundations' | 'bank' | 'exam' | 'studio' | 'dedup' | 'admin';

interface AppShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  mathFont: MathFontId;
  onChangeMathFont: (font: MathFontId) => void;
  totalQuestions: number;
  totalPacks: number;
  packs: NormalizedPackManifest[];
  selectedPackId: string;
  onSelectPack: (packId: string) => void;
  firebaseConnected?: boolean;
  isAdmin?: boolean;
  hasFullAccess?: boolean;
  currentUser?: User | null;
  onOpenAuth?: () => void;
  onSignOut?: () => void;
  onExitAdmin?: () => void;
  children: React.ReactNode;
}

const PUBLIC_NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  sub: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'لوحة القيادة', sub: 'نظرة عامة ذكية', icon: LayoutDashboard },
  { id: 'foundations', label: 'قسم التأسيس', sub: 'القوانين والشرح والربط بالأسئلة', icon: GraduationCap },
  { id: 'bank', label: 'بنك الأسئلة', sub: 'تصنيف ومراجعة شاملة', icon: BookOpen },
  { id: 'exam', label: 'محاكي الاختبار', sub: 'تدريب مؤقّت وتحليل أداء', icon: Timer },
];

const ADMIN_NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  sub: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'studio', label: 'الرسومات والرياضيات', sub: 'مختبر RTL و SVG', icon: Compass },
  { id: 'dedup', label: 'منع الازدواجية والتوسع', sub: 'فحص ودمج النماذج', icon: ShieldCheck },
  { id: 'admin', label: 'لوحة المدير والسحابة', sub: 'إدارة القاعدة والنشر', icon: Database },
];

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
  mathFont,
  onChangeMathFont,
  totalQuestions,
  totalPacks,
  packs,
  selectedPackId,
  onSelectPack,
  firebaseConnected = false,
  isAdmin = false,
  hasFullAccess = false,
  currentUser = null,
  onOpenAuth,
  onSignOut,
  onExitAdmin,
  children,
}) => {
  const [modelsTreeOpen, setModelsTreeOpen] = useState(true);
  const [copiedUid, setCopiedUid] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const navItems = isAdmin ? [...PUBLIC_NAV_ITEMS, ...ADMIN_NAV_ITEMS] : PUBLIC_NAV_ITEMS;

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const sortedPacks = [...packs].sort((a, b) => Number(a.code) - Number(b.code));

  const handleCopyUserUid = () => {
    if (!currentUser?.uid) return;
    navigator.clipboard?.writeText(currentUser.uid).catch(() => {});
    setCopiedUid(true);
    window.setTimeout(() => setCopiedUid(false), 1800);
  };

  return (
    <div
      className={`min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 ${MATH_FONTS[mathFont].className}`}
      dir="rtl"
    >
      {/* Futuristic Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-36 -right-36 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-1/2 -left-36 w-96 h-96 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      {/* Desktop Sidebar */}
      <aside className="relative z-10 w-full lg:w-72 lg:min-h-screen shrink-0 border-b lg:border-b-0 lg:border-l border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/75 backdrop-blur-xl p-4 lg:p-5 flex flex-col justify-between">
        <div>
          {/* Brand */}
          <div className="flex items-center justify-between lg:justify-start gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
                <Atom className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                    مِحور القدرات
                  </h1>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  منصة التدريب على القدرات العامة
                </p>
              </div>
            </div>

            {/* Mobile Theme & Auth */}
            <div className="lg:hidden flex items-center gap-1.5">
              {currentUser ? (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-rose-600 dark:text-rose-300"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  خروج
                </button>
              ) : (
                onOpenAuth && (
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-cyan-600 text-white text-[11px] font-bold"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    دخول
                  </button>
                )
              )}
              <button
                type="button"
                onClick={onToggleTheme}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"
                aria-label="تبديل المظهر"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
              </button>
            </div>
          </div>

          {/* Student Login / Account Status Card */}
          <div className="mb-3 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-800/50 space-y-2">
            {currentUser ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-white truncate">
                    <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate" dir="ltr">{currentUser.email || currentUser.uid}</span>
                  </span>
                  {onSignOut && (
                    <button
                      type="button"
                      onClick={onSignOut}
                      className="text-[11px] font-bold text-rose-500 hover:underline shrink-0"
                    >
                      خروج
                    </button>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span
                    className={`font-bold px-2 py-0.5 rounded-full ${
                      hasFullAccess
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {isAdmin
                      ? 'مدير المنصة ✓'
                      : hasFullAccess
                      ? 'عضوية كاملة مفعّلة ✓'
                      : 'حساب مجاني (أول ١٠ أسئلة)'}
                  </span>
                  {!hasFullAccess && (
                    <button
                      type="button"
                      onClick={handleCopyUserUid}
                      title="نسخ معرّف الحساب لإرساله في واتساب التفعيل"
                      className="inline-flex items-center gap-1 text-[10px] font-bold text-cyan-700 dark:text-cyan-300 hover:underline"
                    >
                      {copiedUid ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copiedUid ? 'تم النسخ' : 'نسخ UID'}
                    </button>
                  )}
                </div>
                {!hasFullAccess && (
                  <a
                    href={buildWhatsAppRequestUrl({
                      contextLabel: 'تفعيل العضوية الكاملة',
                      userEmail: currentUser.email,
                      userUid: currentUser.uid,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    تفعيل واتساب ({WHATSAPP_DISPLAY})
                  </a>
                )}
              </>
            ) : (
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-800 dark:text-white">
                    حساب المتدرب
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    أول ١٠ أسئلة مجاناً/نموذج
                  </div>
                </div>
                {onOpenAuth && (
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-l from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-bold shadow-xs shrink-0"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    تسجيل الدخول
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Active Bank Badge (Clean for Students, Admin Badge only for Admin) */}
          <div className="mb-5 p-3 rounded-2xl border border-cyan-500/25 bg-gradient-to-l from-cyan-500/10 via-indigo-500/5 to-transparent">
            <div className="flex items-center justify-between text-xs font-semibold mb-1">
              <span className="flex items-center gap-1 text-cyan-700 dark:text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" />
                النماذج المتاحة
              </span>
              <span className="text-slate-600 dark:text-slate-300">
                {toArabicDigits(totalPacks)} نموذج • {toArabicDigits(totalQuestions)} سؤالاً
              </span>
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {toArabicDigits(totalQuestions)} سؤالاً تدريبياً معتمداً
            </div>

            {isAdmin && (
              <div className="mt-2 pt-2 border-t border-cyan-500/20 flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-300">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      firebaseConnected ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  وضع المدير نشط
                </span>
                {onExitAdmin && (
                  <button
                    type="button"
                    onClick={onExitAdmin}
                    className="inline-flex items-center gap-1 text-rose-500 hover:underline"
                  >
                    <LogOut className="w-3 h-3" />
                    خروج
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-right transition-all border ${
                    active
                      ? 'bg-gradient-to-l from-cyan-500/20 to-indigo-500/10 border-cyan-500/40 text-cyan-700 dark:text-cyan-200 shadow-sm'
                      : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold truncate">{item.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate hidden lg:block">
                      {item.sub}
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Expandable Models Tree ("النماذج" -> numbered models) */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 pt-1">
              <button
                type="button"
                onClick={() => setModelsTreeOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-right border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                    <FolderTree className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-100">النماذج</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                        {toArabicDigits(sortedPacks.length)}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      تصفح حسب رقم النموذج
                    </div>
                  </div>
                </div>
                {modelsTreeOpen ? (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                ) : (
                  <ChevronLeft className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>

              {modelsTreeOpen && (
                <div className="mt-1.5 mr-4 pr-3 border-r-2 border-slate-200 dark:border-slate-700/80 space-y-1">
                  <button
                    type="button"
                    onClick={() => onSelectPack('all')}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'bank' && selectedPackId === 'all'
                        ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-200 border border-cyan-500/30'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-px bg-slate-300 dark:bg-slate-600 inline-block" />
                      كل النماذج
                    </span>
                    <span className="text-[10px] text-slate-400">{toArabicDigits(totalQuestions)} سؤال</span>
                  </button>

                  {sortedPacks.map((p) => {
                    const isPackActive = activeTab === 'bank' && selectedPackId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onSelectPack(p.id)}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          isPackActive
                            ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-200 border border-cyan-500/30 shadow-xs'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-px bg-slate-300 dark:bg-slate-600 inline-block" />
                          نموذج {toArabicDigits(p.code)}
                        </span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                            isPackActive
                              ? 'bg-cyan-500 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {toArabicDigits(p.stats.totalSlots)} سؤال
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Footer Controls */}
        <div className="hidden lg:flex flex-col gap-3 pt-5 mt-5 border-t border-slate-200 dark:border-slate-800">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              <Type className="w-3.5 h-3.5 text-cyan-500" />
              خط الرياضيات العربية الموجهة
            </label>
            <select
              value={mathFont}
              onChange={(e) => onChangeMathFont(e.target.value as MathFontId)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {Object.values(MATH_FONTS).map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-800/80 hover:border-cyan-500/40 transition-colors text-xs font-bold"
          >
            <span>{theme === 'dark' ? 'الوضع الليلي المستقبلي' : 'الوضع النهاري الواضح'}</span>
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-cyan-400" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        {/* Compact Math Font Selector on Mobile */}
        <div className="lg:hidden mb-4 flex items-center gap-2">
          <Type className="w-4 h-4 text-cyan-500 shrink-0" />
          <select
            value={mathFont}
            onChange={(e) => onChangeMathFont(e.target.value as MathFontId)}
            className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold"
          >
            {Object.values(MATH_FONTS).map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        {children}
      </main>

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="العودة للبداية"
          title="العودة لأعلى الصفحة"
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-l from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-extrabold shadow-lg shadow-cyan-600/30 border border-white/20 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          <ArrowUp className="w-4 h-4" />
          <span>العودة للبداية</span>
        </button>
      )}
    </div>
  );
};
