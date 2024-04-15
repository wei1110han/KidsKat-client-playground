import { StyleSheet } from 'react-native';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

export default Styles = StyleSheet.create({
  headerStyles: {
    backgroundColor: '#fff',
    height: 100,
    marginTop: (Platform.OS === 'ios') ? 20 : Constants.statusBarHeight +100
  }
})
