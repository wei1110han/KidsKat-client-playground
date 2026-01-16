import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: palette.colors.white,
      paddingBottom: 18,
      paddingLeft: 16,
      paddingRight: 16,
    },
    content: {
      flex: 1,
    },
  });
