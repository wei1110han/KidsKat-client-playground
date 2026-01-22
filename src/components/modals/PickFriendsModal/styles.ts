import { StyleSheet } from 'react-native';

interface Args {
  height: number;
  title?: string;
}

export const getStyles = ({ height, title }: Args) =>
  StyleSheet.create({
    modalContent: {
      // 60% of the current screen height
      height: (height * 60) / 100,
    },
    tabBar: {
      marginHorizontal: 32,
      marginBottom: 16,
      display: title ? 'none' : 'flex',
    },
  });
