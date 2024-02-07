import {
  Container,
  EventDetailModal,
  Header,
  IconButton,
  PlateEventCard,
  Typography,
} from '@/components';
import {
  SafeAreaView,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';

import { HomeScreenProps } from '@/navigation/navigators/client/navigators';

import { ProfileMenuModal, Slider, WeekCalendarWidget } from './components';
import { useData } from './useData';

import { getStyles } from './styles';

import EmptyAnnouncementIcon from './assets/empty-announcement.svg';
import EmptyScheduledIcon from './assets/empty-scheduled.svg';
import FriendsIcon from '@/assets/icons/friends.svg';
import DropdownIcon from '@/assets/icons/dropdown-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { useMemo, useState } from 'react';
import { Event } from '@/bus/event';
import { badgeStyles } from '@/themes/badgeStyles';
import { Routes } from '@/navigation/helpers/Routes';

export const HomeScreen = ({ navigation }: HomeScreenProps<Routes.HOME>) => {
  const [detailId, setDetailId] = useState(0);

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
    setPage,
    child,
    invites,
  } = useData();

  const count = useMemo(
    () => (invites.incoming.length > 99 ? '99+' : invites.incoming.length),
    [invites],
  );

  const isMyEvent = (event: Event.Item) => event.hostFamily === myFamily?.id;

  const { width, height } = useWindowDimensions();
  const styles = getStyles({ width, height });

  console.log(newEvents.map(({ id }) => id));

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          nearTitleRightIcon={
            <IconButton onPress={() => setIsOpenedMenu(true)}>
              <DropdownIcon color={palette.text.default} />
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
                    <Typography type="badge" color="white">
                      {count}
                    </Typography>
                  </View>
                )}
              </View>
            </IconButton>
          }>
          {child ? child.name : 'Family'}
        </Header>
      </Container>
      <ScrollView>
        {newEvents.length ? (
          <Slider
            setPage={setPage}
            setDetailId={setDetailId}
            events={newEvents}
            myFamily={myFamily}
          />
        ) : (
          <Container gap="small" style={styles.emptyAnnouncement}>
            <EmptyAnnouncementIcon />
            <Typography type="footnote" color="tertiary">
              Waiting for new announces
            </Typography>
          </Container>
        )}
        <Container gap="small">
          <WeekCalendarWidget
            events={eventsByDate}
            active={active}
            setActive={setActive}
          />
          <View style={styles.eventsByDate}>
            {eventsByDate[active]?.length ? (
              eventsByDate[active]?.map(event => (
                <PlateEventCard
                  key={event.id}
                  event={event}
                  viewed={isMyEvent(event) || event?.viewed}
                  wrapperStyle={styles.eventByDate}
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
      </ScrollView>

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
