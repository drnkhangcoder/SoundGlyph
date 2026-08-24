import { Platform } from 'react-native';
import {
  Auth,
  GoogleAuthProvider,
  User,
  getAuth,
  inMemoryPersistence,
  initializeAuth,
  onAuthStateChanged,
  signInWithCredential,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { getFirebaseApp, hasFirebaseConfig } from '@/src/services/firebase/config';

export const GUEST_SESSION_KEY = 'soundglyph.guest-session';

let authInstance: Auth | null = null;

export function getFirebaseAuth(): Auth | null {
  if (!hasFirebaseConfig) return null;
  if (authInstance) return authInstance;
  const app = getFirebaseApp();
  if (!app) return null;
  if (Platform.OS === 'web') {
    authInstance = getAuth(app);
  } else {
    // Firebase 11.10.0 does not expose the React Native persistence adapter
    // from its public firebase/auth entrypoint. Use memory-only auth until a
    // supported Expo-compatible adapter is selected.
    authInstance = initializeAuth(app, { persistence: inMemoryPersistence });
  }
  return authInstance;
}

export function subscribeToFirebaseUser(listener: (user: User | null) => void): () => void {
  const auth = getFirebaseAuth();
  return auth ? onAuthStateChanged(auth, listener) : () => undefined;
}

export async function signInWithGoogleIdToken(idToken: string): Promise<User> {
  const auth = getFirebaseAuth();
  if (!auth) throw new Error('Firebase authentication is not configured.');
  const credential = GoogleAuthProvider.credential(idToken);
  const result = await signInWithCredential(auth, credential);
  return result.user;
}

export async function signOutOfFirebase(): Promise<void> {
  const auth = getFirebaseAuth();
  if (auth) await firebaseSignOut(auth);
}