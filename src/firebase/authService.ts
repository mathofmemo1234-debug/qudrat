import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { getFirebaseServices } from './config';

export function subscribeAuthState(callback: (user: User | null) => void): () => void {
  const services = getFirebaseServices();
  if (!services) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(services.auth, callback);
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const services = getFirebaseServices();
  if (!services) throw new Error('لم يتم ربط إعدادات Firebase بعد.');
  const cred = await signInWithEmailAndPassword(services.auth, email, password);
  return cred.user;
}

export async function signUpWithEmail(email: string, password: string): Promise<User> {
  const services = getFirebaseServices();
  if (!services) throw new Error('لم يتم ربط إعدادات Firebase بعد.');
  const cred = await createUserWithEmailAndPassword(services.auth, email, password);
  return cred.user;
}

export async function signInWithGooglePopup(): Promise<User> {
  const services = getFirebaseServices();
  if (!services) throw new Error('لم يتم ربط إعدادات Firebase بعد.');
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(services.auth, provider);
  return cred.user;
}

export async function signOutUser(): Promise<void> {
  const services = getFirebaseServices();
  if (!services) return;
  await signOut(services.auth);
}
