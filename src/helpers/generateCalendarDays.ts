import moment from 'moment-timezone';

export interface Day {
  date: string;
  isOutFromMonth?: boolean;
}
export interface DateObject {
  weeks: Day[][];
  date: string;
}

const generateDaysPerMount = (date: Date) => {
  const start = moment(date).startOf('month');
  const end = moment(date).endOf('month');

  const daysInMonth = [];
  let day = start;

  while (day <= end) {
    daysInMonth.push(day.toDate());
    day = day.clone().add(1, 'day');
  }

  return daysInMonth;
};

export const generateCalendarDays = (date: string): Day[][] => {
  const _date = moment(date);
  const currentMonth = generateDaysPerMount(_date.toDate());

  _date.add(1, 'months');
  const nextMonth = generateDaysPerMount(_date.toDate());

  _date.subtract(2, 'months');
  const prevMonth = generateDaysPerMount(_date.toDate());

  const firstWeekDayInMonth = moment(currentMonth[0]).day();
  const lastWeekDayInMonth = moment(
    currentMonth[currentMonth.length - 1],
  ).day();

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
        date: moment(date).format('YYYY-MM-DD'),
        isOutFromMonth,
      });
    }
  }

  return weeks;
};
