import { HomeScreenTabs, ViewMode } from '@/screens/home/constants';
import { Event } from '@/bus/event';
import moment from 'moment';

export const filterAndSortEvents = (
  list: Event.Item[],
  type: HomeScreenTabs,
  viewMode: ViewMode,
  userId?: number,
): Event.Item[] => {
  if (!userId || !list.length) return [];

  return list
    .filter((item) => {
      const isPast = moment(item.endDate).isBefore();
      const noSuchType = item.type !== type;

      if (isPast || noSuchType) return false;

      const isMine = item.createdByUser?.id === userId;

      return viewMode === ViewMode.Friends ? !isMine : isMine;
    })
    .sort((a, b) => {
      return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
    });
};
