import { eachDayOfInterval, endOfMonth, format, startOfMonth } from 'date-fns';
import { Day, generateCalendarDays } from './generateCalendarDays';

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

export interface DateObject {
  weeks: Day[][];
  date: string;
}

export const getDates = (date = new Date()): DateObject[] =>
  [getPrevDate(date), format(date, 'yyyy-MM-dd'), getNextDate(date)].map(
    date => ({ weeks: generateCalendarDays(date), date }),
  );
