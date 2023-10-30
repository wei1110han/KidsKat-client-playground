import { Event } from '@/bus/event';

export const getEventDate = (event: Event.Item | null) => {
  if (!event) return '';
  const [date] = new Date(event.startDate).toISOString().split('T');

  return date;
};
