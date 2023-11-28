import notifee, { EventType } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import { authSelectors } from '@/bus/auth';
import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/hooks';
import { userActions } from '@/bus/user';
import { Routes } from '@/navigation';
import { uiActions } from '@/bus/ui';
import { Platform } from 'react-native';

export const useInitNotifications = () => {
  const dispatch = useAppDispatch();
  const logged = useSelector(authSelectors.getToken);

  const bootstrapToken = useCallback(async () => {
    if (!logged) return;

    const permission = await messaging().requestPermission();
    if (permission !== 1) return;

    const token = await messaging().getToken();
    if (!token) return;

    dispatch(userActions.updateDeviceTokenAsync({ token }));

    console.info(Platform.OS, token);

    messaging().onTokenRefresh(token => {
      dispatch(userActions.updateDeviceTokenAsync({ token }));
    });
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
    setEvents();

    return notifee.onForegroundEvent(event => {
      if (event.type === EventType.PRESS) {
        eventListener();
      }
    });
  }, [setEvents]);
};
