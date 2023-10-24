import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    week: {
      flexDirection: 'row',
      borderRightColor: palette.icon.stroke,
      borderRightWidth: 1,
    },
  });
