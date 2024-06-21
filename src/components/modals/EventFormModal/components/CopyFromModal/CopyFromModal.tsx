import { ActionSheetLayout } from '@/components/layouts';
import { useData } from './useData';

import { Container, Loader } from '@/components/base';
import { TypeSelectors } from '@/components/TypeSelectors';
import { EVENT_TITLES, Event } from '@/bus/event';
import { ScrollView } from 'react-native';
import { PlateEventCard } from '@/components/cards';
import { styles } from './styles';
import { getFormDate } from '@/components/modals/EventFormModal/helpers';

interface Props {
  visible: boolean;
  onClose: () => void;

  onNext: (form: Event.Form) => void;
}

type Type = [Event.Types, string];

export const CopyFromModal = ({ onClose, onNext, visible }: Props) => {
  const { type, setType, isLoading, items } = useData(visible);

  const onSelect = (event: Event.Item) => {
    const form: Event.Form = {
      date: getFormDate(event.startDate, event.endDate),
      hostKids: event.hostKids.map(({ id }) => id),
      location: event.location,
      note: event.note,
      type: event.type,
      capacity: event.capacity || 0,
      guestKids: event.guestKids || [],
      eventIcon: event.eventIcon,
    };

    onNext(form);
  };

  return (
    <ActionSheetLayout onClose={onClose} title="Copy event" visible={visible}>
      <Container gap="small">
        <TypeSelectors
          idKey="0"
          titleKey="1"
          onSelect={setType}
          selected={type}
          options={Object.entries(EVENT_TITLES) as Type[]}
        />
      </Container>

      <ScrollView>
        <Container style={styles.events} gap="small">
          {items.map(event => (
            <PlateEventCard
              pressable
              onPress={() => onSelect(event)}
              key={event.id}
              event={event}
            />
          ))}
        </Container>
      </ScrollView>

      <Loader visible={isLoading} />
    </ActionSheetLayout>
  );
};
