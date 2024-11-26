import { Platform, StatusBar, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  logo: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',

    left: 0,
    right: 0,
    bottom: 0,
    top: Platform.OS === 'android' ? -(StatusBar.currentHeight || 0) : 0,
  },

  icon: {
    // transform: [{ scale: 1.162 }],
  },
  content: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginBottom: 80,
  },
  footer: {
    gap: 8,

    marginTop: 80,
    paddingBottom: 16,
  },
});
