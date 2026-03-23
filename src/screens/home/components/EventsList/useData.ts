import { useSelector } from 'react-redux';
import { userSelectors } from '@/bus/user';
import { filterAndSortEvents } from '@/helpers/filterAndSortEvents';
import { eventSelectors } from '@/bus/event';
import { uiSelectors } from '@/bus/ui';
import { useMemo } from 'react';
import { VIEW_MODE_CONFIG } from '../../constants';
import { HomeScreenTabs, ViewMode } from '@/types';

interface Args {
  viewMode: ViewMode;
  type: HomeScreenTabs;
}

export const useData = ({ viewMode, type }: Args) => {
  const { showBadge, title: getTitle } = VIEW_MODE_CONFIG[viewMode];

  const user = useSelector(userSelectors.getMe);
  const list = useSelector(eventSelectors.getMainItems);
  const isLoading = useSelector(uiSelectors.getLoading('event'));

  const data = useMemo(
    () => filterAndSortEvents(list, type, viewMode, user?.id),
    [list, type, viewMode, user?.id],
  );

  return {
    showBadge,
    title: getTitle(type),
    data,
    isLoading,
  };
};
