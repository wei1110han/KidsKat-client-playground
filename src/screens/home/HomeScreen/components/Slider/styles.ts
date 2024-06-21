import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) =>
  StyleSheet.create({
    wrapper: {
      marginVertical: 24,
      gap: 16,
      position: 'relative',
      marginBottom: 24,
    },
    slide: {
      paddingTop: 16,
      width,
    },
    flatList: { paddingBottom: 8 },
    empty: {
      alignSelf: 'center',
      alignItems: 'center',
      gap: 12,
    },
    showLess: {
      marginTop: 24,
      marginHorizontal: 16,
    },
    expandButton: {
      position: 'absolute',
      alignSelf: 'center',
      bottom: -12,
    },
  });
