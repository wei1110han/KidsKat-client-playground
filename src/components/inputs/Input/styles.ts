import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';
import { Props } from './Input';
import { getBorderColor } from '../../helpers';

export const getStyles = (props: Partial<Props>) => {
  const borderColor = getBorderColor(props);

  return StyleSheet.create({
    inputContainer: {
      paddingHorizontal: 16,
      height: 44,
      borderRadius: 50,
      borderWidth: 1,
      borderColor,

      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    input: {
      fontSize: 14,
      color: palette.text.default,
      textAlignVertical: 'center',
      includeFontPadding: false,
      paddingVertical: 0,
      flex: 1,
    },
    error: {
      marginHorizontal: 16,

      color: palette.system.error,
      fontSize: 11,
      lineHeight: 16,
      height: 18,
    },
    linkText: {
      textDecorationLine: 'underline',
    },
  });
};
