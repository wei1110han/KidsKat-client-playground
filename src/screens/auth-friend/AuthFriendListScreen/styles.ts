import { StyleSheet } from 'react-native';

interface Args {
  height: number;
}

export const getStyles = ({ height }: Args) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },

    content: {
      flex: 1,
    },
    footer: {
      gap: 8,
      marginVertical: 16,
    },
    list: {
      flex: 1,
    },
    listContainer: {
      gap: 8,
      paddingHorizontal: 24,
    },

    empty: {
      alignItems: 'center',
      justifyContent: 'center',
      height: height / 2,
    },
    emptyTitle: {
      textAlign: 'center',
      marginTop: 24,
      marginBottom: 80,
    },
    inviteButton: {
      width: 220,
    },
    inviteButtonContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
