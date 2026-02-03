import { FC, useCallback, useMemo } from 'react';
import { FlatList } from 'react-native';

import { Container, Typography } from '@/components';
import { EmptyState, CardItem } from '../components';

import { HomeScreenTabs, ViewMode, VIEW_MODE_CONFIG } from '../constants';
import { getStyles } from '../styles';
import { MockItem } from '../mockData';
import moment from 'moment';

interface Props {
  viewMode: ViewMode;
}

export const CampScreen: FC<Props> = ({ viewMode }) => {
  const styles = getStyles();
  const { data, title: getTitle, showBadge } = VIEW_MODE_CONFIG[viewMode];

  const sortedData = useMemo(
    () =>
      [...data].sort((a, b) => {
        return moment.utc(a.startDate).diff(moment.utc(b.startDate));
      }),
    [viewMode],
  );

  const renderItem = useCallback(
    ({ item }: { item: MockItem }) => {
      return (
        <CardItem
          onPress={() => {}}
          type={HomeScreenTabs.CAMP}
          item={item}
          variant={viewMode}
          showBadge={showBadge}
        />
      );
    },
    [viewMode],
  );

  return (
    <Container gap="none" style={styles.container}>
      <FlatList
        data={sortedData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <Typography type="smallTitle" color="default" style={styles.title}>
            {getTitle(HomeScreenTabs.CAMP)}
          </Typography>
        }
        ListEmptyComponent={
          <EmptyState viewMode={viewMode} activeTab={HomeScreenTabs.CAMP} />
        }
      />
    </Container>
  );
};
