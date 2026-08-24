import React, { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { AppStateProvider } from '@/src/state/AppState';
import { AuthStateProvider, useAuthState } from '@/src/state/AuthState';
import { Redirect, useSegments } from 'expo-router';
import { ActivityIndicator, Text, View } from 'react-native';
import { theme, font } from '@/src/theme';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerBackTitle: 'Back' }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="auth" options={{ headerShown: false }} />
      <Stack.Screen name="sounds" options={{ headerShown: true }} />
    </Stack>
  );
}

function SessionGate() {
  const { status } = useAuthState();
  const segments = useSegments() as string[];
  if (status === 'initializing') return <View style={{ flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center', gap: 12 }}><ActivityIndicator color={theme.colors.accent} /><Text style={{ color: theme.colors.secondary, fontFamily: font.medium }}>Preparing SoundGlyph…</Text></View>;
  if (status === 'unauthenticated' && segments[0] !== 'auth') return <Redirect href={'/auth' as never} />;
  if ((status === 'guest' || status === 'authenticated') && segments[0] === 'auth') return <Redirect href="/" />;
  return <RootLayoutNav />;
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <AuthStateProvider>
            <AppStateProvider>
              <GestureHandlerRootView style={{ flex: 1 }}>
                <KeyboardProvider>
                  <SessionGate />
                </KeyboardProvider>
              </GestureHandlerRootView>
            </AppStateProvider>
          </AuthStateProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
