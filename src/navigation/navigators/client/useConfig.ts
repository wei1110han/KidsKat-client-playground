import { OPTIONS, getCurrentRoute } from '@/navigation/helpers';
import { Routes } from '@/navigation/helpers/Routes';
import palette from '@/themes/palettes/light.palette';
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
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
      marginBottom: bottom + 8,

      shadowColor: palette.system.shadow,
      shadowOpacity: 1, // 20% opacity
      shadowRadius: 10, // Blur 10
      shadowOffset: { width: 0, height: 4 }, // x 0, y 4
      elevation: 5,

      display: SKIP_TAB_BAR.includes(
        getCurrentRoute() as (typeof SKIP_TAB_BAR)[0],
      )
        ? 'none'
        : undefined,
    },
  };
};
