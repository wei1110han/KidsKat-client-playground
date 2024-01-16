import { dateHandler } from '@/lib';
import moment from 'moment-timezone';

export const getTimeRange = (
  startDate: string,
  endDate: string,
  withTimeZone?: boolean,
) => {
  if (withTimeZone) {
    const startTime = moment(startDate).local().format('h:mm a');
    const endTime = moment(endDate).local().format('h:mm a');

    return `${startTime} - ${endTime}`;
  }

  const startTime = dateHandler.format(new Date(startDate), 'h:mm a');
  const endTime = dateHandler.format(new Date(endDate), 'h:mm a');

  return `${startTime} - ${endTime}`;
};
