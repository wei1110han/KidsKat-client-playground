import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) =>
  StyleSheet.create({
    wrapper: {
      paddingHorizontal: 4,
      flex: 1,
      width: width - 1,
    },
    header: {
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',

      marginBottom: 8,
    },
    week: {
      flexDirection: 'row',
    },
    weekDay: {
      flex: 1 / 7,
      alignItems: 'center',
      justifyContent: 'center',

      borderBottomColor: palette.icon.stroke,
      borderBottomWidth: 1,

      paddingVertical: 4,
    },
    list: {
      flex: 1,
    },
    weekDate: {
      borderRightColor: palette.icon.stroke,
      borderRightWidth: 1,
    },
  });
