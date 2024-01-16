import { Event } from '@/bus/event';
import { removeTimezone } from '@/helpers';
import moment from 'moment-timezone';

export const getDateObject = (
  defaultDate: Event.Form['date'],
  newDate: Event.Form['date'],
) => {
  const isDifferentDate = defaultDate.date !== newDate.date;
  const isDifferentStartTime = defaultDate.startTime !== newDate.startTime;
  const isDifferentEndTime = defaultDate.endTime !== newDate.endTime;

  if (isDifferentDate || (isDifferentEndTime && isDifferentStartTime)) {
    return {
      isDifferent: isDifferentDate,
      date: {
        startDate: removeTimezone(
          new Date(`${newDate.date}T${newDate.startTime}Z`),
        ).toISOString(),
        endDate: removeTimezone(
          new Date(`${newDate.date}T${newDate.endTime}Z`),
        ).toISOString(),
      },
    };
  }

  if (isDifferentEndTime || isDifferentStartTime) {
    return {
      isDifferent: false,
      date: {
        [isDifferentEndTime ? 'endDate' : 'startDate']: removeTimezone(
          new Date(
            `${newDate.date}T${
              newDate[isDifferentEndTime ? 'endTime' : 'startTime']
            }Z`,
          ),
        ).toISOString(),
      },
    };
  }

  return {
    isDifferent: false,
  };
};
