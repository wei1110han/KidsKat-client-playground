import { StyleSheet } from 'react-native';
import { Props } from './Group';
import palette from '@/themes/palettes/light.palette';
import { Fonts } from '@/themes';

export const getStyles = ({ isActive, disabled }: Partial<Props>) =>
  StyleSheet.create({
    wrapper: {
      backgroundColor: disabled
        ? palette.background.disabled
        : isActive
        ? palette.colors.black
        : palette.background.lightYellow,
      borderRadius: 24,

      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      color: isActive || disabled ? palette.text.white : palette.text.default,
      fontFamily: Fonts.medium,
      fontWeight: '600',
      fontSize: 13,
      lineHeight: 18,
      marginHorizontal: 16,
    },
    smallText: {
      fontFamily: Fonts.regular,
      fontWeight: '400',
      fontSize: 11,
    },
  });
