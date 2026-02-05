import { Container, Typography } from '@/components';
import { FC, useCallback } from 'react';
import { FlatList } from 'react-native';
import { CardItem, EmptyState } from '../components';
import { HomeScreenTabs, ViewMode } from '../constants';
import { getStyles } from '../styles';
import { useEventsByType } from '../useEventsByType';
import { Event } from '@/bus/event';

interface Props {
  viewMode: ViewMode;
}

export const AvailableScreen: FC<Props> = ({ viewMode }) => {
  const styles = getStyles();
  const { data, title, showBadge } = useEventsByType({
    viewMode,
    type: HomeScreenTabs.AVAILABLE,
  });

  const renderItem = useCallback(
    ({ item }: { item: Event.Item }) => {
      return (
        <CardItem
          onPress={() => {}}
          item={item}
          variant={viewMode}
          showBadge={showBadge}
          type={HomeScreenTabs.AVAILABLE}
        />
      );
    },
    [showBadge, viewMode],
  );

  return (
    <Container gap="none" style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <Typography type="smallTitle" color="default" style={styles.title}>
            {title}
          </Typography>
        }
        ListEmptyComponent={
          <EmptyState
            viewMode={viewMode}
            activeTab={HomeScreenTabs.AVAILABLE}
          />
        }
      />
    </Container>
  );
};
