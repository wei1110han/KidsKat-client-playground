import palette from '@/themes/palettes/light.palette';
import { Platform, StyleSheet } from 'react-native';

interface Props {
  bottom: number;
  top: number;
  height: number;
}

export const getStyles = ({ bottom, height, top }: Props) =>
  StyleSheet.create({
    blur: {
      ...StyleSheet.absoluteFillObject,
    },
    avoiding: {
      flex: 1,
    },
    overlay: {
      flex: 1,
      width: '100%',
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
    content: {
      backgroundColor: palette.background.default,

      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,

      paddingBottom: bottom + 16,

      // height: 100,
      maxHeight: height - 64,

      marginTop: top,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',

      paddingVertical: 8,
      paddingTop: 16,
    },
  });
