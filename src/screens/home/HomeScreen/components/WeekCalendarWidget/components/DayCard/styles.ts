import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  isActive: boolean;
  disabled: boolean;
  width: number;
}

export const getStyles = ({ isActive, disabled, width }: Args) =>
  StyleSheet.create({
    wrapper: {
      height: 42,
      width: 42,

      alignItems: 'center',
      justifyContent: 'center',

      backgroundColor: isActive ? palette.icon.strokeLight : undefined,

      borderRadius: 64,
      // borderWidth: +isActive,
      // borderColor: palette.icon.stroke,

      opacity: disabled ? 0.5 : 1,
    },
    baseDot: {},

    dot: {
      backgroundColor: palette.text.hints,

      height: 6,
      width: 6,
      borderRadius: 8,

      position: 'absolute',

      bottom: 2,
    },
  });
