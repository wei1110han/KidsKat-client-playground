import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderColor: palette.background.disabled,

    borderRadius: 30,

    height: 48,

    flex: 0.35,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
