import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  isActive: boolean;
}

export const getStyles = ({ isActive }: Args) =>
  StyleSheet.create({
    wrapper: {
      height: 52,
      width: 52,

      alignItems: 'center',
      justifyContent: 'center',

      backgroundColor: isActive ? palette.background.gray : undefined,

      borderRadius: 64,
      borderWidth: +isActive,
      borderColor: palette.icon.stroke,
    },
    baseDot: {
      height: 8,
      width: 8,
      borderRadius: 8,
    },
    dot: {
      backgroundColor: palette.text.hints,
    },
  });
