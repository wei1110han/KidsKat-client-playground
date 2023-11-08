import notifee from '@notifee/react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import { store } from '@/store';
import { Notification, notificationActions } from '@/bus/notification';

export const notificationListenerService = new (class Listener {
  private channel?: string;
  private dispatch = store.dispatch;

  constructor() {
    notifee.onBackgroundEvent(async () => {});
  }

  showNotification = async (
    message: FirebaseMessagingTypes.RemoteMessage,
    data: Notification.Data,
  ) => {
    const notification = JSON.parse(data.notification);

    await notifee.requestPermission();

    const channelId = await notifee.createChannel({
      id: 'kidskat',
      name: 'KidsKat',
    });

    await notifee.displayNotification({
      android: { channelId },
      title: notification?.title,
      body: notification?.body,
    });
  };

  handleReceiving = async ({ notification }: Notification.Data) => {
    try {
      this.dispatch(
        notificationActions.addNotification(JSON.parse(notification)),
      );
    } catch (e) {
      console.log('error parse notification object');
    }
  };

  backgroundListener = async (
    message: FirebaseMessagingTypes.RemoteMessage,
  ) => {
    const data = message.data as Notification.Data;

    this.showNotification(message, data);
    this.handleReceiving(data);
  };

  frontListener = async (message: FirebaseMessagingTypes.RemoteMessage) => {
    const data = message.data as Notification.Data;

    this.showNotification(message, data);
    this.handleReceiving(data);
  };
})();
