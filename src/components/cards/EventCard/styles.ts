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
      flex: 0.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    eventTypeTitle: {
      fontSize: 10,
      lineHeight: 12,
    },
    title: {
      color: palette.text.secondary,
    },
    avatarContainer: {
      alignItems: 'center',
      position: 'absolute',
      left: 8,
      top: -20,
      gap: 6,
    },
    dataContainer: {
      marginRight: 14,
    },
    iconWrapper: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    dateWrapper: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
    icon: {
      position: 'absolute',
      alignSelf: 'center',
      bottom: -12,
    },
    location: {
      marginTop: 6,
    },
  });

  return { color, styles };
};
