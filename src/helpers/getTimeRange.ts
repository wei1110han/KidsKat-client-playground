import { dateHandler } from '@/lib';
import moment from 'moment-timezone';

export const getTimeRange = (
  startDate: string,
  endDate: string,

  withDate?: boolean,
) => {
  const format = withDate ? 'ddd D/MM' : 'h:mm a';

  if (
    dateHandler.format(new Date(startDate), 'a') ===
    dateHandler.format(new Date(endDate), 'a')
  ) {
    const formatStart = withDate ? 'ddd D/MM' : 'h:mm';
    const formatEnd = withDate ? 'ddd D/MM' : 'h:mm a';

    const startTime = dateHandler.format(new Date(startDate), formatStart);
    const endTime = dateHandler.format(new Date(endDate), formatEnd);

    return `${startTime} - ${endTime}`;
  }

  const startTime = dateHandler.format(new Date(startDate), format);
  const endTime = dateHandler.format(new Date(endDate), format);

  return `${startTime} - ${endTime}`;
};
