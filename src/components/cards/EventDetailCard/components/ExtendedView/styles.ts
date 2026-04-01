import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    paddingRight: 16,
    gap: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowsWrapper: {
    paddingLeft: 10,
    gap: 20,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
    minWidth: 54,
  },
  shrink: {
    flexShrink: 1,
  },
  field: {
    flexDirection: 'row',
    gap: 8,
  },
  fieldIcon: {
    height: 24,
    justifyContent: 'center',
  },
});
