import { Event } from '@/bus/event';
import { ActionSheetLayout, Container, PlateEventCard } from '@/components';
import { format } from 'date-fns';
import { Dispatch, SetStateAction } from 'react';
import { styles } from './styles';
import { ScrollView } from 'react-native';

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
  const newEvents = [];
  const restEvents = events;

  return (
    <ActionSheetLayout
      title={date && format(new Date(date), 'MMM, do')}
      onClose={onClose}
      visible={visible}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Container gap="small" style={styles.restEvents}>
          {restEvents.map(event => (
            <PlateEventCard key={event.id} event={event} />
          ))}
        </Container>
      </ScrollView>
    </ActionSheetLayout>
  );
};
