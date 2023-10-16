import { EVENT_COLORS, Event } from '@/bus/event';

import { StyleSheet } from 'react-native';

interface Props {
  type: Event.EventTypes;
}

export const getStyles = ({ type }: Props) =>
  StyleSheet.create({
    wrapper: {
      height: 15,
      borderRadius: 28,
      backgroundColor: EVENT_COLORS[type],
      width: '100%',

      alignItems: 'flex-end',
      justifyContent: 'center',

      paddingHorizontal: 5,
    },
  });
