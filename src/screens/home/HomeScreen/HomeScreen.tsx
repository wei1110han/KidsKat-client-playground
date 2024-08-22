import {
  Container,
  EventDetailModal,
  Header,
  IconButton,
  PlateEventCard,
  ShrinkButton,
  Typography,
} from '@/components';
import { SafeAreaView, View, useWindowDimensions } from 'react-native';
import { IOScrollView, InView } from 'react-native-intersection-observer';
import { HomeScreenProps } from '@/navigation/navigators/client/navigators';
import { ProfileMenuModal, Slider, WeekCalendarWidget } from './components';
import { useData } from './useData';
import { getStyles } from './styles';
import EmptyAnnouncementIcon from './assets/empty-announcement.svg';
import EmptyScheduledIcon from './assets/question.svg';
import FriendsIcon from '@/assets/icons/friends.svg';
import BurgerIcon from '@/assets/icons/burger.svg';
import palette from '@/themes/palettes/light.palette';
import { useMemo, useState } from 'react';
import { Event } from '@/bus/event';
import { badgeStyles } from '@/themes/badgeStyles';
import { Routes } from '@/navigation/helpers/Routes';
import { useModalState } from '@/hooks';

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
    childId,
    setChildId,
    eventsByDate,
    newEvents,
    myFamily,
    friendshipNotifications,
    isExpanded,
    setIsExpanded,
    LIMIT,
    isEventsInView,
    setIsEventsInView,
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
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={() => setIsOpenedMenu(true)}>
              <BurgerIcon color={palette.text.default} />
            </IconButton>
          }
          rightIcon={
            <IconButton
              padding={4}
              onPress={() => navigation.navigate(Routes.FRIEND_NAVIGATOR)}
              style={badgeStyles.wrapper}>
              <View style={badgeStyles.content}>
                <FriendsIcon />
                {!!count && (
                  <View style={badgeStyles.badge}>
                    <Typography
                      type="badge"
                      color="white"
                      style={{ lineHeight: 16.5 }}>
                      {count}
                    </Typography>
                  </View>
                )}
              </View>
            </IconButton>
          }
        />
      </Container>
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
                    key={event.id}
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
      <ProfileMenuModal
        onOpenFamilyDetail={() =>
          navigation.navigate(Routes.FAMILY_NAVIGATOR, { id: 0 })
        }
        onOpenSettings={() =>
          navigation.navigate(Routes.PROFILE_NAVIGATOR, {
            screen: Routes.PROFILE_SETTINGS,
          })
        }
        isOpened={isOpenedMenu}
        onClose={() => setIsOpenedMenu(false)}
        setChildId={setChildId}
        childId={childId}
      />

      <EventDetailModal
        id={detailId}
        onClose={() => setDetailId(0)}
        visible={!!detailId}
      />
    </SafeAreaView>
  );
};
