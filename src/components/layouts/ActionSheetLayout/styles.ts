import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Props {
  bottom: number;
  height: number;
}

export const getStyles = ({ bottom, height }: Props) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,

      justifyContent: 'flex-end',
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

      paddingBottom: bottom,
      paddingTop: 16,

      maxHeight: height - 128,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',

      marginBottom: 16,
    },
  });
