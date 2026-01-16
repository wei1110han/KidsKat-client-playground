import { TabBarProps, TabViewProps } from 'react-native-tab-view';

type TabRoute = { key: string; title: string };

export interface RNTabBarProps extends TabBarProps<TabRoute> {}

export interface RNTabViewProps extends TabViewProps<TabRoute> {}
