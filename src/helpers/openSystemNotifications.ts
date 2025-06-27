import { Platform, Linking } from 'react-native';
import notifee from '@notifee/react-native';

export const openSystemNotifications = () => {
  if (Platform.OS === 'ios') {
    Linking.openURL('app-settings:');
  } else {
    notifee.openNotificationSettings();
  }
};
