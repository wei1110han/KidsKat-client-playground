import { StyleSheet } from 'react-native';
import palette from '@/themes/palettes/light.palette';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  avoiding: {
    height: '100%',
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },

  footer: {
    gap: 8,

    paddingVertical: 16,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 0.5,
  },
  full: {
    flex: 1,
  },
  avatar: {
    marginBottom: 32,
    marginVertical: 32,
    alignItems: 'center',
  },
  labels: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 5,
  },
  meWrapper: {
    borderRadius: 24,
    paddingHorizontal: 5,
    backgroundColor: palette.colors.yellow,
  },
  subscriptionKeeperWrapper: {
    borderRadius: 24,
    paddingHorizontal: 5,
    backgroundColor: palette.colors.pink,
  },
});
