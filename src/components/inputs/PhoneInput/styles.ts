import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';
import { Props } from './PhoneInput';
import { getBorderColor } from '../../helpers';

interface Args extends Omit<Props, 'value'> {
  value: string;
}

export const getStyles = (props: Partial<Args>) => {
  const borderColor = getBorderColor(props);

  return StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      gap: 8,
    },
    countryCode: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,

      paddingHorizontal: 16,
      // paddingVertical: 12,
      height: 44,

      borderRadius: 50,
      borderWidth: 1,
      borderColor: palette.text.hints,
    },
    inputWrapper: {
      flex: 1,
    },
    input: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 50,
      borderWidth: 1,
      borderColor,
      height: 44,

      color: palette.text.default,
    },
    error: {
      marginHorizontal: 16,

      height: 18,
      color: palette.system.error,
      fontSize: 11,
      lineHeight: 16,

      textAlign: 'left',
    },
    select: {
      overflow: 'hidden',
    },
    options: {
      height: 168,

      justifyContent: 'space-between',

      borderRadius: 24,
      borderWidth: 1,
      borderColor: palette.text.hints,
    },
    option: {
      borderBottomWidth: 1,
      borderColor: palette.text.hints,

      flex: 1 / 3,

      paddingLeft: 16,
      paddingRight: 8,
    },
    touchable: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    lastOption: {
      borderBottomWidth: 0,
    },
    checkbox: {
      width: 40,
      height: 40,

      borderRadius: 40,

      backgroundColor: palette.colors.black,

      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
