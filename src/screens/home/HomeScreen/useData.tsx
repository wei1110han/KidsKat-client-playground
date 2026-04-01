import { dateActions } from '@/bus/date';
import { eventActions } from '@/bus/event';
import { familyActions } from '@/bus/family';
import { Invite, inviteActions } from '@/bus/invite';
import { refreshSelectors } from '@/bus/refresh';
import { userActions, userSelectors } from '@/bus/user';
import { StatusBarBackgroundColor } from '@/contexts';
import { useAppDispatch, useQueryRefresh, useStatusBar } from '@/hooks';
import moment from 'moment-timezone';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useCopilot } from 'react-native-copilot';
import { useSelector } from 'react-redux';
import { COMMON_EVENT_PARAMS } from '../constants';
import { EVENTS_FETCH_PARAMS } from './constants';
import { HomeScreenTabs, ViewMode } from '@/types';

export const useData = () => {
  const dispatch = useAppDispatch();
  const { setStatusBar } = useStatusBar();

  const { start, copilotEvents } = useCopilot();

  const today = useSelector(refreshSelectors.getDate);

  const shouldShowQuickTour = useSelector(
    userSelectors.getHasCompletedOnboarding,
  );

  const [active, setActive] = useState(today);
  const [isQuickTourModalVisible, setIsQuickTourModalVisible] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Friends);
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const activeTab = useMemo(() => {
    switch (activeTabIndex) {
      case 0:
        return HomeScreenTabs.AVAILABLE;
      case 1:
        return HomeScreenTabs.HEADING;
      case 2:
        return HomeScreenTabs.CAMP;
      case 3:
        return HomeScreenTabs.INVITES;
      default:
        return HomeScreenTabs.AVAILABLE;
    }
  }, [activeTabIndex]);

  const updateTourCompletionStatus = useCallback(() => {
    dispatch(userActions.updateShowQuickTour(true));
  }, [dispatch]);

  const startTour = useCallback(() => {
    setIsQuickTourModalVisible(false);
    setStatusBar({
      backgroundColor: StatusBarBackgroundColor.Transparent,
      statusBarStyle: 'dark-content',
    });
    start();
  }, [start, setStatusBar]);

  useEffect(() => {
    setIsQuickTourModalVisible(shouldShowQuickTour);
  }, [shouldShowQuickTour]);

  useEffect(() => {
    copilotEvents.on('stop', updateTourCompletionStatus);
    return () => copilotEvents.off('stop', updateTourCompletionStatus);
  }, [copilotEvents, updateTourCompletionStatus]);

  useEffect(() => {
    setActive(today);
  }, [today]);

  useEffect(() => {
    if (!shouldShowQuickTour) {
      setStatusBar({
        statusBarStyle: 'dark-content',
        backgroundColor: StatusBarBackgroundColor.Backdrop,
      });
    }
  }, [!shouldShowQuickTour]);

  useQueryRefresh({
    fetcher: eventActions.fetchNewItemsAsync,
    params: COMMON_EVENT_PARAMS,
  });

  useQueryRefresh({
    fetcher: eventActions.fetchSubItemsAsync,
    params: useMemo(
      () => ({
        startDate: moment().utc().add(-2, 'day').format('YYYY-MM-DD'),
        endDate: moment().utc().add(8, 'day').format('YYYY-MM-DD'),
      }),
      [today],
    ),
  });

  useQueryRefresh({
    fetcher: inviteActions.fetchItemsAsync,
    params: useMemo(
      () => ({
        type: 'incoming' as Invite.Types,
      }),
      [],
    ),
  });

  useQueryRefresh({
    fetcher: familyActions.fetchDetailAsync,
    params: useMemo(() => ({}), []),
  });

  useEffect(() => {
    dispatch(dateActions.saveHome(active));
  }, [active]);

  useQueryRefresh({
    fetcher: eventActions.fetchMainItemsAsync,
    params: EVENTS_FETCH_PARAMS,
  });

  return {
    isQuickTourModalVisible,
    startTour,
    activeTab,
    activeTabIndex,
    setActiveTabIndex,
    viewMode,
    setViewMode,
  };
};
