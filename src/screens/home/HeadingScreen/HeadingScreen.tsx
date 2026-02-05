import { Typography } from '@/components';
import { EmptyState } from '../components/EmptyState';
import { HomeScreenTabs, ViewMode } from '../constants';
import { commonStyles } from '../commonStyles';
import { FC, useCallback } from 'react';
import { FlatList } from 'react-native';
import { CardItem } from '../components/CardItem';
import { useEventsByType } from '../useEventsByType';
import { Event } from '@/bus/event/namespace';

interface Props {
  viewMode: ViewMode;
}

export const HeadingScreen: FC<Props> = ({ viewMode }) => {
  const { data, title, showBadge } = useEventsByType({
    viewMode,
    type: HomeScreenTabs.HEADING,
  });

  const renderItem = useCallback(
    ({ item }: { item: Event.Item }) => {
      return (
        <CardItem
          onPress={() => {}}
          item={item}
          variant={viewMode}
          showBadge={showBadge}
          type={HomeScreenTabs.HEADING}
        />
      );
    },
    [showBadge, viewMode],
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={commonStyles.listContainer}
      ListHeaderComponent={
        <Typography
          type="smallTitle"
          color="default"
          style={commonStyles.title}>
          {title}
        </Typography>
      }
      ListEmptyComponent={
        <EmptyState viewMode={viewMode} activeTab={HomeScreenTabs.HEADING} />
      }
    />
  );
};
