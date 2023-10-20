import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    marginTop: 16,
  },
  container: {
    gap: 8,
  },
  divider: {
    borderLeftColor: palette.icon.stroke,
    borderLeftWidth: 1,

    marginHorizontal: 4,
    marginVertical: -4,
  },
});
