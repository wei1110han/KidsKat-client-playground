import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 0.6,
    justifyContent: 'center',
  },
  title: {
    color: palette.text.tertiary,
    textAlign: 'center',
  },
  input: {
    paddingHorizontal: 8,
    marginVertical: 16,
  },
  button: {
    alignSelf: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
});
