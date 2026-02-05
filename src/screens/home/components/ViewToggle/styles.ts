import { StyleSheet } from 'react-native';

export const getStyles = (color: string) =>
  StyleSheet.create({
    touchableOpacity: {
      alignSelf: 'flex-end',
      paddingVertical: 16,
      paddingHorizontal: 28,
    },
    typography: {
      color,
    },
  });
