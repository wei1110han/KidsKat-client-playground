import { useSelector } from 'react-redux';
import { HomeScreenTabs, VIEW_MODE_CONFIG, ViewMode } from './constants';
import { userSelectors } from '@/bus/user';
import { filterAndSortEvents } from '@/helpers/filterAndSortEvents';
import { eventSelectors } from '@/bus/event';
import { useMemo } from 'react';

interface Args {
  viewMode: ViewMode;
  type: HomeScreenTabs;
}

export const useEventsByType = ({ viewMode, type }: Args) => {
  const { showBadge, title: getTitle } = VIEW_MODE_CONFIG[viewMode];

  const user = useSelector(userSelectors.getMe);
  const list = useSelector(eventSelectors.getMainItems);

  const data = useMemo(
    () => filterAndSortEvents(list, type, viewMode, user?.id),
    [list, type, viewMode, user?.id],
  );

  return {
    showBadge,
    title: getTitle(type),
    data,
  };
};
