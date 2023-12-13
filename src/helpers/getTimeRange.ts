import { format } from 'date-fns';

export const getTimeRange = (startDate: string, endDate: string) => {
  const startTime = format(new Date(startDate), 'h:mm aaa');
  const endTime = format(new Date(endDate), 'h:mm aaa');

  return `${startTime} - ${endTime}`;
};
