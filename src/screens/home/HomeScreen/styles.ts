import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: palette.colors.white,
      paddingBottom: 18,
    },
    tabBarContainer: {
      flex: 1,
    },
  });
