import { getBorderColor } from '@/components/helpers';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  editable?: boolean;
  error?: string;
}

export const getStyles = ({ editable, error }: Args) => {
  const borderColor = getBorderColor({ editable, error });

  return StyleSheet.create({
    field: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',

      paddingHorizontal: 16,
      height: 48,

      borderRadius: 24,
      borderWidth: 1,
      borderColor,

      gap: 8,
    },
    error: {
      marginHorizontal: 16,
      marginVertical: 4,
      color: palette.system.error,
      fontSize: 11,
      lineHeight: 16,
    },
    dropdown: {
      overflow: 'hidden',
    },
    content: {
      borderRadius: 24,
      borderWidth: 1,
      borderColor,
    },

    option: {
      paddingHorizontal: 16,
      paddingVertical: 8,

      borderBottomColor: borderColor,
      borderBottomWidth: 1,
    },
    lastOption: {
      borderBottomWidth: 0,
    },

    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    circle: {
      height: 40,
      width: 40,

      borderRadius: 40,

      alignItems: 'center',
      justifyContent: 'center',
    },

    active: {
      backgroundColor: palette.colors.black,
    },
  });
};
