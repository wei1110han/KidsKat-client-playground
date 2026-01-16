import { Typography } from '@/components';
import { FC } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { HomeScreenTabs, ViewMode } from '../../constants';
import { getStyles } from './styles';
import { useData } from './useData';

interface ViewToggleProps {
  activeTab: HomeScreenTabs;
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
}

export const ViewToggle: FC<ViewToggleProps> = ({
  activeTab,
  viewMode,
  onToggle,
}) => {
  const { handleToggle, currentTabColor, label } = useData({
    activeTab,
    viewMode,
    onToggle,
  });
  const styles = getStyles();

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        onPress={handleToggle}
        style={styles.touchableOpacity}
        activeOpacity={0.6}>
        <Typography type="footnote" color={currentTabColor}>
          Show {label}
        </Typography>
      </TouchableOpacity>
    </View>
  );
};
