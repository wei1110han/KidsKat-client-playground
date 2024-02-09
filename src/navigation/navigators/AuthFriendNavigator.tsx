import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { OPTIONS } from '../helpers';
import { AuthFriendInitialScreen, AuthFriendListScreen } from '@/screens';
import { Routes } from '../helpers/Routes';

export type AuthFriendStackParamList = {
  [Routes.AUTH_FRIEND_LIST]: undefined;
  [Routes.AUTH_FRIEND_INITIAL]: undefined;
  [Routes.FINISH_SIGN_UP]: undefined;
};

export interface AuthFriendScreenProps<
  Route extends keyof AuthFriendStackParamList,
> extends StackScreenProps<AuthFriendStackParamList, Route> {}

const AuthFriendStack = createStackNavigator<AuthFriendStackParamList>();

export const AuthFriendNavigator = () => {
  return (
    <AuthFriendStack.Navigator screenOptions={OPTIONS}>
      {/* <AuthFriendStack.Screen
        name={Routes.AUTH_FRIEND_INITIAL}
        component={AuthFriendInitialScreen}
      /> */}
      <AuthFriendStack.Screen
        name={Routes.AUTH_FRIEND_LIST}
        component={AuthFriendListScreen}
      />
    </AuthFriendStack.Navigator>
  );
};
