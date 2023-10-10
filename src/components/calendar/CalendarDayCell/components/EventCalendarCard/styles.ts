import { Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Props {
  type: Event.EventTypes;
}

const COLORS = {
  'heading-to': palette.colors.yellow,
  'open-house': palette.colors.orange,
  invite: palette.colors.blue,
};

export const getStyles = ({ type }: Props) =>
  StyleSheet.create({
    wrapper: {
      height: 15,
      borderRadius: 28,
      backgroundColor: COLORS[type],
      width: '100%',

      alignItems: 'flex-end',
      justifyContent: 'center',

      paddingHorizontal: 5,
    },
  });
