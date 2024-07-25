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
import { Notification } from '@/bus/notification';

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

  const eventListener = useCallback(
    ({ notification }: Notification.Data) => {
      if (logged) {
        try {
          const _notification: Notification.Item = JSON.parse(
            notification || '{}',
          );

          const payload = _notification?.event
            ? { eventId: _notification.event.id }
            : {};

          if (_notification.event?.status !== 'CANCELED') {
            dispatch(
              uiActions.updateRoute({
                name: Routes.NOTIFICATION_LIST,
                payload,
              }),
            );
          }
        } catch (e) {
          console.log('error parse notification');
        }
      }
    },
    [logged],
  );

  const setEvents = useCallback(() => {
    messaging().onNotificationOpenedApp(({ data }) =>
      eventListener(data as Notification.Data),
    );
  }, [eventListener]);

  useEffect(() => {
    setEvents();

    notifee.onForegroundEvent(async event => {
      if (event.type === EventType.PRESS) {
        notifee.setBadgeCount((await notifee.getBadgeCount()) - 1);

        eventListener(
          (event.detail.notification?.data || {}) as Notification.Data,
        );
      }
    });
  }, [setEvents]);

  useEffect(() => {
    return messaging().onMessage(notificationListenerService.frontListener);
  }, []);
};
