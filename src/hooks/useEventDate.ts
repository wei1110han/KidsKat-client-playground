import { Event } from '@/bus/event';
import { dateHandler } from '@/lib';
import moment from 'moment-timezone';
import { useMemo } from 'react';

interface Args {
  event: Event.Item;
}

export const useEventDate = ({ event }: Args) => {
  const isToday = (date: string): boolean =>
    moment(date).isSame(moment(), 'day');

  const startTime = useMemo(() => {
    if (!event.startDate) return '';

    const startDate = moment(event.startDate);

    const formattedStartTime = startDate.format('h:mm a');

    return formattedStartTime;
  }, [event]);

  const date = useMemo(() => {
    if (!event.endDate || !event.startDate) return '';

    const getDate = (date: string) =>
      `${`${date.split('T')[0]}T00:00:00`.split('T')[0]}T00:00:00`;

    const startDate = dateHandler.format(
      new Date(event.startDate),
      'ddd DD/MM',
    );
    const endDate = dateHandler.format(new Date(event.endDate), 'ddd DD/MM');

    if (getDate(endDate) === getDate(startDate)) {
      return startDate;
    }

    return `${startDate} - ${endDate}`;
  }, [event]);

  return { isToday, startTime, date };
};
