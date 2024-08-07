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
    marginBottom: 50,
  },
  textCenter: {
    textAlign: 'center',
  },

  underscore: {
    textDecorationLine: 'underline',
  },

  endDate: {
    marginTop: 16,
  },
  

  footer: {
    marginTop: 32,
    gap: 8,
    marginBottom: 16,
  },
});
