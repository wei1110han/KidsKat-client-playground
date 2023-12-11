import {
  BadgeButton,
  Container,
  EventDetailModal,
  Header,
  IconButton,
  Loader,
  PlateEventCard,
  Typography,
} from '@/components';
import {
  FlatList,
  SafeAreaView,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';

import { HomeScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import { ProfileMenuModal, Slider, WeekCalendarWidget } from './components';
import { useData } from './useData';

import { getStyles } from './styles';

import EmptyAnnouncementIcon from './assets/empty-announcement.svg';
import EmptyScheduledIcon from './assets/empty-scheduled.svg';
import FriendsIcon from '@/assets/icons/friends.svg';
import DropdownIcon from '@/assets/icons/dropdown-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { useState } from 'react';
import { Event } from '@/bus/event';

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
    isLoading,
    myFamily,
    setPage,
    child,
    invites,
  } = useData();

  const isMyEvent = (event: Event.Item) => event.hostFamily === myFamily?.id;

  const { width, height } = useWindowDimensions();
  const styles = getStyles({ width, height });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          nearTitleRightIcon={
            <IconButton onPress={() => setIsOpenedMenu(true)}>
              <DropdownIcon color={palette.text.default} />
            </IconButton>
          }
          // rightIcon={
          //   <BadgeButton
          //     padding={4}
          //     icon={<FriendsIcon />}
          //     count={invites.incoming.length}
          //     onPress={() => navigation.navigate(Routes.FRIEND_NAVIGATOR)}
          //   />
          // }
        >
          {child ? child.name : 'Family'}
        </Header>
      </Container>
      <ScrollView>
        {newEvents.length ? (
          <Slider
            setPage={setPage}
            setDetailId={setDetailId}
            events={newEvents}
          />
        ) : (
          <Container gap="small" style={styles.emptyAnnouncement}>
            <EmptyAnnouncementIcon />
            <Typography type="footnote" color="tertiary">
              Waiting for new announces.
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
                  isNotReacted={!isMyEvent(event) && event?.isNotReacted}
                  wrapperStyle={styles.eventByDate}
                  onPress={() => setDetailId(event.id)}
                  pressable
                />
              ))
            ) : (
              <View style={styles.emptyScheduled}>
                <EmptyScheduledIcon />

                <Typography type="footnote" color="tertiary">
                  Nothing planed yet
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
      <Loader visible={isLoading} />
      <EventDetailModal
        id={detailId}
        onClose={() => setDetailId(0)}
        visible={!!detailId}
      />
    </SafeAreaView>
  );
};
