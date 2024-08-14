import { Event } from '@/bus/event';
import {
  Container,
  EventCard,
  ShrinkButton,
  Typography,
  CardBadge,
} from '@/components';
import { Dispatch, SetStateAction } from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { getStyles } from './styles';
import { Family } from '@/bus/family';
import EmptyIcon from '@/assets/icons/waiting-for-new.svg';

interface Props {
  events: Event.Item[];
  myFamily: Family.Detail | null;
  setDetailId: Dispatch<SetStateAction<number>>;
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
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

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
              onPress={() => setDetailId(item.id)}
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
