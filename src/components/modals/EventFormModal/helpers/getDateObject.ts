import { Event } from '@/bus/event';
import { removeTimezone } from '@/helpers';
import moment from 'moment-timezone';

export const getDateObject = (
  defaultDate: Event.Form['date'],
  newDate: Event.Form['date'],
) => {
  console.info(newDate.date);

  const newDateObject = new Date(newDate.date);
  const isDifferentDate =
    new Date(defaultDate.date).toISOString().split('T')[0] !==
    newDateObject.toISOString().split('T')[0];
  const isDifferentStartTime = defaultDate.startTime !== newDate.startTime;
  const isDifferentEndTime = defaultDate.endTime !== newDate.endTime;

  if (isDifferentDate || (isDifferentEndTime && isDifferentStartTime)) {
    return {
      isDifferent: isDifferentDate,
      date: {
        startDate: removeTimezone(
          new Date(
            `${newDateObject.toISOString().split('T')[0]}T${
              newDate.startTime
            }Z`,
          ),
        ).toISOString(),
        endDate: removeTimezone(
          new Date(
            `${newDateObject.toISOString().split('T')[0]}T${newDate.endTime}Z`,
          ),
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
            `${newDateObject.toISOString().split('T')}T${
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
