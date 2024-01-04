import { OPTIONS } from '@/navigation/helpers';
import { CalendarScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';

import { FriendNavigator } from './FriendNavigator';
import { Routes } from '@/navigation/helpers/Routes';

export type CalendarStackParamList = {
  [Routes.CALENDAR]: undefined;
  [Routes.FRIEND_NAVIGATOR]: undefined;
};

export interface CalendarScreenProps<Route extends keyof CalendarStackParamList>
  extends StackScreenProps<CalendarStackParamList, Route> {}

const CalendarStack = createStackNavigator<CalendarStackParamList>();

export const CalendarNavigator = () => {
  return (
    <CalendarStack.Navigator screenOptions={OPTIONS}>
      <CalendarStack.Screen name={Routes.CALENDAR} component={CalendarScreen} />
      <CalendarStack.Screen
        name={Routes.FRIEND_NAVIGATOR}
        component={FriendNavigator}
      />
    </CalendarStack.Navigator>
  );
};
