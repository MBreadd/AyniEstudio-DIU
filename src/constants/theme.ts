import { Platform } from 'react-native';

export const Colors = {
  primary: '#13584C',
  primaryPressed: '#0E473D',
  ink: '#193D37',
  inkMuted: '#5B706B',
  cream: '#F5F3EA',
  warmWhite: '#FFFEFA',
  sage: '#E2EDDD',
  sageStrong: '#C9DECB',
  amber: '#FFF0C9',
  amberBorder: '#D69A2D',
  sand: '#E9D5A5',
  sandBorder: '#BA9852',
  border: '#B8CBC4',
  white: '#FFFFFF',
  overlay: 'rgba(25, 61, 55, 0.42)',
  danger: '#A23A32',
  dangerSoft: '#FBE8E5',
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    serif: 'Georgia',
  },
  android: {
    sans: 'sans-serif',
    serif: 'serif',
  },
  web: {
    sans: 'var(--font-sans)',
    serif: 'var(--font-serif)',
  },
  default: { sans: 'System', serif: 'serif' },
});

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const Radius = {
  sm: 10,
  md: 14,
  lg: 20,
  pill: 999,
} as const;

export const Layout = {
  mobileMax: 520,
  contentMax: 1120,
  formMax: 680,
  desktopBreakpoint: 860,
} as const;

export const Shadows = Platform.select({
  web: {
    boxShadow: '0 12px 36px rgba(25, 61, 55, 0.09)',
  },
  default: {
    shadowColor: '#193D37',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 18,
    elevation: 3,
  },
});
