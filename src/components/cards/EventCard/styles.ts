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
      borderWidth: 1,
      borderColor: palette.text.secondary,
      borderRadius: 40,
      flexDirection: 'row',
      height: 108,
      padding: 38,
    },
    section: {
      flex: 0.6,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      textAlign: 'center',
      minWidth: 72,
    },
    eventTypeTitle: {
      fontSize: 10,
      lineHeight: 12,
    },
    avatarContainer: {
      marginTop: 8,
      alignItems: 'center',
      alignSelf: 'flex-start',

      width: 76,

      gap: 4,
    },
    dataContainer: {
      flex: 0.5,
      alignItems: 'flex-start',
    },

    iconWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    dateWrapper: {
      marginBottom: 4,

      flex: 1,
    },
    icon: {
      position: 'absolute',
      alignItems: 'center',
      bottom: -14,
      left: 0,
      right: 0,
    },
    location: {
      marginTop: 6,
    },
  });

  return { color, styles };
};
