import notifee, { AuthorizationStatus, EventType } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';

import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch, useUpdateEventView } from '@/hooks';
import { userActions } from '@/bus/user';
import { Routes } from '@/navigation/helpers/Routes';
import { uiActions } from '@/bus/ui';

import { getToken } from '@/bus/auth/selectors';
import { notificationListenerService } from './listener';
import { Linking, Platform } from 'react-native';
import { Notification } from '@/bus/notification';
import { eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { FRIENDSHIP_TYPES } from '@/bus/notification/constants';
import { showToast } from '@/helpers';
import { isAndroid, isIos } from '@/constants';

export const useInitNotifications = () => {
  const dispatch = useAppDispatch();
  const { onViewEventItem } = useUpdateEventView();
  const logged = useSelector(getToken);

  const bootstrapToken = useCallback(async () => {
    try {
      if (!logged) return;

      if (isAndroid) {
        const settings = await notifee.requestPermission();
        console.info('notifee permission', settings);

        if (settings.authorizationStatus < AuthorizationStatus.AUTHORIZED) {
          console.info('Notifications are not allowed on Android');
          return;
        }
      }

      if (isIos) {
        const permission = await messaging().requestPermission();
        console.info('messaging permission', permission);

        if (
          permission === messaging.AuthorizationStatus.DENIED ||
          permission === messaging.AuthorizationStatus.NOT_DETERMINED
        ) {
          console.info('Notifications are not allowed on iOS');
          return;
        }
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
    async ({ notification }: Notification.Data) => {
      if (logged) {
        try {
          const _notification: Notification.Item = JSON.parse(
            notification || '{}',
          );

          const payload: { eventId?: number } = {};

          if (FRIENDSHIP_TYPES.includes(_notification.type)) {
            return Linking.openURL('kidskat://client/home/invites');
          }

          if (['EVENT_CANCELED'].includes(_notification?.type)) {
            await Linking.openURL('kidskat://client/notifications/0');
          }

          if (_notification?.event) {
            const response = await dispatch(
              eventActions.fetchDetailAsync({
                id: _notification.event.id,
                withoutLoading: false,
              }),
            ).unwrap();

            if (isApiError(response) || response.status === 'CANCELED') {
              await Linking.openURL('kidskat://client/notifications/0');

              return showToast({
                type: 'error',
                title: 'This event has been canceled.',
                props: {
                  icon: 'dog',
                },
              });
            }

            payload['eventId'] = response.id;
          }

          if (_notification.event?.status !== 'CANCELED') {
            onViewEventItem(_notification.event);
            return Linking.openURL(
              `kidskat://client/notifications/${_notification.event?.id}`,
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
