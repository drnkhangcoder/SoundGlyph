import colors from '@/constants/colors';

export const theme = {
  colors: {
    background: colors.light.background,
    surface: colors.light.card,
    surfaceRaised: '#172324',
    surfaceSoft: colors.light.secondary,
    border: colors.light.border,
    text: colors.light.foreground,
    secondary: colors.light.mutedForeground,
    muted: '#607572',
    accent: colors.light.primary,
    accentSoft: colors.light.accent,
    success: '#73D6A0',
    warning: '#F4C76A',
    danger: colors.light.destructive,
  },
  radius: { sm: 10, md: 16, lg: 22 },
  spacing: { xs: 6, sm: 10, md: 16, lg: 24, xl: 32 },
} as const;

export const font = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;