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

      height: 152,
      width: '48.5%',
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
    header: {
      flexDirection: 'row',
      gap: 12,
    },
    time: {
      height: 20,
    },
    icon: {
      padding: 12,
      flex: 1,
    },

    avatar: {
      alignSelf: 'flex-end',
      transform: [{ translateY: -12 }],
    },
    footer: {
      justifyContent: 'space-between',
      flex: 1,
      marginTop: 4,
    },
  });

  return { color, styles };
};
