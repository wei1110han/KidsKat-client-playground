import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  logo: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',

    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
  content: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginBottom: 80,
  },
  footer: {
    gap: 8,

    marginTop: 80,
    paddingBottom: 16,
  },
});
