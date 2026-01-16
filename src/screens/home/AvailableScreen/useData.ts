import {
  availabilityActions,
  availabilitySelectors,
  Slot,
} from '@/bus/availability';
import { uiSelectors } from '@/bus/ui';
import { useQueryRefresh } from '@/hooks';
import { useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { ViewMode } from '../constants';
import { TITLE_BY_VIEW_MODE } from './constants';

interface UseDataProps {
  viewMode: ViewMode;
}

export const useData = ({ viewMode }: UseDataProps) => {
  const isFriendsViewMode = viewMode === ViewMode.Friends;
  const title = useMemo(() => TITLE_BY_VIEW_MODE[viewMode], [viewMode]);

  useQueryRefresh({
    fetcher: availabilityActions.fetchSlotsAsync,
    params: useMemo(() => ({}), []),
  });

  const friendSlots = useSelector(availabilitySelectors.getFriendSlots);
  const userSlots = useSelector(availabilitySelectors.getUserSlots);
  const isLoading = useSelector(
    uiSelectors.getLoadings(['availability_slots']),
  );

  const isEmpty = useMemo(() => {
    if (viewMode === ViewMode.Friends) {
      return friendSlots.length === 0 && !isLoading;
    }

    return userSlots.length === 0 && !isLoading;
  }, [viewMode, friendSlots, userSlots, isLoading]);

  const handleSlotPress = useCallback((slot: Slot) => {
    console.log('Slot pressed:', slot);
  }, []);

  return {
    friendSlots,
    userSlots,
    isLoading,
    isEmpty,
    isFriendsViewMode,
    title,
    handleSlotPress,
  };
};
