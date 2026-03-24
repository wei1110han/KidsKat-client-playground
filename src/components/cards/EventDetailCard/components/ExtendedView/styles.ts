import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowsWrapper: {
    gap: 20,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrapper: {
    flex: 1,
    marginBottom: 24,
  },
  shrink: {
    flexShrink: 1,
  },
  heading: {
    marginBottom: 24,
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
