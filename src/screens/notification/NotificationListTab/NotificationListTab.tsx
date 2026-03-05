import { FlatList, View, useWindowDimensions } from 'react-native';
import EmptyIcon from './assets/icon.svg';
import {
  ConfirmModal,
  EventDetailModal,
  NotificationCard,
  Typography,
} from '@/components';
import { useData } from './useData';
import { getStyles } from './styles';
import { useEffect } from 'react';
import {
  ClientScreenProps,
  ClientTabParamList,
} from '@/navigation/navigators/client';
import { Routes } from '@/navigation/helpers/Routes';
import { useModalState } from '@/hooks';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Notification } from '@/bus/notification';

interface Props {
  items: Notification.Item[];
  isLoading: boolean;
}

export const NotificationListTab = ({ items, isLoading }: Props) => {
  const navigation =
    useNavigation<ClientScreenProps<Routes.NOTIFICATIONS>['navigation']>();
  const route = useRoute<RouteProp<ClientTabParamList, Routes.NOTIFICATIONS>>();
  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  const [detailId, setDetailId] = useModalState({
    defaultValue: route.params?.eventId || 0,
    close: () => route.params?.eventId || 0,
  });
  const [isOpenedAlert, setIsOpenedAlert] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  const { onRemove, onOpenEvent } = useData();

  useEffect(() => {
    if (route.params?.eventId) {
      setDetailId(route.params.eventId);
    }
  }, [route.params?.eventId, setDetailId]);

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
              () => setDetailId(item.event?.id || 0),
              item.event,
            )}
            onRemove={() => onRemove(item.id)}
          />
        )}
      />

      <EventDetailModal
        visible={!!detailId}
        id={detailId}
        onClose={() => {
          setDetailId(0);
          navigation.setParams({});
        }}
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
