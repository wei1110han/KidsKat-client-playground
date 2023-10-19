import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) =>
  StyleSheet.create({
    week: {
      flexDirection: 'row',
      borderRightColor: palette.icon.stroke,
      borderRightWidth: 1,
    },
  });
