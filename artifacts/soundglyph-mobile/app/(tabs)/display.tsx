import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { BrandHeader, Screen, SectionHeader, SegmentedControl } from '@/src/components/UI';
import { useAppState } from '@/src/state/AppState';
import { DisplayPosition, DisplayTextSize, EmoteIntensity, InformationStyle } from '@/src/types';
import { font, theme } from '@/src/theme';

export default function DisplayScreen() {
  const { display, setDisplay } = useAppState();
  const iconSize = { off: 0, low: 23, medium: 31, high: 40 }[display.emoteIntensity];
  const textSize = { small: 14, medium: 19, large: 26 }[display.textSize];
  const justifyContent = { top: 'flex-start', center: 'center', bottom: 'flex-end' }[display.position] as 'flex-start' | 'center' | 'flex-end';
  return <Screen><BrandHeader eyebrow="GLASSES APPEARANCE" title="Display" /><View style={styles.preview}><View style={[styles.previewContent, { justifyContent }]}>{display.informationStyle !== 'text' ? <Feather name="bell" color={theme.colors.accent} size={iconSize} /> : null}{display.informationStyle !== 'icon' ? <Text style={[styles.previewText, { fontSize: textSize }]} numberOfLines={2}>Doorbell detected</Text> : null}</View><Text style={styles.previewLabel}>GLANCE PREVIEW</Text></View><Control title="Text size"><SegmentedControl<DisplayTextSize> value={display.textSize} onChange={(value) => setDisplay({ textSize: value })} options={[{ value: 'small', label: 'Small' }, { value: 'medium', label: 'Medium' }, { value: 'large', label: 'Large' }]} /></Control><Control title="Position"><SegmentedControl<DisplayPosition> value={display.position} onChange={(value) => setDisplay({ position: value })} options={[{ value: 'top', label: 'Top' }, { value: 'center', label: 'Center' }, { value: 'bottom', label: 'Bottom' }]} /></Control><Control title="Emote intensity"><SegmentedControl<EmoteIntensity> value={display.emoteIntensity} onChange={(value) => setDisplay({ emoteIntensity: value })} options={[{ value: 'off', label: 'Off' }, { value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }]} /></Control><Control title="Information style"><SegmentedControl<InformationStyle> value={display.informationStyle} onChange={(value) => setDisplay({ informationStyle: value })} options={[{ value: 'text', label: 'Text only' }, { value: 'icon', label: 'Icon only' }, { value: 'text-icon', label: 'Text + icon' }]} /></Control></Screen>;
}
function Control({ title, children }: { title: string; children: React.ReactNode }) { return <View style={styles.control}><SectionHeader title={title} />{children}</View>; }
const styles = StyleSheet.create({ preview: { height: 255, backgroundColor: '#080D0E', borderRadius: theme.radius.lg, borderColor: '#314A49', borderWidth: 1, padding: 18 }, previewContent: { flex: 1, alignItems: 'center', gap: 12 }, previewText: { color: theme.colors.text, fontFamily: font.semibold, textAlign: 'center' }, previewLabel: { color: theme.colors.muted, fontFamily: font.bold, fontSize: 9, letterSpacing: 1.3 }, control: { gap: 11 } });