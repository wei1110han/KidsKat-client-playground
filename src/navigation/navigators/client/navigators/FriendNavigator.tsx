import { OPTIONS } from '@/navigation/helpers';
import {
  AuthFriendListScreen,
  FriendInviteListScreen,
  FriendListScreen,
} from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { FamilyNavigator } from './FamilyNavigator';
import { Routes } from '@/navigation/helpers/Routes';

export type FriendStackParamList = {
  [Routes.FRIEND_LIST]: { connectedGroupCode?: number };
  [Routes.FRIEND_INVITE_LIST]: undefined;
  [Routes.FAMILY_NAVIGATOR]: { id: number };
  [Routes.AUTH_FRIEND_LIST]: undefined;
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
      <FriendStack.Screen
        name={Routes.FAMILY_NAVIGATOR}
        component={FamilyNavigator}
      />

      <FriendStack.Screen name={Routes.AUTH_FRIEND_LIST}>
        {props => <AuthFriendListScreen {...props} isClient />}
      </FriendStack.Screen>
    </FriendStack.Navigator>
  );
};
