import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';
import { Props } from './PhoneInput';

const getBorderColor = (props: Partial<Props>) => {
  if (props.editable === false) {
    return palette.icon.stroke;
  }

  if (props.error) {
    return palette.system.error;
  }

  return palette.text.hints;
};

export const getStyles = (props: Partial<Props>) => {
  const borderColor = getBorderColor(props);

  return StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      gap: 8,
    },
    countryCode: {
      backgroundColor: palette.background.light,

      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,

      paddingHorizontal: 16,
      paddingVertical: 12,

      borderRadius: 50,
      borderWidth: 1,
      borderColor,
    },
    input: {
      flex: 1,

      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: palette.background.default,
      borderRadius: 50,
      borderWidth: 1,
      borderColor,
    },
    error: {
      marginHorizontal: 16,
      marginVertical: 4,
      color: palette.system.error,
      fontSize: 11,
      lineHeight: 16,
    },
    select: {
      overflow: 'hidden',
    },
    options: {
      height: 280,

      justifyContent: 'space-between',

      borderRadius: 24,
      borderWidth: 1,
      borderColor,
    },
    option: {
      borderBottomWidth: 1,
      borderColor,

      flex: 0.2,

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
