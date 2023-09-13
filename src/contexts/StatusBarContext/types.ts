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
