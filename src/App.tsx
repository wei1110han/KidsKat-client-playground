import 'react-native-gesture-handler';

import { ToastLayout } from '@/layouts';

import { Provider } from 'react-redux';
import { store, persistor } from './store';
import { PersistGate } from 'redux-persist/integration/react';

import { AppNavigator } from '@/navigation';
import {
  KeyboardContextProvider,
  ModalCommandsProvider,
  StatusBarProvider,
} from './contexts';
import { Initializer } from './initializer';

import { init } from '@/services/axios';

import { withIAPContext } from 'react-native-iap';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CopilotProvider } from '@/components/onboarding/quickTour/components';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import React from 'react';

init();

export const App = withIAPContext(() => {
  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <KeyboardProvider>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <Initializer>
              <StatusBarProvider>
                <ModalCommandsProvider>
                  <KeyboardContextProvider>
                    <CopilotProvider>
                      <AppNavigator />
                    </CopilotProvider>
                  </KeyboardContextProvider>
                </ModalCommandsProvider>
                <ToastLayout />
              </StatusBarProvider>
            </Initializer>
          </PersistGate>
        </Provider>
      </KeyboardProvider>
    </SafeAreaProvider>
  );
});
