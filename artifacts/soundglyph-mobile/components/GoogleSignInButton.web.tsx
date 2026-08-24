import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getFirebaseAuth } from '@/src/services/firebase/auth';
import { theme, font } from '@/src/theme';
import { useAuthState } from '@/src/state/AuthState';

export function GoogleSignInButton() {
  const { firebaseConfigured, clearAuthError } = useAuthState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const disabled = !firebaseConfigured || loading;
  return (
    <>
      <Pressable
        testID="button-google-sign-in"
        accessibilityRole="button"
        accessibilityLabel="Continue with Google"
        accessibilityState={{ disabled, busy: loading }}
        disabled={disabled}
        onPress={async () => {
          clearAuthError();
          setError(null);
          const auth = getFirebaseAuth();
          if (!auth) {
            setError('Google sign-in needs Firebase configuration.');
            return;
          }
          setLoading(true);
          try {
            await signInWithPopup(auth, new GoogleAuthProvider());
          } catch {
            setError('Google sign-in was not completed. Please try again.');
          } finally {
            setLoading(false);
          }
        }}
        style={({ pressed }) => [styles.button, disabled && styles.disabled, pressed && styles.pressed]}
      >
        {loading ? <ActivityIndicator size="small" color={theme.colors.text} /> : <Text style={styles.google}>G</Text>}
        <Text style={styles.text}>{loading ? 'Connecting…' : 'Continue with Google'}</Text>
      </Pressable>
      {error ? <Text accessibilityRole="alert" onPress={() => setError(null)} style={styles.error}>{error}</Text> : null}
    </>
  );
}

export function GoogleAuthError({ onDismiss }: { onDismiss: () => void }) {
  const { authError } = useAuthState();
  if (!authError) return null;
  return <Text accessibilityRole="alert" onPress={onDismiss} style={styles.error}>{authError}</Text>;
}

const styles = StyleSheet.create({
  button: { minHeight: 54, borderRadius: 16, backgroundColor: theme.colors.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 18 },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.72 },
  google: { color: theme.colors.background, fontFamily: font.bold, fontSize: 19 },
  text: { color: theme.colors.background, fontFamily: font.semibold, fontSize: 15 },
  error: { color: theme.colors.danger, fontFamily: font.medium, fontSize: 12, lineHeight: 18, textAlign: 'center' },
});