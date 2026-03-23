import notifee, { AuthorizationStatus, EventType } from '@notifee/react-native';
import {
  getMessaging,
  AuthorizationStatus as FirebaseAuthorizationStatus,
} from '@react-native-firebase/messaging';

import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch, useUpdateEventView } from '@/hooks';
import { userActions } from '@/bus/user';

import { getToken } from '@/bus/auth/selectors';
import { notificationListenerService } from './listener';
import { Linking, Platform } from 'react-native';
import { Notification } from '@/bus/notification';
import { eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { FRIENDSHIP_TYPES } from '@/bus/notification/constants';
import { NotificationScreenTabs } from '@/types';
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
        const permission = await getMessaging().requestPermission();
        console.info('messaging permission', permission);

        if (
          permission === FirebaseAuthorizationStatus.DENIED ||
          permission === FirebaseAuthorizationStatus.NOT_DETERMINED
        ) {
          console.info('Notifications are not allowed on iOS');
          return;
        }
      }

      const token = await getMessaging().getToken();

      if (!token) return;

      console.info(Platform.OS, token);

      dispatch(userActions.updateDeviceTokenAsync({ token }));

      getMessaging().onTokenRefresh((token: string) => {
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

          if (_notification.type === 'GROUP_JOINED') {
            return Linking.openURL(
              `kidskat://friends/list/${_notification.group?.id}`,
            );
          }

          if (FRIENDSHIP_TYPES.includes(_notification.type)) {
            return Linking.openURL(
              `kidskat://client/notifications/0?tab=${NotificationScreenTabs.FRIENDS}`,
            );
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

            payload.eventId = response.id;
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
    notifee.getInitialNotification().then((notification) => {
      if (notification) {
        eventListener(notification.notification.data as Notification.Data);
      }
    });
  }, [eventListener]);

  const setEvents = useCallback(() => {
    getMessaging().onNotificationOpenedApp(({ data }) =>
      eventListener(data as Notification.Data),
    );
  }, [eventListener]);

  useEffect(() => {
    if (isIos) {
      setEvents();
    }

    notifee.onBackgroundEvent(async (event) => {
      if (event.type === EventType.PRESS) {
        eventListener(
          (event.detail.notification?.data || {}) as Notification.Data,
        );
      }
    });
    notifee.onForegroundEvent(async (event) => {
      if (event.type === EventType.PRESS) {
        eventListener(
          (event.detail.notification?.data || {}) as Notification.Data,
        );
      }
    });
  }, [setEvents]);

  useEffect(() => {
    return getMessaging().onMessage(notificationListenerService.frontListener);
  }, []);
};
