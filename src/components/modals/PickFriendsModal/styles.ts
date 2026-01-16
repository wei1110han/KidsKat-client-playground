import palette from '@/themes/palettes/light.palette';
import { Platform, StyleSheet } from 'react-native';

interface Args {
  top: number;
  bottom: number;
  height: number;
  title?: string;
}

export const getStyles = ({ bottom, top, height, title }: Args) =>
  StyleSheet.create({
    modalContent: {
      // 60% of the current screen height
      height: (height * 60) / 100,
    },
    list: {
      maxHeight: height - 370,
      paddingHorizontal: 16,
    },
    listContainer: {
      gap: 8,
      paddingBottom: bottom,
    },
    footer: {
      paddingVertical: Platform.OS === 'android' ? 16 : 5,
    },
    containerRemover: {
      marginHorizontal: -16,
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
    itemsContent: {
      marginBottom: 16,
    },
    emptyGroupContainer: {
      height: (height * 30) / 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyGroupText: {
      marginTop: 21,
    },
    tabBar: {
      marginHorizontal: 32,
      marginBottom: 16,
      display: title ? 'none' : 'flex',
    },
  });
