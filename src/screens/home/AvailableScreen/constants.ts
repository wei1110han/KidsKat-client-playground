import { Slot } from '@/bus/availability';
import { ViewMode } from '../constants';

export const TITLE_BY_VIEW_MODE = {
  [ViewMode.Friends]: "Who's available to play?",
  [ViewMode.Mine]: 'My available slots',
};

export const MOCK_FRIEND_SLOTS: Slot[] = [
  {
    id: '1',
    name: 'Anna',
    avatar: 1,
    timeLabel: 'Tomorrow 9:30am -12:00pm',
  },
  {
    id: '2',
    name: 'Max',
    avatar: 3,
    timeLabel: 'Sat 6/22  9:30am -12:00pm',
  },
  {
    id: '3',
    name: 'Emilie',
    avatar: 2,
    timeLabel: 'Today 9:30am -12:00pm',
  },
];

export const MOCK_USER_SLOTS: Slot[] = [
  {
    id: '1',
    name: 'Emilie',
    avatar: 2,
    timeLabel: 'Today 9:30am -12:00pm',
  },
  {
    id: '2',
    name: 'Emilie',
    avatar: 3,
    timeLabel: 'Tomorrow  9:30am -12:00pm',
  },
];
