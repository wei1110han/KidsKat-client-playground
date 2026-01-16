import palette from '@/themes/palettes/light.palette';
import { useMemo } from 'react';
import { HomeScreenTabs } from '../../constants';
import { TAB_COLORS, TABS } from '../TabBar/constants';

interface UseDataProps {
  activeTab: HomeScreenTabs;
}

export const useData = ({ activeTab }: UseDataProps) => {
  const currentTab = useMemo(() => TABS[activeTab], [activeTab]);
  const TabIcon = currentTab.icon;
  const tabLabel = currentTab.label;

  const currentTabColor = useMemo(() => {
    const tabLabel = TABS[activeTab]?.label;

    return {
      icon: TAB_COLORS[tabLabel as keyof typeof TAB_COLORS],
      text: (tabLabel as keyof typeof palette.text) || palette.text.secondary,
    };
  }, [activeTab]);

  return {
    TabIcon,
    tabLabel,
    currentTabColor,
  };
};
