import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';
import { Props } from './Input';
import { getBorderColor } from '../../helpers';

export const getStyles = (props: Partial<Props>) => {
  const borderColor = getBorderColor(props);

  return StyleSheet.create({
    inputContainer: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: palette.background.default,
      borderRadius: 50,
      borderWidth: 1,
      borderColor,
    },
    input: {
      fontSize: 14,
      color: palette.text.default,
    },
    error: {
      marginHorizontal: 16,
      marginVertical: 4,
      color: palette.system.error,
      fontSize: 11,
      lineHeight: 16,
    },
  });
};
