import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  isActive: boolean;
  disabled: boolean;
}

export const getStyles = ({ isActive, disabled }: Args) =>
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

      opacity: disabled ? 0.5 : 1,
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
