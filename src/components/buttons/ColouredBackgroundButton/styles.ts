import { StyleSheet } from 'react-native';

import palette from '@/themes/palettes/light.palette';
import { BaseProps, Styles } from '../types';

export const getStyles =
  (color: keyof typeof palette.colors) =>
  (props: Partial<BaseProps>): Styles =>
    StyleSheet.create({
      container: {
        backgroundColor: palette.colors[color],
        borderColor: palette.colors[color],
      },
      text: {
        color: palette.text.white,
      },
    });
