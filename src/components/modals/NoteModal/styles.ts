import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: palette.text.disabled,

    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
