import palette from '@/themes/palettes/light.palette';
import { StatusBarStyle } from 'react-native';

export type TStatusBarContextValue = {
  statusBarStyle: StatusBarStyle;
  backgroundColor: string;
};

export type TStatusBarContextValueArgs = {
  statusBarStyle?: StatusBarStyle;
  backgroundColor?: string;
};

export type TStatusBarContext = {
  value: TStatusBarContextValue;

  setValue: (value: TStatusBarContextValue) => void;
};

export const StatusBarBackgroundColor = {
  Transparent: 'transparent',
  Backdrop: palette.background.backdrop,
} as const;
