import { Platform, StyleSheet } from 'react-native';
import { getBorderColor } from '../../helpers';
import { Fonts } from '@/themes';
import palette from '@/themes/palettes/light.palette';

interface Props {
  editable?: boolean;
  error?: string;
}

const androidCentralizer = {
  paddingTop: 8,
  paddingBottom: 0,
  paddingLeft: 16,
};

export const getStyles = (props: Props) => {
  const borderColor = getBorderColor(props);

  return StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      gap: 8,
    },
    cell: {
      height: 64,
      width: 230,

      borderWidth: 1,
      borderRadius: 24,
      borderColor,

      alignItems: 'center',
      justifyContent: 'center',
    },
    input: {
      ...(Platform.OS === 'android' && androidCentralizer),

      fontSize: 20,
      fontFamily: Fonts.regular,
      fontWeight: '600',

      textAlignVertical: 'center',
      color: palette.text.default,
    },

    error: {
      marginHorizontal: 16,
      marginVertical: 4,
      color: palette.system.error,
      fontSize: 11,
      lineHeight: 16,
      textAlign: 'center',
    },
  });
};
