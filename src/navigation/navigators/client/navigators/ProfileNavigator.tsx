import { OPTIONS, Routes } from '@/navigation/helpers';
import { NotificationSettingsScreen, ProfileSettingsScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';

export type ProfileStackParamList = {
  [Routes.PROFILE_SETTINGS]: undefined;
  [Routes.NOTIFICATION_SETTINGS]: undefined;
};

export interface ProfileScreenProps<Route extends keyof ProfileStackParamList>
  extends StackScreenProps<ProfileStackParamList, Route> {}

const ProfileStack = createStackNavigator<ProfileStackParamList>();

export const ProfileNavigator = () => {
  return (
    <ProfileStack.Navigator screenOptions={OPTIONS}>
      <ProfileStack.Screen
        name={Routes.PROFILE_SETTINGS}
        component={ProfileSettingsScreen}
      />
      <ProfileStack.Screen
        name={Routes.NOTIFICATION_SETTINGS}
        component={NotificationSettingsScreen}
      />
    </ProfileStack.Navigator>
  );
};
