// /**
//  * @format
//  */

import { AppRegistry, LogBox } from 'react-native';

import { name as appName } from './app.json';

import { App } from '@/App';
// import App from './.storybook';

LogBox.ignoreLogs(['Require cycle:']);

AppRegistry.registerComponent(appName, () => App);
