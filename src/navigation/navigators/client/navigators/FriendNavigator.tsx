import { OPTIONS, Routes } from '@/navigation/helpers';
import {
  FamilyDetailScreen,
  FriendInviteListScreen,
  FriendListScreen,
} from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { FamilyNavigator, FamilyScreenProps } from './FamilyNavigator';

export type FriendStackParamList = {
  [Routes.FRIEND_LIST]: undefined;
  [Routes.FRIEND_INVITE_LIST]: undefined;
  [Routes.FAMILY_NAVIGATOR]: { id: number };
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
    </FriendStack.Navigator>
  );
};
