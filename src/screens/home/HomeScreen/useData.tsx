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
import { RNTabBarProps, RNTabViewProps } from '@/types';
import { TabBar } from '@/components/base';
import { AvailableScreen } from '../AvailableScreen';
import { CampScreen } from '../CampScreen';
import { HeadingScreen } from '../HeadingScreen';
import { InvitesScreen } from '../InvitesScreen';
import { HomeScreenTabs, ViewMode } from '../constants';
import SunIcon from '@/assets/icons/navigation/sun.svg';
import HeadingIcon from '@/assets/icons/navigation/heading.svg';
import CampIcon from '@/assets/icons/navigation/camp.svg';
import InvitesIcon from '@/assets/icons/navigation/invites.svg';
import palette from '@/themes/palettes/light.palette';

export const useData = () => {
  const dispatch = useAppDispatch();
  const { start, copilotEvents } = useCopilot();
  const { setStatusBar } = useStatusBar();

  const [isExpanded, setIsExpanded] = useState(false);
  const [isEventsInView, setIsEventsInView] = useState(false);
  const [isQuickTourModalVisible, setIsQuickTourModalVisible] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Mine);
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const routes = useMemo(
    () => [
      { key: 'available', title: '' },
      { key: 'heading', title: '' },
      { key: 'camp', title: '' },
      { key: 'invites', title: '' },
    ],
    [],
  );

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

  const tabBarOptions = useMemo(
    () => ({
      available: {
        icon: ({ focused, size }: { focused: boolean; size: number }) => (
          <SunIcon
            width={size}
            height={size}
            color={focused ? palette.colors.darkOrange : palette.text.secondary}
          />
        ),
      },
      heading: {
        icon: ({ focused, size }: { focused: boolean; size: number }) => (
          <HeadingIcon
            width={size}
            height={size}
            color={focused ? palette.colors.yellow : palette.text.secondary}
          />
        ),
      },
      camp: {
        icon: ({ focused, size }: { focused: boolean; size: number }) => (
          <CampIcon
            width={size}
            height={size}
            color={focused ? palette.colors.pink : palette.text.secondary}
          />
        ),
      },
      invites: {
        icon: ({ focused, size }: { focused: boolean; size: number }) => (
          <InvitesIcon
            width={size}
            height={size}
            color={focused ? palette.colors.blue : palette.text.secondary}
          />
        ),
      },
    }),
    [],
  );

  const renderTabBar: RNTabViewProps['renderTabBar'] = useCallback(
    (props: RNTabBarProps) => (
      <TabBar
        {...props}
        style={{
          backgroundColor: palette.background.light,
          marginHorizontal: 16,
        }}
        options={tabBarOptions}
        hideTitle
      />
    ),
    [tabBarOptions],
  );

  const renderScene: RNTabViewProps['renderScene'] = useCallback(
    ({ route }) => {
      switch (route.key) {
        case 'available':
          return (
            <AvailableScreen
              viewMode={viewMode}
              activeTab={HomeScreenTabs.AVAILABLE}
            />
          );
        case 'heading':
          return (
            <HeadingScreen
              viewMode={viewMode}
              activeTab={HomeScreenTabs.HEADING}
            />
          );
        case 'camp':
          return (
            <CampScreen viewMode={viewMode} activeTab={HomeScreenTabs.CAMP} />
          );
        case 'invites':
          return (
            <InvitesScreen
              viewMode={viewMode}
              activeTab={HomeScreenTabs.INVITES}
            />
          );
        default:
          return (
            <AvailableScreen
              viewMode={viewMode}
              activeTab={HomeScreenTabs.AVAILABLE}
            />
          );
      }
    },
    [viewMode],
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
    activeTabIndex,
    setActiveTabIndex,
    routes,
    renderTabBar,
    renderScene,
    viewMode,
    setViewMode,
  };
};
