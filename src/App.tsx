import 'react-native-gesture-handler';

import { ThemeLayout, ToastLayout } from '@/layouts';

import { Provider } from 'react-redux';
import { store, persistor } from './store';
import { PersistGate } from 'redux-persist/integration/react';

import { AppNavigator } from '@/navigation';
import { StatusBarProvider } from './contexts';
import { Initializer } from './initializer';

import { init } from '@/services/axios';
init();

export const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Initializer>
          <ThemeLayout>
            <StatusBarProvider>
              <AppNavigator />
              <ToastLayout />
            </StatusBarProvider>
          </ThemeLayout>
        </Initializer>
      </PersistGate>
    </Provider>
  );
};
