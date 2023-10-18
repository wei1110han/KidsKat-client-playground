import { Event } from '@/bus/event';
import { resetTimezone } from './resetTimezone';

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
        startDate: resetTimezone(newDate.date, newDate.startTime),
        endDate: resetTimezone(newDate.date, newDate.endTime),
      },
    };
  }

  if (isDifferentEndTime || isDifferentStartTime) {
    return {
      isDifferent: false,
      date: {
        [isDifferentEndTime ? 'endDate' : 'startDate']: resetTimezone(
          newDate.date,
          newDate[isDifferentEndTime ? 'endTime' : 'startTime'],
        ),
      },
    };
  }

  return {
    isDifferent: false,
  };
};
