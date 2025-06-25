import { OPTIONS, getCurrentRoute } from '@/navigation/helpers';
import { Routes } from '@/navigation/helpers/Routes';
import palette from '@/themes/palettes/light.palette';
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SKIP_TAB_BAR = [
  Routes.PROFILE_NAVIGATOR,
  Routes.PROFILE_SETTINGS,
  Routes.FAMILY_NAVIGATOR,
  Routes.FAMILY_DETAIL,
  Routes.CHILD_FORM,
  Routes.USER_NAVIGATOR,
  Routes.USER_FORM,
  Routes.CONFIRM_PHONE,
  Routes.AUTH_FRIEND_LIST,
  Routes.NOTIFICATION_SETTINGS,
  Routes.SUPPORT_FORM,
  Routes.PRIVACY_AND_TERMS,
  Routes.FINISH_SUBSCRIPTION,
  Routes.FAMILY_NICKNAME_FORM,
  Routes.AUTH_FRIEND_LIST,
  Routes.FRIEND_LIST,
  Routes.FRIEND_NAVIGATOR,
  Routes.SUBSCRIPTION_CONTROL,
];

const STYLES = {
  ANDROID_MARGIN_BOTTOM: 20,
  IOS_MARGIN_BOTTOM: 8,
};

export const useConfig = (): BottomTabNavigationOptions => {
  const { bottom } = useSafeAreaInsets();

  return {
    ...OPTIONS,
    tabBarShowLabel: false,
    tabBarActiveTintColor: palette.text.white,
    tabBarInactiveTintColor: palette.text.tertiary,
    tabBarStyle: {
      backgroundColor: palette.colors.black,
      borderRadius: 24,
      marginHorizontal: 16,
      paddingHorizontal: 24,
      height: 48,

      paddingBottom: 0,
      marginBottom:
        bottom +
        (Platform.OS === 'ios'
          ? STYLES.IOS_MARGIN_BOTTOM
          : STYLES.ANDROID_MARGIN_BOTTOM),

      shadowColor: Platform.OS === 'ios' ? palette.system.shadow : undefined,
      shadowOpacity: 1,
      shadowRadius: 4,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      elevation: 4,

      display: SKIP_TAB_BAR.includes(
        getCurrentRoute() as (typeof SKIP_TAB_BAR)[0],
      )
        ? 'none'
        : undefined,
    },
  };
};
