import notifee, { EventType } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';

import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/hooks';
import { userActions } from '@/bus/user';
import { Routes } from '@/navigation/helpers/Routes';
import { uiActions } from '@/bus/ui';
import { Platform } from 'react-native';

import { APNS } from '@env';
import { getToken } from '@/bus/auth/selectors';
import { notificationListenerService } from './listener';

export const useInitNotifications = () => {
  const dispatch = useAppDispatch();
  const logged = useSelector(getToken);

  const bootstrapToken = useCallback(async () => {
    try {
      if (!logged) return;

      const permission = await messaging().requestPermission();

      if (permission !== 1) return;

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

  const eventListener = useCallback(() => {
    if (logged) {
      dispatch(uiActions.updateRoute(Routes.NOTIFICATION_LIST));
    }
  }, [logged]);

  const setEvents = useCallback(() => {
    messaging().onNotificationOpenedApp(eventListener);
  }, [eventListener]);

  useEffect(() => {
    const unsubscribeOnMessage = messaging().onMessage(
      notificationListenerService.frontListener,
    );

    setEvents();

    const unsubscribeOnForeground = notifee.onForegroundEvent(event => {
      if (event.type === EventType.PRESS) {
        eventListener();
      }
    });

    return () => {
      unsubscribeOnForeground();
      unsubscribeOnMessage();
    };
  }, [setEvents]);
};
