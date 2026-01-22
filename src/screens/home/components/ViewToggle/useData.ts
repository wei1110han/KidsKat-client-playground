import { useMemo } from 'react';
import { HomeScreenTabs, ViewMode } from '../../constants';
import { EVENT_COLORS } from '@/bus/event';

interface Args {
  activeTab: HomeScreenTabs;
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
}

export const useData = ({ activeTab, viewMode, onToggle }: Args) => {
  const handleToggle = () => {
    const newMode =
      viewMode === ViewMode.Mine ? ViewMode.Friends : ViewMode.Mine;
    onToggle(newMode);
  };

  const label = viewMode === ViewMode.Mine ? ViewMode.Friends : ViewMode.Mine;

  const buttonColor = useMemo(() => {
    return EVENT_COLORS[activeTab] || EVENT_COLORS.INACTIVE;
  }, [activeTab]);

  return {
    viewMode,
    handleToggle,
    buttonColor,
    label,
  };
};
