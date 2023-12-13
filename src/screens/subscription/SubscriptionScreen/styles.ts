import { Platform, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingBottom: Platform.OS === 'android' ? 16 : 0,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  icon: {
    marginTop: 40,
  },
  subscription: {
    alignItems: 'center',
    gap: 16,
    marginTop: 40,
  },
  footer: { marginTop: 8 },
});
