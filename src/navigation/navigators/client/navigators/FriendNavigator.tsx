import { OPTIONS, Routes } from '@/navigation/helpers';
import { FriendInviteListScreen, FriendListScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';

export type FriendStackParamList = {
  [Routes.FRIEND_LIST]: undefined;
  [Routes.FRIEND_INVITE_LIST]: undefined;
};

export interface FriendScreenProps<Route extends keyof FriendStackParamList>
  extends StackScreenProps<FriendStackParamList, Route> {}

const FriendStack = createStackNavigator<FriendStackParamList>();

export const FriendNavigator = () => {
  return (
    <FriendStack.Navigator screenOptions={OPTIONS}>
      <FriendStack.Screen
        name={Routes.FRIEND_LIST}
        component={FriendListScreen}
      />
      <FriendStack.Screen
        name={Routes.FRIEND_INVITE_LIST}
        component={FriendInviteListScreen}
      />
    </FriendStack.Navigator>
  );
};
