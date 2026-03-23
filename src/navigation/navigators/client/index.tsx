import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import { TABS } from './constants';

import { useConfig } from './useConfig';

import { TouchableOpacity } from 'react-native';
import { MenuButton, PlusButton } from './components';

import { useSelector } from 'react-redux';
import { uiActions, uiSelectors } from '@/bus/ui';
import { useEffect, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useQueryRefresh } from '@/hooks';

import { BadgeButton } from './components';
import { Loader } from '@/components';
import { Routes } from '@/navigation/helpers/Routes';
import { notificationActions } from '@/bus/notification';

import { ReminderScreen } from '@/screens';
import { CopilotStep } from 'react-native-copilot';
import { COPILOT_STEPS } from '@/components/onboarding/quickTour/types';
import { WalkthroughableView } from '@/components/onboarding/quickTour/components';
import { OPACITY } from '@/constants';

export type ClientTabParamList = {
  [Routes.FAMILY_NAVIGATOR]: { id: number; isChildFirst?: boolean };
  [Routes.HOME_NAVIGATOR]: { screen?: Routes.HOME };
  [Routes.CALENDAR_NAVIGATOR]: undefined;
  [Routes.EVENT_CREATE_NAVIGATOR]: undefined;
  [Routes.NOTIFICATIONS]: {
    eventId?: number;
    tab?: string;
  };
  [COPILOT_STEPS.MENU]: undefined;
};

export type ClientScreenProps<Route extends keyof ClientTabParamList> =
  StackScreenProps<ClientTabParamList, Route>;

const ClientTab = createBottomTabNavigator<ClientTabParamList>();

export const ClientNavigator = () => {
  const navigation =
    useNavigation<ClientScreenProps<Routes.HOME_NAVIGATOR>['navigation']>();
  const config = useConfig();

  const isGlobalLoading = useSelector(uiSelectors.getGlobalLoading());

  const dispatch = useAppDispatch();
  const route = useSelector(uiSelectors.getRoute);

  useEffect(() => {
    if (route) {
      navigation.navigate(
        route.name as keyof ClientTabParamList,
        route.payload,
      );
      dispatch(uiActions.updateRoute(null));
    }
  }, [route]);

  useQueryRefresh({
    fetcher: notificationActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
  });

  return (
    <>
      <Loader visible={isGlobalLoading} />

      <ClientTab.Navigator screenOptions={config}>
        {TABS.map(
          ({
            component,
            icon: Icon,
            name,
            isAdd,
            hasBadge,
            isMenu,
            mainScreen,
          }) => (
            <ClientTab.Screen
              options={{
                tabBarIcon: ({ color }) => <Icon color={color} />,
                tabBarButton: (props) =>
                  isAdd ? (
                    <CopilotStep
                      text="Invites step"
                      order={2}
                      name={COPILOT_STEPS.INVITES}>
                      <WalkthroughableView style={{ flex: 1 }}>
                        <PlusButton {...props} />
                      </WalkthroughableView>
                    </CopilotStep>
                  ) : hasBadge && !props.accessibilityState?.selected ? (
                    <BadgeButton {...props} />
                  ) : isMenu ? (
                    <MenuButton {...props} />
                  ) : (
                    <TouchableOpacity
                      {...props}
                      onPress={
                        mainScreen
                          ? () =>
                              navigation.navigate(name, {
                                screen: mainScreen,
                              } as any)
                          : props.onPress
                      }
                      activeOpacity={OPACITY.ACTIVE}
                    />
                  ),
              }}
              key={name}
              name={name}
              component={component}
            />
          ),
        )}
      </ClientTab.Navigator>
      <ReminderScreen />
    </>
  );
};
