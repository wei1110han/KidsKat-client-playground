import { StyleSheet } from 'react-native';

interface Args {
  height: number;
}

export const getStyles = ({ height }: Args) =>
  StyleSheet.create({
    list: {
      maxHeight: height - 370,
      paddingHorizontal: 16,
    },
    listContainer: {
      gap: 8,
      flexGrow: 1,
    },
    containerRemover: {
      marginHorizontal: -16,
    },
    itemsContent: {
      marginBottom: 16,
    },
    emptyGroupContainer: {
      height: height * 0.3,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyGroupText: {
      marginTop: 21,
    },
    tagsContainer: {
      marginVertical: 8,
    },
  });
