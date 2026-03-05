import moment from 'moment-timezone';

export const formatDateMonth = (date?: string | Date): string => {
  return moment.utc(date).format('MM/DD');
};
