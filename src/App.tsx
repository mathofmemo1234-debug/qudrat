import { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  loadCustomPacks,
  REGISTERED_PACKS,
  saveCustomPacks,
} from './data/registry';
import { subscribeAuthState } from './firebase/authService';
import { isFirebaseConfigured } from './firebase/config';
import {
  checkUserIsAdmin,
  fetchCloudPacks,
  loadCloudUserProgress,
  saveCloudUserProgress,
} from './firebase/firestoreService';
import { MathFontId, QuestionCategory, TestPack } from './types/qudrat';
import { auditQuestionBank, buildUnifiedBank } from './utils/dedup';
import { AppShell, NavTab } from './components/layout/AppShell';
import { DashboardView } from './components/dashboard/DashboardView';
import { QuestionBankView } from './components/bank/QuestionBankView';
import { ExamSimulatorView } from './components/exam/ExamSimulatorView';
import { MathAndVectorStudio } from './components/studio/MathAndVectorStudio';
import { DedupAndImportView } from './components/studio/DedupAndImportView';
import { AdminPanelView } from './components/admin/AdminPanelView';

const PREFS_KEY = 'qudrat_user_prefs_v1';
const LOCAL_ADMIN_SESSION_KEY = 'qudrat_local_admin_unlocked_v1';

function isAdminHash(): boolean {
  return typeof window !== 'undefined' && window.location.hash === '#/admin';
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>(() =>
    isAdminHash() ? 'admin' : 'dashboard'
  );
  const [adminRouteOpen, setAdminRouteOpen] = useState<boolean>(() => isAdminHash());
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [mathFont, setMathFont] = useState<MathFontId>('amiri');
  const [selectedPackId, setSelectedPackId] = useState<string>('all');
  const [customPacks, setCustomPacks] = useState<TestPack[]>(() =>
    loadCustomPacks().map((p) => ({ ...p, storageSource: 'local' }))
  );
  const [cloudPacks, setCloudPacks] = useState<TestPack[]>([]);
  const [cloudSyncing, setCloudSyncing] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [localAdminUnlocked, setLocalAdminUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(LOCAL_ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [bankInitialCategory, setBankInitialCategory] = useState<QuestionCategory | 'all'>('all');
  const [autoStartExam, setAutoStartExam] = useState(false);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      return raw ? JSON.parse(raw).bookmarks ?? [] : [];
    } catch {
      return [];
    }
  });

  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      return raw ? JSON.parse(raw).solvedMap ?? {} : {};
    } catch {
      return {};
    }
  });

  const firebaseConfigured = isFirebaseConfigured();
  const effectiveIsAdmin = firebaseConfigured ? isAdmin : localAdminUnlocked;

  useEffect(() => {
    const onHashChange = () => {
      const open = isAdminHash();
      setAdminRouteOpen(open);
      if (open) {
        setActiveTab('admin');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a' || e.code === 'KeyA')) {
        e.preventDefault();
        if (isAdminHash()) {
          window.location.hash = '';
          setAdminRouteOpen(false);
          setActiveTab('dashboard');
        } else {
          window.location.hash = '#/admin';
          setAdminRouteOpen(true);
          setActiveTab('admin');
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ bookmarks, solvedMap }));
    } catch {
      // Ignore storage quota errors
    }
    if (currentUser && firebaseConfigured) {
      saveCloudUserProgress(currentUser.uid, { bookmarks, solvedMap }).catch(() => {});
    }
  }, [bookmarks, solvedMap, currentUser, firebaseConfigured]);

  const refreshCloudData = useCallback(async (adminFlag = isAdmin) => {
    if (!isFirebaseConfigured()) return;
    setCloudSyncing(true);
    try {
      const packs = await fetchCloudPacks(adminFlag);
      setCloudPacks(packs);
    } finally {
      setCloudSyncing(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!firebaseConfigured) return;
    const unsub = subscribeAuthState(async (user) => {
      setCurrentUser(user);
      if (user) {
        const admin = await checkUserIsAdmin(user.uid);
        setIsAdmin(admin);
        await refreshCloudData(admin);
        const progress = await loadCloudUserProgress(user.uid);
        if (progress) {
          setBookmarks((prev) => Array.from(new Set([...prev, ...progress.bookmarks])));
          setSolvedMap((prev) => ({ ...progress.solvedMap, ...prev }));
        }
      } else {
        setIsAdmin(false);
        await refreshCloudData(false);
      }
    });
    refreshCloudData(false);
    return unsub;
  }, [firebaseConfigured]);

  const allRawPacks = useMemo(() => {
    const map = new Map<string, TestPack>();
    for (const p of REGISTERED_PACKS) {
      map.set(p.id, { ...p, storageSource: 'builtin', status: 'published' });
    }
    for (const p of customPacks) {
      map.set(p.id, { ...p, storageSource: 'local', status: p.status ?? 'published' });
    }
    for (const p of cloudPacks) {
      map.set(p.id, { ...p, storageSource: 'firestore' });
    }
    return Array.from(map.values());
  }, [customPacks, cloudPacks]);

  const unifiedBank = useMemo(() => buildUnifiedBank(allRawPacks), [allRawPacks]);
  const audit = useMemo(() => auditQuestionBank(unifiedBank.questions), [unifiedBank.questions]);

  const handleToggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRecordAnswer = (id: string, isCorrect: boolean) => {
    setSolvedMap((prev) => ({ ...prev, [id]: isCorrect }));
  };

  const handleAddPack = (pack: TestPack) => {
    setCustomPacks((prev) => {
      const next = [...prev, { ...pack, storageSource: 'local' as const }];
      saveCustomPacks(next);
      return next;
    });
  };

  const handleDeleteLocalPack = (packId: string) => {
    setCustomPacks((prev) => {
      const next = prev.filter((p) => p.id !== packId);
      saveCustomPacks(next);
      return next;
    });
  };

  const handleResetCustomPacks = () => {
    setCustomPacks([]);
    saveCustomPacks([]);
  };

  const handleUnlockLocalAdmin = () => {
    setLocalAdminUnlocked(true);
    try {
      sessionStorage.setItem(LOCAL_ADMIN_SESSION_KEY, '1');
    } catch {
      // ignore
    }
  };

  const handleExitAdmin = () => {
    setLocalAdminUnlocked(false);
    try {
      sessionStorage.removeItem(LOCAL_ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
    if (window.location.hash === '#/admin') {
      window.location.hash = '';
    }
    setAdminRouteOpen(false);
    setActiveTab('dashboard');
  };

  const handleSelectPack = (packId: string) => {
    setSelectedPackId(packId);
    setBankInitialCategory('all');
    setActiveTab('bank');
  };

  const safeTab: NavTab =
    (activeTab === 'admin' || activeTab === 'dedup' || activeTab === 'studio') &&
    !effectiveIsAdmin &&
    !adminRouteOpen
      ? 'dashboard'
      : activeTab;

  return (
    <AppShell
      activeTab={safeTab}
      onSelectTab={setActiveTab}
      theme={theme}
      onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      mathFont={mathFont}
      onChangeMathFont={setMathFont}
      totalQuestions={unifiedBank.questions.length}
      totalPacks={unifiedBank.packs.length}
      packs={unifiedBank.packs}
      selectedPackId={selectedPackId}
      onSelectPack={handleSelectPack}
      firebaseConnected={firebaseConfigured}
      isAdmin={effectiveIsAdmin}
      onExitAdmin={handleExitAdmin}
    >
      {safeTab === 'dashboard' && (
        <DashboardView
          questions={unifiedBank.questions}
          unifiedBank={unifiedBank}
          audit={audit}
          solvedMap={solvedMap}
          isAdmin={effectiveIsAdmin}
          onNavigate={setActiveTab}
          onJumpToCategory={(cat) => {
            setBankInitialCategory(cat);
            setActiveTab('bank');
          }}
          onSelectPack={handleSelectPack}
          onStartFullExam={() => {
            setAutoStartExam(true);
            setActiveTab('exam');
          }}
        />
      )}

      {safeTab === 'bank' && (
        <QuestionBankView
          key={`${bankInitialCategory}-${selectedPackId}`}
          packs={unifiedBank.packs}
          questions={unifiedBank.questions}
          initialCategory={bankInitialCategory}
          selectedPackId={selectedPackId}
          onChangePack={setSelectedPackId}
          bookmarks={bookmarks}
          isAdmin={effectiveIsAdmin}
          onToggleBookmark={handleToggleBookmark}
          onRecordAnswer={handleRecordAnswer}
        />
      )}

      {safeTab === 'exam' && (
        <ExamSimulatorView
          questions={unifiedBank.questions}
          autoStartFull={autoStartExam}
          onConsumeAutoStart={() => setAutoStartExam(false)}
          onRecordAnswer={handleRecordAnswer}
        />
      )}

      {safeTab === 'studio' && effectiveIsAdmin && (
        <MathAndVectorStudio mathFont={mathFont} onChangeMathFont={setMathFont} />
      )}

      {safeTab === 'dedup' && effectiveIsAdmin && (
        <DedupAndImportView
          packs={allRawPacks}
          allQuestions={unifiedBank.questions}
          unifiedBank={unifiedBank}
          audit={audit}
          onAddPack={handleAddPack}
          onResetCustomPacks={handleResetCustomPacks}
        />
      )}

      {(safeTab === 'admin' || (adminRouteOpen && !effectiveIsAdmin)) && safeTab === 'admin' && (
        <AdminPanelView
          unifiedBank={unifiedBank}
          rawPacks={allRawPacks}
          currentUser={currentUser}
          isAdmin={isAdmin}
          effectiveIsAdmin={effectiveIsAdmin}
          cloudSyncing={cloudSyncing}
          onUnlockLocalAdmin={handleUnlockLocalAdmin}
          onExitAdmin={handleExitAdmin}
          onRefreshCloud={() => refreshCloudData(isAdmin)}
          onDeleteLocalPack={handleDeleteLocalPack}
        />
      )}
    </AppShell>
  );
}

export default App;
