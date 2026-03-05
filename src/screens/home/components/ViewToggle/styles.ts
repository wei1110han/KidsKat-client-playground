import { isIos } from '@/constants';
import { StyleSheet } from 'react-native';

export const getStyles = (color: string) =>
  StyleSheet.create({
    touchableOpacity: {
      alignSelf: 'flex-end',
      paddingVertical: isIos ? 12 : 8,
      paddingHorizontal: 28,
    },
    typography: {
      color,
    },
  });
