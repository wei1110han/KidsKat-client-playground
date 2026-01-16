import { useState } from 'react';
import { TABS, TAB_COLORS, TAB_ORDER } from './constants';
import { UseDataProps } from './types';
import { HomeScreenTabs } from '../../constants';
import { useAnimation } from './useAnimation';

export const useData = ({
  activeIndex: externalActiveIndex,
  onTabChange,
}: UseDataProps = {}) => {
  const [internalActiveIndex, setInternalActiveIndex] = useState<HomeScreenTabs>(
    HomeScreenTabs.AVAILABLE,
  );
  const isControlled = externalActiveIndex !== undefined;
  const activeTab = isControlled ? externalActiveIndex : internalActiveIndex;

  const { animatedStyle } = useAnimation({ activeTab });

  const handleTabPress = (tab: HomeScreenTabs) => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalActiveIndex(tab);
    }
  };

  const getIconColor = (tab: HomeScreenTabs) => {
    if (activeTab !== tab) {
      return TAB_COLORS.inactive;
    }

    const tabLabel = TABS[tab].label as keyof typeof TAB_COLORS;
    return TAB_COLORS[tabLabel];
  };

  return {
    activeTab,
    handleTabPress,
    animatedStyle,
    getIconColor,
    tabs: TABS,
    tabOrder: TAB_ORDER,
  };
};
