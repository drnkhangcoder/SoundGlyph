import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  GUEST_SESSION_KEY,
  signInWithGoogleIdToken,
  signOutOfFirebase,
  subscribeToFirebaseUser,
} from '@/src/services/firebase/auth';
import { hasFirebaseConfig } from '@/src/services/firebase/config';

export type AuthStatus = 'initializing' | 'authenticated' | 'guest' | 'unauthenticated';

interface AuthStateValue {
  status: AuthStatus;
  user: User | null;
  firebaseConfigured: boolean;
  authError: string | null;
  signInWithGoogle: (idToken: string) => Promise<void>;
  continueAsGuest: () => Promise<void>;
  signOut: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthStateContext = createContext<AuthStateValue | null>(null);

function readableAuthError(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return 'We could not complete sign-in. Please try again or continue as a guest.';
}

export function AuthStateProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('initializing');
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let unsubscribe: () => void = () => undefined;
    AsyncStorage.getItem(GUEST_SESSION_KEY)
      .then((guestSession) => {
        if (!active) return;
        unsubscribe = subscribeToFirebaseUser((firebaseUser) => {
          if (!active) return;
          setUser(firebaseUser);
          setStatus(firebaseUser ? 'authenticated' : guestSession === 'true' ? 'guest' : 'unauthenticated');
        });
        if (!hasFirebaseConfig && guestSession !== 'true') setStatus('unauthenticated');
      })
      .catch(() => {
        if (active) setStatus('unauthenticated');
      });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const value = useMemo<AuthStateValue>(
    () => ({
      status,
      user,
      firebaseConfigured: hasFirebaseConfig,
      authError,
      signInWithGoogle: async (idToken) => {
        setAuthError(null);
        setStatus('initializing');
        try {
          await AsyncStorage.removeItem(GUEST_SESSION_KEY);
          await signInWithGoogleIdToken(idToken);
        } catch (error) {
          setStatus('unauthenticated');
          setAuthError(readableAuthError(error));
          throw error;
        }
      },
      continueAsGuest: async () => {
        await AsyncStorage.setItem(GUEST_SESSION_KEY, 'true');
        setUser(null);
        setAuthError(null);
        setStatus('guest');
      },
      signOut: async () => {
        setAuthError(null);
        await signOutOfFirebase();
        await AsyncStorage.removeItem(GUEST_SESSION_KEY);
        setUser(null);
        setStatus('unauthenticated');
      },
      clearAuthError: () => setAuthError(null),
    }),
    [status, user, authError],
  );

  return <AuthStateContext.Provider value={value}>{children}</AuthStateContext.Provider>;
}

export function useAuthState() {
  const state = useContext(AuthStateContext);
  if (!state) throw new Error('useAuthState must be used inside AuthStateProvider');
  return state;
}