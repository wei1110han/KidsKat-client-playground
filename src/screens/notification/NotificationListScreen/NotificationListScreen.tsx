import {
  ConfirmModal,
  Container,
  EventDetailModal,
  Header,
  IconButton,
  NotificationCard,
  TertiaryButton,
  Typography,
} from '@/components';
import {
  FlatList,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import TrashIcon from '@/assets/icons/trash.svg';
import EmptyIcon from './assets/icon.svg';

import { useData } from './useData';
import { getStyles } from './styles';
import { useEffect, useState } from 'react';

import { ClientScreenProps } from '@/navigation/navigators/client';
import { Routes } from '@/navigation/helpers/Routes';
import palette from '@/themes/palettes/light.palette';
import { useActionMiddleware, useModalState } from '@/hooks';

export const NotificationListScreen = ({
  route,
  navigation,
}: ClientScreenProps<Routes.NOTIFICATION_LIST>) => {
  const [isOpenedWarning, setIsOpenedWarning] = useModalState({
    defaultValue: false,
    close: () => false,
  });
  const [detailId, setDetailId] = useModalState({
    defaultValue: route.params?.eventId || 0,
    close: () => route.params?.eventId || 0,
  });
  const [isOpenedAlert, setIsOpenedAlert] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  const { isLoading, items, onClearAll, onRemove, onOpenEvent } = useData();

  useEffect(() => {
    if (route.params?.eventId) {
      setDetailId(route.params.eventId);
    }
  }, [route.params?.eventId]);

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          rightIcon={
            <IconButton
              onPress={useActionMiddleware(() => setIsOpenedWarning(true))}>
              <TrashIcon color={palette.text.default} />
            </IconButton>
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
            onPressOnEvent={onOpenEvent(
              () => setDetailId(item.event?.id || 0),
              item.event,
            )}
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
    </SafeAreaView>
  );
};
