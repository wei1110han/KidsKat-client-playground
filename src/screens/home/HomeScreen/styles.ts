import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: palette.colors.white,
  },
  tabBar: {
    margin: 12,
    padding: 4,
  },
  walkthroughContainer: {
    flex: 1,
  },
});
