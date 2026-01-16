import { OPTIONS } from '@/navigation/helpers';
import { HomeScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { Routes } from '@/navigation/helpers/Routes';

export type HomeStackParamList = {
  [Routes.HOME]: undefined;
  [Routes.FAMILY_NAVIGATOR]: { id: number; isChildFirst?: boolean };
};

export interface HomeScreenProps<Route extends keyof HomeStackParamList>
  extends StackScreenProps<HomeStackParamList, Route> {}

const HomeStack = createStackNavigator<HomeStackParamList>();

export const HomeNavigator = () => {
  return (
    <HomeStack.Navigator
      screenOptions={OPTIONS}
      initialRouteName={Routes.HOME}>
      <HomeStack.Screen name={Routes.HOME} component={HomeScreen} />
    </HomeStack.Navigator>
  );
};
