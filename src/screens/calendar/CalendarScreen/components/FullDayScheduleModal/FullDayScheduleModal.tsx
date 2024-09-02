import { Event } from '@/bus/event';
import {
  ActionSheetLayout,
  Container,
  EventDetailModal,
  PlateEventCard,
} from '@/components';
import { useMemo, useState } from 'react';
import { styles } from './styles';
import { ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { familySelectors } from '@/bus/family';
import moment from 'moment';
import { useModalState } from '@/hooks';

interface Props {
  events: Event.Item[];
  onClose: () => void;
  date: string;
  visible: boolean;
}

export const FullDayScheduleModal = ({
  date,
  events,
  onClose,
  visible,
}: Props) => {
  const [detailId, setDetailId] = useModalState({
    defaultValue: 0,
    close: () => 0,
  });

  const myFamily = useSelector(familySelectors.getMyDetail);
  const isMyEvent = (event: Event.Item) => event.hostFamily === myFamily?.id;

  const restEvents = useMemo(
    () =>
      [...events].sort(
        (prev, current) =>
          new Date(prev.startDate).getTime() -
          new Date(current.startDate).getTime(),
      ),
    [events],
  );

  return (
    <>
      <ActionSheetLayout
        isLastInStack={!detailId}
        title={date && moment(`${date}T00:00:00`).local().format('MMM DD')}
        onClose={onClose}
        visible={!detailId && visible}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Container gap="small" style={styles.restEvents}>
            {restEvents.map(event => (
              <PlateEventCard
                familyId={myFamily?.id || 0}
                pressable
                onPress={() => setDetailId(event.id)}
                key={event.id}
                event={event}
                viewed={isMyEvent(event) || event.viewed}
                isMine={event.hostFamily === myFamily?.id}
              />
            ))}
          </Container>
        </ScrollView>
      </ActionSheetLayout>
      <EventDetailModal
        onClose={() => {
          onClose();
          setDetailId(0);
        }}
        id={detailId}
        visible={!!detailId && visible}
      />
    </>
  );
};
