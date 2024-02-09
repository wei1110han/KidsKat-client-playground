import React from 'react';
import { DefaultTheme } from '@react-navigation/native';
import { NavigationContainer } from '@react-navigation/native';
import { useTheme } from '@/hooks';
import { OPTIONS, navigationRef } from '../helpers';
import { AuthNavigator } from './AuthNavigator';
import { OnboardingScreen } from '@/screens';
import { useSelector } from 'react-redux';
import { userSelectors } from '@/bus/user';
import { ClientNavigator } from './client';
import { useInitNotifications } from '@/services/notifications';
import { Routes } from '../helpers/Routes';
import { AppStack } from './AppNavigator';

export const AppNavigator = () => {
  const { palette } = useTheme();
  const user = useSelector(userSelectors.getMe);

  useInitNotifications();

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
      <AppStack.Navigator screenOptions={OPTIONS}>
        <AppStack.Screen
          name={Routes.ONBOARDING}
          component={OnboardingScreen}
        />

        <AppStack.Screen
          name={Routes.AUTH_NAVIGATOR}
          component={AuthNavigator}
        />

        {!!user && (
          <AppStack.Screen
            name={Routes.CLIENT_NAVIGATOR}
            component={ClientNavigator}
          />
        )}
      </AppStack.Navigator>
    </NavigationContainer>
  );
};
