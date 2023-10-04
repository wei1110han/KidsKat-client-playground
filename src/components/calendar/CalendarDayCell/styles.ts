import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  isActive: boolean;
  isOutFromMonth: boolean;
}

export const getStyles = ({ isActive, isOutFromMonth }: Args) =>
  StyleSheet.create({
    wrapper: {
      flex: 1 / 7,

      paddingHorizontal: 8,
      paddingVertical: 4,

      borderLeftColor: palette.icon.stroke,
      borderLeftWidth: 1,
      borderBottomColor: palette.icon.stroke,
      borderBottomWidth: 1,

      backgroundColor: isActive ? palette.background.dark : undefined,

      height: 88,
    },
    content: {
      opacity: isOutFromMonth ? 0.25 : 1,
    },
  });
