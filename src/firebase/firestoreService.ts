import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { TestPack } from '../types/qudrat';
import { getFirebaseServices } from './config';

const CLOUD_CACHE_KEY = 'mihwar_cloud_packs_cache_v1';

export interface CloudCatalogEntry {
  id: string;
  code: string;
  title: string;
  status: 'published' | 'draft';
  questionCount: number;
  updatedAt: string;
}

export async function checkUserIsAdmin(uid: string): Promise<boolean> {
  const services = getFirebaseServices();
  if (!services || !uid) return false;
  try {
    const snap = await getDoc(doc(services.db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchCloudPacks(isAdmin = false): Promise<TestPack[]> {
  const services = getFirebaseServices();
  if (!services) return [];

  try {
    const bundlesRef = collection(services.db, 'packBundles');
    const q = isAdmin ? query(bundlesRef) : query(bundlesRef, where('status', '==', 'published'));
    const snap = await getDocs(q);

    const packs: TestPack[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (Array.isArray(data.questions)) {
        packs.push({
          id: String(data.id ?? docSnap.id),
          code: String(data.code ?? docSnap.id),
          title: String(data.title ?? `نموذج ${docSnap.id}`),
          description: String(data.description ?? ''),
          sourceLabel: String(data.sourceLabel ?? 'Firestore Spark'),
          createdAt: String(data.createdAt ?? new Date().toISOString().slice(0, 10)),
          status: data.status === 'draft' ? 'draft' : 'published',
          storageSource: 'firestore',
          questions: data.questions,
        });
      }
    });

    try {
      window.localStorage.setItem(CLOUD_CACHE_KEY, JSON.stringify(packs));
    } catch {
      // Ignore cache quota error
    }

    return packs;
  } catch {
    try {
      const raw = window.localStorage.getItem(CLOUD_CACHE_KEY);
      return raw ? (JSON.parse(raw) as TestPack[]) : [];
    } catch {
      return [];
    }
  }
}

export async function publishPackToFirestore(
  pack: TestPack,
  adminEmail: string,
  status: 'published' | 'draft' = 'published'
): Promise<void> {
  const services = getFirebaseServices();
  if (!services) throw new Error('لم يتم تهيئة Firebase بعد.');

  const nowIso = new Date().toISOString();
  const bundleRef = doc(services.db, 'packBundles', pack.id);
  await setDoc(bundleRef, {
    id: pack.id,
    code: pack.code,
    title: pack.title,
    description: pack.description,
    sourceLabel: pack.sourceLabel,
    createdAt: pack.createdAt,
    status,
    questions: pack.questions,
    updatedAt: nowIso,
    updatedBy: adminEmail || 'admin',
  });

  // Update lightweight meta/catalog summary (1-read catalog pattern for Spark free tier)
  const catalogRef = doc(services.db, 'meta', 'catalog');
  let existingPacks: CloudCatalogEntry[] = [];
  try {
    const catSnap = await getDoc(catalogRef);
    if (catSnap.exists() && Array.isArray(catSnap.data().packs)) {
      existingPacks = catSnap.data().packs as CloudCatalogEntry[];
    }
  } catch {
    // Catalog doesn't exist yet
  }

  const nextEntry: CloudCatalogEntry = {
    id: pack.id,
    code: pack.code,
    title: pack.title,
    status,
    questionCount: pack.questions.length,
    updatedAt: nowIso,
  };

  const mergedCatalog = [
    ...existingPacks.filter((p) => p.id !== pack.id),
    nextEntry,
  ];

  await setDoc(catalogRef, {
    packs: mergedCatalog,
    updatedAt: nowIso,
    updatedBy: adminEmail || 'admin',
  });
}

export async function deletePackFromFirestore(
  packId: string,
  adminEmail: string
): Promise<void> {
  const services = getFirebaseServices();
  if (!services) throw new Error('لم يتم تهيئة Firebase بعد.');

  await deleteDoc(doc(services.db, 'packBundles', packId));

  const catalogRef = doc(services.db, 'meta', 'catalog');
  try {
    const catSnap = await getDoc(catalogRef);
    if (catSnap.exists() && Array.isArray(catSnap.data().packs)) {
      const nextPacks = (catSnap.data().packs as CloudCatalogEntry[]).filter(
        (p) => p.id !== packId
      );
      await setDoc(catalogRef, {
        packs: nextPacks,
        updatedAt: new Date().toISOString(),
        updatedBy: adminEmail || 'admin',
      });
    }
  } catch {
    // Ignore if catalog doc missing
  }
}

export async function loadCloudUserProgress(
  uid: string
): Promise<{ bookmarks: string[]; solvedMap: Record<string, boolean> } | null> {
  const services = getFirebaseServices();
  if (!services || !uid) return null;
  try {
    const snap = await getDoc(doc(services.db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      bookmarks: Array.isArray(data.bookmarks) ? data.bookmarks : [],
      solvedMap:
        data.solvedMap && typeof data.solvedMap === 'object' ? data.solvedMap : {},
    };
  } catch {
    return null;
  }
}

export async function saveCloudUserProgress(
  uid: string,
  payload: { bookmarks: string[]; solvedMap: Record<string, boolean> }
): Promise<void> {
  const services = getFirebaseServices();
  if (!services || !uid) return;
  await setDoc(doc(services.db, 'users', uid), {
    bookmarks: payload.bookmarks,
    solvedMap: payload.solvedMap,
    updatedAt: new Date().toISOString(),
  });
}

export interface SubscriberRecord {
  uid: string;
  active: boolean;
  email?: string;
  note?: string;
  activatedAt: string;
  activatedBy?: string;
}

export async function checkUserHasSubscription(uid: string): Promise<boolean> {
  const services = getFirebaseServices();
  if (!services || !uid) return false;
  try {
    const snap = await getDoc(doc(services.db, 'subscriptions', uid));
    return snap.exists() && snap.data().active === true;
  } catch {
    return false;
  }
}

export async function listSubscribers(): Promise<SubscriberRecord[]> {
  const services = getFirebaseServices();
  if (!services) return [];
  const snap = await getDocs(collection(services.db, 'subscriptions'));
  const rows: SubscriberRecord[] = [];
  snap.forEach((docSnap) => {
    const d = docSnap.data();
    rows.push({
      uid: docSnap.id,
      active: d.active === true,
      email: typeof d.email === 'string' ? d.email : undefined,
      note: typeof d.note === 'string' ? d.note : undefined,
      activatedAt: String(d.activatedAt ?? ''),
      activatedBy: typeof d.activatedBy === 'string' ? d.activatedBy : undefined,
    });
  });
  return rows;
}

export async function setUserSubscription(
  uid: string,
  payload: { active: boolean; email?: string; note?: string; activatedBy: string }
): Promise<void> {
  const services = getFirebaseServices();
  if (!services) throw new Error('لم يتم تهيئة Firebase بعد.');
  const cleanUid = uid.trim();
  if (!cleanUid) throw new Error('يرجى إدخال UID الطالب.');
  await setDoc(doc(services.db, 'subscriptions', cleanUid), {
    active: payload.active,
    ...(payload.email?.trim() ? { email: payload.email.trim() } : {}),
    ...(payload.note?.trim() ? { note: payload.note.trim() } : {}),
    activatedAt: new Date().toISOString(),
    activatedBy: payload.activatedBy || 'admin',
  });
}

export async function deleteUserSubscription(uid: string): Promise<void> {
  const services = getFirebaseServices();
  if (!services) throw new Error('لم يتم تهيئة Firebase بعد.');
  await deleteDoc(doc(services.db, 'subscriptions', uid.trim()));
}
