import { StyleSheet } from 'react-native';
import { Props } from './Button';
import palette from '@/themes/palettes/light.palette';

export const getStyles = (props: Partial<Props>) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      paddingHorizontal: 14,
      paddingVertical: 10,
      backgroundColor: props.pressed ? palette.colors.black : 'transparent',
      borderRadius: 50,
      borderWidth: 1,
      borderColor: palette.colors.black,
      opacity: props.disabled ? 0.8 : 1,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      color: 'red',
      gap: 8,
    },
    text: {
      color: props.pressed ? palette.text.white : palette.text.default,
      fontSize: 14,
      fontWeight: '600',
    },
  });
