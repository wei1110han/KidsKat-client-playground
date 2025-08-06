import { FC, PropsWithChildren, useState } from 'react';
import React from 'react';

import { Animated, StatusBar } from 'react-native';
import { StatusBarBackgroundColor, TStatusBarContextValue } from './types';
import { StatusBarContext } from './context';

import { styles } from './styles';
import { useAnimation } from './useAnimation';

export const StatusBarProvider: FC<PropsWithChildren> = ({ children }) => {
  const [value, setValue] = useState<TStatusBarContextValue>({
    backgroundColor: StatusBarBackgroundColor.Transparent,
    statusBarStyle: 'dark-content',
  });

  const { backgroundColor } = useAnimation({ value });

  return (
    <Animated.View
      style={{
        ...styles.wrapper,
        backgroundColor: backgroundColor,
      }}>
      <StatusBar
        animated
        backgroundColor={StatusBarBackgroundColor.Transparent}
        barStyle={value.statusBarStyle}
        translucent
      />
      <StatusBarContext.Provider value={{ value, setValue }}>
        {children}
      </StatusBarContext.Provider>
    </Animated.View>
  );
};
