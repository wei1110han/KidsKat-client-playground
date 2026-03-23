import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    marginTop: 16,
  },
  container: {
    gap: 16,
  },
  divider: {
    borderLeftColor: palette.icon.stroke,
    borderLeftWidth: 1,

    marginHorizontal: 4,
    marginVertical: -4,
  },
  others: {
    alignItems: 'center',

    gap: 6,
    marginTop: 2,
  },
  circle: {
    height: 38,
    width: 38,
    borderRadius: 44,

    alignItems: 'center',
    justifyContent: 'center',
  },
});
