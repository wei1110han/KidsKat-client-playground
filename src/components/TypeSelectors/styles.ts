import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderColor: palette.icon.stroke,
    borderWidth: 1,
    borderRadius: 24,

    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,

    padding: 4,
  },
});
