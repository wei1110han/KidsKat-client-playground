import { StyleSheet } from 'react-native';

export const getStyles = (height: number) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    listContainer: {
      gap: 16,
      padding: 16,
      flexGrow: 1,
    },
    empty: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      height: height * 0.7,
      minHeight: 200,
    },
  });
