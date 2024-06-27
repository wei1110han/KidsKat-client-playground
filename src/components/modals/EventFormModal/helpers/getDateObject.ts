import { Event } from '@/bus/event';
import { removeTimezone } from '@/helpers';
import moment from 'moment-timezone';

export const getDateObject = (
  defaultDate: Event.Form['date'],
  newDate: Event.Form['date'],
) => {
  const isDifferentDate =
    moment(defaultDate.startDate).format('YYYY-MM-DD') !==
    moment(newDate.startDate).format('YYYY-MM-DD');
  const isDifferentStartDate =
    defaultDate.startDate.toISOString() !== newDate.startDate.toISOString();
  const isDifferentEndDate =
    defaultDate.endDate.toISOString() !== newDate.endDate.toISOString();

  if (isDifferentDate || (isDifferentEndDate && isDifferentStartDate)) {
    return {
      isDifferent: isDifferentDate,
      date: {
        startDate: newDate.startDate.toISOString(),
        endDate: newDate.startDate.toISOString(),
      },
    };
  }

  if (isDifferentEndDate || isDifferentStartDate) {
    return {
      isDifferent: false,
      date: {
        [isDifferentEndDate ? 'endDate' : 'startDate']: (isDifferentEndDate
          ? newDate.endDate
          : newDate.startDate
        ).toISOString(),
      },
    };
  }

  return {
    isDifferent: false,
  };
};
