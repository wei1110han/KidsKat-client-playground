import React from 'react';

import { DefaultTheme, Route } from '@react-navigation/native';

import { NavigationContainer } from '@react-navigation/native';
import { useTheme } from '@/hooks';
import { navigationRef } from './RootNavigator';
import { Routes } from './Routes';
import {
  createStackNavigator,
  StackScreenProps,
} from '@react-navigation/stack';
import { SafeAreaView, Text } from 'react-native';
import { WelcomeScreen } from '@/screens';
import { OPTIONS } from './options';
import { AuthNavigator } from './AuthNavigator';

export type AppStackParamList = {
  [Routes.EMPTY]: undefined;
  [Routes.AUTH_NAVIGATOR]: undefined;
};

export interface AppScreenProps<Route extends keyof AppStackParamList>
  extends StackScreenProps<AppStackParamList, Route> {}

const AppStack = createStackNavigator<AppStackParamList>();

const Empty = () => (
  <SafeAreaView>
    <Text>Lorem ipsum dolor</Text>
  </SafeAreaView>
);

export const AppNavigator = () => {
  const { palette } = useTheme();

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
        {/* {!wasOnBoarded && !logged && (
          <AppStack.Screen
            name={Routes.ONBOARDING}
            component={OnboardingScreen}
          />
        )}
        {!!logged && (
          <AppStack.Screen name={Routes.MAIN} component={MainNavigator} />
        )} */}
        <AppStack.Screen
          name={Routes.AUTH_NAVIGATOR}
          component={AuthNavigator}
        />
      </AppStack.Navigator>
    </NavigationContainer>
  );
};
