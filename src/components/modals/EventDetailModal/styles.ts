import { Platform } from 'react-native';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    minHeight: 320,
  },
  children: {
    marginVertical: 16,
    marginTop: 36,

    minHeight: 80,
  },
  list: {
    marginTop: 24,
  },
  listContainer: {
    gap: 16,
  },
  footer: {
    marginVertical: 16,
    marginBottom: Platform.OS === 'ios' ? 16 : 32,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 1,
  },
  note: {
    flex: 1,
  },
  noteWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 28,
  },

  endedWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
});
