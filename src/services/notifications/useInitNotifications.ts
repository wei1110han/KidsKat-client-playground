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
import { Platform } from 'react-native';
import { Notification } from '@/bus/notification';
import { eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { reset } from '@/navigation';
import { FRIENDSHIP_TYPES } from '@/bus/notification/constants';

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
    async ({ notification }: Notification.Data) => {
      if (logged) {
        try {
          const _notification: Notification.Item = JSON.parse(
            notification || '{}',
          );

          const payload: { eventId?: number } = {};

          if (FRIENDSHIP_TYPES.includes(_notification.type)) {
            return reset({
              routes: [
                { name: Routes.CLIENT_NAVIGATOR },
                {
                  name: Routes.FRIEND_NAVIGATOR,
                  params: {
                    screen: Routes.FRIEND_INVITE_LIST,
                  },
                },
              ],
            });
          }

          if (
            ['EVENT_UPDATED', 'EVENT_CANCELED'].includes(_notification?.type)
          ) {
            dispatch(
              uiActions.updateRoute({
                name: Routes.NOTIFICATION_LIST,
                payload: {},
              }),
            );
          }

          if (_notification?.event) {
            const response = await dispatch(
              eventActions.fetchDetailAsync({
                id: _notification.event.id,
                withoutLoading: false,
              }),
            ).unwrap();

            if (isApiError(response) || response.status === 'CANCELED') {
              return dispatch(
                uiActions.updateRoute({
                  name: Routes.NOTIFICATION_LIST,
                  payload,
                }),
              );
            }

            payload['eventId'] = response.id;
          }

          if (_notification.event?.status !== 'CANCELED') {
            dispatch(
              uiActions.updateRoute({
                name: Routes.NOTIFICATION_LIST,
                payload,
              }),
            );
          }
        } catch (e) {
          console.log('error parse notification', e);
        }
      }
    },
    [logged],
  );

  useEffect(() => {
    notifee.getInitialNotification().then(notification => {
      if (notification) {
        eventListener(notification.notification.data as Notification.Data);
      }
    });
  }, [eventListener]);

  const setEvents = useCallback(() => {
    messaging().onNotificationOpenedApp(({ data }) =>
      eventListener(data as Notification.Data),
    );
  }, [eventListener]);

  useEffect(() => {
    setEvents();

    notifee.onBackgroundEvent(async event => {
      if (event.type === EventType.PRESS) {
        eventListener(
          (event.detail.notification?.data || {}) as Notification.Data,
        );
      }
    });
    notifee.onForegroundEvent(async event => {
      if (event.type === EventType.PRESS) {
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
