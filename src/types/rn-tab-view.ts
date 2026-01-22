import { TabBarProps, TabViewProps } from 'react-native-tab-view';

type TabRoute = { key: string; title: string };

export interface RNTabBarProps extends Omit<TabBarProps<TabRoute>, 'style'> {}

export interface RNTabViewProps extends TabViewProps<TabRoute> {}
