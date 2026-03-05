import { Typography } from '@/components';
import { FC } from 'react';
import { TouchableOpacity } from 'react-native';
import { HomeScreenTabs, ViewMode } from '@/types';
import { getStyles } from './styles';
import { useData } from './useData';
import { HIT_SLOP } from '@/constants';

interface Props {
  activeTab: HomeScreenTabs;
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
}

export const ViewToggle: FC<Props> = ({ activeTab, viewMode, onToggle }) => {
  const { handleToggle, buttonColor, label } = useData({
    activeTab,
    viewMode,
    onToggle,
  });

  const styles = getStyles(buttonColor);

  return (
    <TouchableOpacity
      onPress={handleToggle}
      style={styles.touchableOpacity}
      hitSlop={HIT_SLOP}>
      <Typography type="footnote" style={styles.typography}>
        Show {label}
      </Typography>
    </TouchableOpacity>
  );
};
