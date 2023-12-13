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
  select: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,

    height: 40,

    marginTop: 16,
    marginBottom: 32,
  },
  footer: { marginTop: 8 },
});
