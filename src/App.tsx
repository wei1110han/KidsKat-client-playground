import React from 'react';

import 'react-native-gesture-handler';

import { ThemeLayout } from '@/layouts';

import { Provider } from 'react-redux';
import { store, persistor } from './store';
import { PersistGate } from 'redux-persist/integration/react';

import { AppNavigator } from '@/navigation';
import { StatusBarProvider } from './contexts';
import { Initializer } from './initializer';

export const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Initializer>
          <ThemeLayout>
            <StatusBarProvider>
              <AppNavigator />
            </StatusBarProvider>
          </ThemeLayout>
        </Initializer>
      </PersistGate>
    </Provider>
  );
};
