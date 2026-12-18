import { Platform } from 'react-native';

export const COLORS = {
  text: 'rgba(255, 255, 255, 0.92)',
  textMuted: 'rgba(255, 255, 255, 0.45)',
  textFaint: 'rgba(255, 255, 255, 0.28)',
  card: 'rgba(13, 13, 16, 0.72)',
  border: 'rgba(255, 255, 255, 0.10)',
  borderStrong: 'rgba(255, 255, 255, 0.22)',
  accent: '#FFFFFF',
  positive: '#58E0A6',
  warning: '#FFB469',
};

export const FONT = {
  thin: Platform.select({
    android: 'sans-serif-thin',
    ios: 'HelveticaNeue-Thin',
    default: 'System',
  }),
  light: Platform.select({
    android: 'sans-serif-light',
    ios: 'HelveticaNeue-Light',
    default: 'System',
  }),
  /** Condensed, tall numerals — a different shape to the thin body text. */
  display: Platform.select({
    android: 'sans-serif-condensed',
    ios: 'HelveticaNeue-Thin',
    default: 'System',
  }),
  /** Wide-tracked small capitals for labels. */
  label: Platform.select({
    android: 'sans-serif-medium',
    ios: 'HelveticaNeue-Medium',
    default: 'System',
  }),
};
