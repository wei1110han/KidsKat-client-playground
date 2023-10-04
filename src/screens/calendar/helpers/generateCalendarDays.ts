import { startOfMonth, endOfMonth, eachDayOfInterval, format } from 'date-fns';

interface Day {
  date: string;
  isOutFromMonth?: boolean;
}

const generateDaysPerMount = (date: Date): Day[] => {
  date;
  const start = startOfMonth(date);
  const end = endOfMonth(date);

  const daysInMonth = eachDayOfInterval({
    start: start,
    end: end,
  });

  const formattedDays = daysInMonth.map(day => ({
    date: format(day, 'yyyy-MM-dd'),
  }));

  return formattedDays;
};

const getWeekDay = (date: string) => {
  const number = new Date(date).getDay();

  return number;
};

export const generateCalendarDays = (date: string) => {
  const _date = new Date(date);
  const currentMonth = generateDaysPerMount(_date);

  _date.setMonth(_date.getMonth() + 1);
  const nextMonth = generateDaysPerMount(_date);

  _date.setMonth(_date.getMonth() - 2);
  const prevMonth = generateDaysPerMount(_date);

  const firstWeekDayInMonth = getWeekDay(currentMonth[0].date);
  const lastWeekDayInMonth = getWeekDay(
    currentMonth[currentMonth.length - 1].date,
  );

  const neededMonth = [
    ...prevMonth
      .slice(prevMonth.length - firstWeekDayInMonth)
      .map(day => ({ ...day, isOutFromMonth: true })),
    ...currentMonth,
    ...nextMonth
      .slice(0, 6 - lastWeekDayInMonth)
      .map(day => ({ ...day, isOutFromMonth: true })),
  ];

  return neededMonth.reduce<Day[][]>((result, date) => {
    if (result.length && result[result.length - 1].length < 7) {
      result[result.length - 1].push(date);
    } else {
      result = [...result, [date]];
    }
    return result;
  }, []);
};
