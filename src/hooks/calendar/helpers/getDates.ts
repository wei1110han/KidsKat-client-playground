import { format } from 'date-fns';
import { generateCalendarDays } from './generateCalendarDays';
import { DateObject } from '../types';

const getPrevDate = (date: Date) => {
  const _date = new Date(date);

  _date.setMonth(_date.getMonth() - 1);
  return format(_date, 'yyyy-MM-dd');
};

const getNextDate = (date: Date) => {
  const _date = new Date(date);

  _date.setMonth(_date.getMonth() + 1);
  return format(_date, 'yyyy-MM-dd');
};

export const getDates = (date = new Date()): DateObject[] =>
  [getPrevDate(date), format(date, 'yyyy-MM-dd'), getNextDate(date)].map(
    date => ({ weeks: generateCalendarDays(date), date }),
  );
