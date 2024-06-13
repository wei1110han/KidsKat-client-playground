import { StyleSheet, useWindowDimensions } from 'react-native';
import palette from '@/themes/palettes/light.palette';
import { BaseProps, Styles } from '../types';
import { Fonts } from '@/themes';

export const getStyles = (props: Partial<BaseProps>): Styles => {
  const { width } = useWindowDimensions();
  return StyleSheet.create({
    container: {
      display: 'flex',
      borderWidth: 0,
      width: width * 0.92,
      height: 'auto',
      textAlign: 'center',
      alignItems: 'center',
      justifyContent: 'space-between',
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
