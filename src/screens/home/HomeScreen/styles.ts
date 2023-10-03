import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  emptyAnnouncement: {
    flex: 0.5,

    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  emptyScheduled: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 360,
  },
  list: {
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,

    flex: 1,
  },
  secondColumn: {
    marginLeft: '2%',
  },
});
