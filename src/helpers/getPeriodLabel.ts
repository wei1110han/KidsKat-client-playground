import { formatDateMonth } from './formatDateMonth';
import moment from 'moment';

export const getPeriodLabel = (start: string, end: string): string => {
  if (!start || !end) return '';
  return `${formatDateMonth(start)} - ${formatDateMonth(end)}`;
};

export const getPeriodLabelWithTime = (start: string, end: string): string => {
  const startDate = moment(start);
  const endDate = moment(end);

  const timeRange = `${startDate.format('h:mma')} - ${endDate.format('h:mma')}`;

  const datePart = startDate.calendar(null, {
    sameDay: '[Today]',
    nextDay: '[Tomorrow]',
    nextWeek: 'ddd M/D',
    lastDay: '[Yesterday]',
    lastWeek: 'ddd M/D',
    sameElse: 'ddd M/D',
  });

  return `${datePart}  ${timeRange}`;
};
