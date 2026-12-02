import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';

export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

const RUNTIME_CONFIG_KEY = 'mihwar_firebase_config_v1';

const DEFAULT_FIREBASE_CONFIG: FirebaseWebConfig = {
  apiKey: 'AIzaSyA5RGOm4BAEGVR_-BZBHByUScsx0z0ftSM',
  authDomain: 'qudrat-bb747.firebaseapp.com',
  projectId: 'qudrat-bb747',
  storageBucket: 'qudrat-bb747.firebasestorage.app',
  messagingSenderId: '623761862035',
  appId: '1:623761862035:web:01832a8ec11cf457828c66',
  measurementId: 'G-RX6LNY8SWE',
};

function readEnvConfig(): FirebaseWebConfig | null {
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY?.trim() ?? '';
  const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ?? '';
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() ?? '';
  const storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ?? '';
  const messagingSenderId = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ?? '';
  const appId = import.meta.env.VITE_FIREBASE_APP_ID?.trim() ?? '';
  const measurementId = import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim() ?? '';

  if (!apiKey || !projectId || !appId) return null;
  return {
    apiKey,
    authDomain: authDomain || `${projectId}.firebaseapp.com`,
    projectId,
    storageBucket: storageBucket || `${projectId}.appspot.com`,
    messagingSenderId,
    appId,
    ...(measurementId ? { measurementId } : {}),
  };
}

export function loadRuntimeFirebaseConfig(): FirebaseWebConfig | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(RUNTIME_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FirebaseWebConfig>;
    if (!parsed.apiKey || !parsed.projectId || !parsed.appId) return null;
    return {
      apiKey: parsed.apiKey.trim(),
      authDomain: (parsed.authDomain || `${parsed.projectId}.firebaseapp.com`).trim(),
      projectId: parsed.projectId.trim(),
      storageBucket: (parsed.storageBucket || `${parsed.projectId}.appspot.com`).trim(),
      messagingSenderId: (parsed.messagingSenderId || '').trim(),
      appId: parsed.appId.trim(),
    };
  } catch {
    return null;
  }
}

export function saveRuntimeFirebaseConfig(config: FirebaseWebConfig): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(RUNTIME_CONFIG_KEY, JSON.stringify(config));
}

export function clearRuntimeFirebaseConfig(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(RUNTIME_CONFIG_KEY);
}

export function getActiveFirebaseConfig(): {
  config: FirebaseWebConfig | null;
  source: 'env' | 'runtime' | 'default' | 'none';
} {
  const envCfg = readEnvConfig();
  if (envCfg) return { config: envCfg, source: 'env' };
  const rtCfg = loadRuntimeFirebaseConfig();
  if (rtCfg) return { config: rtCfg, source: 'runtime' };
  return { config: DEFAULT_FIREBASE_CONFIG, source: 'default' };
}

export function isFirebaseConfigured(): boolean {
  return getActiveFirebaseConfig().config !== null;
}

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;

export function getFirebaseServices(): {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
} | null {
  const { config } = getActiveFirebaseConfig();
  if (!config) return null;

  if (!cachedApp) {
    const existing = getApps();
    cachedApp = existing.length > 0 ? existing[0] : initializeApp(config);
    cachedAuth = getAuth(cachedApp);
    cachedDb = getFirestore(cachedApp);
  }

  return {
    app: cachedApp,
    auth: cachedAuth!,
    db: cachedDb!,
  };
}
