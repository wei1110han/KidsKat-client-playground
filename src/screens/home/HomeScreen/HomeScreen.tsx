import {
  Container,
  EventDetailModal,
  PlateEventCard,
  ShrinkButton,
  Typography,
} from '@/components';
import { View, useWindowDimensions } from 'react-native';
import { IOScrollView, InView } from 'react-native-intersection-observer';
import { HomeScreenProps } from '@/navigation/navigators/client/navigators';
import {
  Slider,
  WeekCalendarWidget,
  QuickTourModal,
} from './components';
import { useData } from './useData';
import { getStyles } from './styles';
import EmptyAnnouncementIcon from './assets/empty-announcement.svg';
import EmptyScheduledIcon from './assets/question.svg';
import { useMemo } from 'react';
import { Event } from '@/bus/event';
import { Routes } from '@/navigation/helpers/Routes';
import { useModalState } from '@/hooks';
import { SafeAreaView } from 'react-native-safe-area-context';

export const HomeScreen = ({ navigation }: HomeScreenProps<Routes.HOME>) => {
  const [detailId, setDetailId] = useModalState({
    defaultValue: 0,
    close: () => 0,
  });

  const {
    active,
    setActive,
    isOpenedMenu,
    setIsOpenedMenu,
    eventsByDate,
    newEvents,
    myFamily,
    friendshipNotifications,
    isExpanded,
    setIsExpanded,
    LIMIT,
    isEventsInView,
    setIsEventsInView,
    isQuickTourModalVisible,
    startTour,
    skipTour,
  } = useData();

  const count = useMemo(
    () =>
      friendshipNotifications?.length > 99
        ? '99+'
        : friendshipNotifications?.length,
    [friendshipNotifications],
  );

  const isMyEvent = (event: Event.Item) => event.hostFamily === myFamily?.id;

  const { width, height } = useWindowDimensions();
  const styles = getStyles({ width, height });

  const scheduledEvents = useMemo(
    () =>
      [...(eventsByDate[active] || [])].sort(
        (prev, current) =>
          new Date(prev.startDate).getTime() -
          new Date(current.startDate).getTime(),
      ),
    [eventsByDate, active],
  );

  return (
    <SafeAreaView style={styles.wrapper}>
      <QuickTourModal
        visible={isQuickTourModalVisible && isEventsInView}
        onSkipTour={skipTour}
        onStartTour={startTour}
      />
      <IOScrollView>
        {newEvents.length ? (
          <Slider
            setDetailId={setDetailId}
            events={newEvents}
            myFamily={myFamily}
            isExpanded={isExpanded}
            setIsExpanded={setIsExpanded}
            setIsEventsInView={setIsEventsInView}
          />
        ) : (
          <Container gap="small" style={styles.emptyAnnouncement}>
            <EmptyAnnouncementIcon />
            <Typography type="footnote" color="tertiary">
              Waiting for new announces
            </Typography>
          </Container>
        )}
        {isExpanded && (
          <Container gap="small" style={styles.showLessStatic}>
            {(isEventsInView || newEvents.length < LIMIT) && (
              <ShrinkButton
                wrapperStyle={{ height: 30 }}
                onPress={() => setIsExpanded(false)}>
                Show less
              </ShrinkButton>
            )}
          </Container>
        )}
        <InView onChange={(inView: boolean) => setIsEventsInView(inView)}>
          <Container gap="small">
            <WeekCalendarWidget
              events={eventsByDate}
              active={active}
              setActive={setActive}
            />
            <View style={styles.eventsByDate}>
              {scheduledEvents.length ? (
                scheduledEvents.map(event => (
                  <PlateEventCard
                    familyId={myFamily?.id || 0}
                    key={event.id || Math.random()}
                    event={event}
                    viewed={isMyEvent(event) || event?.viewed}
                    onPress={() => setDetailId(event.id)}
                    pressable
                    isMine={myFamily?.id === event.hostFamily}
                  />
                ))
              ) : (
                <View style={styles.emptyScheduled}>
                  <EmptyScheduledIcon />

                  <Typography type="footnote" color="tertiary">
                    Nothing planned yet
                  </Typography>
                </View>
              )}
            </View>
          </Container>
        </InView>
      </IOScrollView>
      <Container gap="small">
        {isExpanded && !isEventsInView && newEvents.length >= LIMIT && (
          <ShrinkButton
            onPress={() => setIsExpanded(false)}
            wrapperStyle={styles.showLess}>
            Show less
          </ShrinkButton>
        )}
      </Container>

      <EventDetailModal
        id={detailId}
        onClose={() => setDetailId(0)}
        visible={!!detailId}
      />
    </SafeAreaView>
  );
};
