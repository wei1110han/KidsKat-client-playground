import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    height: '100%',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,

    marginBottom: 40,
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
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,

    height: 40,

    marginTop: 16,
  },
  footer: {
    paddingVertical: 16,
  },
  centerText: {
    textAlign: 'center',
  },
});
