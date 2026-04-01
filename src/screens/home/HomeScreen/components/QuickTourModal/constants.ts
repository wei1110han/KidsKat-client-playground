import { EVENT_COLORS, EVENT_ICONS } from '@/bus/event';
import { TourOption } from './types';

export const TOUR_OPTIONS: TourOption[] = [
  {
    icon: EVENT_ICONS.AVAILABLE,
    info: [
      { text: 'Share when you are\n' },
      { type: 'subHeadline', text: 'Available', color: EVENT_COLORS.AVAILABLE },
      { text: ' to play' },
    ],
  },
  {
    icon: EVENT_ICONS.HEADING_TO,
    info: [
      { text: 'Share when you are\n' },
      {
        type: 'subHeadline',
        text: 'Heading to',
        color: EVENT_COLORS.HEADING_TO,
      },
    ],
  },
  {
    icon: EVENT_ICONS.CAMP,
    info: [
      { text: 'Share your ' },
      { type: 'subHeadline', text: 'Camp', color: EVENT_COLORS.CAMP },
      { text: ' plans' },
    ],
  },
  {
    icon: EVENT_ICONS.INVITE,
    info: [
      { text: 'Send ' },
      { type: 'subHeadline', text: 'Invites', color: EVENT_COLORS.INVITE },
      { text: ' for playdates, parties, and more' },
    ],
  },
];
