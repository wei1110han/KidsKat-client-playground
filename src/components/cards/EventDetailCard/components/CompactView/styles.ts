import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    gap: 24,
    alignItems: 'center',
  },
  fullStretch: {
    flex: 1,
  },
  iconWrapper: {
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    paddingVertical: 22,
    gap: 16,
  },
  nameTitle: {
    flexDirection: 'row',
  },
  name: {
    maxWidth: '50%',
  },
});
