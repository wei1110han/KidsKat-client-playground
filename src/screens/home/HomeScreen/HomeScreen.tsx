import {
  Container,
  EventDetailModal,
  Header,
  IconButton,
  Loader,
  PlateEventCard,
  Typography,
} from '@/components';
import { FlatList, SafeAreaView, View } from 'react-native';

import { HomeScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import { ProfileMenuModal, Slider, WeekCalendarWidget } from './components';
import { useData } from './useData';

import { styles } from './styles';

import EmptyAnnouncementIcon from './assets/empty-announcement.svg';
import EmptyScheduledIcon from './assets/empty-scheduled.svg';
import FriendsIcon from '@/assets/icons/friends.svg';
import DropdownIcon from '@/assets/icons/dropdown-arrow.svg';
import palette from '@/themes/palettes/light.palette';

export const HomeScreen = ({ navigation }: HomeScreenProps<Routes.HOME>) => {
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
  } = useData();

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
              onPress={() => navigation.navigate(Routes.FRIEND_NAVIGATOR)}>
              <FriendsIcon />
            </IconButton>
          }>
          Family
        </Header>
      </Container>
      {newEvents.length ? (
        <Slider events={newEvents} />
      ) : (
        <Container gap="small" style={styles.emptyAnnouncement}>
          <EmptyAnnouncementIcon />
          <Typography type="footnote">Waiting for new announces.</Typography>
        </Container>
      )}
      <Container gap="small">
        <WeekCalendarWidget active={active} setActive={setActive} />
      </Container>

      <FlatList
        showsVerticalScrollIndicator={false}
        style={styles.list}
        numColumns={2}
        ListEmptyComponent={
          <Container gap="small" style={styles.emptyScheduled}>
            <EmptyScheduledIcon />
            <Typography type="footnote">Nothing planed yet</Typography>
          </Container>
        }
        data={eventsByDate}
        keyExtractor={({ id }) => `${id}`}
        renderItem={({ item, index }) => (
          <PlateEventCard
            event={item}
            wrapperStyle={index % 2 ? styles.secondColumn : {}}
          />
        )}
      />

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
      <EventDetailModal id={5} onClose={() => {}} visible={false} />
    </SafeAreaView>
  );
};
