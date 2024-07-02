import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 32,

      gap: 8,
    },
    plan: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 16,
    },
    divider: {
      width: 1,
      height: '100%',
      backgroundColor: palette.border.default,
    },
  });
