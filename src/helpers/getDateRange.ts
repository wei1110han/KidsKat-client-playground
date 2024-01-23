import moment from 'moment';

export const getDateRange = (date: string) => {
  const currentMonth = moment(
    `${moment(date).utc().format('YYYY-MM')}-01T00:00:00Z`,
  ).utc();
  const startMonth = moment(currentMonth).utc().add(-1, 'months');

  const startDate = startMonth
    .add(-startMonth.day(), 'days')
    .format('YYYY-MM-DD');

  const endMonth = currentMonth.add(2, 'months');
  const endOfEndMonth = moment(
    `${endMonth.format('YYYY-MM')}-${endMonth.daysInMonth()}T00:00:00Z`,
  ).utc();

  const endDate = endOfEndMonth
    .add(6 - endOfEndMonth.day(), 'days')
    .utc()
    .format('YYYY-MM-DD');

  return {
    startDate,
    endDate,
  };
};
