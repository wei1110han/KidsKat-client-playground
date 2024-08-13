import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderColor: palette.text.disabled,
    borderRadius: 30,

    paddingHorizontal: 16,
    paddingVertical: 14,

    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
