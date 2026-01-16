import palette from '@/themes/palettes/light.palette';
import { useMemo } from 'react';
import { HomeScreenTabs, ViewMode } from '../../constants';
import { TABS } from '../TabBar/constants';
import { TOGGLE_MAP } from './constans';

interface UseDataProps {
  activeTab: HomeScreenTabs;
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
}

export const useData = ({ activeTab, viewMode, onToggle }: UseDataProps) => {
  const handleToggle = () => {
    const newMode = TOGGLE_MAP[viewMode];
    onToggle(newMode);
  };

  const label = useMemo(() => TOGGLE_MAP[viewMode], [viewMode]);

  const currentTabColor = useMemo(() => {
    const tabLabel = TABS[activeTab]?.label;
    return (tabLabel as keyof typeof palette.text) || palette.text.secondary;
  }, [activeTab]);

  return {
    viewMode,
    handleToggle,
    currentTabColor,
    label,
  };
};
