import notifee, { AndroidLaunchActivityFlag } from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { store } from '@/store';
import { Notification, notificationActions } from '@/bus/notification';
import { inviteActions } from '@/bus/invite';
import { friendActions } from '@/bus/friend';
import { refreshActions } from '@/bus/refresh';
export const notificationListenerService = new (class Listener {
  private dispatch = store.dispatch;
  constructor() {
    notifee.onBackgroundEvent(async () => {});
  }

  showNotification = async (data: FirebaseMessagingTypes.RemoteMessage) => {
    await notifee.requestPermission();
    const channelId = await notifee.createChannel({
      id: 'kidskat',
      name: 'KidsKat',
    });
    await notifee.displayNotification({
      title: data.notification?.title,
      body: data.notification?.body,
      data: data.data,
      android: {
        channelId,
        smallIcon: 'notification_icon',
        color: '#2C2C2C',
        pressAction: {
          id: 'default',
          launchActivity: 'default',
          launchActivityFlags: [AndroidLaunchActivityFlag.SINGLE_TOP],
        },
      },
    });
  };
  handleReceiving = async ({
    notification: notificationJSON,
  }: Notification.Data) => {
    try {
      const notification = JSON.parse(notificationJSON) as Notification.Item;
      if (notification.type === 'EVENT_REMINDER') return;
      this.dispatch(notificationActions.fetchItemsAsync({}));
      switch (notification.type) {
        case 'FRIENDSHIP_REQUEST_RECEIVED': {
          return this.dispatch(
            inviteActions.fetchItemsAsync({ type: 'incoming' }),
          );
        }
        case 'FRIENDSHIP_REQUEST_ACCEPTED': {
          this.dispatch(inviteActions.fetchItemsAsync({ type: 'incoming' }));
          return this.dispatch(friendActions.fetchItemsAsync({}));
        }
        case 'FRIENDSHIP_REQUEST_REJECTED': {
          return this.dispatch(
            inviteActions.fetchItemsAsync({ type: 'outgoing' }),
          );
        }
        case 'NEW_EVENT_CREATED': {
          if (!notification.event) return;
          return this.dispatch(
            refreshActions.callActionsAsync({ type: 'event' }),
          );
        }
        case 'EVENT_UPDATED': {
          if (!notification.event) return;
          return this.dispatch(
            refreshActions.callActionsAsync({ type: 'event' }),
          );
        }
        case 'EVENT_CANCELED': {
          if (!notification.event) return;
          return this.dispatch(
            refreshActions.callActionsAsync({ type: 'event' }),
          );
        }
      }
    } catch (e) {
      console.log('error parse notification object');
    }
  };

  backgroundListener = async (
    message: FirebaseMessagingTypes.RemoteMessage,
  ) => {};
  frontListener = async (message: FirebaseMessagingTypes.RemoteMessage) => {
    this.showNotification(message);
    this.handleReceiving(message.data as Notification.Data);
  };
})();
