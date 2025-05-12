import { getBorderColor } from '@/components/helpers';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () => {
  return StyleSheet.create({
    fieldWrapper: {
      borderRadius: 36,
      borderWidth: 1,
      borderColor: palette.icon.stroke,
      height: 56,
    },
    field: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',

      paddingHorizontal: 16,

      gap: 8,

      height: 56,
    },

    arrow: {
      width: 40,
      justifyContent: 'center',
      alignItems: 'center',
    },

    dropdown: {
      overflow: 'hidden',
    },
    options: {
      gap: 8,
      marginTop: 8,

      marginHorizontal: -16,
    },

    content: {
      flex: 1,
    },

    labels: {
      flexDirection: 'row',
      gap: 4,
    },

    // option: {
    //   paddingHorizontal: 16,
    //   paddingVertical: 8,

    //   borderColor: palette.icon.stroke,

    //   borderBottomWidth: 1,
    // },
    // lastOption: {
    //   borderBottomWidth: 0,
    // },

    // button: {
    //   flexDirection: 'row',
    //   alignItems: 'center',
    //   justifyContent: 'space-between',
    // },

    // circle: {
    //   height: 40,
    //   width: 40,

    //   borderRadius: 40,

    //   alignItems: 'center',
    //   justifyContent: 'center',
    // },

    // active: {
    //   backgroundColor: palette.colors.black,
    // },
  });
};
