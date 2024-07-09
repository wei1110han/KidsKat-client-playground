import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) =>
  StyleSheet.create({
    wrapper: {
      marginTop: 24,
      marginBottom: 16,
      gap: 16,
      position: 'relative',
    },
    slide: {
      width,
    },
    indicator: {
      position: 'absolute',
      bottom: -69,

      left: 0,
      right: 0,
    },
    indicatorContent: {
      height: 1,
    },
    flatList: { paddingBottom: 16, gap: 16 },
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
