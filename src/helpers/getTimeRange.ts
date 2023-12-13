import { format } from 'date-fns';

export const getTimeRange = (startDate: string, endDate: string) => {
  const startTime = format(new Date(startDate), 'hh:mm aaa');
  const endTime = format(new Date(endDate), 'hh:mm aaa');

  return `${startTime} - ${endTime}`;
};
