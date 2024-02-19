import { EVENT_COLORS, Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  type: Event.Types;
  isNotReacted: boolean;
}

export const getStyles = ({ isNotReacted, type }: Args) => {
  const color = isNotReacted ? palette.text.tertiary : EVENT_COLORS[type];

  const styles = StyleSheet.create({
    wrapper: {
      borderWidth: 2,
      borderColor: palette.icon.strokeLight,
      borderRadius: 24,
      borderBottomRightRadius: 0,

      padding: 16,

      flexDirection: 'row',

      height: 108,
    },
    section: {
      flex: 0.5,
      justifyContent: 'center',
      gap: 8,
    },
    eventType: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 8,
    },
    eventTypeTitle: {
      fontSize: 10,
      lineHeight: 12,
    },
    title: {
      color,
    },
  });

  return { color, styles };
};
