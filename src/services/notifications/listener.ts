import notifee, { AndroidLaunchActivityFlag } from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { store } from '@/store';
import { Notification, notificationActions } from '@/bus/notification';
import { inviteActions } from '@/bus/invite';
import { friendActions } from '@/bus/friend';
import { refreshActions } from '@/bus/refresh';
import { Event, EVENT_TITLES } from '@/bus/event';
import moment from 'moment-timezone';
import { groupActions } from '@/bus/group';
export const notificationListenerService = new (class Listener {
  private dispatch = store.dispatch;

  private REMINDER_TITLES = {
    HOUR: '1 hour',
    DAY: '1 day',
    WEEK: '1 week',
  };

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

  getHostKidTitle = (notification: Notification.Item) =>
    `${notification.event?.hostKids?.[0]?.name || ''}${
      (notification.event?.hostKids?.length || 0) > 1 ? '(and others)' : ''
    }`;

  generateReminderBody = (notification: Notification.Item) => {
    const isMine =
      notification.receiverFamily.id === notification.event?.hostFamily;
    const eventType = EVENT_TITLES[notification.event?.type as Event.Types];

    if (isMine) {
      return `${eventType}\nfrom you\n${this.generateTimeRange(
        notification.event as Event.Item,
      )}`;
    }

    return `${eventType} from ${this.getHostKidTitle(
      notification,
    )} \n${this.generateTimeRange(notification.event as Event.Item)}`;
  };

  generateNotificationTexts = (notification: Notification.Item) => {
    const TITLES = {
      NEW_EVENT_CREATED:
        EVENT_TITLES?.[notification.event?.type as Event.Types] || '',
      EVENT_UPDATED: `${
        EVENT_TITLES?.[notification.event?.type as Event.Types] || ''
      } updated`,
      EVENT_CANCELED: `${
        EVENT_TITLES?.[notification.event?.type as Event.Types] || ''
      } canceled`,
    };

    const hostKid = this.getHostKidTitle(notification);

    switch (notification.type) {
      case 'FRIENDSHIP_REQUEST_RECEIVED':
        return {
          title: 'Friend request',
          body: `from ${notification.senderFamily?.nickname}`,
        };
      case 'FRIENDSHIP_REQUEST_ACCEPTED':
        return {
          title: 'You got a new friend!',
          body: `${notification.senderFamily?.nickname} accepted your request`,
        };
      case 'FRIENDSHIP_REQUEST_REJECTED':
        return {
          title: 'Request not accepted',
          body: `${notification.senderFamily?.nickname}`,
        };
      case 'GROUP_JOINED':
        return {
          title: 'Your group has a new member!',
          body: `${notification.senderFamily?.nickname} connected to:\n${notification.group?.name}`,
        };
      case 'INVITATION_REPLIED':
        const guestKids =
          notification.event?.guestKids?.filter?.(
            ({ familyId, name }) =>
              familyId === notification.senderFamily.id && name,
          ) || [];

        const isMoreThenOne = (guestKids?.length || 0) > 1;

        const title = `${guestKids?.[0]?.name || ''} ${
          isMoreThenOne ? '(and others)' : ''
        }`;

        return {
          title: `${title} replied ${
            EVENT_TITLES[notification.event?.type as Event.Types]
          }`,
          body: `${this.generateTimeRange(notification.event as Event.Item)}`,
        };
      case 'EVENT_REMINDER':
        return {
          title: notification.reminderType
            ? `${this.REMINDER_TITLES[notification.reminderType]} Reminder`
            : '',
          body: this.generateReminderBody(notification),
        };
      case 'EVENT_NOTE_UPDATED': {
        return {
          title: `Host note from ${hostKid}`,
          body: `"${(notification.event?.note || '').slice(0, 20)}${
            (notification.event?.note.length || 0) > 20 ? '...' : ''
          }"`,
        };
      }
      case 'EVENT_UPDATED':
      case 'EVENT_CANCELED':
      case 'NEW_EVENT_CREATED':
        return {
          title: TITLES[notification.type],
          body: `from ${hostKid} \n${this.generateTimeRange(
            notification.event as Event.Item,
          )}`,
        };
      case 'GUEST_NOTE_CREATED':
      case 'GUEST_NOTE_UPDATED':
        return {
          title: 'Guest note',
          body: `from ${notification.senderFamily.nickname}\n"${(
            notification.event?.guestNoteText || ''
          ).slice(0, 20)}${
            (notification.event?.guestNoteText.length || 0) > 20 ? '...' : ''
          }"`,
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
        case 'GROUP_JOINED': {
          return this.dispatch(groupActions.fetchItemsAsync({}));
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
        case 'EVENT_NOTE_UPDATED': {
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
        case 'GUEST_NOTE_UPDATED':
        case 'GUEST_NOTE_CREATED': {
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
  };
  frontListener = async (message: FirebaseMessagingTypes.RemoteMessage) => {
    this.showNotification(message);
    this.handleReceiving(message.data as Notification.Data);
  };
})();
