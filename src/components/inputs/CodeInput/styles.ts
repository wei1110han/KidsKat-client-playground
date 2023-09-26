import { StyleSheet } from 'react-native';
import { getBorderColor } from '../helpers';
import { Fonts } from '@/themes';
import palette from '@/themes/palettes/light.palette';

interface Props {
  editable?: boolean;
  error?: string;
}

export const getStyles = (props: Props) => {
  const borderColor = getBorderColor(props);

  return StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      gap: 8,
    },
    cell: {
      height: 64,
      width: 64,

      borderWidth: 1,
      borderRadius: 40,
      borderColor,

      alignItems: 'center',
      justifyContent: 'center',

      backgroundColor: palette.background.gray,
    },
    input: {
      fontSize: 20,
      fontFamily: Fonts.regular,
      fontWeight: '600',
    },
  });
};
