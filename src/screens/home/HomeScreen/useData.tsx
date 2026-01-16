import { dateActions } from '@/bus/date';
import { eventActions, eventSelectors } from '@/bus/event';
import { familyActions, familySelectors } from '@/bus/family';
import { Invite, inviteActions } from '@/bus/invite';
import { notificationSelectors } from '@/bus/notification';
import { refreshSelectors } from '@/bus/refresh';
import { uiSelectors } from '@/bus/ui';
import { userActions, userSelectors } from '@/bus/user';
import { StatusBarBackgroundColor } from '@/contexts';
import { groupEventsByDate } from '@/helpers';
import {
  useAppDispatch,
  useModalState,
  useQueryRefresh,
  useStatusBar,
} from '@/hooks';
import moment from 'moment-timezone';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useCopilot } from 'react-native-copilot';
import { useSelector } from 'react-redux';
import { AvailableScreen } from '../AvailableScreen';
import { CampScreen } from '../CampScreen';
import { HeadingScreen } from '../HeadingScreen';
import { InvitesScreen } from '../InvitesScreen';
import { HomeScreenTabs, ViewMode } from '../constants';

export const useData = () => {
  const dispatch = useAppDispatch();
  const { start, copilotEvents } = useCopilot();
  const { setStatusBar } = useStatusBar();

  const [isExpanded, setIsExpanded] = useState(false);
  const [isEventsInView, setIsEventsInView] = useState(false);
  const [isQuickTourModalVisible, setIsQuickTourModalVisible] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Mine);
  const [activeTab, setActiveTab] = useState<HomeScreenTabs>(
    HomeScreenTabs.AVAILABLE,
  );

  const renderTabContent = useCallback(
    (mode: ViewMode) => {
      switch (activeTab) {
        case HomeScreenTabs.AVAILABLE:
          return <AvailableScreen viewMode={mode} activeTab={activeTab} />;
        case HomeScreenTabs.HEADING:
          return <HeadingScreen viewMode={mode} activeTab={activeTab} />;
        case HomeScreenTabs.CAMP:
          return <CampScreen viewMode={mode} activeTab={activeTab} />;
        case HomeScreenTabs.INVITES:
          return <InvitesScreen viewMode={mode} activeTab={activeTab} />;
        default:
          return <AvailableScreen viewMode={mode} activeTab={activeTab} />;
      }
    },
    [activeTab],
  );

  const isLoading = useSelector(
    uiSelectors.getLoadings(['event_by_day', 'new_event']),
  );

  const today = useSelector(refreshSelectors.getDate);
  const subItems = useSelector(eventSelectors.getSubItems);

  const newEvents = useSelector(eventSelectors.getNewItems);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const [active, setActive] = useState(today);
  const [isOpenedMenu, setIsOpenedMenu] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  const friendshipNotifications = useSelector(
    notificationSelectors.getFriendshipItems,
  );

  const shouldShowQuickTour = useSelector(
    userSelectors.getHasCompletedOnboarding,
  );

  const eventsByDate = useMemo(() => groupEventsByDate(subItems), [subItems]);

  const updateTourCompletionStatus = useCallback(() => {
    dispatch(userActions.updateShowQuickTour(true));
  }, [dispatch]);

  const startTour = useCallback(() => {
    setIsQuickTourModalVisible(false);
    void start();
  }, [start]);

  const skipTour = useCallback(() => {
    setIsQuickTourModalVisible(false);
    setStatusBar({
      backgroundColor: StatusBarBackgroundColor.Transparent,
      statusBarStyle: 'dark-content',
    });
    updateTourCompletionStatus();
  }, [setStatusBar, updateTourCompletionStatus]);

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
    params: useMemo(
      () => ({
        offset: 0,
        limit: 1000000,
      }),
      [],
    ),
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

  const _newEvents = useMemo(
    () =>
      newEvents
        ?.filter(event => !moment(new Date(event.endDate)).isBefore())
        .sort(
          (prev, curr) =>
            new Date(prev.startDate).getTime() -
            new Date(curr.startDate).getTime(),
        ),
    [newEvents],
  );

  return {
    active,
    setActive,
    isOpenedMenu,
    setIsOpenedMenu,
    newEvents: _newEvents,
    eventsByDate,
    isLoading,
    myFamily,
    friendshipNotifications,
    isExpanded,
    setIsExpanded,
    isEventsInView,
    setIsEventsInView,
    isQuickTourModalVisible,
    startTour,
    skipTour,
    activeTab,
    setActiveTab,
    renderTabContent,
    viewMode,
    setViewMode,
  };
};
