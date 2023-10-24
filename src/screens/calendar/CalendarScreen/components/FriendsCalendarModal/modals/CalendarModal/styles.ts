import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = (height: number) =>
  StyleSheet.create({
    wrapper: {
      height: height - 296,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,

      marginBottom: 28,
      paddingTop: 8,

      borderTopWidth: 1,
      borderTopColor: palette.icon.stroke,
    },
  });
