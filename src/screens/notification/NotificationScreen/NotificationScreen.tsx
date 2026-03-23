import React, { useCallback, useEffect, useState } from 'react';
import { TabView } from 'react-native-tab-view';
import { useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ClientTabParamList, ClientScreenProps } from '@/navigation/navigators/client';
import { Routes } from '@/navigation/helpers/Routes';

import { ConfirmModal, EventDetailModal, IconButton, TabBar } from '@/components';
import TrashIcon from '@/assets/icons/trash.svg';
import { NotificationListTab } from '../NotificationListTab';

import {
  NotificationScreenTabs,
  RNTabBarProps,
  RNTabViewProps,
  IconProps,
} from '@/types';
import { NOTIFICATIONS_TAB_ICON_MAP, NOTIFICATIONS_ROUTES } from './constants';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { useActionMiddleware, useAppDispatch, useModalState } from '@/hooks';
import { uiSelectors } from '@/bus/ui';
import {
  notificationActions,
  notificationSelectors,
  Notification,
} from '@/bus/notification';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';

const NOTIFICATIONS_TAB_BAR_OPTIONS: RNTabBarProps['options'] =
  Object.fromEntries(
    Object.entries(NOTIFICATIONS_TAB_ICON_MAP).map(([key, Icon]) => [
      key,
      {
        icon: ({ focused, size }: IconProps) => (
          <Icon
            width={size}
            height={size}
            color={focused ? palette.colors.blue : palette.text.secondary}
          />
        ),
      },
    ]),
  );

export const NotificationScreen = () => {
  const { width } = useWindowDimensions();
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<ClientScreenProps<Routes.NOTIFICATIONS>['navigation']>();
  const mainNotifications = useSelector(notificationSelectors.getGeneralItems);
  const friendshipNotifications = useSelector(
    notificationSelectors.getFriendshipItems,
  );
  const isLoading = useSelector(
    uiSelectors.getLoadings(['notification', 'invite_actions']),
  );

  const [isOpenedWarning, setIsOpenedWarning] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  const [isEventModalVisible, setIsEventModalVisible] = useState(false);
  const [eventDetailId, setEventDetailId] = useState(0);

  const { params } =
    useRoute<RouteProp<ClientTabParamList, Routes.NOTIFICATIONS>>();
  const [activeTabIndex, setActiveTabIndex] = useState<number>(
    params?.tab === NotificationScreenTabs.FRIENDS ? 1 : 0,
  );

  useEffect(() => {
    const eventId = params?.eventId;
    if (eventId) {
      setEventDetailId(eventId);
      setIsEventModalVisible(true);
    }
  }, [params?.eventId]);

  const openEventModal = (id: number) => {
    setEventDetailId(id);
    setIsEventModalVisible(true);
  };

  const closeEventModal = () => {
    setIsEventModalVisible(false);
    setEventDetailId(0);
    navigation.setParams({ eventId: undefined });
  };

  const handleTrashPress = useActionMiddleware(() => setIsOpenedWarning(true));

  const onClearAll = useActionMiddleware(async () => {
    const category = !activeTabIndex
      ? Notification.NotificationCategory.EVENTS
      : Notification.NotificationCategory.FRIENDS;
    const response = await dispatch(
      notificationActions.removeByCategoryAsync(category),
    ).unwrap();

    if (isApiError(response)) {
      showToast({
        title: response.error?.message,
        type: 'error',
        position: 'bottom',
      });
    }
  });

  const renderTabBar: RNTabViewProps['renderTabBar'] = (
    props: RNTabBarProps,
  ) => (
    <View style={styles.tabBarContainer}>
      <TabBar
        {...props}
        options={NOTIFICATIONS_TAB_BAR_OPTIONS}
        hideTitle
        style={styles.tabBar}
      />

      <IconButton style={styles.icon} onPress={handleTrashPress}>
        <TrashIcon color={palette.text.default} width={22} height={22} />
      </IconButton>
    </View>
  );

  const renderScene: RNTabViewProps['renderScene'] = useCallback(
    ({ route }) => {
      const items =
        route.key === NotificationScreenTabs.FRIENDS
          ? friendshipNotifications
          : mainNotifications;

      return (
        <NotificationListTab
          items={items}
          isLoading={isLoading}
          onOpenEventModal={openEventModal}
        />
      );
    },
    [friendshipNotifications, isLoading, mainNotifications],
  );

  return (
    <SafeAreaView style={styles.wrapper} edges={['top']}>
      <TabView
        swipeEnabled={false}
        navigationState={{
          index: activeTabIndex,
          routes: NOTIFICATIONS_ROUTES,
        }}
        renderTabBar={renderTabBar}
        renderScene={renderScene}
        onIndexChange={setActiveTabIndex}
        initialLayout={{ width }}
      />

      <ConfirmModal
        visible={isOpenedWarning}
        onClose={() => setIsOpenedWarning(false)}
        onSubmit={onClearAll}
        title="Clear all notifications?"
      />

      <EventDetailModal
        visible={isEventModalVisible}
        id={eventDetailId}
        onClose={closeEventModal}
      />
    </SafeAreaView>
  );
};
