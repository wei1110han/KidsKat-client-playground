import { Container, Typography } from '@/components';
import { EmptyState } from '../components/EmptyState';
import { HomeScreenTabs, VIEW_MODE_CONFIG, ViewMode } from '../constants';
import { getStyles } from './styles';
import { FC, useCallback, useMemo } from 'react';
import { MockItem } from '../mockData';
import moment from 'moment';
import { FlatList } from 'react-native';
import { CardItem } from '../components/CardItem';

interface Props {
  viewMode: ViewMode;
}

export const HeadingScreen: FC<Props> = ({ viewMode }) => {
  const styles = getStyles();
  const { data, title, showBadge } = VIEW_MODE_CONFIG[viewMode];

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
          item={item}
          variant={viewMode}
          showBadge={showBadge}
          type={HomeScreenTabs.HEADING}
        />
      );
    },
    [viewMode],
  );

  return (
    <Container gap="small" style={styles.container}>
      <FlatList
        data={sortedData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <Typography type="smallTitle" color="default" style={styles.title}>
            {title}
          </Typography>
        }
        ListEmptyComponent={
          <EmptyState viewMode={viewMode} activeTab={HomeScreenTabs.HEADING} />
        }
      />
    </Container>
  );
};
