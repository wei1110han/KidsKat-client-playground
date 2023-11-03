import { addDays, endOfMonth, startOfMonth } from 'date-fns';

const getDateBasedOnPassedDates = (date: string) => {
  const endDate = endOfMonth(new Date(date));
  endDate.setDate(endDate.getDate() + 6 - endDate.getDay());

  const firstDayOfMonth = startOfMonth(new Date(date));
  const daysToAdd = (-firstDayOfMonth.getDay() % 7) + 1;

  const startDate = addDays(firstDayOfMonth, daysToAdd);

  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0],
  };
};

export const getDateRange = (date: string) => {
  const currentDate = new Date(date);

  currentDate.setMonth(currentDate.getMonth() - 1);
  const { startDate } = getDateBasedOnPassedDates(currentDate.toISOString());

  currentDate.setMonth(currentDate.getMonth() + 2);
  const { endDate } = getDateBasedOnPassedDates(currentDate.toISOString());

  return {
    startDate,
    endDate,
  };
};
