import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    subscriptionContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 32,
    },
    subscription: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 16,
    },
    separator: {
      width: 1,
      height: '100%',
      backgroundColor: palette.border.default,
      marginHorizontal: 8,
    },
  });
