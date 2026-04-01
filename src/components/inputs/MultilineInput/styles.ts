import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';
import { Props } from './MultilineInput';
import { getBorderColor } from '../../helpers';

const MAX_HEIGHT = 120;

export const getStyles = (props: Partial<Props>) => {
  const borderColor = getBorderColor(props);
  const maxHeight = props.editable ? MAX_HEIGHT : undefined;

  return StyleSheet.create({
    inputContainer: {
      paddingHorizontal: 16,
      minHeight: 44,
      maxHeight,
      borderRadius: 24,

      borderWidth: 1,
      borderColor,

      flexDirection: 'row',
      gap: 8,
      paddingVertical: 7,
    },
    input: {
      maxHeight,

      fontSize: 14,
      color: palette.text.default,

      flex: 1,

      paddingBottom: 7,
      textAlignVertical: 'top',
    },
    error: {
      marginHorizontal: 16,
      marginVertical: 4,
      color: palette.system.error,
      fontSize: 11,
      lineHeight: 16,
    },
    placeholder: {
      color: palette.text.hints,
    },
  });
};
