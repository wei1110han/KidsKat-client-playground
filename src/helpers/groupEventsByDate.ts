import { Event } from '@/bus/event';
import moment from 'moment-timezone';

export const groupEventsByDate = (events: Event.Item[]) => {
  const _events: Record<string, Event.Item[]> = {};

  events.forEach((event) => {
    const startDate = moment(event.startDate).format('YYYY-MM-DD');
    const endDate = moment(event.endDate).format('YYYY-MM-DD');

    if (startDate !== endDate) {
      const additionalDays = moment(endDate).diff(startDate, 'days');

      _events[startDate] = [...(_events[startDate] ?? []), event];

      for (let index = 1; index <= additionalDays; index++) {
        const key = moment(event.startDate)
          .add(index, 'day')
          .format('YYYY-MM-DD');

        _events[key] = [...(_events[key] ?? []), event];
      }
      return;
    }

    _events[startDate] = [...(_events[startDate] ?? []), event];
  });

  Object.keys(_events).forEach((dateKey) => {
    _events[dateKey].sort((a, b) => {
      return moment(a.startDate).valueOf() - moment(b.startDate).valueOf();
    });
  });

  return _events;
};
