import { dateHandler } from '@/lib';
import moment from 'moment-timezone';

export const getTimeRange = (
  startDate: string,
  endDate: string,
  withTimeZone?: boolean,
  withDate?: boolean,
) => {
  const format = withDate ? 'ddd D/MM' : 'h:mm a';

  if (withTimeZone) {
    const startTime = moment(startDate).local().format(format);
    const endTime = moment(endDate).local().format(format);

    return `${startTime} - ${endTime}`;
  }

  const startTime = dateHandler.format(new Date(startDate), format);
  const endTime = dateHandler.format(new Date(endDate), format);

  return `${startTime} - ${endTime}`;
};
