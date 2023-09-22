import { StyleSheet } from 'react-native';
import { Props } from './Tag';
import palette from '@/themes/palettes/light.palette';
import { Fonts } from '@/themes';

export const getStyles = ({ isActive, disabled }: Partial<Props>) =>
  StyleSheet.create({
    wrapper: {
      backgroundColor: disabled
        ? palette.background.disabled
        : isActive
        ? palette.colors.black
        : palette.icon.stroke,
      borderRadius: 24,
    },
    text: {
      color: isActive || disabled ? palette.text.white : palette.text.default,
      fontFamily: Fonts.regular,
      fontWeight: '600',
      fontSize: 13,
    },
  });
