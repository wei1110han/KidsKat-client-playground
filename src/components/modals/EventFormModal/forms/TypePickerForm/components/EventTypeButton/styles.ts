import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderColor: palette.icon.strokeLight,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    width: '40%',
    maxWidth: 135,
    height: 135,
  },
});
