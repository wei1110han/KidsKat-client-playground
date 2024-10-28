import palette from '@/themes/palettes/light.palette';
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
    textTitleBlock: {
      alignItems: 'center',
      marginTop: 26,
    },
    textTitle: {
      marginVertical: 16,
      textAlign: 'center',
    },
    emailAddBlock: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    emailAddButtonText: {
      color: palette.colors.blue,
    },
    emailAddButtonTextWeight: {
      fontSize: 15,
    },
    button: {
      flex: 1,
    },
    emptyButtons: {
      gap: 8,
      marginTop: 16,
      paddingBottom: 16,
      flexDirection: 'row',
    },
    buttonPadding: {
      paddingHorizontal: 68,
    },
  });
