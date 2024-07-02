import { Event } from '@/bus/event';
import {
  Container,
  EventCard,
  ShrinkButton,
  Typography,
  CardBadge,
} from '@/components';
import { Dispatch, SetStateAction, useState } from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { getStyles } from './styles';
import { Family } from '@/bus/family';
import EmptyIcon from '@/assets/icons/waiting-for-new.svg';
import { InView } from 'react-native-intersection-observer';

const LIMIT = 5;

interface Props {
  events: Event.Item[];
  myFamily: Family.Detail | null;
  setDetailId: Dispatch<SetStateAction<number>>;
  setPage: Dispatch<SetStateAction<number>>;
  isExpanded: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
  isEventsInView: boolean;
  setIsEventsInView: Dispatch<SetStateAction<boolean>>;
}

export const Slider = ({
  events,
  setDetailId,
  setPage,
  isExpanded,
  setIsExpanded,
  isEventsInView,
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
        ListFooterComponent={
          isExpanded && (isEventsInView || events.length < LIMIT) ? (
            <ShrinkButton onPress={() => setIsExpanded(false)}>
              Show less
            </ShrinkButton>
          ) : null
        }
        ListFooterComponentStyle={styles.showLess}
        renderItem={({ item, index }) => (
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
                onPress={() => setIsExpanded(!isExpanded)}>
                <CardBadge isMore text="more" />
              </TouchableOpacity>
            )}

            {index === events.length - 1 && (
              <View style={styles.indicator}>
                <InView
                  onChange={(inView: boolean) => setIsEventsInView(inView)}>
                  <View style={styles.indicatorContent} />
                </InView>
              </View>
            )}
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
