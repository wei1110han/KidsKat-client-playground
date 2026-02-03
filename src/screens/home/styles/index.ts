import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 24,
    },
    listContainer: {
      flexGrow: 1,
    },
    title: {
      textAlign: 'center',
      marginBottom: 24,
    },
  });
