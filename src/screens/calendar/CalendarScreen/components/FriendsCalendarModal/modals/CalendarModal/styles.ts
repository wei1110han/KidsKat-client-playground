import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    height: '100%',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,

    marginBottom: 28,
    paddingTop: 8,

    borderTopWidth: 1,
    borderTopColor: palette.icon.stroke,
  },
});
