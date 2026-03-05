import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    wrapper: {
      justifyContent: 'center',
      backgroundColor: palette.background.light,
      marginTop: 24,
      marginHorizontal: 16,
    },
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    contentContainerStyle: {
      padding: 6,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
  });
