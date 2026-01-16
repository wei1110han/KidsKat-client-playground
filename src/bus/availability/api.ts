import { SlotsResponse } from './namespace';

export const fetchSlots = async (): Promise<SlotsResponse> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        friendSlots: [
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
            timeLabel: 'Sat 6/22 9:30am -12:00pm',
          },
          {
            id: '3',
            name: 'Emilie',
            avatar: 2,
            timeLabel: 'Today 9:30am -12:00pm',
          },
        ],
        userSlots: [
          {
            id: '1',
            name: 'Emilie',
            avatar: 1,
            timeLabel: 'Today 9:30am -12:00pm',
          },
          {
            id: '2',
            name: 'Emilie',
            avatar: 2,
            timeLabel: 'Tomorrow  9:30am -12:00pm',
          },
        ],
      });
    }, 1000);
  });
};
