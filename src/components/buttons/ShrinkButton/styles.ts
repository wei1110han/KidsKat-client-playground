import { StyleSheet } from 'react-native';
import palette from '@/themes/palettes/light.palette';
import { BaseProps, Styles } from '../types';
import { Fonts } from '@/themes';

export const getStyles = (props: Partial<BaseProps>): Styles => {
  return StyleSheet.create({
    container: {
      borderWidth: 0,
      paddingVertical: 6,
      height: 30,
      textAlign: 'center',
      alignItems: 'center',
      justifyContent: 'space-between',
      flex: 1,
      borderRadius: 10,
    },
    text: {
      color: palette.text.secondary,
      fontSize: 13,
      fontWeight: '400',
      fontFamily: Fonts.regular,
      marginLeft: 4,
    },
  });
};
