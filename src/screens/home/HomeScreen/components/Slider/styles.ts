import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) =>
  StyleSheet.create({
    wrapper: {
      marginTop: 32,
      marginBottom: 36,
      gap: 16,
    },
    slide: {
      paddingTop: 8,
      width,
    },
  });
