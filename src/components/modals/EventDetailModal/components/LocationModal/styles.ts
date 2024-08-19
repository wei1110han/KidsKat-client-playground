import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 12,

    borderWidth: 1,
    borderColor: palette.text.disabled,
    borderRadius: 24,
  },
});
