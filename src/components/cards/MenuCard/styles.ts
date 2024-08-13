import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    borderWidth: 1,
    borderRadius: 48,
    borderColor: palette.icon.stroke,

    padding: 16,
  },
  title: {
    flex: 1,
  },
});
