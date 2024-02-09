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
      minHeight: (width - 52) / 7,
      width: (width - 52) / 7,

      alignItems: 'center',
      justifyContent: 'center',

      backgroundColor: isActive ? palette.icon.strokeLight : undefined,

      borderRadius: 64,
      // borderWidth: +isActive,
      // borderColor: palette.icon.stroke,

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
