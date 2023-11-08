import { FC, PropsWithChildren, useState } from 'react';
import React from 'react';

import { StatusBar, View } from 'react-native';
import { TStatusBarContextValue } from './types';
import { StatusBarContext } from './context';

import { styles } from './styles';

export const StatusBarProvider: FC<PropsWithChildren> = ({ children }) => {
  const [value, setValue] = useState<TStatusBarContextValue>({
    backgroundColor: 'transparent',
    statusBarStyle: 'dark-content',
  });

  return (
    <View style={styles.wrapper}>
      <StatusBar
        animated
        backgroundColor={value.backgroundColor}
        barStyle={value.statusBarStyle}
        translucent={value.backgroundColor === 'transparent'}
      />
      <StatusBarContext.Provider value={{ value, setValue }}>
        {children}
      </StatusBarContext.Provider>
    </View>
  );
};
