import { Event } from '@/bus/event';
import { FC } from 'react';
import EyeIcon from '@/assets/icons/eye.svg';
import NotificationIcon from '@/assets/icons/notification.svg';
import AtSymbolIcon from '@/assets/icons/at-symbol.svg';
import UndoIcon from '@/assets/icons/undo.svg';
import { SvgProps } from 'react-native-svg';

type ListItemContent =
  | { type: 'bodySmall'; value: string }
  | { type: 'bodySmallBold'; value: string };

export type ListItem = {
  Icon: FC<SvgProps>;
  content: ListItemContent[];
};

export type HintItem = {
  eventType: Event.Types;
  description: string;
  list: ListItem[];
};

const commonList: ListItem[] = [
  {
    Icon: EyeIcon,
    content: [{ type: 'bodySmall', value: 'Visible only to selected friends' }],
  },
  {
    Icon: NotificationIcon,
    content: [
      { type: 'bodySmall', value: 'You can choose whether to ' },
      { type: 'bodySmallBold', value: 'notify' },
      { type: 'bodySmall', value: ' your friends or ' },
      { type: 'bodySmallBold', value: 'share silently' },
      { type: 'bodySmall', value: ' without sending unnecessary alerts' },
    ],
  },
];

const inviteList: ListItem[] = [
  {
    Icon: EyeIcon,
    content: [{ type: 'bodySmall', value: 'Visible only to guests' }],
  },
  {
    Icon: NotificationIcon,
    content: [
      { type: 'bodySmall', value: 'Guests get ' },
      { type: 'bodySmallBold', value: 'notified' },
    ],
  },
  {
    Icon: UndoIcon,
    content: [
      { type: 'bodySmall', value: 'Guests can ' },
      { type: 'bodySmallBold', value: 'RSVP' },
      { type: 'bodySmall', value: ' and ' },
      { type: 'bodySmallBold', value: 'send note' },
    ],
  },
  {
    Icon: AtSymbolIcon,
    content: [
      { type: 'bodySmall', value: 'Can also be sent directly to ' },
      { type: 'bodySmallBold', value: 'email' },
      { type: 'bodySmall', value: ' contacts' },
    ],
  },
];

export const HINT_STEPS: HintItem[] = [
  {
    eventType: 'OPEN_HOUSE',
    description:
      'Share your availability with friends and make it easier to plan playdates!',
    list: commonList,
  },
  {
    eventType: 'HEADING_TO',
    description:
      'Share fun activities/events you’re heading to, so your friends can join you!',
    list: commonList,
  },
  {
    eventType: 'CAMP',
    description: 'Share your camps with friends — they might want to join you!',
    list: commonList,
  },
  {
    eventType: 'INVITE',
    description:
      'Invite your friends to playdates, parties, hangouts, sports games, sleepovers, or other fun activities and events.',
    list: inviteList,
  },
];
