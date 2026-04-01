import React, { useEffect } from 'react';

import {
  DefaultTheme,
  LinkingOptions,
  NavigationContainer,
} from '@react-navigation/native';
import { useAppDispatch, useModalCommandsContext } from '@/hooks';
import { OPTIONS, navigationRef } from '../helpers';
import {
  createStackNavigator,
  StackScreenProps,
} from '@react-navigation/stack';

import { AuthNavigator } from './AuthNavigator';
import { AuthFriendListScreen } from '@/screens';
import { useSelector } from 'react-redux';
import { userSelectors } from '@/bus/user';
import { ClientNavigator } from './client';

import { useInitNotifications } from '@/services/notifications';
import { Routes } from '../helpers/Routes';
import {
  FamilyNavigator,
  FriendNavigator,
  ProfileNavigator,
} from './client/navigators';

import notifee from '@notifee/react-native';
import palette from '@/themes/palettes/light.palette';
import { appActions } from '@/bus/app';
import { Linking } from 'react-native';

export type AppStackParamList = {
  [Routes.EMPTY]: undefined;
  [Routes.AUTH_NAVIGATOR]: undefined;
  [Routes.ONBOARDING]: undefined;
  [Routes.CLIENT_NAVIGATOR]: undefined;
  [Routes.FAMILY_NAVIGATOR]: { id: number; isChildFirst?: boolean };
  [Routes.PROFILE_NAVIGATOR]: { screen?: Routes } | undefined;
  [Routes.FRIEND_NAVIGATOR]: undefined;
  [Routes.AUTH_FRIEND_LIST]: undefined;
};

export type AppScreenProps<Route extends keyof AppStackParamList> =
  StackScreenProps<AppStackParamList, Route>;

const AppStack = createStackNavigator<AppStackParamList>();

const Navigator = () => {
  const dispatch = useAppDispatch();
  const user = useSelector(userSelectors.getMe);

  useInitNotifications();

  useEffect(() => {
    if (!user) {
      notifee.cancelAllNotifications();
      notifee.setBadgeCount(0);
    }
  }, [user]);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(appActions.checkAPIConnectionAsync);
    });

    return () => {
      clearInterval(interval);
    };
  }, [dispatch]);

  return (
    <AppStack.Navigator
      screenOptions={OPTIONS}
      initialRouteName={user ? Routes.CLIENT_NAVIGATOR : Routes.AUTH_NAVIGATOR}>
      <AppStack.Screen name={Routes.AUTH_NAVIGATOR} component={AuthNavigator} />
      {!!user && (
        <AppStack.Screen
          name={Routes.CLIENT_NAVIGATOR}
          component={ClientNavigator}
        />
      )}
      {!!user && (
        <AppStack.Screen
          name={Routes.FAMILY_NAVIGATOR}
          component={FamilyNavigator}
        />
      )}
      {!!user && (
        <AppStack.Screen
          name={Routes.PROFILE_NAVIGATOR}
          component={ProfileNavigator}
        />
      )}
      {!!user && (
        <AppStack.Screen
          name={Routes.FRIEND_NAVIGATOR}
          component={FriendNavigator}
        />
      )}
      {!!user && (
        <AppStack.Screen name={Routes.AUTH_FRIEND_LIST}>
          {(props) => <AuthFriendListScreen {...props} isClient />}
        </AppStack.Screen>
      )}
    </AppStack.Navigator>
  );
};

export const AppNavigator = () => {
  const { setShouldBeClosed } = useModalCommandsContext();

  const linking: LinkingOptions<AppStackParamList> = {
    prefixes: ['kidskat://'],
    subscribe: (listener) => {
      const onReceiveURL = ({ url }: { url: string }) => {
        setShouldBeClosed(true);
        listener(url);
      };

      const subscription = Linking.addEventListener('url', onReceiveURL);

      return () => subscription.remove();
    },
    config: {
      screens: {
        [Routes.FRIEND_NAVIGATOR]: {
          path: 'friends',
          screens: {
            [Routes.FRIEND_LIST]: {
              path: 'list/:connectedGroupCode',
              parse: {
                connectedGroupCode: (param: string) => Number(param),
              },
            },
          },
        },
        [Routes.CLIENT_NAVIGATOR]: {
          path: 'client',
          screens: {
            [Routes.NOTIFICATIONS]: {
              path: 'notifications/:eventId',
              parse: {
                eventId: (param: string) => (Number.isNaN(+param) ? 0 : +param),
              },
            },
            [Routes.HOME_NAVIGATOR]: {
              path: 'home',
              initialRouteName: Routes.HOME,
              screens: {
                [Routes.FRIEND_NAVIGATOR]: {
                  screens: {
                    [Routes.FRIEND_INVITE_LIST]: 'invites',
                  },
                },
              },
            },
          },
        },
      },
    },
  };

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linking}
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: palette.background.default,
          text: palette.text.default,
        },
      }}>
      <Navigator />
    </NavigationContainer>
  );
};
