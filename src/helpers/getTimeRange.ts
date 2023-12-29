import { format } from 'date-fns';
import { addTimezone } from './timezone';

export const getTimeRange = (
  startDate: string,
  endDate: string,
  withTimeZone?: boolean,
) => {
  const startTime = format(
    withTimeZone ? addTimezone(new Date(startDate)) : new Date(startDate),
    'h:mm aaa',
  );
  const endTime = format(
    withTimeZone ? addTimezone(new Date(endDate)) : new Date(endDate),
    'h:mm aaa',
  );

  return `${startTime} - ${endTime}`;
};
