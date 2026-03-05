import moment from 'moment';

export const generateWeekDays = (date: string) => {
  const today = moment().startOf('day');
  const startOfMonth = moment(date).startOf('month');
  const endOfMonth = moment(date).endOf('month');

  const day = startOfMonth.isAfter(today)
    ? startOfMonth.clone()
    : today.clone();

  const days = [];

  while (day.isSameOrBefore(endOfMonth, 'day')) {
    days.push(day.format('YYYY-MM-DD'));
    day.add(1, 'day');
  }

  return { days };
};
