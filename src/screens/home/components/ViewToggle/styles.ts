import { StyleSheet } from 'react-native';

export const getStyles = (color: string) =>
  StyleSheet.create({
    wrapper: {
      width: '100%',
      paddingRight: 12,
      paddingTop: 12,
    },
    touchableOpacity: {
      alignSelf: 'flex-end',
      paddingHorizontal: 12,
    },
    typography: {
      color,
    },
  });
