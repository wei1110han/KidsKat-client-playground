import { SvgProps } from 'react-native-svg';
import { HomeScreenTabs } from '../../constants';

export interface TabBarProps {
  activeIndex?: HomeScreenTabs;
  onTabChange?: (tab: HomeScreenTabs) => void;
}

export interface TabConfig {
  label: string;
  icon: React.FC<SvgProps>;
}

export interface TabIconProps {
  focused: boolean;
}

export interface UseDataProps {
  activeIndex?: HomeScreenTabs;
  onTabChange?: (tab: HomeScreenTabs) => void;
}
