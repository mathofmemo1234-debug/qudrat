import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Cloud,
  CloudOff,
  Copy,
  Database,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Unlock,
  UploadCloud,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { User } from 'firebase/auth';
import {
  clearRuntimeFirebaseConfig,
  FirebaseWebConfig,
  getActiveFirebaseConfig,
  saveRuntimeFirebaseConfig,
} from '../../firebase/config';
import {
  signInWithEmail,
  signInWithGooglePopup,
  signOutUser,
  signUpWithEmail,
} from '../../firebase/authService';
import {
  deletePackFromFirestore,
  deleteUserSubscription,
  listSubscribers,
  publishPackToFirestore,
  setUserSubscription,
  SubscriberRecord,
} from '../../firebase/firestoreService';
import { TestPack, UnifiedBankState } from '../../types/qudrat';
import { toArabicDigits } from '../../utils/arabicNumbers';

interface AdminPanelViewProps {
  unifiedBank: UnifiedBankState;
  rawPacks: TestPack[];
  currentUser: User | null;
  isAdmin: boolean;
  effectiveIsAdmin: boolean;
  cloudSyncing: boolean;
  onUnlockLocalAdmin: () => void;
  onExitAdmin: () => void;
  onRefreshCloud: () => Promise<void>;
  onDeleteLocalPack: (packId: string) => void;
}

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  unifiedBank,
  rawPacks,
  currentUser,
  isAdmin,
  effectiveIsAdmin,
  cloudSyncing,
  onUnlockLocalAdmin,
  onExitAdmin,
  onRefreshCloud,
  onDeleteLocalPack,
}) => {
  const activeCfg = getActiveFirebaseConfig();
  const [cfgJson, setCfgJson] = useState('');
  const [cfgForm, setCfgForm] = useState<FirebaseWebConfig>(
    activeCfg.config ?? {
      apiKey: '',
      authDomain: '',
      projectId: '',
      storageBucket: '',
      messagingSenderId: '',
      appId: '',
    }
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);
  const [busyPackId, setBusyPackId] = useState<string | null>(null);

  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>([]);
  const [subUid, setSubUid] = useState('');
  const [subEmail, setSubEmail] = useState('');
  const [subNote, setSubNote] = useState('');
  const [subBusy, setSubBusy] = useState(false);

  const refreshSubscribers = async () => {
    if (!isAdmin) return;
    try {
      const list = await listSubscribers();
      setSubscribers(list);
    } catch {
      // ignore if rules not deployed yet
    }
  };

  useEffect(() => {
    if (isAdmin) {
      refreshSubscribers();
    }
  }, [isAdmin]);

  const handleActivateSubscriber = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubBusy(true);
    try {
      await setUserSubscription(subUid, {
        active: true,
        email: subEmail,
        note: subNote,
        activatedBy: currentUser?.email ?? 'admin',
      });
      setStatusMsg(`تم تفعيل العضوية الكاملة للحساب (${subUid.trim()}).`);
      setSubUid('');
      setSubEmail('');
      setSubNote('');
      await refreshSubscribers();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'فشل تفعيل اشتراك الطالب.');
    } finally {
      setSubBusy(false);
    }
  };

  const handleToggleSubActive = async (sub: SubscriberRecord) => {
    setErrorMsg(null);
    setSubBusy(true);
    try {
      await setUserSubscription(sub.uid, {
        active: !sub.active,
        email: sub.email,
        note: sub.note,
        activatedBy: currentUser?.email ?? 'admin',
      });
      await refreshSubscribers();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر تحديث حالة الاشتراك.');
    } finally {
      setSubBusy(false);
    }
  };

  const handleDeleteSub = async (uid: string) => {
    setErrorMsg(null);
    setSubBusy(true);
    try {
      await deleteUserSubscription(uid);
      await refreshSubscribers();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر حذف سجل الاشتراك.');
    } finally {
      setSubBusy(false);
    }
  };

  const handleParseConfigJson = () => {
    setErrorMsg(null);
    try {
      const cleaned = cfgJson
        .replace(/const\s+\w+\s*=\s*/, '')
        .replace(/;?\s*$/, '')
        .replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":')
        .replace(/'/g, '"');
      const parsed = JSON.parse(cleaned) as Partial<FirebaseWebConfig>;
      if (!parsed.apiKey || !parsed.projectId || !parsed.appId) {
        setErrorMsg('الكود لا يحتوي على apiKey و projectId و appId.');
        return;
      }
      const next: FirebaseWebConfig = {
        apiKey: parsed.apiKey,
        authDomain: parsed.authDomain || `${parsed.projectId}.firebaseapp.com`,
        projectId: parsed.projectId,
        storageBucket: parsed.storageBucket || `${parsed.projectId}.appspot.com`,
        messagingSenderId: parsed.messagingSenderId || '',
        appId: parsed.appId,
      };
      setCfgForm(next);
      saveRuntimeFirebaseConfig(next);
      setStatusMsg('تم حفظ إعدادات Firebase! أعد تحميل الصفحة لتفعيل الاتصال.');
    } catch {
      setErrorMsg('تعذر قراءة كود إعدادات Firebase. تأكد من نسخه كـ JSON صحيح.');
    }
  };

  const handleSaveConfigForm = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!cfgForm.apiKey.trim() || !cfgForm.projectId.trim() || !cfgForm.appId.trim()) {
      setErrorMsg('يرجى إدخال apiKey و projectId و appId على الأقل.');
      return;
    }
    saveRuntimeFirebaseConfig(cfgForm);
    setStatusMsg('تم حفظ إعدادات Firebase Spark! أعد تحميل الصفحة لتفعيل الاتصال الفوري.');
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      if (authMode === 'login') {
        await signInWithEmail(email, password);
        setStatusMsg('تم تسجيل الدخول بنجاح.');
      } else {
        await signUpWithEmail(email, password);
        setStatusMsg('تم إنشاء الحساب بنجاح! انسخ UID وأضفه في Firestore داخل admins/{uid}.');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'فشل تسجيل الدخول.');
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await signInWithGooglePopup();
      setStatusMsg('تم تسجيل الدخول بحساب Google.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'فشل تسجيل الدخول عبر Google.');
    }
  };

  const handlePublishToCloud = async (packId: string) => {
    const pack = rawPacks.find((p) => p.id === packId);
    if (!pack) return;
    setErrorMsg(null);
    setStatusMsg(null);
    setBusyPackId(packId);
    try {
      await publishPackToFirestore(pack, currentUser?.email ?? 'admin', 'published');
      await onRefreshCloud();
      setStatusMsg(`تم نشر «${pack.title}» إلى Firestore Spark بنجاح (قراءة واحدة فقط للطلاب!).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'فشل النشر إلى Firestore.');
    } finally {
      setBusyPackId(null);
    }
  };

  const handleDeleteCloudPack = async (packId: string) => {
    setErrorMsg(null);
    setBusyPackId(packId);
    try {
      await deletePackFromFirestore(packId, currentUser?.email ?? 'admin');
      await onRefreshCloud();
      setStatusMsg('تم حذف الحزمة من Firestore.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'فشل حذف الحزمة السحابية.');
    } finally {
      setBusyPackId(null);
    }
  };

  const handleCopyUid = () => {
    if (!currentUser?.uid) return;
    navigator.clipboard.writeText(currentUser.uid);
    setCopiedUid(true);
    setTimeout(() => setCopiedUid(false), 2000);
  };

  // Strict Admin Gate when not yet authorized
  if (!effectiveIsAdmin) {
    return (
      <div className="max-w-xl mx-auto py-6 space-y-5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            <ArrowRight className="w-4 h-4" />
            العودة إلى واجهة الطالب
          </button>
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Lock className="w-3.5 h-3.5" />
            بوابة محصورة بالمدير فقط
          </span>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 space-y-5 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                تسجيل دخول مدير المنصة
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                هذه البوابة مخفية عن الطلاب وتُفتح عبر الرابط السري أو الاختصار فقط
              </p>
            </div>
          </div>

          {statusMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-200 text-xs font-bold">
              {statusMsg}
            </div>
          )}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-200 text-xs font-bold">
              {errorMsg}
            </div>
          )}

          {activeCfg.config ? (
            currentUser ? (
              <div className="space-y-3">
                <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 text-xs space-y-2">
                  <div className="font-extrabold text-amber-700 dark:text-amber-300">
                    تم تسجيل الدخول بحساب ({currentUser.email || currentUser.uid})، لكنه لا يملك صلاحية مدير بعد.
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="text-[11px] font-mono bg-white/70 dark:bg-slate-900 px-2 py-1 rounded">
                      {currentUser.uid}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyUid}
                      className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-300"
                    >
                      {copiedUid ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    أضف هذا الـ UID داخل مجموعة <code dir="ltr">admins</code> في Firestore Console ثم اضغط تحديث.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold"
                  >
                    تحقق من الصلاحية الآن
                  </button>
                  <button
                    type="button"
                    onClick={signOutUser}
                    className="px-4 py-2 rounded-xl bg-rose-500/15 text-rose-500 text-xs font-bold"
                  >
                    تسجيل الخروج
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <form onSubmit={handleAuthSubmit} className="space-y-2.5">
                  <input
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-xs"
                  />
                  <input
                    type="password"
                    dir="ltr"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="كلمة المرور"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-xs"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold"
                    >
                      <LogIn className="w-4 h-4" />
                      {authMode === 'login' ? 'دخول المدير' : 'إنشاء حساب'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode((m) => (m === 'login' ? 'signup' : 'login'))}
                      className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
                    >
                      {authMode === 'login' ? 'حساب جديد' : 'لدي حساب'}
                    </button>
                  </div>
                </form>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold"
                >
                  الدخول بحساب Google
                </button>
              </div>
            )
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                لم يتم ربط مشروع <strong>Firebase Spark</strong> بعد. يمكنك فتح لوحة الإدارة المحلية الآن لمعاينة أدوات إدارة النماذج ومنع الازدواجية وربط قاعدة البيانات.
              </div>
              <button
                type="button"
                onClick={onUnlockLocalAdmin}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-l from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-sm font-extrabold shadow-lg"
              >
                <Unlock className="w-4 h-4" />
                فتح لوحة المدير (الوضع المحلي)
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-500" />
            لوحة المدير وقاعدة بيانات Firebase Spark (المجانية)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            خطة Spark مجانية ١٠٠٪ بدون بطاقة ائتمان — تخزين موحد قابل للتوسع لأكثر من ١٣٠ نموذجاً بنظام الحزم المجمّعة
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-extrabold ${
              activeCfg.config
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300'
            }`}
          >
            {activeCfg.config ? <Cloud className="w-4 h-4" /> : <CloudOff className="w-4 h-4" />}
            {activeCfg.config
              ? `متصل بمشروع: ${activeCfg.config.projectId}`
              : 'الوضع المحلي (بانتظار ربط Firebase Spark)'}
          </div>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-rose-500 hover:bg-rose-500/10"
          >
            <LogOut className="w-3.5 h-3.5" />
            إغلاق وضع المدير
          </button>
        </div>
      </div>

      {/* Open-Ended Scalable Bank Overview */}
      <section className="rounded-3xl border border-cyan-500/30 bg-gradient-to-l from-slate-900 to-indigo-950 text-white p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-cyan-300">بنية توسع مفتوحة بلا حد أقصى (١٣٠+ نموذج)</div>
            <h3 className="text-xl font-extrabold">
              النماذج المفعّلة حالياً: {toArabicDigits(unifiedBank.stats.totalPacks)} نموذج
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-bold">
            <span className="px-3 py-1.5 rounded-xl bg-white/10">
              إجمالي الخانات: {toArabicDigits(unifiedBank.stats.totalPackSlots)}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-200">
              الأسئلة الفريدة: {toArabicDigits(unifiedBank.stats.uniqueQuestions)}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-200">
              توفير منع التكرار: {toArabicDigits(unifiedBank.stats.duplicateSavingsPct)}٪
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-300">
          كل نموذج يُخزّن كحزمة مجمّعة (قراءة واحدة فقط من Firestore)، وتُربط الأسئلة المتكررة بأصلها تلقائياً عند إضافة أي عدد من النماذج الجديدة (١٣٠، ٢٠٠، ٥٠٠+).
        </p>
      </section>

      {statusMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-200 text-xs font-bold">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-200 text-xs font-bold">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Firebase Spark Connection Config */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-cyan-500" />
              ١. ربط مشروع Firebase Spark المجاني
            </h3>
            {activeCfg.source === 'runtime' && (
              <button
                type="button"
                onClick={() => {
                  clearRuntimeFirebaseConfig();
                  setStatusMsg('تم مسح الإعدادات المحلية. أعد تحميل الصفحة.');
                }}
                className="text-xs font-bold text-rose-500 hover:underline"
              >
                فصل الربط
              </button>
            )}
          </div>

          <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <li>أنشئ مشروعاً مجانياً على Firebase Console (خطة Spark الافتراضية — لا تتطلب بطاقة دفع).</li>
            <li>فعّل <strong>Authentication</strong> (البريد الإلكتروني أو Google) و<strong>Cloud Firestore</strong> (Standard).</li>
            <li>انسخ كائن <code>firebaseConfig</code> من إعدادات تطبيق الويب والصقه أدناه.</li>
            <li>انشر قواعد الأمان المولدة في ملف <code>firestore.rules</code> عبر <code>firebase deploy --only firestore:rules</code>.</li>
          </ol>

          <div className="space-y-2">
            <textarea
              rows={3}
              dir="ltr"
              value={cfgJson}
              onChange={(e) => setCfgJson(e.target.value)}
              placeholder='الصق كائن firebaseConfig هنا مباشرة... { "apiKey": "...", "projectId": "...", "appId": "..." }'
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 font-mono text-xs"
            />
            <button
              type="button"
              onClick={handleParseConfigJson}
              disabled={!cfgJson.trim()}
              className="px-4 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 text-white text-xs font-bold disabled:opacity-40"
            >
              تعبئة وحفظ من الكائن
            </button>
          </div>

          <form onSubmit={handleSaveConfigForm} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <input
              dir="ltr"
              placeholder="apiKey"
              value={cfgForm.apiKey}
              onChange={(e) => setCfgForm({ ...cfgForm, apiKey: e.target.value })}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-mono"
            />
            <input
              dir="ltr"
              placeholder="projectId"
              value={cfgForm.projectId}
              onChange={(e) => setCfgForm({ ...cfgForm, projectId: e.target.value })}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-mono"
            />
            <input
              dir="ltr"
              placeholder="authDomain"
              value={cfgForm.authDomain}
              onChange={(e) => setCfgForm({ ...cfgForm, authDomain: e.target.value })}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-mono"
            />
            <input
              dir="ltr"
              placeholder="appId"
              value={cfgForm.appId}
              onChange={(e) => setCfgForm({ ...cfgForm, appId: e.target.value })}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-mono"
            />
            <button
              type="submit"
              className="sm:col-span-2 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold"
            >
              حفظ إعدادات Firebase محلياً
            </button>
          </form>
        </section>

        {/* Admin Auth & Verification Card */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-5 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            ٢. حساب المدير والتحقق من الصلاحية
          </h3>

          {!activeCfg.config ? (
            <div className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 leading-relaxed">
              تعمل الآن في <strong>الوضع المحلي للمدير</strong>. عند إتمام الخطوة (١) وربط Firebase Spark، سيُطلب تسجيل الدخول بحساب المدير الموثق في <code dir="ltr">admins/{'{uid}'}</code>.
            </div>
          ) : currentUser ? (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">المستخدم المسجل:</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white" dir="ltr">
                    {currentUser.email || currentUser.uid}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">UID:</span>
                  <div className="flex items-center gap-1.5">
                    <code className="text-[11px] font-mono bg-slate-200/70 dark:bg-slate-800 px-2 py-0.5 rounded">
                      {currentUser.uid}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyUid}
                      className="p-1 rounded-lg hover:bg-cyan-500/15 text-cyan-500"
                      title="نسخ UID"
                    >
                      {copiedUid ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-slate-500">صلاحية المدير:</span>
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                    مدير موثق (Admin ✓)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onRefreshCloud}
                  disabled={cloudSyncing}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${cloudSyncing ? 'animate-spin' : ''}`} />
                  تحديث من السحابة
                </button>
                <button
                  type="button"
                  onClick={signOutUser}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-300 text-xs font-bold"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  تسجيل الخروج
                </button>
              </div>
            </div>
          ) : null}
        </section>
      </div>

      {/* Unified Packs Management Table */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            سجل النماذج الموحّدة وإدارة النشر السحابي
          </h3>
          <span className="text-xs text-slate-500">
            كل نموذج = مستند حزمة واحد في Firestore
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2.5 px-3">النموذج</th>
                <th className="py-2.5 px-3">إجمالي الأسئلة</th>
                <th className="py-2.5 px-3">أسئلة جديدة فريدة</th>
                <th className="py-2.5 px-3">مكررة مرتبطة بأصلها</th>
                <th className="py-2.5 px-3">مصدر التخزين</th>
                <th className="py-2.5 px-3">إجراءات المدير</th>
              </tr>
            </thead>
            <tbody>
              {unifiedBank.packs.map((p) => (
                <tr
                  key={p.id}
                  className="border-b last:border-b-0 border-slate-100 dark:border-slate-800/70"
                >
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                    نموذج {toArabicDigits(p.code)} — {p.title}
                  </td>
                  <td className="py-3 px-3 font-semibold">{toArabicDigits(p.stats.totalSlots)}</td>
                  <td className="py-3 px-3 font-bold text-emerald-600 dark:text-emerald-400">
                    {toArabicDigits(p.stats.uniqueToThisPack)}
                  </td>
                  <td className="py-3 px-3 font-bold text-amber-600 dark:text-amber-400">
                    {toArabicDigits(p.stats.reusedFromEarlierPacks)}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        p.storageSource === 'firestore'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          : p.storageSource === 'local'
                          ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                          : 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                      }`}
                    >
                      {p.storageSource === 'firestore'
                        ? 'سحابي Firestore'
                        : p.storageSource === 'local'
                        ? 'محلي مستورد'
                        : 'مدمج بالمنصة'}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      {isAdmin && p.storageSource !== 'firestore' && (
                        <button
                          type="button"
                          disabled={busyPackId === p.id}
                          onClick={() => handlePublishToCloud(p.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold disabled:opacity-50"
                        >
                          <UploadCloud className="w-3.5 h-3.5" />
                          نشر للسحابة
                        </button>
                      )}
                      {p.storageSource === 'local' && (
                        <button
                          type="button"
                          onClick={() => onDeleteLocalPack(p.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10"
                          title="حذف من المحلي"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {isAdmin && p.storageSource === 'firestore' && (
                        <button
                          type="button"
                          disabled={busyPackId === p.id}
                          onClick={() => handleDeleteCloudPack(p.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10"
                          title="حذف من Firestore"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Student Subscriptions Manager */}
      <section className="rounded-3xl border border-emerald-500/30 bg-white dark:bg-slate-900/85 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-emerald-500" />
              إدارة اشتراكات الطلاب (تفعيل العضوية الكاملة)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              عند تواصل الطالب عبر الواتساب وإرسال معرّف حسابه (UID)، أدخله هنا لفتح جميع أسئلة النماذج له فوراً.
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={refreshSubscribers}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              تحديث القائمة
            </button>
          )}
        </div>

        {!isAdmin ? (
          <div className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500">
            سجّل دخول المدير عبر Firebase أولاً لإدارة اشتراكات الطلاب السحابية في مجموعة <code dir="ltr">subscriptions/{'{uid}'}</code>.
          </div>
        ) : (
          <>
            <form onSubmit={handleActivateSubscriber} className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
              <input
                type="text"
                required
                dir="ltr"
                value={subUid}
                onChange={(e) => setSubUid(e.target.value)}
                placeholder="UID الطالب"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-mono"
              />
              <input
                type="email"
                dir="ltr"
                value={subEmail}
                onChange={(e) => setSubEmail(e.target.value)}
                placeholder="البريد الإلكتروني (اختياري)"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={subNote}
                onChange={(e) => setSubNote(e.target.value)}
                placeholder="ملاحظة (مثلاً: باقة شهرية)"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                disabled={subBusy}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold disabled:opacity-50"
              >
                <UserPlus className="w-4 h-4" />
                تفعيل الطالب
              </button>
            </form>

            {subscribers.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                      <th className="py-2 px-2">UID</th>
                      <th className="py-2 px-2">البريد</th>
                      <th className="py-2 px-2">ملاحظة</th>
                      <th className="py-2 px-2">الحالة</th>
                      <th className="py-2 px-2">إجراء</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscribers.map((s) => (
                      <tr key={s.uid} className="border-b last:border-b-0 border-slate-100 dark:border-slate-800/70">
                        <td className="py-2 px-2 font-mono text-[11px]" dir="ltr">{s.uid}</td>
                        <td className="py-2 px-2" dir="ltr">{s.email ?? '—'}</td>
                        <td className="py-2 px-2">{s.note ?? '—'}</td>
                        <td className="py-2 px-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                              s.active
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                            }`}
                          >
                            {s.active ? 'مفعّل' : 'موقوف'}
                          </span>
                        </td>
                        <td className="py-2 px-2 flex items-center gap-2">
                          <button
                            type="button"
                            disabled={subBusy}
                            onClick={() => handleToggleSubActive(s)}
                            className="text-xs font-bold text-cyan-600 hover:underline"
                          >
                            {s.active ? 'إيقاف' : 'تفعيل'}
                          </button>
                          <button
                            type="button"
                            disabled={subBusy}
                            onClick={() => handleDeleteSub(s.uid)}
                            className="p-1 text-rose-500 hover:bg-rose-500/10 rounded"
                            title="حذف"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};
