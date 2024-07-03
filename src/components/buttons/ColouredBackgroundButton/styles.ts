import { StyleSheet } from 'react-native';

import palette from '@/themes/palettes/light.palette';
import { BaseProps, Styles } from '../types';
import { Fonts } from '@/themes';

export const getStyles =
  (color: keyof typeof palette.colors) =>
  (props: Partial<BaseProps>): Styles =>
    StyleSheet.create({
      container: {
        backgroundColor: palette.colors[color],
        borderColor: palette.colors[color],

        height: 'auto',
      },
      text: {
        color: palette.text.white,
        flex: 1,

        fontWeight: '700',
        fontFamily: Fonts.bold,
        fontSize: 14,

        textAlign: 'center',
      },
    });
