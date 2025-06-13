import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  tooltipDefaultStyles: {
    left: 0,
    maxWidth: width,
    width: width,
    paddingTop: 0,
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
  },
});
