import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',

    borderRadius: 24,
    borderWidth: 2,
    borderColor: palette.icon.strokeLight,

    paddingHorizontal: 24,

    height: 108,

    alignItems: 'center',
  },
  section: {
    flex: 0.5,

    gap: 8,
  },
});
