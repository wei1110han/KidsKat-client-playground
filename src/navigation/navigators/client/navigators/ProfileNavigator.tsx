import { OPTIONS, Routes } from '@/navigation/helpers';
import { ProfileSettingsScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';

export type ProfileStackParamList = {
  [Routes.PROFILE_SETTINGS]: undefined;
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
    </ProfileStack.Navigator>
  );
};
