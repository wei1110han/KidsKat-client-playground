import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: palette.background.default,
  },
  title: {
    marginTop: 32,
    textAlign: 'center',
  },
  container: {
    flex: 1,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  text: {
    marginTop: 72,
    gap: 16,
    alignItems: 'center',
  },
  footer: {
    gap: 8,
    marginVertical: 16,
  },
  textCenter: {
    textAlign: 'center',
  },
  underlineText: {
    textDecorationLine: 'underline',
  },
});
