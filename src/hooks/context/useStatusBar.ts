import { useContext, useCallback } from 'react';
import { StatusBarContext, TStatusBarContextValueArgs } from '@/contexts';
import { StatusBarStyle } from 'react-native';

export const useStatusBar = () => {
  const context = useContext(StatusBarContext);

  if (!context) {
    throw new Error('useStatusBar must be used within a StatusBarProvider');
  }

  const { value, setValue } = context;

  const setStatusBar = useCallback(
    (newValue: TStatusBarContextValueArgs) => {
      setValue({ ...value, ...newValue });
    },
    [setValue, value],
  );

  const setContentColor = useCallback(
    (style: StatusBarStyle) => {
      setValue({ ...value, statusBarStyle: style });
    },
    [setValue, value],
  );

  return {
    setStatusBar,
    setContentColor,
  };
};
