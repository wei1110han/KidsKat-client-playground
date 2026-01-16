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

export const ViewToggle = ({
  activeTab,
  viewMode,
  onToggle,
}: ViewToggleProps) => {
  const { handleToggle, buttonColor, label } = useData({
    activeTab,
    viewMode,
    onToggle,
  });
  const styles = getStyles(buttonColor);

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity onPress={handleToggle} style={styles.touchableOpacity}>
        <Typography type="footnote" style={styles.typography}>
          Show {label}
        </Typography>
      </TouchableOpacity>
    </View>
  );
};
