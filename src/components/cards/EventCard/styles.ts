import { EVENT_COLORS, Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  type: Event.Types;
  isNotReacted: boolean;
}

export const getStyles = ({ isNotReacted, type }: Args) => {
  const color = isNotReacted ? palette.text.disabled : EVENT_COLORS[type];

  const styles = StyleSheet.create({
    wrapper: {
      borderWidth: 2,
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

      backgroundColor: palette.colors.darkOrange,
    },
    header: {
      flexDirection: 'row',
      gap: 12,
    },
    titles: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,

      flex: 1,
    },
    title: {
      color,
    },
    childName: {
      flex: 1,
    },
    timeRange: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 4,
      marginTop: 4,
    },
    reschedule: {
      marginVertical: 5,

      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    dot: {
      height: 8,
      width: 8,
      borderRadius: 8,

      backgroundColor: palette.colors.black,
    },
    rescheduleTitle: {
      textDecorationLine: 'line-through',
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    footerForNew: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',

      marginTop: 8,
    },
  });

  return { color, styles };
};
