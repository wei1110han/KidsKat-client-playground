import { StyleSheet } from 'react-native';

import palette from '@/themes/palettes/light.palette';
import { BaseProps } from '../types';

export const getStyles = (props: Partial<BaseProps>) =>
  StyleSheet.create({
    container: {
      borderWidth: 0,
    },

    text: {
      color: props.pressed ? palette.text.white : palette.text.default,
    },
  });
