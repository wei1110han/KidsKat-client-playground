import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { OPTIONS } from '../helpers';
import { ChildFormScreen, ChildrenListScreen } from '@/screens';
import { Routes } from '../helpers/Routes';

export type ChildStackParamList = {
  [Routes.CHILDREN_LIST]: undefined;
  [Routes.CHILD_FORM]: { id?: number };
  [Routes.AUTH_FRIEND_NAVIGATOR]: undefined;
};
export interface ChildScreenProps<Route extends keyof ChildStackParamList>
  extends StackScreenProps<ChildStackParamList, Route> {}

const ChildStack = createStackNavigator<ChildStackParamList>();

export const ChildNavigator = () => {
  return (
    <ChildStack.Navigator screenOptions={OPTIONS}>
      <ChildStack.Screen name={Routes.CHILD_FORM} component={ChildFormScreen} />

      <ChildStack.Screen
        name={Routes.CHILDREN_LIST}
        component={ChildrenListScreen}
      />
    </ChildStack.Navigator>
  );
};
