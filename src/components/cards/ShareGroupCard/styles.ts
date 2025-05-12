import { StyleSheet } from 'react-native';
import palette from '@/themes/palettes/light.palette';

export const styles = StyleSheet.create({
  container: {
    gap: 8,
    height: 178,
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderRadius: 30,
    borderColor: palette.icon.strokeLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupDescription: {
    width: 205,
    marginLeft: 25,
  },
  button: {
    width: '80%',
    marginTop: 12,
  },
});
