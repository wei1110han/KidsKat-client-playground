import { OPTIONS } from '@/navigation/helpers';
import { HomeScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { ProfileNavigator } from './ProfileNavigator';
import { FriendNavigator } from './FriendNavigator';
import { FamilyNavigator } from './FamilyNavigator';
import { Routes } from '@/navigation/helpers/Routes';

export type HomeStackParamList = {
  [Routes.HOME]: undefined;
  [Routes.FRIEND_NAVIGATOR]: undefined;
  [Routes.PROFILE_NAVIGATOR]: {
    screen: Routes.PROFILE_SETTINGS | Routes.SUBSCRIPTION_CONTROL;
  };
  [Routes.FAMILY_NAVIGATOR]: { id: number; isChildFirst?: boolean };
};

export interface HomeScreenProps<Route extends keyof HomeStackParamList>
  extends StackScreenProps<HomeStackParamList, Route> {}

const HomeStack = createStackNavigator<HomeStackParamList>();

export const HomeNavigator = () => {
  return (
    <HomeStack.Navigator screenOptions={OPTIONS}>
      <HomeStack.Screen name={Routes.HOME} component={HomeScreen} />
      <HomeStack.Screen
        name={Routes.PROFILE_NAVIGATOR}
        component={ProfileNavigator}
      />
      <HomeStack.Screen
        name={Routes.FRIEND_NAVIGATOR}
        component={FriendNavigator}
      />
      <HomeStack.Screen
        name={Routes.FAMILY_NAVIGATOR}
        component={FamilyNavigator}
      />
    </HomeStack.Navigator>
  );
};
