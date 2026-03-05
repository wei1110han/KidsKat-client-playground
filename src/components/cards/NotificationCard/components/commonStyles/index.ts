import { StyleSheet } from 'react-native';

export const commonStyles = StyleSheet.create({
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subTitle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    flex: 1,
  },
  date: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  close: {
    padding: 4,
  },
});
