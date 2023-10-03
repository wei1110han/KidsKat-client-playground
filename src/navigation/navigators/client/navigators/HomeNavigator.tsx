import { OPTIONS, Routes } from '@/navigation/helpers';
import { HomeScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';

export type HomeStackParamList = {
  [Routes.HOME]: undefined;
};

export interface ClientScreenProps<Route extends keyof HomeStackParamList>
  extends StackScreenProps<HomeStackParamList, Route> {}

const HomeStack = createStackNavigator<HomeStackParamList>();

export const HomeNavigator = () => {
  return (
    <HomeStack.Navigator screenOptions={OPTIONS}>
      <HomeStack.Screen name={Routes.HOME} component={HomeScreen} />
    </HomeStack.Navigator>
  );
};
