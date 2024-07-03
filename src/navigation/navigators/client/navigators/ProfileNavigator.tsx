import { OPTIONS } from '@/navigation/helpers';
import { Routes } from '@/navigation/helpers/Routes';
import {
  NotificationSettingsScreen,
  PrivacyAndTermsScreen,
  ProfileSettingsScreen,
  SubscriptionControlScreen,
  FinishSubscriptionScreen,
  SupportFormScreen,
} from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';

export type ProfileStackParamList = {
  [Routes.PROFILE_SETTINGS]: undefined;
  [Routes.NOTIFICATION_SETTINGS]: undefined;
  [Routes.SUPPORT_FORM]: undefined;
  [Routes.PRIVACY_AND_TERMS]: undefined;
  [Routes.FINISH_SUBSCRIPTION]: undefined;
  [Routes.SUBSCRIPTION_CONTROL]: { isManaging?: boolean };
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

      <ProfileStack.Screen
        name={Routes.SUPPORT_FORM}
        component={SupportFormScreen}
      />
      <ProfileStack.Screen
        name={Routes.PRIVACY_AND_TERMS}
        component={PrivacyAndTermsScreen}
      />
      <ProfileStack.Screen
        name={Routes.FINISH_SUBSCRIPTION}
        component={FinishSubscriptionScreen}
      />
      <ProfileStack.Screen
        name={Routes.SUBSCRIPTION_CONTROL}
        component={SubscriptionControlScreen}
      />
    </ProfileStack.Navigator>
  );
};
