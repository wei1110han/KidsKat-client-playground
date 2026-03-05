import { Event } from '@/bus/event';
import {
  ActionSheetLayout,
  EventDetailModal,
  EventDetailCard,
} from '@/components';
import { useCallback, useMemo } from 'react';
import { styles } from './styles';
import { ListRenderItem, FlatList } from 'react-native';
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

  const restEvents = useMemo(
    () =>
      [...events].sort(
        (prev, current) =>
          new Date(prev.startDate).getTime() -
          new Date(current.startDate).getTime(),
      ),
    [events],
  );

  const renderItem: ListRenderItem<Event.Detail> = useCallback(
    ({ item }) => (
      <EventDetailCard
        event={item}
        isMine={item.hostFamily === myFamily?.id}
        onPress={() => setDetailId(item.id)}
      />
    ),
    [myFamily?.id, setDetailId],
  );

  return (
    <>
      <ActionSheetLayout
        isLastInStack={!detailId}
        title={date && moment(`${date}T00:00:00`).local().format('MMM DD')}
        onClose={onClose}
        visible={!detailId && visible}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={restEvents || []}
          keyExtractor={({ id }) => id.toString()}
          contentContainerStyle={styles.contentContainer}
          renderItem={renderItem}
        />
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
