import { addDays, format, startOfWeek } from 'date-fns';

export const generateWeekDays = (date: string) => {
  const currentDate = new Date(date);

  const arr = [
    addDays(currentDate, -1).toISOString().split('T')[0],
    currentDate.toISOString().split('T')[0],
  ];

  for (let i = 2; i < 7; i++) {
    const date = new Date(arr[i - 1]);

    arr.push(addDays(date, 1).toISOString().split('T')[0]);
  }

  return arr;
};
