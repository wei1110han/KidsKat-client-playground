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
import { useCallback, useEffect } from 'react';

import notifee from '@notifee/react-native';
import { withIAPContext } from 'react-native-iap';

init();

export const App = withIAPContext(() => {
  // const bootstrap = useCallback(async () => {
  //   // await messaging().registerDeviceForRemoteMessages();
  //   await notifee.requestPermission();

  //   console.log(await messaging().getToken());

  //   const channelId = await notifee.createChannel({
  //     id: 'kidskat',
  //     name: 'KidsKat',
  //   });

  //   messaging().onMessage(async e => {
  //     await notifee.displayNotification({
  //       title: e.notification?.title,
  //       body: e.notification?.body,
  //       android: {
  //         channelId,

  //         // pressAction is needed if you want the notification to open the app when pressed
  //         pressAction: {
  //           id: 'default',
  //         },
  //       },
  //     });
  //   });
  // }, []);

  // useEffect(() => {
  //   bootstrap();
  // }, [bootstrap]);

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
