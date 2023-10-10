import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  field: {
    borderWidth: 1,
    borderColor: palette.background.disabled,

    borderRadius: 30,

    height: 48,

    alignItems: 'center',
    justifyContent: 'center',
  },
  picker: {
    position: 'absolute',
    top: 32,
  },
});
