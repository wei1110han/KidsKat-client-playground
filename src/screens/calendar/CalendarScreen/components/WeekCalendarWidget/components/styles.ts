import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  isActive: boolean;
  disabled: boolean;
  size?: number;
}

export const getStyles = ({ isActive, disabled, size = 46 }: Args) =>
  StyleSheet.create({
    wrapper: {
      height: size,
      width: size,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: isActive ? palette.icon.strokeLight : undefined,
      borderRadius: size / 2,
      opacity: disabled ? 0.5 : 1,
    },
    dot: {
      backgroundColor: palette.text.hints,
      height: 6,
      width: 6,
      borderRadius: 8,
      position: 'absolute',
      bottom: 2,
    },
    dateTitle: {
      lineHeight: 12,
    },
  });
