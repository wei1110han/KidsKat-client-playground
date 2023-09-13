import {FC, PropsWithChildren, useState} from 'react';
import React from 'react';

import {StatusBar} from 'react-native';
import {TStatusBarContextValue} from './types';
import {StatusBarContext} from './context';

export const StatusBarProvider: FC<PropsWithChildren> = ({children}) => {
  const [value, setValue] = useState<TStatusBarContextValue>({
    backgroundColor: 'transparent',
    statusBarStyle: 'dark-content',
  });

  return (
    <>
      <StatusBar
        animated
        backgroundColor={value.backgroundColor}
        barStyle={value.statusBarStyle}
        translucent={value.backgroundColor === 'transparent'}
      />
      <StatusBarContext.Provider value={{value, setValue}}>
        {children}
      </StatusBarContext.Provider>
    </>
  );
};
