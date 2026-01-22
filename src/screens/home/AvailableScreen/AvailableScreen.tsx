import { Container, Loader, Typography } from '@/components';
import { FC } from 'react';
import { View } from 'react-native';
import { EmptyState } from '../components';
import { HomeScreenTabs, ViewMode } from '../constants';
import { SlotsList } from './components';
import { getStyles } from './styles';
import { useData } from './useData';

interface Props {
  viewMode: ViewMode;
}

export const AvailableScreen: FC<Props> = ({ viewMode }) => {
  const styles = getStyles();
  const {
    friendSlots,
    userSlots,
    isEmpty,
    isLoading,
    isFriendsViewMode,
    title,
    handleSlotPress,
  } = useData({ viewMode });

  if (isLoading) {
    return (
      <Container gap="small" style={styles.container}>
        <View style={styles.titleContainer}>
          <Typography type="smallTitle" color="default">
            {title}
          </Typography>
        </View>
        <View style={styles.loadingContainer}>
          <Loader visible={isLoading} />
        </View>
      </Container>
    );
  }

  return (
    <Container gap="small" style={styles.container}>
      <View style={styles.titleContainer}>
        <Typography type="smallTitle" color="default">
          {title}
        </Typography>
      </View>

      {isEmpty ? (
        <EmptyState viewMode={viewMode} activeTab={HomeScreenTabs.AVAILABLE} />
      ) : (
        <View style={styles.listContainer}>
          <SlotsList
            data={isFriendsViewMode ? friendSlots : userSlots}
            onSlotPress={handleSlotPress}
            variant={viewMode}
          />
        </View>
      )}
    </Container>
  );
};
