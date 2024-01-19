import { EVENT_COLORS, Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  type: Event.Types;
  isNotReacted: boolean;
}

export const getStyles = ({ type, isNotReacted }: Args) => {
  const color = EVENT_COLORS[isNotReacted ? 'NOT_ACCEPTED' : type];

  const styles = StyleSheet.create({
    wrapper: {
      borderWidth: 2,
      borderColor: isNotReacted ? palette.icon.stroke : palette.border.dark,
      borderRadius: 12,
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
      fontSize: 13,
    },
    icon: {
      padding: 12,
      flex: 1,
    },

    avatar: {
      alignSelf: 'flex-end',
      transform: [{ translateY: -8 }],
    },
    footer: {
      justifyContent: 'space-between',
      flex: 1,
    },
    childName: {
      paddingRight: 48,
    },
  });

  return { styles };
};
