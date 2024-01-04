import { addTimezone } from '@/helpers';

export const getFormDate = (start: string, end: string) => {
  const startDate = addTimezone(new Date(start));
  const endDate = addTimezone(new Date(end));

  const [date, startTime] = startDate.toISOString().split('T');
  const [_, endTime] = endDate.toISOString().split('T');

  return {
    date,
    startTime: startTime.split('.')[0],
    endTime: endTime.split('.')[0],
  };
};
