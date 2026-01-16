import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,
  },
  time: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    flex: 0.65,
  },
  error: {
    marginHorizontal: 16,
    marginVertical: 4,
    color: palette.system.error,
    fontSize: 11,
    lineHeight: 16,
  },
  dash: {
    backgroundColor: palette.text.default,
    height: 1,
    width: 10,
  },
});
