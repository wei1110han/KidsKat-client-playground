import { EventDetailCard, EventDetailModal, Typography } from '@/components';
import { EmptyState } from '../components';
import { HomeScreenTabs, ViewMode } from '../constants';
import { commonStyles } from '../commonStyles';
import { FC, useCallback, useState } from 'react';
import { FlatList, ListRenderItem } from 'react-native';
import { Event } from '@/bus/event';
import { useEventsByType } from '../useEventsByType';

interface Props {
  viewMode: ViewMode;
}

export const InvitesScreen: FC<Props> = ({ viewMode }) => {
  const [openedEventId, setOpenedEventId] = useState<number | null>(null);

  const { data, title, showBadge } = useEventsByType({
    viewMode,
    type: HomeScreenTabs.INVITES,
  });

  const renderItem: ListRenderItem<Event.Detail> = useCallback(
    ({ item }) => (
      <EventDetailCard
        event={item}
        isMine={showBadge}
        style={commonStyles.card}
        onPress={() => setOpenedEventId(item.id)}
      />
    ),
    [showBadge],
  );

  return (
    <>
      <FlatList
        data={data}
        contentContainerStyle={commonStyles.listContainer}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Typography
            type="smallTitle"
            color="default"
            style={commonStyles.title}>
            {title}
          </Typography>
        }
        ListEmptyComponent={
          <EmptyState viewMode={viewMode} activeTab={HomeScreenTabs.INVITES} />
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
