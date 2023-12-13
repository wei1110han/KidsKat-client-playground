import { eachDayOfInterval, endOfMonth, format, startOfMonth } from 'date-fns';
import { removeTimezone } from './timezone';

export interface Day {
  date: string;
  isOutFromMonth?: boolean;
}
export interface DateObject {
  weeks: Day[][];
  date: string;
}

const generateDaysPerMount = (date: Date): Date[] => {
  date;
  const start = startOfMonth(date);
  const end = endOfMonth(date);

  const daysInMonth = eachDayOfInterval({
    start: start,
    end: end,
  });

  return daysInMonth;
};

export const generateCalendarDays = (date: string): Day[][] => {
  const _date = new Date(date);
  const currentMonth = generateDaysPerMount(_date);

  _date.setMonth(_date.getMonth() + 1);
  const nextMonth = generateDaysPerMount(_date);

  _date.setMonth(_date.getMonth() - 2);
  const prevMonth = generateDaysPerMount(_date);

  const firstWeekDayInMonth = currentMonth[0].getDay();
  const lastWeekDayInMonth = currentMonth[currentMonth.length - 1].getDay();

  const startMonthDays = prevMonth.slice(
    prevMonth.length - firstWeekDayInMonth,
  );
  const nextMonthDays = nextMonth.slice(0, 7 - lastWeekDayInMonth);

  const totalDays =
    startMonthDays.length + nextMonthDays.length + currentMonth.length;
  const nextMonthDayIndex = totalDays - nextMonthDays.length;

  const weeks: Day[][] = [];

  for (let index = 0; index < totalDays; index++) {
    const isOutFromMonth =
      index < startMonthDays.length || index > nextMonthDayIndex;

    const date =
      startMonthDays[index] ||
      currentMonth[index - startMonthDays.length - 1] ||
      nextMonth[index - nextMonthDayIndex - 1];

    if (date) {
      const _index = index / 7 - (index && !(index % 7) ? 1 : 0);

      const weekIndex = Math.floor(_index);

      weeks[weekIndex] = weeks[weekIndex] || [];

      weeks[weekIndex].push({
        date: format(date, 'yyyy-MM-dd'),
        isOutFromMonth,
      });
    }
  }

  return weeks;
};
