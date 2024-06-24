import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  content: {
    borderWidth: 1,
    borderColor: palette.text.disabled,

    padding: 10,

    borderRadius: 20,
    borderTopLeftRadius: 0,
    minHeight: 74,

    justifyContent: 'center',
  },
});
