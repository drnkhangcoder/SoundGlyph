import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { AppButton, Screen } from '@/src/components/UI';
import { GoogleAuthError, GoogleSignInButton } from '@/components/GoogleSignInButton';
import { useAuthState } from '@/src/state/AuthState';
import { font, theme } from '@/src/theme';

export default function AuthScreen() {
  const { status, firebaseConfigured, continueAsGuest, clearAuthError } = useAuthState();
  if (status === 'authenticated' || status === 'guest') return <Redirect href="/" />;
  if (status === 'initializing') {
    return <View style={styles.loading}><ActivityIndicator color={theme.colors.accent} /><Text style={styles.loadingText}>Preparing SoundGlyph…</Text></View>;
  }
  return <Screen><View style={styles.auth}><View style={styles.mark}><View style={styles.markLine} /><View style={styles.markLineShort} /></View><Text style={styles.brand}>SOUNDGLYPH</Text><Text style={styles.title}>See what matters.</Text><Text style={styles.subtitle}>A calm companion for the sounds and people around you.</Text><View style={styles.spacer} /><GoogleSignInButton /><GoogleAuthError onDismiss={clearAuthError} /><AppButton label="Continue without account" icon="arrow-right" secondary onPress={() => continueAsGuest()} /><Text style={styles.localNote}>{firebaseConfigured ? 'Your local settings stay on this device.' : 'Google sign-in needs configuration. You can still use SoundGlyph as a guest.'}</Text></View></Screen>;
}

const styles = StyleSheet.create({
  loading: { flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center', gap: 12 },
  loadingText: { color: theme.colors.secondary, fontFamily: font.medium, fontSize: 13 },
  auth: { flex: 1, minHeight: 690, justifyContent: 'center', gap: 16 },
  mark: { width: 58, height: 58, borderRadius: 19, backgroundColor: theme.colors.accentSoft, alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 5 },
  markLine: { width: 28, height: 5, borderRadius: 4, backgroundColor: theme.colors.accent, transform: [{ rotate: '-30deg' }] },
  markLineShort: { width: 16, height: 5, borderRadius: 4, backgroundColor: theme.colors.accent, transform: [{ rotate: '30deg' }] },
  brand: { color: theme.colors.accent, fontFamily: font.bold, fontSize: 12, letterSpacing: 2.5 },
  title: { color: theme.colors.text, fontFamily: font.semibold, fontSize: 32, letterSpacing: -0.8, marginTop: 6 },
  subtitle: { color: theme.colors.secondary, fontFamily: font.regular, fontSize: 15, lineHeight: 23, maxWidth: 310 },
  spacer: { minHeight: 70 },
  localNote: { color: theme.colors.muted, fontFamily: font.regular, fontSize: 11, lineHeight: 17, textAlign: 'center', paddingHorizontal: 16 },
});