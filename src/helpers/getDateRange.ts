import moment from 'moment';

export const getDateRange = (date: string) => {
  const currentMonth = moment(
    `${moment(date).format('YYYY-MM')}-01T00:00:00Z`,
  ).utc();
  const startMonth = moment(currentMonth).add(-1, 'months');

  const startDate = startMonth
    .add(-startMonth.day(), 'days')
    .add(-2, 'days')
    .format('YYYY-MM-DD');

  const endMonth = currentMonth.add(2, 'months');
  const endOfEndMonth = moment(
    `${endMonth.format('YYYY-MM')}-${endMonth.daysInMonth()}T00:00:00Z`,
  ).utc();

  const endDate = endOfEndMonth
    .add(6 - endOfEndMonth.day(), 'days')
    .add(2, 'days')
    .format('YYYY-MM-DD');

  return {
    startDate,
    endDate,
  };
};
