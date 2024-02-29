import { EVENT_COLORS, Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  isNotReacted: boolean;
}

export const getStyles = ({ isNotReacted }: Args) => {
  const styles = StyleSheet.create({
    wrapper: {
      borderWidth: 2,
      borderColor: isNotReacted ? palette.icon.stroke : palette.border.dark,
      borderRadius: 12,
      borderBottomRightRadius: 0,

      height: 152,
      width: '48.8%',

      justifyContent: 'space-between',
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

      padding: 12,
      paddingBottom: 0,
    },
    time: {
      marginTop: 5,
      marginBottom: 5,

      paddingLeft: 12,
      paddingRight: 0,

      height: 20,
      // fontSize: 13,
    },

    avatar: {
      alignSelf: 'flex-end',
      transform: [{ translateY: -8 }],
    },
    footer: {
      justifyContent: 'space-between',
      flex: 1,

      padding: 12,
      paddingTop: 0,
    },
    childName: {
      paddingRight: 48,
    },
  });

  return { styles };
};
