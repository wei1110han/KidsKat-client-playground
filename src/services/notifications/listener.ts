import notifee, { AndroidLaunchActivityFlag } from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { store } from '@/store';
import { Notification, notificationActions } from '@/bus/notification';
import { inviteActions } from '@/bus/invite';
import { friendActions } from '@/bus/friend';
import { refreshActions } from '@/bus/refresh';
import { Event, EVENT_TITLES } from '@/bus/event';
import moment from 'moment-timezone';
import { Platform } from 'react-native';

const WEEK_IN_HOURS = 7 * 24;
const DAY_IN_HOURS = 24;
export const notificationListenerService = new (class Listener {
  private dispatch = store.dispatch;
  constructor() {
    notifee.onBackgroundEvent(async () => {});
  }

  private isSameAmPm = (startDate: moment.Moment, endDate: moment.Moment) =>
    startDate.format('A') === endDate.format('A');

  private getTime = (startDate: moment.Moment, endDate: moment.Moment) => {
    if (this.isSameAmPm(startDate, endDate)) {
      return `${startDate.format('hh:mm')} - ${endDate.format('hh:mm A')}`;
    }

    return ` ${startDate.format('hh:mm A')} - ${endDate.format('hh:mm A')}`;
  };

  private generateTimeRange = (event: Event.Item) => {
    const startDate = moment(event.startDate);
    const endDate = moment(event.endDate);

    if (!startDate.isSame(endDate, 'day')) {
      return `${startDate.format('ddd MM/DD')} - ${endDate.format(
        'ddd MM/DD',
      )}`;
    }

    if (startDate.isSame(moment(), 'day')) {
      return `Today ${this.getTime(startDate, endDate)}`;
    }

    if (startDate.isSame(moment().add(1, 'day'), 'day')) {
      return `Tomorrow ${this.getTime(startDate, endDate)}`;
    }

    if (this.isSameAmPm(startDate, endDate)) {
      return `${startDate.format('ddd MM/DD hh:mm')} - ${endDate.format(
        'hh:mm A',
      )}`;
    }

    return `${startDate.format('ddd MM/DD hh:mm A')} - ${endDate.format(
      'hh:mm A',
    )}`;
  };

  private generateReminderTitle(event: Event.Item): string {
    const now = moment();
    const startDate = moment(event.startDate);
    const diffInHours = startDate.diff(now, 'hours');

    if (diffInHours + (Platform.OS === 'ios' ? 1 : 0) >= WEEK_IN_HOURS) {
      return '1 week Reminder';
    }
    if (diffInHours + (Platform.OS === 'ios' ? 1 : 0) >= DAY_IN_HOURS) {
      return '1 day Reminder';
    }
    return '1 hour Reminder';
  }

  generateNotificationTexts = (notification: Notification.Item) => {
    const TITLES = {
      NEW_EVENT_CREATED:
        EVENT_TITLES?.[notification.event?.type as Event.Types] || '',
      EVENT_UPDATED: `${notification.senderFamily?.nickname} changed event`,
      EVENT_CANCELED: 'Event canceled',
    };

    const hostKid = notification.event?.hostKids?.[0]?.name || '';

    switch (notification.type) {
      case 'FRIENDSHIP_REQUEST_RECEIVED':
        return {
          title: 'Friend request',
          body: `from ${notification.senderFamily?.nickname}'s family`,
        };
      case 'FRIENDSHIP_REQUEST_ACCEPTED':
        return {
          title: 'You got a new friend!',
          body: `${notification.senderFamily?.nickname} accepted your request`,
        };
      case 'FRIENDSHIP_REQUEST_REJECTED':
        return {
          title: 'Request not accepted',
          body: `by ${notification.senderFamily?.nickname}'s family`,
        };
      case 'INVITATION_REPLIED':
        const guestKids =
          notification.event?.guestKids?.filter?.(
            ({ familyId }) => familyId === notification.senderFamily.id,
          ) || [];

        const title = guestKids?.[0]?.name || '';

        return {
          title: `${title} replied to`,
          body: `from you \n${this.generateTimeRange(
            notification.event as Event.Item,
          )}`,
        };
      case 'EVENT_REMINDER':
        return {
          title: this.generateReminderTitle(notification.event as Event.Item),
          body: `from ${hostKid} \n${this.generateTimeRange(
            notification.event as Event.Item,
          )}`,
        };
      case 'EVENT_UPDATED':
      case 'EVENT_CANCELED':
      case 'NEW_EVENT_CREATED':
        return {
          title: TITLES[notification.type],
          body: `from ${hostKid} \n${this.generateTimeRange(
            notification.event as Event.Item,
          )}`,
        };
    }
  };

  showNotification = async (data: FirebaseMessagingTypes.RemoteMessage) => {
    await notifee.requestPermission();
    const channelId = await notifee.createChannel({
      id: 'kidskat',
      name: 'KidsKat',
    });

    const { body, title } = this.generateNotificationTexts(
      JSON.parse(
        (data.data?.notification || '{}') as string,
      ) as Notification.Item,
    );
    await notifee.displayNotification({
      data: data.data,
      body,
      title,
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
  ) => {
    this.showNotification(message);

    notifee.setBadgeCount((await notifee.getBadgeCount()) + 1);
  };
  frontListener = async (message: FirebaseMessagingTypes.RemoteMessage) => {
    this.showNotification(message);
    this.handleReceiving(message.data as Notification.Data);

    notifee.setBadgeCount((await notifee.getBadgeCount()) + 1);
  };
})();
