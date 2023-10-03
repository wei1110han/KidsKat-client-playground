import React from 'react';

import { DefaultTheme, Route } from '@react-navigation/native';

import { NavigationContainer } from '@react-navigation/native';
import { useTheme } from '@/hooks';
import { Routes, OPTIONS, navigationRef } from '../helpers';
import {
  createStackNavigator,
  StackScreenProps,
} from '@react-navigation/stack';

import { AuthNavigator } from './AuthNavigator';
import { OnboardingScreen } from '@/screens';
import { useSelector } from 'react-redux';
import { appSelectors } from '@/bus/app';
import { userSelectors } from '@/bus/user';
import { ClientNavigator } from './client';

export type AppStackParamList = {
  [Routes.EMPTY]: undefined;
  [Routes.AUTH_NAVIGATOR]: undefined;
  [Routes.ONBOARDING]: undefined;
  [Routes.CLIENT_NAVIGATOR]: undefined;
};

export interface AppScreenProps<Route extends keyof AppStackParamList>
  extends StackScreenProps<AppStackParamList, Route> {}

const AppStack = createStackNavigator<AppStackParamList>();

export const AppNavigator = () => {
  const { palette } = useTheme();
  const user = useSelector(userSelectors.getMe);
  const wasOnBoarded = useSelector(appSelectors.getWasOnBoarded(user?.id || 0));

  console.log(
    user
      ? !wasOnBoarded
        ? Routes.ONBOARDING
        : Routes.CLIENT_NAVIGATOR
      : Routes.AUTH_NAVIGATOR,
  );

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: palette.background.default,
          text: palette.text.default,
        },
      }}>
      <AppStack.Navigator
        screenOptions={OPTIONS}
        initialRouteName={
          user
            ? !wasOnBoarded
              ? Routes.ONBOARDING
              : Routes.CLIENT_NAVIGATOR
            : Routes.AUTH_NAVIGATOR
        }>
        <AppStack.Screen
          name={Routes.AUTH_NAVIGATOR}
          component={AuthNavigator}
        />
        {!wasOnBoarded && (
          <AppStack.Screen
            name={Routes.ONBOARDING}
            component={OnboardingScreen}
          />
        )}
        <AppStack.Screen
          name={Routes.CLIENT_NAVIGATOR}
          component={ClientNavigator}
        />
      </AppStack.Navigator>
    </NavigationContainer>
  );
};
