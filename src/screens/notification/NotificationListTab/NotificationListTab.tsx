import { FlatList, View, useWindowDimensions } from 'react-native';
import EmptyIcon from './assets/icon.svg';
import { ConfirmModal, NotificationCard, Typography } from '@/components';
import { useData } from './useData';
import { getStyles } from './styles';
import { useModalState } from '@/hooks';
import { Notification } from '@/bus/notification';

interface Props {
  items: Notification.Item[];
  isLoading: boolean;
  onOpenEventModal: (id: number) => void;
}

export const NotificationListTab = ({ items, isLoading, onOpenEventModal }: Props) => {
  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  const [isOpenedAlert, setIsOpenedAlert] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  const { onRemove, onOpenEvent } = useData();

  return (
    <View style={styles.wrapper}>
      <FlatList
        contentContainerStyle={styles.listContainer}
        data={items}
        keyExtractor={({ id }) => `${id}`}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          !isLoading ? (
            <View style={styles.empty}>
              <EmptyIcon />
              <Typography color="tertiary" type="footnote">
                Waiting for new announces
              </Typography>
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <NotificationCard
            notification={item}
            onPressOnEvent={onOpenEvent(
              () => onOpenEventModal(item.event?.id || 0),
              item.event,
            )}
            onRemove={() => onRemove(item.id)}
          />
        )}
      />

      <ConfirmModal
        visible={isOpenedAlert}
        title="This event has been canceled"
        onClose={() => setIsOpenedAlert(false)}
        buttonTitle="Ok"
      />
    </View>
  );
};
