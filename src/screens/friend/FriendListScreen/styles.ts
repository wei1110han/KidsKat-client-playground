import { StyleSheet } from 'react-native';

export const getStyles = (height: number) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    icons: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    list: {
      flex: 1,
    },
    listContainer: {
      gap: 8,
    },
    empty: {
      paddingTop: 64,

      justifyContent: 'center',
      alignItems: 'center',

      gap: 8,
    },
    emptySubTitle: {
      textAlign: 'center',
    },
    emptyIcon: {
      marginTop: 25,
    },
    emptyButtons: {
      width: '100%',

      paddingHorizontal: 68,
      marginTop: 90,

      gap: 16,
    },
    footer: {
      marginBottom: 16,
      marginTop: 16,
    },
    hasContent: {
      marginBottom: 16,
    },
    hasNoContent: {
      margin: 0,
    },
    itemOffset: {
      flex: 1,
      paddingBottom: 8,
    },
    itemContent: {
      marginBottom: 8,
    },
  });
