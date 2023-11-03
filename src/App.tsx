import 'react-native-gesture-handler';

import { ThemeLayout, ToastLayout } from '@/layouts';

import { Provider } from 'react-redux';
import { store, persistor } from './store';
import { PersistGate } from 'redux-persist/integration/react';

import { AppNavigator } from '@/navigation';
import { StatusBarProvider } from './contexts';
import { Initializer } from './initializer';

import { init } from '@/services/axios';

import messaging from '@react-native-firebase/messaging';

import { withIAPContext } from 'react-native-iap';
import { notificationListenerService } from './services/notifications/listener';

init();

messaging().setBackgroundMessageHandler(
  notificationListenerService.backgroundListener,
);
messaging().onMessage(notificationListenerService.frontListener);

export const App = withIAPContext(() => {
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
});
