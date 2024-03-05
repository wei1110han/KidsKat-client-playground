import moment from 'moment';

export const generateWeekDays = (date: string) => {
  const currentDate = new Date(date);

  const week = [currentDate.toISOString().split('T')[0]];

  for (let i = 1; i < 7; i++) {
    const date = new Date(week[i - 1]);

    week.push(moment(date).utc().add(1, 'day').toISOString().split('T')[0]);
  }

  return { week: week };
};
