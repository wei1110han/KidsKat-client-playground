import { OPTIONS } from '@/navigation/helpers';
import { ConfirmPhoneScreen, UserFormScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { FamilyScreenProps } from './FamilyNavigator';
import { Routes } from '@/navigation/helpers/Routes';

export type UserStackParamList = {
  [Routes.USER_FORM]: undefined;
  [Routes.CONFIRM_PHONE]: { phone: string; parentId?: number };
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
        {props => <UserFormScreen {...props} id={route.params.id} />}
      </UserStack.Screen>

      <UserStack.Screen name={Routes.CONFIRM_PHONE}>
        {props => <ConfirmPhoneScreen {...props} isFromUser />}
      </UserStack.Screen>
    </UserStack.Navigator>
  );
};
