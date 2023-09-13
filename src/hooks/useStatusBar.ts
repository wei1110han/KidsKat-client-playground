import { StatusBarContext, TStatusBarContextValueArgs } from '@/contexts';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useContext } from 'react';
import { StatusBarStyle } from 'react-native';

export const useStatusBar = (value: TStatusBarContextValueArgs) => {
  const context = useContext(StatusBarContext);

  const onChangeStatusBar = useCallback(() => {
    if (context) {
      context.setValue({ ...context.value, ...value });
    }
  }, [context?.setValue]);

  useFocusEffect(onChangeStatusBar);

  const onSetContentColor = useCallback(
    (value: StatusBarStyle) => {
      if (context) {
        context.setValue({ ...context.value, statusBarStyle: value });
      }
    },
    [context],
  );

  return { onSetContentColor };
};
