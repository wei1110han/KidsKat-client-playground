import { StyleSheet } from 'react-native';
import { Props } from './Checkbox';
import palette from '@/themes/palettes/light.palette';

export const getStyles = ({ checked, disabled }: Partial<Props>) =>
  StyleSheet.create({
    wrapper: {
      height: 16,
      width: 16,

      borderWidth: +(!checked || !!disabled),
      borderColor: disabled
        ? palette.background.disabled
        : palette.colors.black,
      borderRadius: 4,

      backgroundColor:
        checked && !disabled ? palette.colors.black : 'transparent',

      justifyContent: 'center',
      alignItems: 'center',
    },
  });
