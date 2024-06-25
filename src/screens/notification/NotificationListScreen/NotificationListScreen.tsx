import {
  ConfirmModal,
  Container,
  EventDetailModal,
  Header,
  NotificationCard,
  TertiaryButton,
  Typography,
} from '@/components';
import {
  FlatList,
  SafeAreaView,
  View,
  useWindowDimensions,
} from 'react-native';

import TrashIcon from '@/assets/icons/trash.svg';
import EmptyIcon from './assets/icon.svg';

import { useData } from './useData';
import { getStyles } from './styles';
import { useEffect, useState } from 'react';

import { Notification } from '@/bus/notification';
import { ClientScreenProps } from '@/navigation/navigators/client';
import { Routes } from '@/navigation/helpers/Routes';

export const NotificationListScreen = ({
  route,
}: ClientScreenProps<Routes.NOTIFICATION_LIST>) => {
  const [isOpenedWarning, setIsOpenedWarning] = useState(false);
  const [detailId, setDetailId] = useState(route.params?.eventId || 0);
  const [isOpenedAlert, setIsOpenedAlert] = useState(false);

  const { isLoading, items, onClearAll, onRemove } = useData();

  useEffect(() => {
    if (route.params?.eventId) {
      setDetailId(route.params.eventId);
    }
  }, [route.params?.eventId]);

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  const onPressOnEvent = (item: Notification.Item) => {
    if (item.event) {
      if (item.event.status === 'CANCELED') {
        return setIsOpenedWarning(true);
      }
      setDetailId(item.event.id);
    }
  };

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          rightIcon={
            <TertiaryButton
              rightIcon={TrashIcon}
              onPress={() => setIsOpenedWarning(true)}
              size="small">
              Clear all
            </TertiaryButton>
          }>
          Notifications
        </Header>
      </Container>

      <FlatList
        style={styles.list}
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
            onPressOnEvent={() => {
              item.event && setDetailId(item.event.id);
            }}
            onRemove={() => onRemove(item.id)}
          />
        )}
      />

      <ConfirmModal
        visible={isOpenedWarning}
        onClose={() => setIsOpenedWarning(false)}
        onSubmit={onClearAll}
        title="Clear all notifications?"
      />
      <EventDetailModal
        visible={!!detailId}
        id={detailId}
        onClose={() => setDetailId(0)}
      />

      <ConfirmModal
        visible={isOpenedAlert}
        title="This event has been canceled"
        onClose={() => setIsOpenedAlert(false)}
        buttonTitle="Ok"
      />
    </SafeAreaView>
  );
};
