import { HomeScreenTabs, ViewMode } from '@/screens/home/constants';
import { Event } from '@/bus/event';

export const filterAndSortEvents = (
  list: Event.Item[],
  type: HomeScreenTabs,
  viewMode: ViewMode,
  userId?: number,
): Event.Item[] => {
  if (!userId || !list.length) return [];

  return list
    .filter((item) => {
      if (item.type !== type) return false;

      const isMine = item.createdByUser?.id === userId;

      return viewMode === ViewMode.Friends ? !isMine : isMine;
    })
    .sort((a, b) => {
      return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
    });
};
