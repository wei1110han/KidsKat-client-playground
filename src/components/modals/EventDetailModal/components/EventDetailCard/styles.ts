import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,

    borderRadius: 40,
    borderWidth: 1,
    borderColor: palette.text.hints,

    paddingHorizontal: 24,
    paddingRight: 8,

    paddingVertical: 20,
  },

  leftSection: {
    flex: 0.5,
    gap: 8,
  },
  rightSection: {
    flex: 0.55,
    gap: 8,
  },

  eventType: {
    flexDirection: 'row',
    alignItems: 'flex-end',

    gap: 4,
  },
  label: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -12,
    alignItems: 'center',
  },
});
