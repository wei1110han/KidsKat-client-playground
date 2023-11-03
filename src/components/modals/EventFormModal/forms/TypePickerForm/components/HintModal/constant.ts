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
      hostKids: [
        {
          avatar: 1,
          type: 'KID',
          birthYear: 2004,
          name: 'Katy',
          id: 1,
        },
      ],

      location: 'Garden st, 1235',
      endDate: '2023-06-22T17:00:00',
      startDate: '2023-06-22T13:30:00',
      type: 'OPEN_HOUSE',
      capacity: 0,
      hostFamily: 0,
      note: '',
      oldEndDate: '',
      oldStartDate: '',
      status: 'CREATED',
    },
  },
  {
    title: 'Heading to',
    description:
      'Heading to a playground or museum? Let your friends know! They might  join you:-)',

    event: {
      id: 2,
      hostKids: [
        {
          avatar: 1,
          type: 'KID',
          birthYear: 2004,
          name: 'Marko',
          id: 1,
        },
      ],
      location: 'Garden st, 1235',
      endDate: '2023-06-22T17:00:00',
      startDate: '2023-06-22T13:30:00',
      type: 'HEADING_TO',
      capacity: 0,
      hostFamily: 0,
      note: '',
      oldEndDate: '',
      oldStartDate: '',
      status: 'CREATED',
    },
  },

  {
    title: 'Invite',
    description: 'Want to add a touch of formality? Send out an invite!',

    event: {
      id: 3,
      hostKids: [
        {
          avatar: 1,
          type: 'KID',
          birthYear: 2004,
          name: 'Jake’s',
          id: 1,
        },
      ],
      location: 'Garden st, 1235',
      endDate: '2023-06-22T17:00:00',
      startDate: '2023-06-22T13:30:00',
      type: 'INVITE',
      capacity: 0,
      hostFamily: 0,
      note: '',
      oldEndDate: '',
      oldStartDate: '',
      status: 'CREATED',
    },
  },
];
