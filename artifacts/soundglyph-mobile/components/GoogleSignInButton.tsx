import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import { theme, font } from '@/src/theme';
import { useAuthState } from '@/src/state/AuthState';

export function GoogleSignInButton() {
  const { firebaseConfigured, signInWithGoogle, authError, clearAuthError } = useAuthState();
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  });
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!response) return;
    if (response.type === 'cancel' || response.type === 'dismiss') {
      setLoading(false);
      setLocalError(null);
      return;
    }
    if (response.type === 'error') {
      setLoading(false);
      setLocalError('Google sign-in was not completed. Please try again.');
      return;
    }
    if (response.type === 'success') {
      const idToken = response.authentication?.idToken ?? response.params?.id_token;
      if (!idToken) {
        setLoading(false);
        setLocalError('Google did not return a sign-in token. Please check your OAuth setup.');
        return;
      }
      signInWithGoogle(idToken)
        .catch(() => undefined)
        .finally(() => setLoading(false));
    }
  }, [response, signInWithGoogle]);

  const disabled = !firebaseConfigured || !request || loading;
  return (
    <Pressable
      testID="button-google-sign-in"
      accessibilityRole="button"
      accessibilityLabel="Continue with Google"
      accessibilityState={{ disabled: disabled || undefined, busy: loading }}
      disabled={disabled}
      onPress={() => {
        clearAuthError();
        setLocalError(null);
        setLoading(true);
        promptAsync().catch(() => {
          setLoading(false);
          setLocalError('Google sign-in could not open. Please try again.');
        });
      }}
      style={({ pressed }) => [styles.button, disabled && styles.disabled, pressed && styles.pressed]}
    >
      {loading ? <ActivityIndicator size="small" color={theme.colors.text} /> : <Text style={styles.google}>G</Text>}
      <Text style={styles.text}>{loading ? 'Connecting…' : 'Continue with Google'}</Text>
    </Pressable>
  );
}

export function GoogleAuthError({ onDismiss }: { onDismiss: () => void }) {
  const { authError } = useAuthState();
  const [localError, setLocalError] = useState<string | null>(null);
  useEffect(() => {
    setLocalError(null);
  }, [authError]);
  if (!authError && !localError) return null;
  return <Text accessibilityRole="alert" onPress={() => { setLocalError(null); onDismiss(); }} style={styles.error}>{authError || localError}</Text>;
}

const styles = StyleSheet.create({
  button: { minHeight: 54, borderRadius: 16, backgroundColor: theme.colors.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 18 },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.72 },
  google: { color: theme.colors.background, fontFamily: font.bold, fontSize: 19 },
  text: { color: theme.colors.background, fontFamily: font.semibold, fontSize: 15 },
  error: { color: theme.colors.danger, fontFamily: font.medium, fontSize: 12, lineHeight: 18, textAlign: 'center' },
});