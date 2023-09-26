import { StyleSheet } from 'react-native';
import { Props } from './PrimaryButton';
import palette from '@/themes/palettes/light.palette';

interface Args extends Partial<Props> {
  height: number;
}

export const getStyles = (props: Args) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 14,
      paddingVertical: 10,
      backgroundColor: props.pressed ? palette.colors.black : 'transparent',
      borderRadius: 50,
      borderWidth: 1,
      borderColor: palette.colors.black,
      opacity: props.disabled ? 0.5 : 1,

      height: props.height,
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
