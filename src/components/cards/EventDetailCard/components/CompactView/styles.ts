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
    width: 75,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    paddingVertical: 22,
    paddingRight: 16,
    gap: 16,
  },
  nameTitle: {
    flexDirection: 'row',
  },
  shrink: {
    flexShrink: 1,
  },
  note: {
    marginLeft: 8,
  },
});
