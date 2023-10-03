import { addDays, format, startOfWeek } from 'date-fns';

export const generateWeekDays = (date: string) => {
  const currentDate = new Date(date);

  return Array.from({ length: 7 }, (_, i) =>
    addDays(startOfWeek(currentDate, { weekStartsOn: 0 }), i).toISOString(),
  );
};
