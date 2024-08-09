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
        : palette.background.lightBlue,
      borderRadius: 24,

      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      color: isActive || disabled ? palette.text.white : palette.colors.blue,
      fontFamily: Fonts.medium,
      fontWeight: '600',
      fontSize: 13,

      marginHorizontal: 16,
    },
    smallText: {
      fontFamily: Fonts.regular,
      fontWeight: '400',
      fontSize: 11,
    },
  });
