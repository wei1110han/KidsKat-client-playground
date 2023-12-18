// /**
//  * @format
//  */

import { AppRegistry, LogBox } from 'react-native';

import { name as appName } from './app.json';

import { App } from '@/App';
// import App from './.storybook';

import { firebase } from '@react-native-firebase/app';

import { notificationListenerService } from './src/services/notifications/listener';
import messaging from '@react-native-firebase/messaging';

messaging().setBackgroundMessageHandler(
  notificationListenerService.backgroundListener,
);
messaging().onMessage(notificationListenerService.frontListener);

LogBox.ignoreLogs(['Require cycle:']);

AppRegistry.registerComponent(appName, () => App);
