import { useSelector } from 'react-redux';
import { HomeScreenTabs, VIEW_MODE_CONFIG, ViewMode } from './constants';
import { getList } from '@/bus/event/selectors';
import { userSelectors } from '@/bus/user';
import moment from 'moment';
import { Event } from '@/bus/event';
import { filterAndSortEvents } from '@/helpers/filterAndSortEvents';

interface Args {
  viewMode: ViewMode;
  type: HomeScreenTabs;
}

export const useEventsByType = ({ viewMode, type }: Args) => {
  const { showBadge, title: getTitle } = VIEW_MODE_CONFIG[viewMode];

  const user = useSelector(userSelectors.getMe);
  const list = useSelector(getList);

  const data = filterAndSortEvents(list, type, viewMode, user?.id);

  return {
    showBadge,
    title: getTitle(type),
    data,
  };
};
