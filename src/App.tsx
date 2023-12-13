import 'react-native-gesture-handler';

import { ToastLayout } from '@/layouts';

import { Provider } from 'react-redux';
import { store, persistor } from './store';
import { PersistGate } from 'redux-persist/integration/react';

import { AppNavigator } from '@/navigation';
import { StatusBarProvider } from './contexts';
import { Initializer } from './initializer';

import { init } from '@/services/axios';

import { withIAPContext } from 'react-native-iap';
import { useEffect } from 'react';

import notifee from '@notifee/react-native';

init();

export const App = withIAPContext(() => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Initializer>
          <StatusBarProvider>
            <AppNavigator />
            <ToastLayout />
          </StatusBarProvider>
        </Initializer>
      </PersistGate>
    </Provider>
  );
});
