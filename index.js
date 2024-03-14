// /**
//  * @format
//  */

import { AppRegistry, LogBox } from 'react-native';

import { name as appName } from './app.json';

import { App } from '@/App';
// import App from './.storybook';
import { notificationListenerService } from '@/services/notifications/listener';
import messaging from '@react-native-firebase/messaging';

LogBox.ignoreLogs(['Require cycle:', 'Deprecation warning: value provided']);

messaging().setBackgroundMessageHandler(
  notificationListenerService.backgroundListener,
);

AppRegistry.registerComponent(appName, () => App);
