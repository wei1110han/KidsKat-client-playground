import { StyleSheet } from 'react-native';

export const getStyles = (isActive: boolean) =>
  StyleSheet.create({
    wrapper: {
      alignItems: 'center',
      gap: 4,
    },
    guestNoteWrapper: {
      paddingVertical: 8,
      alignItems: 'center',
    },
  });
