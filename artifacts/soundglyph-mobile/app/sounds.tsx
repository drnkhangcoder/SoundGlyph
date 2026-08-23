import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Screen, SettingRow, Toggle } from '@/src/components/UI';
import { useAppState } from '@/src/state/AppState';
import { font, theme } from '@/src/theme';

export default function SoundsScreen() {
  const { sounds, setSoundEnabled } = useAppState();
  return <><Stack.Screen options={{ headerShown: true, title: 'Sounds', headerStyle: { backgroundColor: theme.colors.background }, headerTintColor: theme.colors.text, headerTitleStyle: { fontFamily: font.semibold } }} /><Screen><View style={styles.heading}><Text style={styles.eyebrow}>ENVIRONMENTAL PRIORITIES</Text><Text style={styles.title}>Sounds</Text><Text style={styles.intro}>Choose the sounds that should matter most to you.</Text></View><View>{sounds.map((sound) => <SettingRow key={sound.id} icon={sound.icon as keyof typeof Feather.glyphMap} label={sound.label}><Toggle enabled={sound.enabled} onChange={(enabled) => setSoundEnabled(sound.id, enabled)} /></SettingRow>)}</View><Text style={styles.note}>Sound recognition is not active in this prototype.</Text></Screen></>;
}
const styles = StyleSheet.create({ heading: { gap: 7 }, eyebrow: { color: theme.colors.accent, fontFamily: font.bold, fontSize: 11, letterSpacing: 1.5 }, title: { color: theme.colors.text, fontFamily: font.semibold, fontSize: 28 }, intro: { color: theme.colors.secondary, fontFamily: font.regular, fontSize: 14, lineHeight: 21, marginTop: 3 }, note: { color: theme.colors.muted, fontFamily: font.regular, fontSize: 12, lineHeight: 18, textAlign: 'center', paddingHorizontal: 20 } });