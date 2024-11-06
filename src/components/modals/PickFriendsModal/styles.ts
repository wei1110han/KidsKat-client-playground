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
    emailAddButtonText: {
      color: palette.colors.blue,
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
    switchButtonsBlock: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: 130,
      height: 52,
      marginLeft: 8,
    },
    textArea: {
      height: 200,
      marginTop: 10,
      marginBottom: 16,
      marginHorizontal: 16,
      borderRadius: 24,
      backgroundColor: palette.background.gray,
    },
    textContent: {
      marginHorizontal: 16,
      marginVertical: 12,
      height: 50,
    },
    inputContainer: {
      height: 175,
      paddingHorizontal: 0,
      borderRadius: 0,
      borderWidth: 0,
    },
    inputText: {
      textAlignVertical: 'top',
      height: 175,
    },
    toFriendsBlock: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    toFriendsButtonText: {
      color: palette.colors.blue,
    },
    textDisabled: {
      color: palette.text.hints,
    },
  });
