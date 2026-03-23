import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = (height: number) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    icons: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginRight: 16,
    },
    list: {
      flex: 1,
    },
    listContainer: {
      gap: 8,
      paddingHorizontal: 16,
    },
    empty: {
      paddingTop: 40,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 12,
    },
    emptySubTitle: {
      textAlign: 'center',
    },
    emptyIcon: {
      marginTop: 25,
    },
    emptyButtons: {
      width: '85%',
      borderRadius: 30,
      borderWidth: 1,
      borderColor: palette.border.default,
      paddingHorizontal: 28,
      paddingVertical: 32,
    },
    footer: {
      marginBottom: 16,
      marginTop: 16,
    },
    hasContent: {
      marginBottom: 16,
    },
    hasNoContent: {
      margin: 0,
    },
    itemOffset: {
      flex: 1,
      paddingBottom: 8,
    },
    itemContent: {
      marginBottom: 8,
    },
    icon: {
      alignSelf: 'center',
      marginBottom: 24,
    },
    tip: {
      marginHorizontal: 16,
      marginBottom: 12,
    },
    title: {
      marginBottom: 36,
    },
    iconIndent: {
      marginRight: -6,
    },
  });
