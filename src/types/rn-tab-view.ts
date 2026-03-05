import { TabBarProps, TabViewProps } from 'react-native-tab-view';

type TabRoute = { key: string; title: string };

export type RNTabBarProps = Omit<
  TabBarProps<TabRoute>,
  'style' | 'layout' | 'position'
> &
  Partial<Pick<TabBarProps<TabRoute>, 'layout' | 'position'>>;

export type RNTabViewProps = TabViewProps<TabRoute>;
