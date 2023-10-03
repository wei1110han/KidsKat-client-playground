import { OPTIONS } from '@/navigation/helpers';
import palette from '@/themes/palettes/light.palette';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const useConfig = () => {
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
    },
  };
};
