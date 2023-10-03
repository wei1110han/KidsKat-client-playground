import { Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

const COLORS = {
  'heading-to': palette.colors.yellow,
  'open-house': palette.colors.orange,
  invite: palette.colors.blue,
};

export const getStyles = (type: Event.EventTypes) => {
  const color = COLORS[type];

  const styles = StyleSheet.create({
    wrapper: {
      borderWidth: 1,
      borderColor: palette.icon.strokeLight,
      borderRadius: 24,
      borderBottomRightRadius: 0,

      padding: 16,
    },
    tag: {
      position: 'absolute',
      top: -9,
      right: 24,

      paddingHorizontal: 4,
      paddingVertical: 2,

      borderRadius: 24,

      backgroundColor: palette.colors.black,
    },
    header: {
      flexDirection: 'row',
      gap: 12,
    },
    titles: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    title: {
      color,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  });

  return { color, styles };
};
