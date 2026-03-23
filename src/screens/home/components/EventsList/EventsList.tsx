import { EventDetailCard, EventDetailModal, Typography } from '@/components';
import { EmptyState } from '../EmptyState';
import { FC, useCallback, useState } from 'react';
import { FlatList, ListRenderItem } from 'react-native';
import { Event } from '@/bus/event';
import { styles } from './styles';
import { useData } from './useData';
import { HomeScreenTabs, ViewMode } from '@/types';

interface Props {
  viewMode: ViewMode;
  activeTab: HomeScreenTabs;
}

export const EventsList: FC<Props> = ({ viewMode, activeTab }) => {
  const [openedEventId, setOpenedEventId] = useState<number | null>(null);

  const { data, title, showBadge, isLoading } = useData({
    viewMode,
    type: activeTab,
  });

  const renderItem: ListRenderItem<Event.Detail> = useCallback(
    ({ item }) => (
      <EventDetailCard
        event={item}
        isMine={showBadge}
        style={styles.card}
        onPress={() => setOpenedEventId(item.id)}
      />
    ),
    [showBadge],
  );

  return (
    <>
      <FlatList
        data={data}
        keyExtractor={({ id }) => id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Typography type="smallTitle" color="default" style={styles.title}>
            {title}
          </Typography>
        }
        ListEmptyComponent={
          isLoading ? null : (
            <EmptyState viewMode={viewMode} activeTab={activeTab} />
          )
        }
        renderItem={renderItem}
      />
      <EventDetailModal
        id={openedEventId || 0}
        visible={!!openedEventId}
        onClose={() => setOpenedEventId(null)}
      />
    </>
  );
};
