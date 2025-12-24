/**
 * @format
 */

import { AppRegistry, LogBox } from 'react-native';

import { name as appName } from './app.json';

import { App } from '@/App';
import { notificationListenerService } from '@/services/notifications/listener';
import { getMessaging } from '@react-native-firebase/messaging';

LogBox.ignoreLogs(['Require cycle:', 'Deprecation warning: value provided']);

getMessaging().setBackgroundMessageHandler(
  notificationListenerService.backgroundListener,
);

AppRegistry.registerComponent(appName, () => App);
