import { OPTIONS, Routes } from '@/navigation/helpers';
import { UserForm } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { FamilyScreenProps } from './FamilyNavigator';

export type UserStackParamList = {
  [Routes.USER_FORM]: undefined;
};

export interface UserScreenProps<Route extends keyof UserStackParamList>
  extends StackScreenProps<UserStackParamList, Route> {}

const UserStack = createStackNavigator<UserStackParamList>();

export const UserNavigator = ({
  route,
}: FamilyScreenProps<Routes.USER_NAVIGATOR>) => {
  return (
    <UserStack.Navigator screenOptions={OPTIONS}>
      <UserStack.Screen name={Routes.USER_FORM}>
        {props => <UserForm {...props} id={route.params.id} />}
      </UserStack.Screen>
    </UserStack.Navigator>
  );
};
