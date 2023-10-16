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
      id: 1,
      creator: {
        name: 'Katy',
        type: 'KID',
        avatar: 1,
      },
      location: 'Garden st, 1235',
      endTimestamp: '2023-06-22T17:00:00',
      startTimestamp: '2023-06-22T13:30:00',
      type: 'OPEN_HOUSE',
    },
  },
  {
    title: 'Heading to',
    description:
      'Heading to a playground or museum? Let your friends know! They might  join you:-)',
    event: {
      id: 2,
      creator: {
        name: 'Marko',
        type: 'KID',
        avatar: 1,
      },
      location: 'Garden st, 1235',
      endTimestamp: '2023-06-22T17:00:00',
      startTimestamp: '2023-06-22T13:30:00',
      type: 'HEADING_TO',
    },
  },

  {
    title: 'Invite',
    description: 'Want to add a touch of formality? Send out an invite!',
    event: {
      id: 3,
      creator: {
        name: 'Jake’s',
        type: 'KID',
        avatar: 1,
      },
      location: 'Garden st, 1235',
      endTimestamp: '2023-06-22T17:00:00',
      startTimestamp: '2023-06-22T13:30:00',
      type: 'INVITE',
    },
  },
];
