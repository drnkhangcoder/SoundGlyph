import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { AppButton, BrandHeader, Screen, StatusBadge } from '@/src/components/UI';
import { useAppState } from '@/src/state/AppState';
import { font, theme } from '@/src/theme';

export default function LiveScreen() {
  const { message, device, simulateMessage } = useAppState();
  const icon = (message.icon || 'radio') as keyof typeof Feather.glyphMap;
  return <Screen><BrandHeader eyebrow="GLYPH PREVIEW" title="Live" action={<View style={styles.liveBadge}><View style={styles.liveDot} /><Text style={styles.liveText}>PREVIEW</Text></View>} /><View style={styles.connectionLine}><StatusBadge connected={device.connected} /><Text style={styles.connectionHint}>Mock output only</Text></View><View style={styles.preview}><View style={styles.previewTop}><Text style={styles.previewLabel}>SOUNDGLYPH ONE</Text><Text style={styles.previewTime}>08:00</Text></View><View style={styles.previewMessage}><View style={styles.messageIcon}><Feather name={icon} size={31} color={theme.colors.accent} /></View><Text style={styles.messageText}>{message.text}</Text><View style={styles.messageDivider} /><Text style={styles.messageFoot}>GLYPH MESSAGE  /  {message.priority.toUpperCase()}</Text></View></View><View style={styles.metrics}><Metric label="CONFIDENCE" value={`${Math.round((message.confidence || 0) * 100)}%`} /><Metric label="DISPLAY LATENCY" value={device.connected ? device.lastLatency : '42 ms'} /><Metric label="DURATION" value={`${message.durationMs / 1000}s`} /></View><AppButton label="Simulate AI output" icon="shuffle" onPress={simulateMessage} /><Text style={styles.disclaimer}>This preview cycles through sample GlyphMessage objects. No microphone, recognition, or AI inference is active.</Text></Screen>;
}
function Metric({ label, value }: { label: string; value: string }) { return <View style={styles.metric}><Text style={styles.metricLabel}>{label}</Text><Text style={styles.metricValue}>{value}</Text></View>; }
const styles = StyleSheet.create({
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#332D1D', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 100 },
  liveDot: { width: 7, height: 7, backgroundColor: theme.colors.warning, borderRadius: 4 }, liveText: { color: theme.colors.warning, fontFamily: font.bold, fontSize: 10, letterSpacing: 1 },
  connectionLine: { flexDirection: 'row', alignItems: 'center', gap: 10 }, connectionHint: { color: theme.colors.secondary, fontFamily: font.regular, fontSize: 12 },
  preview: { backgroundColor: '#080D0E', borderWidth: 1, borderColor: '#314A49', borderRadius: theme.radius.lg, padding: 18, minHeight: 300, justifyContent: 'space-between' },
  previewTop: { flexDirection: 'row', justifyContent: 'space-between' }, previewLabel: { color: theme.colors.muted, fontFamily: font.bold, fontSize: 10, letterSpacing: 1.4 }, previewTime: { color: theme.colors.secondary, fontFamily: font.medium, fontSize: 12 },
  previewMessage: { alignItems: 'center', gap: 17 }, messageIcon: { width: 68, height: 68, borderRadius: 22, borderWidth: 1, borderColor: '#356861', backgroundColor: '#122522', justifyContent: 'center', alignItems: 'center' }, messageText: { color: theme.colors.text, fontFamily: font.semibold, fontSize: 21, textAlign: 'center' }, messageDivider: { height: 1, backgroundColor: '#233536', width: '72%' }, messageFoot: { color: theme.colors.accent, fontFamily: font.bold, fontSize: 10, letterSpacing: 1.3 },
  metrics: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 }, metric: { gap: 5 }, metricLabel: { color: theme.colors.muted, fontFamily: font.bold, fontSize: 9, letterSpacing: 0.6 }, metricValue: { color: theme.colors.text, fontFamily: font.semibold, fontSize: 16 }, disclaimer: { color: theme.colors.muted, fontFamily: font.regular, fontSize: 11, lineHeight: 17, textAlign: 'center', paddingHorizontal: 12 },
});