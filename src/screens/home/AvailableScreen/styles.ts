import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 24,
      paddingHorizontal: 16,
    },
    titleContainer: {
      marginBottom: 30,
      flexDirection: 'row',
      justifyContent: 'center',
      textAlign: 'center',
    },
    listContainer: {
      flex: 1,
      width: '100%',
    },
    loadingContainer: {
      backgroundColor: 'transparent',
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
