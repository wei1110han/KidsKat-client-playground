import { StyleSheet } from 'react-native';

export const getStyles = (height: number, width: number) =>
  StyleSheet.create({
    wrapper: {
      height: height,
      width: width,

      justifyContent: 'center',
      alignItems: 'center',
    },
  });
