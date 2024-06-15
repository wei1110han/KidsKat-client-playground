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
    flatList: { paddingBottom: 8, flexGrow: 1, justifyContent: 'flex-end' },
    empty: {
      alignSelf: 'center',
    },
    showLess: {
      marginTop: 16,
      marginHorizontal: 16,
    },
  });
