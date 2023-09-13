import React from 'react';

import {DefaultTheme, Route} from '@react-navigation/native';

import {NavigationContainer} from '@react-navigation/native';
import {useTheme} from '@/hooks';
import {navigationRef} from './RootNavigator';
import {Routes} from './Routes';
import {createStackNavigator, StackScreenProps} from '@react-navigation/stack';
import {SafeAreaView, Text} from 'react-native';

export type AppStackParamList = {
  [Routes.EMPTY]: undefined;
};

export type AppScreenProps<Route extends keyof AppStackParamList> =
  StackScreenProps<AppStackParamList, Route>;

const AppStack = createStackNavigator<AppStackParamList>();

const Empty = () => (
  <SafeAreaView>
    <Text>Lorem ipsum dolor</Text>
  </SafeAreaView>
);

export const AppNavigator = () => {
  const {pallete} = useTheme();

  console.log('loren ipsum')

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: pallete.background.default as string,
          text: pallete.text.default as string,
        },
      }}>
      <AppStack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        {/* {!wasOnBoarded && !logged && (
          <AppStack.Screen
            name={Routes.ONBOARDING}
            component={OnboardingScreen}
          />
        )}
        {!!logged && (
          <AppStack.Screen name={Routes.MAIN} component={MainNavigator} />
        )} */}
        <AppStack.Screen name={Routes.EMPTY} component={Empty} />
      </AppStack.Navigator>
    </NavigationContainer>
  );
};
