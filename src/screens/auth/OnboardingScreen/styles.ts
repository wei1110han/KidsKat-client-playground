import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },

    title: {
      marginTop: 82,
      marginBottom: 32,
    },
    scroll: {
      flex: 1,
    },
    slideTitle: {
      marginBottom: 16,
    },
    slideWrapper: {
      height: '100%',
      width: width,
    },
    eventWrapper: {
      justifyContent: 'center',
      flex: 0.6,
    },
    footer: {
      gap: 16,
      marginBottom: 8,
    },
  });
