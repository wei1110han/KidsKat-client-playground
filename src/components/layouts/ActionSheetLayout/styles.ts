import palette from '@/themes/palettes/light.palette';
import { Platform, StyleSheet } from 'react-native';

interface Props {
  bottom: number;
  top: number;
  height: number;
  keyboardHeight: number;
}

export const getStyles = ({ bottom, height, keyboardHeight, top }: Props) =>
  StyleSheet.create({
    safeAreaView: {
      flex: 1,
      zIndex: 3,
      paddingBottom: bottom,
      paddingTop: top,
    },
    blur: {
      ...StyleSheet.absoluteFillObject,
    },
    titleArea: {
      flex: 1,
    },
    titleWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    title: {
      verticalAlign: 'middle',
      marginTop: 4,
    },
    avoiding: {
      justifyContent: 'flex-end',

      maxHeight: height - 16,
      flex: 1,
    },
    content: {
      backgroundColor: palette.background.default,

      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,

      paddingBottom: 8,

      maxHeight:
        height - keyboardHeight - (bottom + 16 + (keyboardHeight ? 32 : top)),

      marginTop: top,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',

      paddingVertical: 16,
      paddingTop: 16,
    },
    additionalHeaderStyle: {
      paddingVertical: 12,
    },
    footer: {
      backgroundColor: palette.background.default,

      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,

      height: Platform.OS === 'ios' ? bottom : 32,
      zIndex: 2,
    },
  });
