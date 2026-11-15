import { Platform, StatusBar } from 'react-native';

export const colors = {
  primary: '#1F3FBF',
  navy: '#12306B',
  accent: '#FFB020',
  bg: '#F3F5FB',
  card: '#FFFFFF',
  ink: '#0B1B3A',
  muted: '#5A6784',
  inactive: '#7A869F',
  border: '#E3E8F2',
  tint: '#E6ECFF',
  warnTint: '#FFF1D6',
  warnInk: '#7A4A00',
  danger: '#B3261E',
};

export const TOP_PADDING =
  Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 12 : 56;

export type TabKey = 'home' | 'schedule' | 'grades' | 'profile';