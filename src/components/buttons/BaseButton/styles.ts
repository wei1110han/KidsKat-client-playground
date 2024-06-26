import { StyleSheet } from 'react-native';
import { Props } from './BaseButton';
import palette from '@/themes/palettes/light.palette';
import { SIZES } from '../constants';

interface Args extends Partial<Props> {
  height: number;
  getStyles: Props['getStyles'];
}

export const getStyles = (props: Args) => {
  const styles = props.getStyles(props);

  return StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 50,
      borderWidth: 1,

      opacity: props.disabled ? 0.5 : 1,
      height: props.height,
      ...styles.container,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,

      // width: '100%',
      flex: 1,
    },
    text: {
      fontSize: SIZES.small === props.height ? 12 : 14,
      fontWeight: '600',

      opacity: props.disabled ? 0.8 : 1,
      color: props.pressed ? palette.text.white : palette.text.default,
      ...styles.text,
    },
  });
};
