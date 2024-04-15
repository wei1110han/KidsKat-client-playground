import notifee, { AndroidLaunchActivityFlag } from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { store } from '@/store';
import { Notification, notificationActions } from '@/bus/notification';
import { inviteActions } from '@/bus/invite';
import { friendActions } from '@/bus/friend';
import { EVENT_TITLES, Event, eventActions } from '@/bus/event';
import moment from 'moment-timezone';
export const notificationListenerService = new (class Listener {
  private dispatch = store.dispatch;
  constructor() {
    notifee.onBackgroundEvent(async () => {});
  }

  private getReminderTitle = (event: Event.Item) => {
    if (moment(event.startDate).add(1, 'week').isSame(new Date(), 'day')) {
      return '1 week Reminder';
    }

    if (moment(event.startDate).add(1, 'day').isSame(new Date(), 'day')) {
      return '1 day Reminder';
    }

    return '1 hour Reminder';
  };

  private getTimeRange = (event: Event.Item) => {
    if (!moment(event.startDate).isSame(moment(event.endDate), 'day')) {
      return `${moment(event.startDate).format('ddd D/MM')} - ${moment(
        event.endDate,
      ).format('ddd D/MM')}`;
    }

    if (moment(event.startDate).isSame(new Date(), 'day')) {
      return `Today ${moment(event.startDate).format('hh:mm a')} - ${moment(
        event.endDate,
      ).format('hh:mm a')}`;
    }

    if (moment(event.startDate).add(-1, 'day').isSame(new Date(), 'day')) {
      return `Tomorrow ${moment(event.startDate).format('hh:mm a')} - ${moment(
        event.endDate,
      ).format('hh:mm a')}`;
    }

    return `${moment(event.startDate).format('ddd D/MM hh:mm a')} - ${moment(
      event.endDate,
    ).format('hh:mm a')}`;
  };
  private getEventProperties = (event: Event.Item) => {
    const name = `${event?.hostKids[0].name}${
      (event?.hostKids.length || 0) > 1 ? ' and other' : ''
    }`;
    const type = EVENT_TITLES[event.type];
    const timeRange = this.getTimeRange(event);

    return { name, type, timeRange };
  };

  // private generateTitle = (notification: Notification.Item) => {
  //   switch (notification.type) {
  //     case 'FRIENDSHIP_CONNECTION': {
  //       return {
  //         title: 'Friend request',
  //         body: `from ${notification.family.nickname || ''}'s family`,
  //       };
  //     }
  //     case 'REQUEST_ACCEPTED': {
  //       return {
  //         title: 'You got a new friend!',
  //         body: `${notification.family.nickname || ''}'s accepted your request`,
  //       };
  //     }
  //     case 'REQUEST_NOT_ACCEPTED': {
  //       return {
  //         title: 'Request not accepted',
  //         body: `${notification.family.nickname || ''}'s family`,
  //       };
  //     }
  //     case 'EVENT_REMINDER': {
  //       const { name, type, timeRange } = this.getEventProperties(
  //         notification.event as Event.Item,
  //       );
  //       const title = this.getReminderTitle(notification.event as Event.Item);

  //       return {
  //         title: title,
  //         body: `${type} from ${name}\n${timeRange}`,
  //       };
  //     }
  //     case 'CREATED_EVENT': {
  //       const { name, type, timeRange } = this.getEventProperties(
  //         notification.event as Event.Item,
  //       );
  //       return {
  //         title: `New event`,
  //         body: `${type} from ${name}\n${timeRange}`,
  //       };
  //     }
  //     case 'UPDATED_EVENT': {
  //       const { name, type, timeRange } = this.getEventProperties(
  //         notification.event as Event.Item,
  //       );
  //       return {
  //         title: `${name} changed events`,
  //         body: `${type} from ${name}\n${timeRange}`,
  //       };
  //     }
  //     case 'REPLIED_EVENT': {
  //       const guestKids = notification.event?.guestKids?.filter(
  //         ({ familyId, status }) =>
  //           familyId === notification.family.id && status === 'COMING',
  //       );
  //       const name = `${guestKids?.[0].name || ''}${
  //         (guestKids?.length || 0) > 1 ? ' and other' : ''
  //       }`;

  //       const { timeRange, type } = this.getEventProperties(
  //         notification.event as Event.Item,
  //       );

  //       return {
  //         title: `${name} replied to`,
  //         body: `${type} from you\n${timeRange} `,
  //       };
  //     }
  //     case 'CANCELED_EVENT': {
  //       const { name, timeRange, type } = this.getEventProperties(
  //         notification.event as Event.Item,
  //       );
  //       return {
  //         title: `Event canceled`,
  //         body: `${type} from ${name}\n${timeRange}`,
  //       };
  //     }
  //   }
  // };

  showNotification = async (data: FirebaseMessagingTypes.RemoteMessage) => {
    await notifee.requestPermission();
    const channelId = await notifee.createChannel({
      id: 'kidskat',
      name: 'KidsKat',
    });
    await notifee.displayNotification({
      title: data.notification?.title,
      body: data.notification?.body,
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
      // this.dispatch(notificationActions.addNotification(notification));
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
        // case 'CREATED_EVENT': {
        //   if (!notification.event) return;
        //   return this.dispatch(
        //     eventActions.createItem({
        //       ...notification.event,
        //       viewed: false,
        //     }),
        //   );
        // }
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
    // this.handleReceiving(data);
  };
  frontListener = async (message: FirebaseMessagingTypes.RemoteMessage) => {
    this.showNotification(message);
    // this.handleReceiving(data);
  };
})();
