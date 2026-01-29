import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      paddingTop: 24,
    },
    title: {
      textAlign: 'center',
      marginBottom: 24,
    },
    listContainer: {
      flexGrow: 1,
    },
  });
