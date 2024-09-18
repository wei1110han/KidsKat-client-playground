import { Event } from '@/bus/event';
import {
  Container,
  EventCard,
  ShrinkButton,
  Typography,
  CardBadge,
} from '@/components';
import { Dispatch, SetStateAction, useCallback } from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { getStyles } from './styles';
import { Family } from '@/bus/family';
import EmptyIcon from '@/assets/icons/waiting-for-new.svg';
import { useUpdateEventView } from '@/hooks';

interface Props {
  events: Event.Item[];
  myFamily: Family.Detail | null;
  setDetailId: (id: number) => void;
  isExpanded: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
  setIsEventsInView: Dispatch<SetStateAction<boolean>>;
}

export const Slider = ({
  events,
  setDetailId,
  isExpanded,
  setIsExpanded,
  setIsEventsInView,
}: Props) => {
  const { onViewEventItem } = useUpdateEventView();
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  const onClickCard = useCallback(
    (item: Event.Item) => {
      onViewEventItem(item, () => setDetailId(item.id));
    },
    [onViewEventItem, setDetailId],
  );

  return (
    <View style={styles.wrapper}>
      <FlatList
        scrollEnabled={false}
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
        renderItem={({ item }) => (
          <Container gap="small" style={styles.slide}>
            <EventCard
              onExpandHosts={() => {}}
              event={item}
              pressable
              onPress={() => onClickCard(item)}
            />

            {events.length > 1 && !isExpanded && (
              <TouchableOpacity
                style={styles.expandButton}
                onPress={() => {
                  setIsExpanded(!isExpanded);
                  setIsEventsInView(false);
                }}>
                <CardBadge isMore text="more" />
              </TouchableOpacity>
            )}
          </Container>
        )}
        pagingEnabled
        disableIntervalMomentum
        onEndReachedThreshold={1}
      />
    </View>
  );
};
