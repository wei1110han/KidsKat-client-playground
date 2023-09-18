// /**
//  * @format
//  */

import {AppRegistry} from 'react-native';

import {name as appName} from './app.json';

// import App from '@/App';
import Storybook from './.storybook';

AppRegistry.registerComponent(appName, () => Storybook);
