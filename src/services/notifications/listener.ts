import notifee, { AndroidLaunchActivityFlag } from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { store } from '@/store';
import { Notification, notificationActions } from '@/bus/notification';

import { inviteActions } from '@/bus/invite';
import { friendActions } from '@/bus/friend';
import { Event, eventActions } from '@/bus/event';

export const notificationListenerService = new (class Listener {
  private channel?: string;
  private dispatch = store.dispatch;

  constructor() {
    notifee.onBackgroundEvent(async () => {});
  }

  private getEventProperties = (event: Event.Item) => {
    const name = `${event?.hostKids[0].name}${
      (event?.hostKids.length || 0) > 1 ? ' and other' : ''
    }`;
    return { name };
  };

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
      case 'EVENT_REMINDER': {
        const { name } = this.getEventProperties(
          notification.event as Event.Item,
        );

        return {
          title: `Reminder for event with ${name}`,
          body: `${notification.event?.note} `,
        };
      }
      case 'CREATED_EVENT': {
        const { name } = this.getEventProperties(
          notification.event as Event.Item,
        );

        return {
          title: `New event from ${name}`,
          body: `${notification.event?.note} `,
        };
      }
      case 'UPDATED_EVENT': {
        const { name } = this.getEventProperties(
          notification.event as Event.Item,
        );

        return {
          title: `Updated event from ${name}`,
          body: `${notification.event?.note} `,
        };
      }
      case 'REPLIED_EVENT': {
        const guestKids = notification.event?.guestKids?.filter(
          ({ familyId }) => familyId === notification.family.id,
        );

        const name = `${guestKids?.[0].name || ''}${
          (guestKids?.length || 0) > 1 ? ' and other' : ''
        }`;

        return {
          title: `${name} replied to your event`,
          body: `${notification.event?.note} `,
        };
      }

      case 'CANCELED_EVENT': {
        const { name } = this.getEventProperties(
          notification.event as Event.Item,
        );

        return {
          title: `Event from ${name} was canceled`,
          body: `${notification.event?.note} `,
        };
      }
    }
  };

  showNotification = async (data: Notification.Data) => {
    console.log(data);
    const notification = JSON.parse(data.notification || '{}');

    await notifee.requestPermission();

    const channelId = await notifee.createChannel({
      id: 'kidskat',
      name: 'KidsKat',
    });

    await notifee.displayNotification({
      ...this.generateTitle(notification),
      android: {
        channelId,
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
              viewed: false,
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

    console.log('background', data);

    this.handleReceiving(data);
  };

  frontListener = async (message: FirebaseMessagingTypes.RemoteMessage) => {
    const data = message.data as Notification.Data;

    console.log('front', data);

    this.showNotification(data);
    this.handleReceiving(data);
  };
})();
