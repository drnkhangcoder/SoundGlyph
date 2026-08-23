import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme, font } from '@/src/theme';

export function Screen({ children, scroll = true }: { children: React.ReactNode; scroll?: boolean }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const contentStyle = [
    styles.content,
    { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 32, maxWidth: width > 600 ? 560 : undefined },
  ];
  return scroll ? (
    <ScrollView style={styles.screen} contentContainerStyle={contentStyle} showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.screen, contentStyle]}>{children}</View>
  );
}

export function BrandHeader({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: React.ReactNode }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.brand}>SOUNDGLYPH</Text>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
      </View>
      {action}
    </View>
  );
}

export function SectionHeader({ title, hint }: { title: string; hint?: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {hint ? <Text style={styles.sectionHint}>{hint}</Text> : null}
    </View>
  );
}

export function AppButton({
  label,
  icon,
  onPress,
  secondary = false,
  compact = false,
}: {
  label: string;
  icon?: keyof typeof Feather.glyphMap;
  onPress: () => void;
  secondary?: boolean;
  compact?: boolean;
}) {
  return (
    <Pressable
      testID={`button-${label}`}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.button, secondary && styles.buttonSecondary, compact && styles.buttonCompact, pressed && styles.pressed]}
    >
      {icon ? <Feather name={icon} size={compact ? 16 : 18} color={secondary ? theme.colors.accent : theme.colors.background} /> : null}
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

export function StatusBadge({ connected }: { connected: boolean }) {
  return (
    <View style={[styles.badge, connected ? styles.badgeSuccess : styles.badgeWarning]}>
      <Feather name={connected ? 'check-circle' : 'minus-circle'} size={14} color={connected ? theme.colors.success : theme.colors.warning} />
      <Text style={styles.badgeText}>{connected ? 'Connected' : 'Disconnected'}</Text>
    </View>
  );
}

export function SegmentedControl<T extends string>({ value, options, onChange }: { value: T; options: { label: string; value: T }[]; onChange: (value: T) => void }) {
  return (
    <View style={styles.segmented}>
      {options.map((option) => (
          <Pressable key={option.value} accessibilityRole="radio" accessibilityState={{ selected: value === option.value }} accessibilityLabel={option.label} onPress={() => onChange(option.value)} style={[styles.segment, value === option.value && styles.segmentActive]}>
          <Text style={[styles.segmentText, value === option.value && styles.segmentTextActive]}>{option.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function SettingRow({ icon, label, detail, children, onPress }: { icon: keyof typeof Feather.glyphMap; label: string; detail?: string; children?: React.ReactNode; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.settingRow, pressed && styles.pressed]}>
      <View style={styles.rowIcon}><Feather name={icon} size={18} color={theme.colors.accent} /></View>
      <View style={styles.rowCopy}><Text style={styles.rowLabel}>{label}</Text>{detail ? <Text style={styles.rowDetail}>{detail}</Text> : null}</View>
      {children}
    </Pressable>
  );
}

export function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (enabled: boolean) => void }) {
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel="Toggle sound preference" accessibilityState={{ checked: enabled }} onPress={() => onChange(!enabled)} style={[styles.toggle, enabled && styles.toggleOn]}>
      <View style={[styles.toggleKnob, enabled && styles.toggleKnobOn]} />
    </Pressable>
  );
}

export function InlineFeedback({ message, onDismiss }: { message: string | null; onDismiss: () => void }) {
  if (!message) return null;
  return <Pressable onPress={onDismiss} style={styles.feedback}><Feather name="check" size={16} color={theme.colors.success} /><Text style={styles.feedbackText}>{message}</Text></Pressable>;
}

export function Field({ label, value, onChangeText, placeholder }: { label: string; value: string; onChangeText: (value: string) => void; placeholder?: string }) {
  return <View style={{ gap: 8 }}><Text style={styles.inputLabel}>{label}</Text><TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={theme.colors.muted} style={styles.input} /></View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { paddingHorizontal: theme.spacing.lg, paddingTop: 18, paddingBottom: 32, gap: theme.spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 },
  brand: { color: theme.colors.accent, fontFamily: font.bold, fontSize: 12, letterSpacing: 2.4, marginBottom: 10 },
  eyebrow: { color: theme.colors.secondary, fontFamily: font.medium, fontSize: 13, marginBottom: 5 },
  title: { color: theme.colors.text, fontFamily: font.semibold, fontSize: 28, letterSpacing: -0.6 },
  sectionHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  sectionTitle: { color: theme.colors.text, fontFamily: font.semibold, fontSize: 17 },
  sectionHint: { color: theme.colors.secondary, fontFamily: font.regular, fontSize: 12 },
  button: { minHeight: 52, borderRadius: theme.radius.md, backgroundColor: theme.colors.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, paddingHorizontal: 18 },
  buttonSecondary: { backgroundColor: theme.colors.surfaceSoft, borderWidth: 1, borderColor: theme.colors.border },
  buttonCompact: { minHeight: 40, borderRadius: 12, paddingHorizontal: 13 },
  buttonText: { color: theme.colors.background, fontFamily: font.semibold, fontSize: 15 },
  buttonTextSecondary: { color: theme.colors.accent },
  pressed: { opacity: 0.72 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 100, borderWidth: 1 },
  badgeSuccess: { backgroundColor: '#163029', borderColor: '#275A4B' },
  badgeWarning: { backgroundColor: '#332D1D', borderColor: '#65552B' },
  badgeText: { color: theme.colors.text, fontFamily: font.medium, fontSize: 12 },
  segmented: { flexDirection: 'row', backgroundColor: theme.colors.surfaceSoft, borderRadius: 13, padding: 4, borderWidth: 1, borderColor: theme.colors.border },
  segment: { flex: 1, paddingVertical: 11, alignItems: 'center', borderRadius: 10 },
  segmentActive: { backgroundColor: theme.colors.accent },
  segmentText: { color: theme.colors.secondary, fontFamily: font.medium, fontSize: 13 },
  segmentTextActive: { color: theme.colors.background },
  settingRow: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  rowIcon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.accentSoft, borderRadius: 11 },
  rowCopy: { flex: 1, gap: 3 },
  rowLabel: { color: theme.colors.text, fontFamily: font.medium, fontSize: 15 },
  rowDetail: { color: theme.colors.secondary, fontFamily: font.regular, fontSize: 12 },
  toggle: { width: 48, height: 28, borderRadius: 20, padding: 3, backgroundColor: theme.colors.muted, justifyContent: 'center' },
  toggleOn: { backgroundColor: theme.colors.accent },
  toggleKnob: { width: 22, height: 22, borderRadius: 11, backgroundColor: theme.colors.text },
  toggleKnobOn: { alignSelf: 'flex-end', backgroundColor: theme.colors.background },
  feedback: { flexDirection: 'row', alignItems: 'center', gap: 9, backgroundColor: '#163029', borderColor: '#275A4B', borderWidth: 1, padding: 14, borderRadius: 14 },
  feedbackText: { color: theme.colors.text, fontFamily: font.medium, fontSize: 13, flex: 1 },
  inputLabel: { color: theme.colors.secondary, fontFamily: font.medium, fontSize: 12, letterSpacing: 0.4 },
  input: { color: theme.colors.text, backgroundColor: theme.colors.surfaceSoft, borderColor: theme.colors.border, borderWidth: 1, borderRadius: 12, height: 48, paddingHorizontal: 14, fontFamily: font.regular, fontSize: 15 },
});

export const uiStyles = styles;