import { EVENT_COLORS, Event } from '@/bus/event';
import { Props } from './components';
import { Poll } from '@/bus/poll';

type Slide = {
  title: string;
  description: string;
  event: Props;
  color: string;
};

export const SLIDES: Slide[] = [
  {
    title: 'Open house',
    color: EVENT_COLORS.OPEN_HOUSE,
    description:
      'Let your friends know when they can come by.\nNo formal invite and no pressure!',
    event: {
      type: 'OPEN_HOUSE',
      date: 'Sat 6/22',
      host: 'Elizabeth',
      location: 'Garden st, 1235',
      time: '2:30 pm - 5:00 pm',
    },
  },
  {
    title: 'Heading to',
    description:
      'Heading to a playground or museum?\nYour friends might join you:-)',
    color: EVENT_COLORS.HEADING_TO,

    event: {
      type: 'HEADING_TO',
      date: 'Sat 6/22',
      host: 'Marcus',
      location: 'Corner playground',
      time: '10:30 am - 12:00 am',
    },
  },

  {
    title: 'Invite | Poll',
    description:
      'Add a touch of formality with Invite! You can also create a Poll if needed;-)',
    color: EVENT_COLORS.INVITE,

    event: {
      type: 'INVITE',
      date: '',
      host: 'Jake',
      location: 'Weston Ski Track ',
      time: '',
    },
  },
];

export const POLL_OPTIONS: Poll.Option[] = [
  {
    startDate: '2024-02-09T13:26:04Z',
    endDate: '2024-02-09T13:26:04Z',

    staticDate: 'Sat 6/22',
    staticTimeRange: '01:30 pm - 03:00 pm',

    voted: 2,
    id: 0,
  },
  {
    startDate: '2024-02-09T13:26:04Z',
    endDate: '2024-02-09T13:26:04Z',

    staticDate: 'Sat 6/23',
    staticTimeRange: '01:30 pm - 03:00 pm',

    voted: 3,
    id: 1,
  },
  {
    startDate: '2024-02-09T13:26:04Z',
    endDate: '2024-02-09T13:26:04Z',

    staticDate: 'Sat 6/28',
    staticTimeRange: '04:00 pm - 05:00 pm',

    voted: 1,
    id: 2,
  },
];
