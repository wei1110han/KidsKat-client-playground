import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },

    scroll: {
      flex: 1,
    },
  });
