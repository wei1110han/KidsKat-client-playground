import { CalendarViewMode } from '@/types';

export const CALENDAR_LABEL = {
  [CalendarViewMode.Month]: {
    label: CalendarViewMode.Week,
    color: 'heading' as const,
  },
  [CalendarViewMode.Week]: {
    label: CalendarViewMode.Month,
    color: 'blue' as const,
  },
};
