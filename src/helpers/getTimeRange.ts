import { dateHandler } from '@/lib';

export const getTimeRange = (
  startDate: string,
  endDate: string,

  withDate?: boolean,
) => {
  const format = withDate ? 'ddd MM/DD' : 'h:mma';

  const startTime = dateHandler.format(new Date(startDate), format);
  const endTime = dateHandler.format(new Date(endDate), format);

  return `${startTime} - ${endTime}`;
};
