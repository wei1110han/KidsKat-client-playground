import { Fonts } from '@/themes';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    content: {
      flex: 1,
      width,
      alignItems: 'center',
      justifyContent: 'space-evenly',
    },
    chat: {
      paddingVertical: 18,
      width: 311,
    },
    footer: {
      height: 80,
      justifyContent: 'center',
      paddingHorizontal: 16,
    },
    eventBlock: {
      height: 120,
      justifyContent: 'center',
      alignItems: 'center',
    },
    eventBlockRow: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-evenly',
    },
    eventBlockItems: {
      alignItems: 'center',
    },
    eventText: {
      marginTop: 12.5,
    },
    openHouseColor: {
      color: palette.colors.orange,
    },
    headingToColor: {
      color: palette.colors.yellow,
    },
    message: {
      fontFamily: Fonts.poorStoryRegular,
      lineHeight: 22.4,
      fontWeight: '400',
    },
    textCenter: {
      textAlign: 'center',
    },
  });
