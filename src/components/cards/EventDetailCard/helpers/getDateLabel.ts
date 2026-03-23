import moment from 'moment-timezone';
import { RELATIVE_DATE_LABELS } from '../constants';

export const getDateLabel = (
  date: moment.Moment,
  formatted: string,
  today: moment.Moment,
  tomorrow: moment.Moment,
) => {
  if (date.isSame(today, 'day')) return RELATIVE_DATE_LABELS.TODAY;
  if (date.isSame(tomorrow, 'day')) return RELATIVE_DATE_LABELS.TOMORROW;

  return formatted;
};
