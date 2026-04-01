import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: palette.background.default,
    borderColor: palette.border.light,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 56,
  },
  text: {
    flexShrink: 1,
  },
});
