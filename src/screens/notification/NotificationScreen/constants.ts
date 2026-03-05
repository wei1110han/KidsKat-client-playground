import { NotificationScreenTabs } from '@/types';
import FriendsIcon from '@/assets/icons/friends.svg';
import MessagesIcon from '@/assets/icons/navigation/invites.svg';

export const NOTIFICATIONS_ROUTES = [
  { key: NotificationScreenTabs.MESSAGES, title: '' },
  { key: NotificationScreenTabs.FRIENDS, title: '' },
];

export const NOTIFICATIONS_TAB_ICON_MAP = {
  [NotificationScreenTabs.MESSAGES]: MessagesIcon,
  [NotificationScreenTabs.FRIENDS]: FriendsIcon,
};
