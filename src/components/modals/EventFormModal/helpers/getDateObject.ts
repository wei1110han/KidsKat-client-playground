import { Event } from '@/bus/event';
import { removeTimezone } from '@/helpers';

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
          new Date(`${newDate.date}T${newDate.endTime}`),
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
            }`,
          ),
        ).toISOString(),
      },
    };
  }

  return {
    isDifferent: false,
  };
};
