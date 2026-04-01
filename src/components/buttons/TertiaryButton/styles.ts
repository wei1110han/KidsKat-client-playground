import { StyleSheet } from 'react-native';

import palette from '@/themes/palettes/light.palette';
import { BaseProps } from '../types';

export const getStyles =
  (textColor: string = palette.text.default) =>
  (props: Partial<BaseProps>) =>
    StyleSheet.create({
      container: {
        borderWidth: 0,
      },
      text: {
        color: props.pressed ? palette.text.white : textColor,
      },
    });
