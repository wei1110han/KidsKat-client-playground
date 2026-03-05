import { StyleSheet } from 'react-native';

interface Args {
  height: number;
}

export const getStyles = ({ height }: Args) =>
  StyleSheet.create({
    modalContent: {
      // 60% of the current screen height
      height: (height * 60) / 100,
    },
    tabBar: {
      flex: 1,
      marginRight: 12,
    },
  });
