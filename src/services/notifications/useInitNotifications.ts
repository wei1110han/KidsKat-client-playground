import notifee, { EventType } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';

import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/hooks';
import { userActions } from '@/bus/user';
import { Routes } from '@/navigation/helpers/Routes';
import { uiActions } from '@/bus/ui';

import { getToken } from '@/bus/auth/selectors';
import { notificationListenerService } from './listener';
import { APNS } from '@env';
import { Platform } from 'react-native';

export const useInitNotifications = () => {
  const dispatch = useAppDispatch();
  const logged = useSelector(getToken);

  const bootstrapToken = useCallback(async () => {
    try {
      if (!logged) return;

      const permission = await messaging().requestPermission();

      if (permission !== 1) return;

      if (Platform.OS === 'ios') {
        await messaging().setAPNSToken(APNS);
      }

      const token = await messaging().getToken();

      if (!token) return;

      console.info(Platform.OS, token);

      dispatch(userActions.updateDeviceTokenAsync({ token }));

      messaging().onTokenRefresh(token => {
        dispatch(userActions.updateDeviceTokenAsync({ token }));
      });
    } catch (e) {
      console.log('error set up notifications', e);
    }
  }, [logged]);

  useEffect(() => {
    bootstrapToken();
  }, [bootstrapToken]);

  const eventListener = useCallback(
    (e: any) => {
      if (logged) {
        dispatch(uiActions.updateRoute(Routes.NOTIFICATION_LIST));
      }
    },
    [logged],
  );

  const setEvents = useCallback(() => {
    messaging().onNotificationOpenedApp(eventListener);
  }, [eventListener]);

  useEffect(() => {
    setEvents();

    notifee.onForegroundEvent(event => {
      if (event.type === EventType.PRESS) {
        eventListener(event);
      }
    });
  }, [setEvents]);

  useEffect(() => {
    return messaging().onMessage(notificationListenerService.frontListener);
  }, []);
};
