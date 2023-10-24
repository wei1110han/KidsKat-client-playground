import {
  Container,
  Header,
  IconButton,
  Typography,
  EventFormModal,
  TypeSelectors,
  Calendar,
  Loader,
  EventDetailModal,
} from '@/components';
import { SafeAreaView, View } from 'react-native';

import PlusIcon from '@/assets/icons/plus.svg';
import EditIcon from '@/assets/icons/edit.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

import { FriendsCalendarModal, FullDayScheduleModal } from './components';
import { useData } from './useData';
import { useState } from 'react';
import { useScroll } from '@/hooks';
import { Event } from '@/bus/event';

type ModalTypes = 'create-event' | 'friends-calendar';

interface FullSchedule {
  events: Event.Item[];
  date: string;
}

export const CalendarScreen = () => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');
  const [fullSchedule, setFullSchedule] = useState<FullSchedule | null>(null);
  const [detailId, setDetailId] = useState(0);

  const scroll = useScroll();

  const { kids, selectedChild, setSelectedChild, events, isLoading } = useData({
    dates: scroll.dates,
  });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          rightIcon={
            <IconButton
              padding={0}
              onPress={() => setModalType('create-event')}>
              <PlusIcon color={palette.text.default} />
            </IconButton>
          }>
          Calendar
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
          subtrahend={292}
          scroll={scroll}
          events={events}
          onPressOnEvent={setDetailId}
        />
      </View>

      <Container style={styles.footer}>
        <EditIcon color={palette.text.default} />
        <Typography type="footnote">Event hosted by you</Typography>
      </Container>

      <EventFormModal
        visible={modalType === 'create-event'}
        onClose={() => setModalType('')}
      />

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
