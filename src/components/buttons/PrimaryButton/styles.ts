import { StyleSheet } from 'react-native';

import palette from '@/themes/palettes/light.palette';
import { BaseProps, Styles } from '../types';

export const getStyles = (props: Partial<BaseProps>): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: props.pressed ? palette.colors.black : 'transparent',
      borderColor: palette.colors.black,
    },

    text: {
      color: props.pressed ? palette.text.white : palette.text.default,
    },
  });
