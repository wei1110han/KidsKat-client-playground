import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import { TABS } from './constants';

import { useConfig } from './useConfig';

import { TouchableOpacity } from 'react-native';
import { PlusButton } from './components';
import { ReminderScreen } from '@/screens';
import { useSelector } from 'react-redux';
import { uiActions, uiSelectors } from '@/bus/ui';
import { useEffect, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useQueryRefresh } from '@/hooks';

import { BadgeButton } from './components';
import { Loader } from '@/components';
import { Routes } from '@/navigation/helpers/Routes';
import { familyActions } from '@/bus/family';

export type ClientTabParamList = {
  [Routes.HOME_NAVIGATOR]: { screen?: Routes.HOME };
  [Routes.CALENDAR_NAVIGATOR]: {};
  [Routes.EVENT_CREATE_NAVIGATOR]: {};
  [Routes.NOTIFICATION_LIST]: {};
};
export interface ClientScreenProps<Route extends keyof ClientTabParamList>
  extends StackScreenProps<ClientTabParamList, Route> {}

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
      navigation.navigate(route as keyof ClientTabParamList, {});
      dispatch(uiActions.updateRoute(''));
    }
  }, [route]);

  useQueryRefresh({
    fetcher: familyActions.fetchDetailAsync,
    params: useMemo(() => ({}), []),
  });

  return (
    <>
      <Loader visible={isGlobalLoading} />

      <ClientTab.Navigator screenOptions={config}>
        {TABS.map(({ component, icon, name, isAdd, hasBadge, mainScreen }) => (
          <ClientTab.Screen
            options={{
              tabBarIcon: icon,
              tabBarButton: props =>
                isAdd ? (
                  <PlusButton {...props} />
                ) : hasBadge ? (
                  <BadgeButton {...props} />
                ) : (
                  <TouchableOpacity
                    {...props}
                    onPress={
                      mainScreen
                        ? () =>
                            navigation.navigate(name, {
                              screen: mainScreen,
                            })
                        : props.onPress
                    }
                    activeOpacity={0.6}
                  />
                ),
            }}
            key={name}
            name={name}
            component={component}
          />
        ))}
      </ClientTab.Navigator>
      {/* <ReminderScreen /> */}
    </>
  );
};
