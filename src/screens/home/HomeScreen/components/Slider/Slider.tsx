import { Event } from '@/bus/event';
import { Container, EventCard, ShrinkButton, Typography } from '@/components';
import { Dispatch, SetStateAction, useState } from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { Child } from '@/bus/child';
import { Family } from '@/bus/family';
import EmptyIcon from '@/assets/icons/waiting-for-new.svg';

const LIMIT = 5;

interface Props {
  events: Event.Item[];
  myFamily: Family.Detail | null;
  setDetailId: Dispatch<SetStateAction<number>>;
  setPage: Dispatch<SetStateAction<number>>;
  isExpanded: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
  isEventsInView: boolean;
}

export const Slider = ({
  events,
  setDetailId,
  setPage,
  myFamily,
  isExpanded,
  setIsExpanded,
  isEventsInView,
}: Props) => {
  const [children, setChildren] = useState<Child.Item[] | null>(null);
  const [active, setActive] = useState(0);
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <View style={styles.wrapper}>
      <FlatList
        scrollEnabled={false}
        onMomentumScrollEnd={({ nativeEvent }) =>
          setActive(nativeEvent.contentOffset.x / width)
        }
        contentContainerStyle={styles.flatList}
        data={isExpanded ? events : [events[0]]}
        keyExtractor={({ id }) => `${id}`}
        ListEmptyComponent={
          <View style={styles.empty}>
            <EmptyIcon />
            <Typography color="tertiary" type="footnoteMedium">
              Waiting for new announces
            </Typography>
          </View>
        }
        ListFooterComponent={
          isExpanded && (isEventsInView || events.length < LIMIT) ? (
            <ShrinkButton onPress={() => setIsExpanded(false)} />
          ) : null
        }
        ListFooterComponentStyle={styles.showLess}
        renderItem={({ item }) => (
          <Container gap="small" style={styles.slide}>
            <EventCard
              onExpandHosts={() => setChildren(item.hostKids)}
              isNew
              event={item}
              pressable
              onPress={() => setDetailId(item.id)}
              isExpanded={isExpanded}
              onMorePress={() => setIsExpanded(true)}
              isMultipleEvents={events.length > 1}
              viewed={item.viewed}
            />
          </Container>
        )}
        pagingEnabled
        disableIntervalMomentum
        onEndReachedThreshold={1}
        onEndReached={() => {
          setPage(page => (events.length % LIMIT ? page : page + 1));
        }}
      />
    </View>
  );
};
