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
    textCenter: {
      textAlign: 'center',
    },
    emptyButtons: {
      width: '100%',

      paddingHorizontal: 68,
      marginTop: 16,

      gap: 16,
    },
  });
