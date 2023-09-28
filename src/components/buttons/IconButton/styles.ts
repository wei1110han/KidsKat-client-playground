import { StyleSheet } from 'react-native';

export const getStyles = (size: number) =>
  StyleSheet.create({
    wrapper: {
      height: size,
      width: size,

      justifyContent: 'center',
      alignItems: 'center',

      borderRadius: 16,
    },
  });
