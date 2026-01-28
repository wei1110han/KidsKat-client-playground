import moment from 'moment-timezone';

export const formatDateMonth = (date: string): string => {
  return moment.utc(date).format('DD/MM');
};
