import { useMemo } from 'react';
import { HomeScreenTabs, ViewMode } from '../../constants';
import { TABS, TAB_COLORS } from '../constants';

interface UseDataProps {
  activeTab: HomeScreenTabs;
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
}

export const useData = ({ activeTab, viewMode, onToggle }: UseDataProps) => {
  const handleToggle = () => {
    const newMode =
      viewMode === ViewMode.Mine ? ViewMode.Friends : ViewMode.Mine;
    onToggle(newMode);
  };

  const label = viewMode === ViewMode.Mine ? ViewMode.Friends : ViewMode.Mine;

  const buttonColor = useMemo(() => {
    const tabLabel = TABS[activeTab]?.label as keyof typeof TAB_COLORS;
    return TAB_COLORS[tabLabel] || TAB_COLORS.inactive;
  }, [activeTab]);

  return {
    viewMode,
    handleToggle,
    buttonColor,
    label,
  };
};
