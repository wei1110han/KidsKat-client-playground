import { formatDateMonth } from './formatDateMonth';

export const getPeriodLabel = (start: string, end: string): string => {
  if (!start || !end) return '';
  return `${formatDateMonth(start)} - ${formatDateMonth(end)}`;
};
