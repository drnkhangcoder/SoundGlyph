import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import { AppButton, BrandHeader, InlineFeedback, Screen, SectionHeader, SegmentedControl, StatusBadge, uiStyles } from '@/src/components/UI';
import { useAppState } from '@/src/state/AppState';
import { theme, font } from '@/src/theme';
import { OperatingMode } from '@/src/types';

export default function HomeScreen() {
  const { device, mode, setMode, toggleConnection, feedback, showFeedback, clearFeedback } = useAppState();
  const quick = [
    { label: 'People', icon: 'users' as const, route: '/people' as Href, detail: 'Priority names' },
    { label: 'Display', icon: 'eye' as const, route: '/display' as Href, detail: 'Glance settings' },
    { label: 'Sounds', icon: 'volume-2' as const, route: '/sounds' as Href, detail: 'Important sounds' },
    { label: 'Device', icon: 'cpu' as const, route: '/device' as Href, detail: 'Diagnostics' },
  ];
  return (
    <Screen>
      <BrandHeader eyebrow="YOUR COMPANION FOR THE WORLD AROUND YOU" title="See what matters." />
      <InlineFeedback message={feedback} onDismiss={clearFeedback} />
      <View style={styles.statusCard}>
        <View style={styles.statusTop}><View style={styles.deviceMark}><Feather name="eye" size={21} color={theme.colors.accent} /></View><StatusBadge connected={device.connected} /></View>
        <Text style={styles.deviceName}>{device.name}</Text>
        <Text style={styles.deviceMeta}>{device.connected ? `${device.battery}% battery  ·  ${device.lastLatency} latency` : 'Connect your glasses to begin'}</Text>
        <View style={styles.cardRule} />
        <AppButton label={device.connected ? 'Disconnect glasses' : 'Connect glasses'} icon="bluetooth" secondary={!device.connected} onPress={() => { toggleConnection(); showFeedback(device.connected ? 'Glasses disconnected' : 'Glasses connected'); }} />
      </View>
      <View style={styles.modeBlock}><SectionHeader title="Operating mode" hint="Choose where processing happens" /><SegmentedControl<OperatingMode> value={mode} onChange={setMode} options={[{ value: 'smartphone', label: 'Smartphone' }, { value: 'standalone', label: 'Standalone' }]} /></View>
      <AppButton label="Start conversation" icon="radio" onPress={() => router.push('/live')} />
      <View style={styles.quickBlock}><SectionHeader title="Quick access" /><View style={styles.quickGrid}>{quick.map((item) => <Pressable key={item.label} onPress={() => router.push(item.route)} style={({ pressed }) => [styles.quickCard, pressed && uiStyles.pressed]}><View style={styles.quickIcon}><Feather name={item.icon} size={18} color={theme.colors.accent} /></View><Text style={styles.quickLabel}>{item.label}</Text><Text style={styles.quickDetail}>{item.detail}</Text></Pressable>)}</View></View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  statusCard: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.colors.border, padding: theme.spacing.lg, gap: 10 },
  statusTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  deviceMark: { width: 44, height: 44, borderRadius: 14, backgroundColor: theme.colors.accentSoft, alignItems: 'center', justifyContent: 'center' },
  deviceName: { color: theme.colors.text, fontFamily: font.semibold, fontSize: 21, marginTop: 4 },
  deviceMeta: { color: theme.colors.secondary, fontFamily: font.regular, fontSize: 13 },
  cardRule: { height: 1, backgroundColor: theme.colors.border, marginVertical: 8 },
  modeBlock: { gap: 12 },
  quickBlock: { gap: 13 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quickCard: { width: '48%', minHeight: 116, padding: 14, borderRadius: theme.radius.md, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border, gap: 8 },
  quickIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: theme.colors.accentSoft, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { color: theme.colors.text, fontFamily: font.medium, fontSize: 14 },
  quickDetail: { color: theme.colors.secondary, fontFamily: font.regular, fontSize: 11 },
});