import notifee, { AndroidImportance } from '@notifee/react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import { store } from '@/store';
import { Notification, notificationActions } from '@/bus/notification';
import { Platform } from 'react-native';
import { getEventDate, getTimeRange } from '@/helpers';
import { format } from 'date-fns';
import { inviteActions } from '@/bus/invite';
import { friendActions } from '@/bus/friend';
import { eventActions } from '@/bus/event';

export const notificationListenerService = new (class Listener {
  private channel?: string;
  private dispatch = store.dispatch;

  constructor() {
    notifee.onBackgroundEvent(async () => {});
  }

  private generateTitle = (notification: Notification.Item) => {
    switch (notification.type) {
      case 'FRIENDSHIP_CONNECTION': {
        return {
          title: `${
            notification.family.nickname || ''
          } wants to be your friend`,
          body: notification.friendship?.note,
        };
      }

      case 'REQUEST_ACCEPTED': {
        return {
          title: `${notification.family.nickname || ''} request accepted`,
        };
      }

      case 'REQUEST_NOT_ACCEPTED': {
        return {
          title: `${notification.family.nickname || ''} request not accepted`,
        };
      }

      case 'CREATED_EVENT': {
        const name = `${notification.event?.hostKids[0].name}${
          (notification.event?.hostKids.length || 0) > 1 ? ' and other' : ''
        }`;

        const date = getEventDate(notification.event);
        const range = getTimeRange(
          notification.event?.startDate || '',
          notification.event?.endDate || '',
        );

        return {
          title: `New event from ${name}`,
          subtitle: `${format(new Date(date), 'MM/dd')} ${range}`,
          body: `${notification.event?.note} `,
        };
      }
      case 'UPDATED_EVENT': {
        const name = `${notification.event?.hostKids[0].name}${
          (notification.event?.hostKids.length || 0) > 1 ? ' and other' : ''
        }`;

        const date = getEventDate(notification.event);
        const range = getTimeRange(
          notification.event?.startDate || '',
          notification.event?.endDate || '',
        );

        return {
          title: `Updated event from ${name}`,
          subtitle: `${format(new Date(date), 'MM/dd')} ${range}`,
          body: `${notification.event?.note} `,
        };
      }
      case 'REPLIED_EVENT': {
        const date = getEventDate(notification.event);
        const range = getTimeRange(
          notification.event?.startDate || '',
          notification.event?.endDate || '',
        );
        const name = `${notification.event?.guestKids?.[0].name || ''}${
          (notification.event?.guestKids?.length || 0) > 1 ? ' and other' : ''
        }`;

        return {
          title: `${name} replied to your event`,
          subtitle: `${format(new Date(date), 'MM/dd')} ${range}`,
          body: `${notification.event?.note} `,
        };
      }

      case 'CANCELED_EVENT': {
        const name = `${notification.event?.hostKids[0].name}${
          (notification.event?.hostKids.length || 0) > 1 ? ' and other' : ''
        }`;

        const date = getEventDate(notification.event);
        const range = getTimeRange(
          notification.event?.startDate || '',
          notification.event?.endDate || '',
        );

        return {
          title: `Event from ${name} was canceled`,
          subtitle: `${format(new Date(date), 'MM/dd')} ${range}`,
          body: `${notification.event?.note} `,
        };
      }
    }
  };

  showNotification = async (data: Notification.Data) => {
    const notification = JSON.parse(data.notification);

    await notifee.requestPermission();

    const channelId = await notifee.createChannel({
      id: 'kidskat',
      name: 'KidsKat',
    });

    await notifee.displayNotification({
      ...this.generateTitle(notification),
      android: { channelId },
    });
  };

  handleReceiving = async ({
    notification: notificationJSON,
  }: Notification.Data) => {
    try {
      const notification = JSON.parse(notificationJSON) as Notification.Item;

      this.dispatch(notificationActions.addNotification(notification));

      switch (notification.type) {
        case 'FRIENDSHIP_CONNECTION': {
          return this.dispatch(
            inviteActions.fetchItemsAsync({ type: 'incoming' }),
          );
        }

        case 'REQUEST_ACCEPTED': {
          this.dispatch(inviteActions.fetchItemsAsync({ type: 'incoming' }));
          return this.dispatch(friendActions.fetchItemsAsync({}));
        }

        case 'REQUEST_NOT_ACCEPTED': {
          return this.dispatch(
            inviteActions.fetchItemsAsync({ type: 'outgoing' }),
          );
        }

        case 'CREATED_EVENT': {
          if (!notification.event) return;

          return this.dispatch(
            eventActions.createItem({
              ...notification.event,
              isNotReacted: true,
            }),
          );
        }
        case 'UPDATED_EVENT': {
          if (!notification.event) return;

          // return this.dispatch(
          //   eventActions.updateItem({
          //     ...notification.event,
          //     isNotReacted: true,
          //   }),
          // );
        }

        case 'CANCELED_EVENT': {
          if (!notification.event) return;

          return this.dispatch(eventActions.removeItem(notification.event));
        }
      }
    } catch (e) {
      console.log('error parse notification object');
    }
  };

  backgroundListener = async (
    message: FirebaseMessagingTypes.RemoteMessage,
  ) => {
    const data = message.data as Notification.Data;

    this.showNotification(data);
    this.handleReceiving(data);
  };

  frontListener = async (message: FirebaseMessagingTypes.RemoteMessage) => {
    const data = message.data as Notification.Data;

    console.log(data);

    this.showNotification(data);
    this.handleReceiving(data);
  };
})();
