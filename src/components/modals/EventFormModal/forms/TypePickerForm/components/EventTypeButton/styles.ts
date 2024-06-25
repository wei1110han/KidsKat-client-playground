import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderColor: palette.text.secondary,
    borderRadius: 40,

    paddingHorizontal: 12,
    paddingVertical: 32,

    alignItems: 'center',
    gap: 10,
  },
  plate: {
    width: '100%',
    alignItems: 'center',

    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
});
