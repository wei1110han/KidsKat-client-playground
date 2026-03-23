import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    height: '100%',
  },
  content: {
    flex: 1,
  },
  options: {
    gap: 16,
    marginBottom: 52,
  },
  button: {
    marginBottom: 32,
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOut: {
    marginLeft: 16,
  },
  version: {
    textAlign: 'center',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
});
