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
    marginTop: 16,
    marginBottom: 8,
  },
  button: {
    alignSelf: 'center',
  },
});
