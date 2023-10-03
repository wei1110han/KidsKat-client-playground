import { Event } from '@/bus/event';

type Slide = {
  title: string;
  description: string;
  event: Event.Item;
};
export const SLIDES: Slide[] = [
  {
    title: 'Open house',
    description:
      'Let your friends know when they can come by for a casual playdate.\nNo formal invite and no pressure!',
    event: {
      creator: {
        name: 'Katy',
        type: 'kid',
        avatar: 1,
      },
      location: 'Garden st, 1235',
      endTimestamp: '2023-06-22T17:00:00',
      startTimestamp: '2023-06-22T13:30:00',
      type: 'open-house',
    },
  },
  {
    title: 'Heading to',
    description:
      'Heading to a playground or museum? Let your friends know! They might  join you:-)',
    event: {
      creator: {
        name: 'Marko',
        type: 'kid',
        avatar: 1,
      },
      location: 'Garden st, 1235',
      endTimestamp: '2023-06-22T17:00:00',
      startTimestamp: '2023-06-22T13:30:00',
      type: 'heading-to',
    },
  },

  {
    title: 'Invite',
    description: 'Want to add a touch of formality? Send out an invite!',
    event: {
      creator: {
        name: 'Jake’s',
        type: 'kid',
        avatar: 1,
      },
      location: 'Garden st, 1235',
      endTimestamp: '2023-06-22T17:00:00',
      startTimestamp: '2023-06-22T13:30:00',
      type: 'invite',
    },
  },
];
