import {
  Container,
  Header,
  TypeSelectors,
  Calendar,
  EventDetailModal,
  IconButton,
  Typography,
} from '@/components';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FriendsIcon from '@/assets/icons/friends.svg';

import { styles } from './styles';

import { FriendsCalendarModal, FullDayScheduleModal } from './components';
import { useData } from './useData';
import { useMemo } from 'react';

import { Event } from '@/bus/event';
import { badgeStyles } from '@/themes/badgeStyles';
import { Routes } from '@/navigation/helpers/Routes';
import { CalendarScreenProps } from '@/navigation/navigators/client/navigators';
import { dateHandler } from '@/lib';
import { useModalState } from '@/hooks';

type ModalTypes = 'friends-calendar';

interface FullSchedule {
  events: Event.Item[];
  date: string;
}

interface Props extends CalendarScreenProps<Routes.CALENDAR> {}

export const CalendarScreen = ({ navigation }: Props) => {
  const [modalType, setModalType] = useModalState<ModalTypes | ''>({
    defaultValue: '',
    close: () => '',
  });
  const [fullSchedule, setFullSchedule] = useModalState<FullSchedule | null>({
    defaultValue: null,
    close: () => null,
  });
  const [detailId, setDetailId] = useModalState<number>({
    defaultValue: 0,
    close: () => 0,
  });

  const {
    kids,
    selectedChild,
    setSelectedChild,
    events,
    month,
    setCurrentDate,
    notifications,
    currentDate,
  } = useData();

  const count = useMemo(
    () => (notifications.length > 99 ? '99+' : notifications.length),
    [notifications],
  );

  const title = useMemo(() => {
    if (
      dateHandler.format(currentDate, 'YYYY') ===
      dateHandler.format(new Date(), 'YYYY')
    ) {
      return dateHandler.format(currentDate, 'MMMM');
    }

    return dateHandler.format(currentDate, 'MMMM YYYY');
  }, [currentDate]);

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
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
          {title}
        </Header>
      </Container>
      <Container gap="small">
        <TypeSelectors
          options={kids}
          titleKey="name"
          selected={selectedChild}
          scrollable
          onSelect={item => {
            if (item.id === -1) return setModalType('friends-calendar');

            setSelectedChild(item);
          }}
          idKey="id"
        />
      </Container>

      <View style={styles.content}>
        <Calendar
          onOpenFullSchedule={setFullSchedule}
          subtrahend={222}
          month={month}
          events={events}
          onPressOnEvent={setDetailId}
          setCurrentDate={setCurrentDate}
          withoutTitle
        />
      </View>

      <FriendsCalendarModal
        visible={modalType === 'friends-calendar'}
        onClose={() => setModalType('')}
      />
      <FullDayScheduleModal
        visible={!!fullSchedule}
        events={fullSchedule?.events || []}
        date={fullSchedule?.date || ''}
        onClose={() => setFullSchedule(null)}
      />
      <EventDetailModal
        id={detailId}
        onClose={() => setDetailId(0)}
        visible={!!detailId}
      />

      {/* <Loader visible={isLoading} /> */}
    </SafeAreaView>
  );
};
