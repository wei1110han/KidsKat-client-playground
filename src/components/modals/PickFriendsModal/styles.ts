import { StyleSheet } from 'react-native';

interface Args {
  top: number;
  bottom: number;

  height: number;
}

export const getStyles = ({ bottom, top, height }: Args) =>
  StyleSheet.create({
    list: {
      maxHeight: height - 370,
      paddingHorizontal: 16,
      marginTop: 24,
    },
    listContainer: {
      gap: 8,
      paddingBottom: bottom,
    },
    footer: {
      paddingVertical: 16,
    },
    containerRemover: {
      marginHorizontal: -16,
    },
  });
