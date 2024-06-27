import { StyleSheet } from 'react-native';
import palette from '@/themes/palettes/light.palette';
import { BaseProps, Styles } from '../types';

export const getStyles = (props: Partial<BaseProps>): Styles =>
  StyleSheet.create({
    container: {
      borderColor: palette.text.disabled,
      opacity: 1,
    },

    text: {
      color: props.pressed ? palette.text.white : palette.text.default,
      opacity: props.disabled ? 0.5 : 1,
    },
  });
