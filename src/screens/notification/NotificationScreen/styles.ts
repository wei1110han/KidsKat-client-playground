import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  tabBar: {
    flex: 1,
    marginHorizontal: 16,
  },
  icon: {
    marginRight: 16,
  },
  wrapper: {
    flex: 1,
    backgroundColor: palette.colors.white,
  },
});
