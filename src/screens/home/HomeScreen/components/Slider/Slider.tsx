import { Event } from '@/bus/event';
import { Container, EventCard, EventHostsModal, Dots } from '@/components';
import { Dispatch, SetStateAction, useMemo, useState } from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { Child } from '@/bus/child';
import { Family } from '@/bus/family';
import { isPast } from 'date-fns';

const LIMIT = 5;

interface Props {
  events: Event.Item[];
  myFamily: Family.Detail | null;
  setDetailId: Dispatch<SetStateAction<number>>;
  setPage: Dispatch<SetStateAction<number>>;
}

export const Slider = ({ events, setDetailId, setPage, myFamily }: Props) => {
  const [children, setChildren] = useState<Child.Item[] | null>(null);
  const [active, setActive] = useState(0);

  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <View style={styles.wrapper}>
      <FlatList
        onMomentumScrollEnd={({ nativeEvent }) =>
          setActive(nativeEvent.contentOffset.x / width)
        }
        data={events}
        keyExtractor={({ id }) => `${id}`}
        renderItem={({ item }) => (
          <Container gap="small" style={styles.slide}>
            <EventCard
              onExpandHosts={() => setChildren(item.hostKids)}
              isNew
              event={item}
              isNotReacted={
                events[0].hostFamily !== myFamily?.id || item.isNotReacted
              }
              pressable
              onPress={() => setDetailId(item.id)}
            />
          </Container>
        )}
        pagingEnabled
        disableIntervalMomentum
        horizontal
        showsHorizontalScrollIndicator={false}
        onEndReachedThreshold={1}
        onEndReached={() => {
          setPage(page => (events.length % LIMIT ? page : page + 1));
        }}
      />

      <Container gap="small">
        <Dots scroll align="center" active={active} count={events.length} />
      </Container>

      <EventHostsModal
        visible={!!children}
        onClose={() => setChildren(null)}
        kids={children || []}
      />
    </View>
  );
};
