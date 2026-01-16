import { Container, Loader, Typography } from '@/components';
import { FC } from 'react';
import { View } from 'react-native';
import { EmptyState } from '../components';
import { HomeScreenTabs, ViewMode } from '../constants';
import { FriendSlotCard, SlotsList, UserSlotCard } from './components';
import { getStyles } from './styles';
import { useData } from './useData';

interface AvailableScreenProps {
  viewMode: ViewMode;
  activeTab: HomeScreenTabs;
}

export const AvailableScreen: FC<AvailableScreenProps> = ({
  viewMode,
  activeTab,
}) => {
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
        <EmptyState viewMode={viewMode} activeTab={activeTab} />
      ) : (
        <View style={styles.listContainer}>
          <SlotsList
            data={isFriendsViewMode ? friendSlots : userSlots}
            onSlotPress={handleSlotPress}
            CardComponent={isFriendsViewMode ? FriendSlotCard : UserSlotCard}
          />
        </View>
      )}
    </Container>
  );
};
